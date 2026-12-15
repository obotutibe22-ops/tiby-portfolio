const revealTargets = document.querySelectorAll(".project, .about-copy, .contact h2");

revealTargets.forEach((target) => {
  target.style.opacity = "0";
  target.style.transform = "translateY(22px)";
  target.style.transition = "opacity 700ms ease, transform 700ms cubic-bezier(.2,.7,.2,1)";
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealTargets.forEach((target) => observer.observe(target));
