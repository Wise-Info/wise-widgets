import '@wise-widgets/styles';
import type { WiButton } from '@wise-widgets';
import './guides/colors';

// Ensure the component is registered
import '@wise-widgets';

const app = document.querySelector<HTMLDivElement>('#app');

if (app) {
  app.innerHTML = `
    <div style="padding: 20px; font-family: sans-serif; background: #f0f2f5; min-height: 100vh;">
      <section style="margin-bottom: 40px;">
        <color-guide></color-guide>
      </section>

      <section style="background: white; padding: 24px; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
        <h1>WiButton Demo</h1>

        <div style="display: flex; flex-direction: column; gap: 10px;">
          <div style="width: 100px; height: 100px; background-color: var(--color-major);"></div>
          <div style="width: 100px; height: 100px; background-color: color-mix(in oklch, var(--color-major) 90%, var(--color-black));"></div>
          <div style="width: 100px; height: 100px; background-color: var(--color-major-20);"></div>

        </div>

        <section style="margin-bottom: 20px;">
          <h2>Basic Usage</h2>
          <wi-button label="Click Me"></wi-button>
        </section>

        <section style="margin-bottom: 20px;">
          <h2>With Events</h2>
          <wi-button label="Click for Alert" onclick="alert('Button Clicked!')"></wi-button>
          <wi-button label="Log to Console" id="console-btn"></wi-button>
        </section>

        <section>
          <h2>Dynamic Label</h2>
          <wi-button label="Initial Label" id="dynamic-btn"></wi-button>
        </section>
      </section>
    </div>
  `;

  // Add event listener to the console button
  const consoleBtn = app.querySelector('#console-btn');
  if (consoleBtn) {
    consoleBtn.addEventListener('click', () => {
      console.debug(
        `Console button clicked at ${new Date().toLocaleTimeString()}`,
      );
    });
  }

  // Dynamic label demo
  const dynamicBtn = app.querySelector<WiButton>('#dynamic-btn');
  if (dynamicBtn) {
    let count = 0;
    dynamicBtn.addEventListener('click', () => {
      count++;
      dynamicBtn.label = `Clicked ${count} times`;
    });
  }
}
