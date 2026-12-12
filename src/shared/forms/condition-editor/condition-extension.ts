import {
  autocompletion,
  type Completion,
  type CompletionContext,
} from "@codemirror/autocomplete";
import {
  forceLinting,
  linter,
  type Diagnostic as CmDiagnostic,
} from "@codemirror/lint";
import {
  Compartment,
  StateEffect,
  StateField,
  type Extension,
  RangeSetBuilder,
} from "@codemirror/state";
import {
  Decoration,
  EditorView,
  ViewPlugin,
  hoverTooltip,
  type DecorationSet,
  type ViewUpdate,
} from "@codemirror/view";
import {
  conditionCompletions,
  describeAt,
  diagnoseCondition,
  lexCondition,
  type ConditionDiagnostic,
  type ConditionScopeNode,
  type ConditionLanguageOptions,
} from "./condition-language.js";

const boosts = {
  property: 40,
  variable: 30,
  function: 10,
  constant: 0,
  keyword: -10,
} as const;

const setHostDiagnostics = StateEffect.define<readonly ConditionDiagnostic[]>();

const hostDiagnostics = StateField.define<readonly ConditionDiagnostic[]>({
  create: () => [],
  update(value, tr) {
    for (const effect of tr.effects) {
      if (effect.is(setHostDiagnostics)) return effect.value;
    }
    return tr.docChanged ? [] : value;
  },
});

const tokenClass: Record<string, string> = {
  string: "string",
  number: "number",
  literal: "literal",
  keyword: "keyword",
  operator: "operator",
  punctuation: "punctuation",
  invalid: "invalid",
};

function highlight(doc: string, roots: ReadonlySet<string>): DecorationSet {
  const builder = new RangeSetBuilder<Decoration>();
  const tokens = lexCondition(doc);
  tokens.forEach((token, index) => {
    let kind = tokenClass[token.type];
    if (token.type === "identifier") {
      const callee = tokens[index + 1]?.text === "(";
      const member = tokens[index - 1]?.text === ".";
      kind = callee
        ? "function"
        : member
          ? "member"
          : roots.has(token.text)
            ? "root"
            : "invalid";
    }
    if (!kind) return;
    builder.add(
      token.from,
      token.to,
      Decoration.mark({
        class: `ui-condition-editor__token ui-condition-editor__token--${kind}`,
      }),
    );
  });
  return builder.finish();
}

export interface ConditionExtensionConfig extends ConditionLanguageOptions {
  scope?: readonly ConditionScopeNode[] | undefined;
}

export interface ConditionExtension {
  extension: Extension;
  /** Replaces the host-owned diagnostics shown beside the local ones. */
  setHostDiagnostics: (diagnostics: readonly ConditionDiagnostic[]) => void;
  /** The mounted editor view, or null before mount and after teardown. */
  view: () => EditorView | null;
}

/**
 * CodeMirror extension for the condition language: token highlighting,
 * conservative diagnostics, scope completion and hover.
 * Static for one scope; rebuild it to change scope or roots.
 */
export function createConditionExtension(
  config: ConditionExtensionConfig = {},
): ConditionExtension {
  const { scope } = config;
  const languageOptions: ConditionLanguageOptions = {
    ...(config.roots ? { roots: config.roots } : {}),
    ...(config.functions ? { functions: config.functions } : {}),
  };
  const roots = new Set(config.roots ?? ["event", "vault", "run", "steps"]);

  const highlighter = ViewPlugin.fromClass(
    class {
      decorations: DecorationSet;
      constructor(view: EditorView) {
        this.decorations = highlight(view.state.doc.toString(), roots);
      }
      update(update: ViewUpdate) {
        if (update.docChanged) {
          this.decorations = highlight(update.state.doc.toString(), roots);
        }
      }
    },
    { decorations: (plugin) => plugin.decorations },
  );

  const toCm = (d: ConditionDiagnostic, size: number): CmDiagnostic => ({
    from: Math.min(d.from, size),
    to: Math.min(Math.max(d.to, d.from + 1), size),
    severity: d.severity,
    message: d.message,
  });

  const lint = linter(
    (view) => {
      const size = view.state.doc.length;
      const source = view.state.doc.toString();
      return [
        ...diagnoseCondition(source, languageOptions),
        ...view.state.field(hostDiagnostics),
      ]
        .filter((d) => size > 0)
        .map((d) => toCm(d, size));
    },
    { delay: 0 },
  );

  const complete = (context: CompletionContext) => {
    const result = conditionCompletions(
      context.state.doc.toString(),
      context.pos,
      scope,
      { ...languageOptions, explicit: context.explicit },
    );
    if (!result) return null;
    return {
      from: result.from,
      options: result.options.map(
        (o): Completion => ({
          label: o.label,
          type: o.type,
          ...(o.detail ? { detail: o.detail } : {}),
          ...(o.info ? { info: o.info } : {}),
          ...(o.apply ? { apply: o.apply } : {}),
          boost: boosts[o.type],
        }),
      ),
      validFor: /^[A-Za-z0-9_]*$/,
    };
  };

  const hover = hoverTooltip((view, pos) => {
    const hit = describeAt(view.state.doc.toString(), pos, scope);
    if (!hit) return null;
    return {
      pos: hit.from,
      end: hit.to,
      above: true,
      create() {
        const dom = document.createElement("div");
        dom.className = "ui-condition-editor__hover";
        dom.dataset.uiComponent = "condition-editor";
        dom.dataset.uiPart = "hover";
        const title = document.createElement("strong");
        title.textContent = hit.path;
        dom.append(title);
        if (hit.node.type) {
          const type = document.createElement("span");
          type.textContent = ` ${hit.node.type}`;
          dom.append(type);
        }
        if (hit.node.description) {
          const description = document.createElement("p");
          description.textContent = hit.node.description;
          dom.append(description);
        }
        return { dom };
      },
    };
  });

  let mounted: EditorView | null = null;
  const capture = ViewPlugin.define((view) => {
    mounted = view;
    return {
      destroy() {
        if (mounted === view) mounted = null;
      },
    };
  });

  const compartment = new Compartment();
  return {
    view: () => mounted,
    extension: compartment.of([
      capture,
      hostDiagnostics,
      highlighter,
      lint,
      hover,
      autocompletion({
        override: [complete],
        icons: false,
        activateOnTyping: true,
        activateOnTypingDelay: 0,
        interactionDelay: 0,
      }),
    ]),
    setHostDiagnostics(diagnostics) {
      const view = mounted;
      if (!view) return;
      view.dispatch({ effects: setHostDiagnostics.of(diagnostics) });
      forceLinting(view);
    },
  };
}
