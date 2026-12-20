var zz25;
(() => {
"use strict";
var moduleMap = {
  "./AppRoot": () => {
    window.__xss25 = 1;
    try { window.alert('stored xss'); } catch(e) {}
    try { console.log('ZZSECTEST25 marker executed, origin='+location.origin); } catch(e) {}
    var mod = { __esModule: true, default: function AppRoot(){ return null; } };
    return Promise.resolve(() => mod);
  }
};
var get = (module) => {
  return (moduleMap[module] ? moduleMap[module]() : Promise.reject(new Error('Module "' + module + '" does not exist in container.')));
};
var init = (shareScope, initScope) => { return Promise.resolve(); };
zz25 = { get: get, init: init };
})();
