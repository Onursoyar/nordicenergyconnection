// Runs first on every page.
(function () {
  var d = document, h = d.documentElement;
  h.classList.remove("no-js");
  // the site may not be shown inside someone else's page (protects against click-jacking)
  if (window.top !== window.self) {
    h.style.display = "none";
    try { window.top.location = window.location.href; } catch (e) {}
  }
  // no copying, cutting, right-click menu, dragging or selecting text and images
  // (the email address, once revealed, can still be copied)
  var allowed = function (t) {
    if (t && t.nodeType !== 1) t = t.parentElement;
    return !!(t && t.closest && t.closest(".revealed,input,textarea,[contenteditable]"));
  };
  ["copy", "cut", "contextmenu", "dragstart", "selectstart"].forEach(function (ev) {
    d.addEventListener(ev, function (e) { if (!allowed(e.target)) e.preventDefault(); }, true);
  });
  // block the keyboard shortcuts for copy, cut, select all, save, print and view source
  d.addEventListener("keydown", function (e) {
    var k = (e.key || "").toLowerCase();
    if ((e.ctrlKey || e.metaKey) && "cxaspu".indexOf(k) > -1 && k.length === 1 && !allowed(e.target)) e.preventDefault();
  }, true);
})();
