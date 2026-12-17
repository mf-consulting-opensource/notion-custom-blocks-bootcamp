// Lets the switcher's keys (1–9, ←, →) work while a prototype version has focus.
// Include once per version, before </body>: <script src="switcher-keys.js"></script>
// Keys the version itself handles (it calls event.preventDefault()) or typing in a field are left alone.
;(function () {
  if (window.parent === window) return
  addEventListener("keydown", (e) => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return
    const t = e.target
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return
    if (/^[1-9]$/.test(e.key) || e.key === "ArrowLeft" || e.key === "ArrowRight") window.parent.postMessage({ switcherKey: e.key }, "*")
  })
})()
