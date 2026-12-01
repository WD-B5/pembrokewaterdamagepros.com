(function () {
  var btn = document.querySelector(".menu-btn"), nav = document.querySelector(".nav");
  if (!btn || !nav) return;
  function setOpen(o) {
    nav.classList.toggle("open", o);
    btn.setAttribute("aria-expanded", o ? "true" : "false");
    btn.textContent = o ? "Close" : "Menu";
  }
  btn.addEventListener("click", function () { setOpen(!nav.classList.contains("open")); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
})();
