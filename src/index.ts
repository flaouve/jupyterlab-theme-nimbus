import {
  JupyterFrontEnd,
  JupyterFrontEndPlugin
} from '@jupyterlab/application';
import { IThemeManager } from '@jupyterlab/apputils';

function updatePromptState(el: HTMLElement): void {
  const text = (el.textContent ?? '').trim();
  let nextState: 'idle' | 'running' | 'done' | null = null;

  if (text === '[*]:' || text === '[*]') {
    nextState = 'running';
  } else if (text === '[ ]:' || text === '[]' || text === '[ ]' || text === '') {
    nextState = 'idle';
  } else if (/^\[\d+\]:?$/.test(text)) {
    nextState = 'done';
  }

  if (nextState && el.getAttribute('data-nimbus-state') !== nextState) {
    el.setAttribute('data-nimbus-state', nextState);
  }
}

function attachPromptObserver(): void {
  const scan = (root: ParentNode) => {
    root.querySelectorAll<HTMLElement>('.jp-CodeCell .jp-InputPrompt').forEach(updatePromptState);
  };

  scan(document);

  const observer = new MutationObserver(mutations => {
    for (const m of mutations) {
      if (m.type === 'characterData') {
        const parent = m.target.parentElement;
        if (parent?.matches('.jp-CodeCell .jp-InputPrompt')) {
          updatePromptState(parent);
        }
      } else if (m.type === 'childList') {
        const target = m.target;
        if (target instanceof Element) {
          if (target.matches('.jp-CodeCell .jp-InputPrompt')) {
            updatePromptState(target as HTMLElement);
          } else {
            scan(target);
          }
        }
      }
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true
  });
}

const plugin: JupyterFrontEndPlugin<void> = {
  id: 'jupyterlab-theme-nimbus:plugin',
  description: 'Rounded, soft card-style dark theme for JupyterLab 4.x with animated execution indicators.',
  autoStart: true,
  requires: [IThemeManager],
  activate: (_app: JupyterFrontEnd, manager: IThemeManager) => {
    const style = 'jupyterlab-theme-nimbus/index.css';

    manager.register({
      name: 'Nimbus Dark',
      isLight: false,
      themeScrollbars: true,
      load: () => manager.loadCSS(style),
      unload: () => Promise.resolve(undefined)
    });

    attachPromptObserver();
  }
};

export default plugin;
