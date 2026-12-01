document.getElementById("year").textContent = new Date().getFullYear();

const sections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll(".desktop-nav a");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      navigationLinks.forEach((link) => {
        link.removeAttribute("aria-current");
        if (link.getAttribute("href") === `#${entry.target.id}`) {
          link.setAttribute("aria-current", "page");
        }
      });
    });
  },
  { rootMargin: "-40% 0px -55%", threshold: 0 }
);

sections.forEach((section) => observer.observe(section));
