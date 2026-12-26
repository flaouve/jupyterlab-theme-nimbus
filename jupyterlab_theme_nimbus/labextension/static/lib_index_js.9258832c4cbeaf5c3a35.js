"use strict";
(Array.isArray(self["webpackChunkjupyterlab_theme_nimbus"]) ? self["webpackChunkjupyterlab_theme_nimbus"] : (self["webpackChunkjupyterlab_theme_nimbus"] = [])).push([["lib_index_js"],{

/***/ "./lib/index.js"
/*!**********************!*\
  !*** ./lib/index.js ***!
  \**********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _jupyterlab_apputils__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @jupyterlab/apputils */ "webpack/sharing/consume/default/@jupyterlab/apputils");

function updatePromptState(el) {
    const text = (el.textContent ?? '').trim();
    let nextState = null;
    if (text === '[*]:' || text === '[*]') {
        nextState = 'running';
    }
    else if (text === '[ ]:' || text === '[]' || text === '[ ]' || text === '') {
        nextState = 'idle';
    }
    else if (/^\[\d+\]:?$/.test(text)) {
        nextState = 'done';
    }
    if (nextState && el.getAttribute('data-nimbus-state') !== nextState) {
        el.setAttribute('data-nimbus-state', nextState);
    }
}
function attachPromptObserver() {
    const scan = (root) => {
        root.querySelectorAll('.jp-CodeCell .jp-InputPrompt').forEach(updatePromptState);
    };
    scan(document);
    const observer = new MutationObserver(mutations => {
        for (const m of mutations) {
            if (m.type === 'characterData') {
                const parent = m.target.parentElement;
                if (parent?.matches('.jp-CodeCell .jp-InputPrompt')) {
                    updatePromptState(parent);
                }
            }
            else if (m.type === 'childList') {
                const target = m.target;
                if (target instanceof Element) {
                    if (target.matches('.jp-CodeCell .jp-InputPrompt')) {
                        updatePromptState(target);
                    }
                    else {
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
const plugin = {
    id: 'jupyterlab-theme-nimbus:plugin',
    description: 'Rounded, soft card-style dark theme for JupyterLab 4.x with animated execution indicators.',
    autoStart: true,
    requires: [_jupyterlab_apputils__WEBPACK_IMPORTED_MODULE_0__.IThemeManager],
    activate: (_app, manager) => {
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
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (plugin);


/***/ }

}]);
//# sourceMappingURL=lib_index_js.9258832c4cbeaf5c3a35.js.map