/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(() => {
var exports = {};
exports.id = "pages/_app";
exports.ids = ["pages/_app"];
exports.modules = {

/***/ "(pages-dir-node)/./lib/storage.js":
/*!************************!*\
  !*** ./lib/storage.js ***!
  \************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   STORAGE_KEYS: () => (/* binding */ STORAGE_KEYS),\n/* harmony export */   initIfEmpty: () => (/* binding */ initIfEmpty),\n/* harmony export */   onChange: () => (/* binding */ onChange),\n/* harmony export */   read: () => (/* binding */ read),\n/* harmony export */   write: () => (/* binding */ write)\n/* harmony export */ });\n// simple localStorage helpers + small event bus via storage event\nconst STORAGE_KEYS = {\n    INGREDIENTS: 'pos:ingredients',\n    MENUS: 'pos:menus',\n    ORDERS: 'pos:orders'\n};\nfunction read(key) {\n    try {\n        const raw = localStorage.getItem(key);\n        return raw ? JSON.parse(raw) : null;\n    } catch (e) {\n        return null;\n    }\n}\nfunction write(key, val) {\n    localStorage.setItem(key, JSON.stringify(val));\n    // localStorage setItem fires storage event only for other windows, so to notify same-tab listeners we dispatch a custom event\n    window.dispatchEvent(new CustomEvent('pos:change', {\n        detail: {\n            key\n        }\n    }));\n}\n// helper to subscribe to changes (storage event + custom)\nfunction onChange(handler) {\n    const wrap = (e)=>{\n        // storage event or custom\n        handler(e);\n    };\n    window.addEventListener('storage', wrap);\n    window.addEventListener('pos:change', wrap);\n    return ()=>{\n        window.removeEventListener('storage', wrap);\n        window.removeEventListener('pos:change', wrap);\n    };\n}\nfunction initIfEmpty() {\n    if (!read(STORAGE_KEYS.INGREDIENTS)) {\n        write(STORAGE_KEYS.INGREDIENTS, [\n            {\n                id: 'ing-1',\n                name: 'Gula',\n                qty: 20\n            },\n            {\n                id: 'ing-2',\n                name: 'Teh',\n                qty: 30\n            },\n            {\n                id: 'ing-3',\n                name: 'Kopi',\n                qty: 10\n            }\n        ]);\n    }\n    if (!read(STORAGE_KEYS.MENUS)) {\n        write(STORAGE_KEYS.MENUS, [\n            {\n                id: 'm-1',\n                name: 'Es Teh',\n                price: 3000,\n                bom: [\n                    {\n                        ingredientId: 'ing-2',\n                        qty: 1\n                    },\n                    {\n                        ingredientId: 'ing-1',\n                        qty: 1\n                    }\n                ]\n            },\n            {\n                id: 'm-2',\n                name: 'Kopi Tubruk',\n                price: 7000,\n                bom: [\n                    {\n                        ingredientId: 'ing-3',\n                        qty: 1\n                    },\n                    {\n                        ingredientId: 'ing-1',\n                        qty: 1\n                    }\n                ]\n            }\n        ]);\n    }\n    if (!read(STORAGE_KEYS.ORDERS)) write(STORAGE_KEYS.ORDERS, []);\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHBhZ2VzLWRpci1ub2RlKS8uL2xpYi9zdG9yYWdlLmpzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7O0FBQUEsa0VBQWtFO0FBQzNELE1BQU1BLGVBQWU7SUFDMUJDLGFBQWE7SUFDYkMsT0FBTztJQUNQQyxRQUFRO0FBQ1YsRUFBQztBQUVNLFNBQVNDLEtBQUtDLEdBQUc7SUFDdEIsSUFBRztRQUFFLE1BQU1DLE1BQU1DLGFBQWFDLE9BQU8sQ0FBQ0g7UUFBTSxPQUFPQyxNQUFNRyxLQUFLQyxLQUFLLENBQUNKLE9BQU87SUFBSyxFQUFDLE9BQU1LLEdBQUU7UUFBQyxPQUFPO0lBQUk7QUFDdkc7QUFDTyxTQUFTQyxNQUFNUCxHQUFHLEVBQUNRLEdBQUc7SUFDM0JOLGFBQWFPLE9BQU8sQ0FBQ1QsS0FBS0ksS0FBS00sU0FBUyxDQUFDRjtJQUN6Qyw4SEFBOEg7SUFDOUhHLE9BQU9DLGFBQWEsQ0FBQyxJQUFJQyxZQUFZLGNBQWE7UUFBQ0MsUUFBTztZQUFDZDtRQUFHO0lBQUM7QUFDakU7QUFFQSwwREFBMEQ7QUFDbkQsU0FBU2UsU0FBU0MsT0FBTztJQUM5QixNQUFNQyxPQUFPLENBQUNYO1FBQ1osMEJBQTBCO1FBQzFCVSxRQUFRVjtJQUNWO0lBQ0FLLE9BQU9PLGdCQUFnQixDQUFDLFdBQVVEO0lBQ2xDTixPQUFPTyxnQkFBZ0IsQ0FBQyxjQUFhRDtJQUNyQyxPQUFPO1FBQU1OLE9BQU9RLG1CQUFtQixDQUFDLFdBQVVGO1FBQU9OLE9BQU9RLG1CQUFtQixDQUFDLGNBQWFGO0lBQU07QUFDekc7QUFFTyxTQUFTRztJQUNkLElBQUcsQ0FBQ3JCLEtBQUtKLGFBQWFDLFdBQVcsR0FBRTtRQUNqQ1csTUFBTVosYUFBYUMsV0FBVyxFQUFDO1lBQzdCO2dCQUFDeUIsSUFBRztnQkFBUUMsTUFBSztnQkFBT0MsS0FBSTtZQUFFO1lBQzlCO2dCQUFDRixJQUFHO2dCQUFRQyxNQUFLO2dCQUFNQyxLQUFJO1lBQUU7WUFDN0I7Z0JBQUNGLElBQUc7Z0JBQVFDLE1BQUs7Z0JBQU9DLEtBQUk7WUFBRTtTQUMvQjtJQUNIO0lBQ0EsSUFBRyxDQUFDeEIsS0FBS0osYUFBYUUsS0FBSyxHQUFFO1FBQzNCVSxNQUFNWixhQUFhRSxLQUFLLEVBQUM7WUFDdkI7Z0JBQUN3QixJQUFHO2dCQUFNQyxNQUFLO2dCQUFTRSxPQUFNO2dCQUFLQyxLQUFJO29CQUFDO3dCQUFDQyxjQUFhO3dCQUFRSCxLQUFJO29CQUFDO29CQUFFO3dCQUFDRyxjQUFhO3dCQUFRSCxLQUFJO29CQUFDO2lCQUFFO1lBQUE7WUFDbEc7Z0JBQUNGLElBQUc7Z0JBQU1DLE1BQUs7Z0JBQWNFLE9BQU07Z0JBQUtDLEtBQUk7b0JBQUM7d0JBQUNDLGNBQWE7d0JBQVFILEtBQUk7b0JBQUM7b0JBQUU7d0JBQUNHLGNBQWE7d0JBQVFILEtBQUk7b0JBQUM7aUJBQUU7WUFBQTtTQUN4RztJQUNIO0lBQ0EsSUFBRyxDQUFDeEIsS0FBS0osYUFBYUcsTUFBTSxHQUFHUyxNQUFNWixhQUFhRyxNQUFNLEVBQUMsRUFBRTtBQUM3RCIsInNvdXJjZXMiOlsiL1VzZXJzL2FkZGluL2RldmVsb3BtZW50L25leHRqcy9uZXh0anMtcG9zLWJvbS9saWIvc3RvcmFnZS5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBzaW1wbGUgbG9jYWxTdG9yYWdlIGhlbHBlcnMgKyBzbWFsbCBldmVudCBidXMgdmlhIHN0b3JhZ2UgZXZlbnRcbmV4cG9ydCBjb25zdCBTVE9SQUdFX0tFWVMgPSB7XG4gIElOR1JFRElFTlRTOiAncG9zOmluZ3JlZGllbnRzJyxcbiAgTUVOVVM6ICdwb3M6bWVudXMnLFxuICBPUkRFUlM6ICdwb3M6b3JkZXJzJ1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcmVhZChrZXkpe1xuICB0cnl7IGNvbnN0IHJhdyA9IGxvY2FsU3RvcmFnZS5nZXRJdGVtKGtleSk7IHJldHVybiByYXcgPyBKU09OLnBhcnNlKHJhdykgOiBudWxsIH1jYXRjaChlKXtyZXR1cm4gbnVsbH1cbn1cbmV4cG9ydCBmdW5jdGlvbiB3cml0ZShrZXksdmFsKXtcbiAgbG9jYWxTdG9yYWdlLnNldEl0ZW0oa2V5LCBKU09OLnN0cmluZ2lmeSh2YWwpKVxuICAvLyBsb2NhbFN0b3JhZ2Ugc2V0SXRlbSBmaXJlcyBzdG9yYWdlIGV2ZW50IG9ubHkgZm9yIG90aGVyIHdpbmRvd3MsIHNvIHRvIG5vdGlmeSBzYW1lLXRhYiBsaXN0ZW5lcnMgd2UgZGlzcGF0Y2ggYSBjdXN0b20gZXZlbnRcbiAgd2luZG93LmRpc3BhdGNoRXZlbnQobmV3IEN1c3RvbUV2ZW50KCdwb3M6Y2hhbmdlJyx7ZGV0YWlsOntrZXl9fSkpXG59XG5cbi8vIGhlbHBlciB0byBzdWJzY3JpYmUgdG8gY2hhbmdlcyAoc3RvcmFnZSBldmVudCArIGN1c3RvbSlcbmV4cG9ydCBmdW5jdGlvbiBvbkNoYW5nZShoYW5kbGVyKXtcbiAgY29uc3Qgd3JhcCA9IChlKT0+e1xuICAgIC8vIHN0b3JhZ2UgZXZlbnQgb3IgY3VzdG9tXG4gICAgaGFuZGxlcihlKVxuICB9XG4gIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdzdG9yYWdlJyx3cmFwKVxuICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigncG9zOmNoYW5nZScsd3JhcClcbiAgcmV0dXJuICgpPT57IHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKCdzdG9yYWdlJyx3cmFwKTsgd2luZG93LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ3BvczpjaGFuZ2UnLHdyYXApIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGluaXRJZkVtcHR5KCl7XG4gIGlmKCFyZWFkKFNUT1JBR0VfS0VZUy5JTkdSRURJRU5UUykpe1xuICAgIHdyaXRlKFNUT1JBR0VfS0VZUy5JTkdSRURJRU5UUyxbXG4gICAgICB7aWQ6J2luZy0xJyxuYW1lOidHdWxhJyxxdHk6MjB9LFxuICAgICAge2lkOidpbmctMicsbmFtZTonVGVoJyxxdHk6MzB9LFxuICAgICAge2lkOidpbmctMycsbmFtZTonS29waScscXR5OjEwfVxuICAgIF0pXG4gIH1cbiAgaWYoIXJlYWQoU1RPUkFHRV9LRVlTLk1FTlVTKSl7XG4gICAgd3JpdGUoU1RPUkFHRV9LRVlTLk1FTlVTLFtcbiAgICAgIHtpZDonbS0xJyxuYW1lOidFcyBUZWgnLHByaWNlOjMwMDAsYm9tOlt7aW5ncmVkaWVudElkOidpbmctMicscXR5OjF9LHtpbmdyZWRpZW50SWQ6J2luZy0xJyxxdHk6MX1dfSxcbiAgICAgIHtpZDonbS0yJyxuYW1lOidLb3BpIFR1YnJ1aycscHJpY2U6NzAwMCxib206W3tpbmdyZWRpZW50SWQ6J2luZy0zJyxxdHk6MX0se2luZ3JlZGllbnRJZDonaW5nLTEnLHF0eToxfV19XG4gICAgXSlcbiAgfVxuICBpZighcmVhZChTVE9SQUdFX0tFWVMuT1JERVJTKSkgd3JpdGUoU1RPUkFHRV9LRVlTLk9SREVSUyxbXSlcbn0iXSwibmFtZXMiOlsiU1RPUkFHRV9LRVlTIiwiSU5HUkVESUVOVFMiLCJNRU5VUyIsIk9SREVSUyIsInJlYWQiLCJrZXkiLCJyYXciLCJsb2NhbFN0b3JhZ2UiLCJnZXRJdGVtIiwiSlNPTiIsInBhcnNlIiwiZSIsIndyaXRlIiwidmFsIiwic2V0SXRlbSIsInN0cmluZ2lmeSIsIndpbmRvdyIsImRpc3BhdGNoRXZlbnQiLCJDdXN0b21FdmVudCIsImRldGFpbCIsIm9uQ2hhbmdlIiwiaGFuZGxlciIsIndyYXAiLCJhZGRFdmVudExpc3RlbmVyIiwicmVtb3ZlRXZlbnRMaXN0ZW5lciIsImluaXRJZkVtcHR5IiwiaWQiLCJuYW1lIiwicXR5IiwicHJpY2UiLCJib20iLCJpbmdyZWRpZW50SWQiXSwiaWdub3JlTGlzdCI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///(pages-dir-node)/./lib/storage.js\n");

/***/ }),

/***/ "(pages-dir-node)/./pages/_app.js":
/*!***********************!*\
  !*** ./pages/_app.js ***!
  \***********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ App)\n/* harmony export */ });\n/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-dev-runtime */ \"react/jsx-dev-runtime\");\n/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _styles_globals_css__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../styles/globals.css */ \"(pages-dir-node)/./styles/globals.css\");\n/* harmony import */ var _styles_globals_css__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_styles_globals_css__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react */ \"react\");\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _lib_storage__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../lib/storage */ \"(pages-dir-node)/./lib/storage.js\");\n\n\n\n\nfunction App({ Component, pageProps }) {\n    (0,react__WEBPACK_IMPORTED_MODULE_2__.useEffect)({\n        \"App.useEffect\": ()=>{\n            (0,_lib_storage__WEBPACK_IMPORTED_MODULE_3__.initIfEmpty)();\n        }\n    }[\"App.useEffect\"], []);\n    return /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(Component, {\n        ...pageProps\n    }, void 0, false, {\n        fileName: \"/Users/addin/development/nextjs/nextjs-pos-bom/pages/_app.js\",\n        lineNumber: 9,\n        columnNumber: 10\n    }, this);\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHBhZ2VzLWRpci1ub2RlKS8uL3BhZ2VzL19hcHAuanMiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7O0FBQThCO0FBQ0c7QUFDVztBQUU3QixTQUFTRSxJQUFJLEVBQUVDLFNBQVMsRUFBRUMsU0FBUyxFQUFFO0lBQ2xESixnREFBU0E7eUJBQUM7WUFDUkMseURBQVdBO1FBQ2I7d0JBQUcsRUFBRTtJQUNMLHFCQUFPLDhEQUFDRTtRQUFXLEdBQUdDLFNBQVM7Ozs7OztBQUNqQyIsInNvdXJjZXMiOlsiL1VzZXJzL2FkZGluL2RldmVsb3BtZW50L25leHRqcy9uZXh0anMtcG9zLWJvbS9wYWdlcy9fYXBwLmpzIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCAnLi4vc3R5bGVzL2dsb2JhbHMuY3NzJ1xuaW1wb3J0IHsgdXNlRWZmZWN0IH0gZnJvbSAncmVhY3QnXG5pbXBvcnQgeyBpbml0SWZFbXB0eSB9IGZyb20gJy4uL2xpYi9zdG9yYWdlJ1xuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBBcHAoeyBDb21wb25lbnQsIHBhZ2VQcm9wcyB9KSB7XG4gIHVzZUVmZmVjdCgoKSA9PiB7XG4gICAgaW5pdElmRW1wdHkoKVxuICB9LCBbXSlcbiAgcmV0dXJuIDxDb21wb25lbnQgey4uLnBhZ2VQcm9wc30gLz5cbn1cbiJdLCJuYW1lcyI6WyJ1c2VFZmZlY3QiLCJpbml0SWZFbXB0eSIsIkFwcCIsIkNvbXBvbmVudCIsInBhZ2VQcm9wcyJdLCJpZ25vcmVMaXN0IjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///(pages-dir-node)/./pages/_app.js\n");

/***/ }),

/***/ "(pages-dir-node)/./styles/globals.css":
/*!****************************!*\
  !*** ./styles/globals.css ***!
  \****************************/
/***/ (() => {



/***/ }),

/***/ "react":
/*!************************!*\
  !*** external "react" ***!
  \************************/
/***/ ((module) => {

"use strict";
module.exports = require("react");

/***/ }),

/***/ "react/jsx-dev-runtime":
/*!****************************************!*\
  !*** external "react/jsx-dev-runtime" ***!
  \****************************************/
/***/ ((module) => {

"use strict";
module.exports = require("react/jsx-dev-runtime");

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../webpack-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = (__webpack_exec__("(pages-dir-node)/./pages/_app.js"));
module.exports = __webpack_exports__;

})();