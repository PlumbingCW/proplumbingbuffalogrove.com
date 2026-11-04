(function () {
  var t = document.getElementById("mob-toggle"), d = document.getElementById("mob-drawer"),
    o = document.getElementById("mob-overlay"), c = document.getElementById("drawer-close");
  if (t && d && o) {
    var openMenu = function () {
      d.classList.add("open"); d.removeAttribute("aria-hidden"); o.classList.add("visible");
      t.setAttribute("aria-expanded", "true"); t.setAttribute("aria-label", "Close navigation menu");
      document.documentElement.style.overflow = "hidden";
    };
    var closeMenu = function () {
      d.classList.remove("open"); d.setAttribute("aria-hidden", "true"); o.classList.remove("visible");
      t.setAttribute("aria-expanded", "false"); t.setAttribute("aria-label", "Open navigation menu");
      document.documentElement.style.overflow = "";
    };
    t.addEventListener("click", function () { t.getAttribute("aria-expanded") === "true" ? closeMenu() : openMenu(); });
    if (c) c.addEventListener("click", closeMenu);
    o.addEventListener("click", closeMenu);
    d.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", closeMenu); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });
    window.addEventListener("resize", function () { if (window.innerWidth > 768) closeMenu(); });
  }
  document.querySelectorAll(".mob-group-btn").forEach(function (b) {
    b.addEventListener("click", function () {
      var sub = document.getElementById(b.getAttribute("aria-controls"));
      var open = b.getAttribute("aria-expanded") === "true";
      b.setAttribute("aria-expanded", open ? "false" : "true");
      if (sub) sub.classList.toggle("open", !open);
    });
  });
  document.querySelectorAll(".faq-q").forEach(function (q) {
    q.addEventListener("click", function () {
      var item = q.parentNode;
      var isOpen = item.classList.toggle("open");
      q.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  });
  var fl = document.querySelector(".float-call"), ft = document.querySelector("footer.site-footer");
  if (fl && ft && "IntersectionObserver" in window) {
    new IntersectionObserver(function (es) {
      es.forEach(function (e) { fl.classList.toggle("hide", e.isIntersecting); });
    }).observe(ft);
  }
})();
