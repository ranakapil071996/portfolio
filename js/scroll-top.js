(function () {
  "use strict";

  var SHOW_AFTER = 400;
  var button = document.getElementById("back-top");

  if (!button) {
    button = document.createElement("button");
    button.type = "button";
    button.id = "back-top";
    button.className = "scroll-top";
    button.setAttribute("aria-label", "Back to top of page");
    button.textContent = "↑";
    document.body.appendChild(button);
  } else {
    button.classList.add("scroll-top");
  }

  function updateVisibility() {
    button.classList.toggle("is-visible", window.scrollY > SHOW_AFTER);
  }

  button.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  });

  window.addEventListener("scroll", updateVisibility, { passive: true });
  updateVisibility();
})();
