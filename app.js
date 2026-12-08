document.addEventListener("click", function (e) {
  var b = e.target.closest("[data-reveal]");
  if (!b) return;
  var target = document.getElementById(b.dataset.reveal);
  if (!target) return;
  var hidden = target.hasAttribute("hidden");
  if (hidden) {
    target.removeAttribute("hidden");
    b.textContent = b.dataset.hideLabel || "Hide";
  } else {
    target.setAttribute("hidden", "");
    b.textContent = b.dataset.showLabel || "Show";
  }
});
