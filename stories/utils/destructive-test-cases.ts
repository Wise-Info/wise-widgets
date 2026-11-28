import { html, type TemplateResult } from 'lit';

export interface DestructiveTestCase {
  name: string;
  description: string;
  render: () => TemplateResult;
}

export function renderDestructiveTestCases(
  cases: DestructiveTestCase[],
  description?: string,
): TemplateResult {
  return html`
    <div style="color: var(--color-text, inherit)">
      <h2 style="margin: 0 0 8px; font-size: 1.25rem; font-weight: 600;">
        🔥 Destructive Testing
      </h2>
      ${description
        ? html`<p style="margin: 0 0 16px; color: var(--color-text-weak, #666); font-size: 0.875rem;">${description}</p>`
        : ''}
      <div
        style="
          display: grid;
          gap: 12px;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          margin-top: 8px;
        ">
        ${cases.map(
          (c) => html`
            <div
              style="
                padding: 12px;
                border: 1px solid var(--color-border, #ddd);
                border-radius: 6px;
              ">
              <h4 style="margin: 0 0 4px; font-size: 0.875rem; font-weight: 600;">${c.name}</h4>
              <p style="margin: 0 0 8px; font-size: 0.75rem; color: var(--color-text-weak, #888);">
                ${c.description}
              </p>
              <div
                style="
                  display: flex;
                  min-height: 40px;
                  padding: 8px;
                  border: 1px dashed var(--color-gray-80, #bbb);
                  border-radius: 4px;
                  justify-content: center;
                  align-items: center;
                ">
                ${c.render()}
              </div>
            </div>
          `,
        )}
      </div>
    </div>
  `;
}
