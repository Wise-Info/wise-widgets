import { html, LitElement, unsafeCSS } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import '#components/wi-code';
import qwenData from '../../pages/agent-eval/qwen3.8-flash.json';
import deepseekData from '../../pages/agent-eval/deepseek-v4.1-flash.json';
import agentEvalStyles from './agent-eval-view.scss?inline';

interface Node {
  type: string;
  props?: Record<string, unknown>;
  text?: string;
  children?: Node[];
}

interface ModelData {
  surfaces: Record<string, Node>;
  friction: string[];
}

type ModelKey = 'qwen' | 'deepseek';
type SurfaceKey = 'account-settings' | 'editor-toolbar' | 'newsletter';

const MODELS = {
  qwen: { label: 'Qwen 3.8-Flash', data: qwenData as ModelData },
  deepseek: { label: 'DeepSeek v4.1-Flash', data: deepseekData as ModelData },
};

const SURFACES: SurfaceKey[] = ['account-settings', 'editor-toolbar', 'newsletter'];

/**
 * Foundations → agent usage eval.
 *
 * Visualizes an experiment: two cheap LLMs built three UIs as JSON using only
 * the component catalog. Both produced 0 schema violations, but reported
 * semantic friction points documented below each UI.
 *
 * Light DOM (see docs-src/README.md): the rendered components are real wi-*
 * elements, and library token rules must apply at the document level.
 */
@customElement('agent-eval-view')
export class AgentEvalView extends LitElement {
  @state() private activeModel: ModelKey = 'qwen';
  @state() private activeSurface: SurfaceKey = 'account-settings';

  override createRenderRoot(): HTMLElement {
    return this;
  }

  private _renderNode(node: Node): HTMLElement {
    // Only allow wi-* components
    if (!node.type.startsWith('wi-')) {
      const errorBox = document.createElement('div');
      errorBox.style.cssText = `
        background: #fee;
        border: 2px solid #f00;
        color: #f00;
        padding: 8px;
        border-radius: 4px;
        font-size: 12px;
        font-weight: bold;
      `;
      errorBox.textContent = `unknown component: ${node.type}`;
      return errorBox;
    }

    const el = document.createElement(node.type);

    // Assign props as JS properties
    if (node.props) {
      for (const [key, value] of Object.entries(node.props)) {
        try {
          (el as unknown as Record<string, unknown>)[key] = value;
        } catch (e) {
          console.error(`Failed to set ${node.type}.${key}:`, e);
        }
      }
    }

    // Append text content
    if (node.text) {
      el.appendChild(document.createTextNode(node.text));
    }

    // Render children recursively
    if (node.children) {
      for (const child of node.children) {
        el.appendChild(this._renderNode(child));
      }
    }

    return el;
  }

  private _renderDemo() {
    const modelData = MODELS[this.activeModel].data;
    const surfaceNode = modelData.surfaces[this.activeSurface];

    if (!surfaceNode) {
      return html`<div style="color: red;">Surface not found</div>`;
    }

    // Create a container in light DOM that will hold the rendered component
    return html`
      <div class="agent-eval__demo-container" id="demo-box"></div>
    `;
  }

  private _renderJson() {
    const modelData = MODELS[this.activeModel].data;
    const surfaceNode = modelData.surfaces[this.activeSurface];
    return JSON.stringify(surfaceNode, null, 2);
  }

  private _renderFriction() {
    const modelData = MODELS[this.activeModel].data;
    return html`
      <ol class="agent-eval__friction-list">
        ${modelData.friction.map((point) => html`<li>${point}</li>`)}
      </ol>
    `;
  }

  private _switchModel(model: ModelKey) {
    this.activeModel = model;
  }

  private _switchSurface(surface: SurfaceKey) {
    this.activeSurface = surface;
  }

  override updated(changedProperties: Map<PropertyKey, unknown>) {
    // Re-render the demo when model or surface changes
    if (changedProperties.has('activeModel') || changedProperties.has('activeSurface')) {
      const demoBox = this.querySelector<HTMLElement>('#demo-box');
      if (demoBox) {
        // Clear existing children
        demoBox.innerHTML = '';

        const modelData = MODELS[this.activeModel].data;
        const surfaceNode = modelData.surfaces[this.activeSurface];

        if (surfaceNode) {
          const renderedNode = this._renderNode(surfaceNode);
          demoBox.appendChild(renderedNode);
        }
      }
    }
  }

  render() {
    return html`
      <style>
        ${unsafeCSS(agentEvalStyles)}
      </style>

      <div class="agent-eval">
        <p class="agent-eval__intro">
          Both models produced 0 schema violations (238 props checked with spec.resolve()), but reported the friction points below — semantic guessing, not syntax, is the remaining problem.
        </p>

        <div class="agent-eval__controls">
          <div class="agent-eval__model-switcher" role="group" aria-label="Model">
            ${Object.entries(MODELS).map(
              ([key, model]) => html`
                <button
                  type="button"
                  class="agent-eval__btn ${key === this.activeModel ? 'is-active' : ''}"
                  aria-pressed="${key === this.activeModel}"
                  @click="${() => this._switchModel(key as ModelKey)}"
                >
                  ${model.label}
                </button>
              `,
            )}
          </div>

          <div class="agent-eval__surface-switcher" role="tablist" aria-label="Surface">
            ${SURFACES.map(
              (surface) => html`
                <button
                  type="button"
                  role="tab"
                  class="agent-eval__tab ${surface === this.activeSurface ? 'is-active' : ''}"
                  aria-selected="${surface === this.activeSurface}"
                  @click="${() => this._switchSurface(surface)}"
                >
                  ${surface.replace(/-/g, ' ')}
                </button>
              `,
            )}
          </div>
        </div>

        <div class="agent-eval__layout">
          <div class="agent-eval__demo-section">
            <h3>Rendered UI</h3>
            ${this._renderDemo()}
          </div>

          <div class="agent-eval__code-section">
            <h3>JSON</h3>
            <wi-code
              class="agent-eval__json"
              language="json"
              max-height="400px"
              aria-label="Generated UI JSON"
              .code=${this._renderJson()}
            ></wi-code>
          </div>
        </div>

        <div class="agent-eval__friction-section">
          <h3>Friction points reported by ${MODELS[this.activeModel].label}</h3>
          ${this._renderFriction()}
        </div>
      </div>
    `;
  }
}

export default AgentEvalView;
