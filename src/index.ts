import {
  JupyterFrontEnd,
  JupyterFrontEndPlugin
} from '@jupyterlab/application';
import { IThemeManager } from '@jupyterlab/apputils';

let promptObserver: MutationObserver | null = null;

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
  if (promptObserver) {
    return;
  }

  const scan = (root: ParentNode) => {
    root.querySelectorAll<HTMLElement>('.jp-CodeCell .jp-InputPrompt').forEach(updatePromptState);
  };

  scan(document);

  promptObserver = new MutationObserver(mutations => {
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

  promptObserver.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true
  });
}

function detachPromptObserver(): void {
  if (promptObserver) {
    promptObserver.disconnect();
    promptObserver = null;
  }
  document
    .querySelectorAll<HTMLElement>('.jp-CodeCell .jp-InputPrompt[data-nimbus-state]')
    .forEach(el => el.removeAttribute('data-nimbus-state'));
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
      load: () => {
        attachPromptObserver();
        return manager.loadCSS(style);
      },
      unload: () => {
        detachPromptObserver();
        return Promise.resolve(undefined);
      }
    });
  }
};

export default plugin;
