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

  // These two buttons are built once by the shared script, so visitors get the
  // same reading controls on every page without five copies of the markup.
  const tools = document.createElement("div");
  tools.className = "page-tools";
  const textButton = document.createElement("button");
  textButton.type = "button";
  textButton.className = "page-tool text-size-toggle";
  const topButton = document.createElement("button");
  topButton.type = "button";
  topButton.className = "page-tool back-to-top";
  topButton.textContent = "↑ Top";
  topButton.setAttribute("aria-label", "Back to top");
  topButton.hidden = true;
  tools.append(textButton, topButton);
  document.body.append(tools);

  // Persisting the larger-text choice keeps it in effect when a visitor follows
  // the navigation to another page. Storage can be unavailable in some browsers,
  // so the site still works when reading or writing that preference fails.
  let largeText = false;
  try { largeText = localStorage.getItem("ironside-large-text") === "yes"; }
  catch (_) { /* A blocked storage setting should not block the reading control. */ }
  function setTextSize(large) {
    largeText = large;
    document.documentElement.classList.toggle("large-text", large);
    textButton.textContent = large ? "A−" : "A+";
    textButton.setAttribute("aria-label", large ? "Use standard text size" : "Increase text size");
    textButton.setAttribute("aria-pressed", String(large));
    try { localStorage.setItem("ironside-large-text", large ? "yes" : "no"); }
    catch (_) { /* The current page can still change size without storage. */ }
  }
  setTextSize(largeText);
  textButton.addEventListener("click", function () { setTextSize(!largeText); });

  // A thin reading-progress line and a back-to-top button answer two practical
  // questions on long pages: how far am I, and how do I return to navigation?
  const progress = document.createElement("div");
  progress.className = "scroll-progress";
  progress.setAttribute("aria-hidden", "true");
  document.body.append(progress);
  let queued = false;
  function updateScroll() {
    queued = false;
    const available = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const fraction = available ? Math.min(1, window.scrollY / available) : 0;
    progress.style.width = (fraction * 100) + "%";
    topButton.hidden = window.scrollY < 500;
  }
  function queueScrollUpdate() {
    if (queued) return;
    queued = true;
    window.requestAnimationFrame(updateScroll);
  }
  window.addEventListener("scroll", queueScrollUpdate, { passive: true });
  window.addEventListener("resize", queueScrollUpdate);
  queueScrollUpdate();
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  topButton.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "auto" : "smooth" });
  });

  // Sections gain a short entrance only after they enter the viewport. Content
  // remains visible if JavaScript or the observer is unavailable, and reduced-
  // motion visitors get no entrance animation at all.
  if ("IntersectionObserver" in window && !reducedMotion.matches) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08 });
    document.querySelectorAll("main .hero, main .page-hero, main .section-shell, main .features, main .studio, main .mission, main .cta-band")
      .forEach(function (section) { observer.observe(section); });
  }
})();
