"use strict";
/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
exports.id = "vendor-chunks/next-base64";
exports.ids = ["vendor-chunks/next-base64"];
exports.modules = {

/***/ "(action-browser)/./node_modules/next-base64/dist/next-base64.esm.js":
/*!**********************************************************!*\
  !*** ./node_modules/next-base64/dist/next-base64.esm.js ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   decode: () => (/* binding */ decode$2),\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__),\n/* harmony export */   encode: () => (/* binding */ encode$2)\n/* harmony export */ });\nfunction encode(value) {\n  return btoa(value);\n}\nfunction decode(value) {\n  return atob(value);\n}\n\nvar browser = {\n  __proto__: null,\n  encode: encode,\n  decode: decode\n};\n\nfunction encode$1(value) {\n  return Buffer.from(value, 'utf-8').toString('base64');\n}\nfunction decode$1(value) {\n  return Buffer.from(value, 'base64').toString('utf-8');\n}\n\nvar server = {\n  __proto__: null,\n  encode: encode$1,\n  decode: decode$1\n};\n\nvar nextBase64 = typeof window === 'undefined' ? server : browser;\nvar decode$2 = nextBase64.decode;\nvar encode$2 = nextBase64.encode;\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (nextBase64);\n\n//# sourceMappingURL=next-base64.esm.js.map\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKGFjdGlvbi1icm93c2VyKS8uL25vZGVfbW9kdWxlcy9uZXh0LWJhc2U2NC9kaXN0L25leHQtYmFzZTY0LmVzbS5qcyIsIm1hcHBpbmdzIjoiOzs7Ozs7QUFBQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUEsaUVBQWUsVUFBVSxFQUFDO0FBQ3dCO0FBQ2xEIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vc2l0ZV9wZXNzb2FsLy4vbm9kZV9tb2R1bGVzL25leHQtYmFzZTY0L2Rpc3QvbmV4dC1iYXNlNjQuZXNtLmpzPzM2OTAiXSwic291cmNlc0NvbnRlbnQiOlsiZnVuY3Rpb24gZW5jb2RlKHZhbHVlKSB7XG4gIHJldHVybiBidG9hKHZhbHVlKTtcbn1cbmZ1bmN0aW9uIGRlY29kZSh2YWx1ZSkge1xuICByZXR1cm4gYXRvYih2YWx1ZSk7XG59XG5cbnZhciBicm93c2VyID0ge1xuICBfX3Byb3RvX186IG51bGwsXG4gIGVuY29kZTogZW5jb2RlLFxuICBkZWNvZGU6IGRlY29kZVxufTtcblxuZnVuY3Rpb24gZW5jb2RlJDEodmFsdWUpIHtcbiAgcmV0dXJuIEJ1ZmZlci5mcm9tKHZhbHVlLCAndXRmLTgnKS50b1N0cmluZygnYmFzZTY0Jyk7XG59XG5mdW5jdGlvbiBkZWNvZGUkMSh2YWx1ZSkge1xuICByZXR1cm4gQnVmZmVyLmZyb20odmFsdWUsICdiYXNlNjQnKS50b1N0cmluZygndXRmLTgnKTtcbn1cblxudmFyIHNlcnZlciA9IHtcbiAgX19wcm90b19fOiBudWxsLFxuICBlbmNvZGU6IGVuY29kZSQxLFxuICBkZWNvZGU6IGRlY29kZSQxXG59O1xuXG52YXIgbmV4dEJhc2U2NCA9IHR5cGVvZiB3aW5kb3cgPT09ICd1bmRlZmluZWQnID8gc2VydmVyIDogYnJvd3NlcjtcbnZhciBkZWNvZGUkMiA9IG5leHRCYXNlNjQuZGVjb2RlO1xudmFyIGVuY29kZSQyID0gbmV4dEJhc2U2NC5lbmNvZGU7XG5cbmV4cG9ydCBkZWZhdWx0IG5leHRCYXNlNjQ7XG5leHBvcnQgeyBkZWNvZGUkMiBhcyBkZWNvZGUsIGVuY29kZSQyIGFzIGVuY29kZSB9O1xuLy8jIHNvdXJjZU1hcHBpbmdVUkw9bmV4dC1iYXNlNjQuZXNtLmpzLm1hcFxuIl0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///(action-browser)/./node_modules/next-base64/dist/next-base64.esm.js\n");

/***/ })

};
;