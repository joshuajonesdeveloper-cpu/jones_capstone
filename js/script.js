// This shared script controls the mobile navigation on all five pages.
// The wrapper keeps its variables local, so they do not interfere with other scripts.
(function () {
  "use strict";
  // These references find the real menu button and navigation. If either is absent,
  // there is nothing to wire up, so returning avoids errors on unrelated pages.
  const button = document.querySelector(".menu-toggle");
  const navigation = document.getElementById("primary-nav");
  if (!button || !navigation) return;

  // setOpen keeps the visual drawer and accessibility state in agreement.
  // The body class shows the menu in CSS; aria-expanded announces its current state.
  function setOpen(open) {
    document.body.classList.toggle("menu-open", open);
    button.setAttribute("aria-expanded", String(open));
    button.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  // Tapping the button reverses the current state, so one control opens and closes it.
  button.addEventListener("click", function () {
    setOpen(button.getAttribute("aria-expanded") !== "true");
  });
  // Choosing a destination closes the drawer before navigation; this also works for
  // an in-page link, where loading a new document would not reset the menu for us.
  navigation.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () { setOpen(false); });
  });
  // Escape gives keyboard users a predictable close action and returns focus to
  // the toggle only if the drawer was open, instead of stealing focus on the page.
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && button.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      button.focus();
    }
  });
})();
