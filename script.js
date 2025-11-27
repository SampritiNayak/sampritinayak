// mobile menu
const burgerBtn = document.getElementById("burgerBtn");
const navMenu = document.getElementById("navMenu");

if (burgerBtn && navMenu) {
  burgerBtn.addEventListener("click", () => {
    navMenu.classList.toggle("show");
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navMenu.classList.remove("show"));
  });
}

// footer year
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// reveal (PPT-style) + curtain
const revealEls = document.querySelectorAll(".reveal");
const curtainSections = document.querySelectorAll(".section-curtain");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const delay = el.getAttribute("data-delay");
          if (delay) el.style.setProperty("--delay", delay);
          el.classList.add("visible");
          revealObserver.unobserve(el);
        }
      });
    },
    { threshold: 0.2 }
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  const curtainObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible-curtain");
          curtainObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.25 }
  );

  curtainSections.forEach((sec) => curtainObserver.observe(sec));
} else {
  revealEls.forEach((el) => el.classList.add("visible"));
  curtainSections.forEach((sec) => sec.classList.add("visible-curtain"));
}

// skill bar animation
const barFills = document.querySelectorAll(".bar-fill");

if ("IntersectionObserver" in window && barFills.length) {
  const barObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          const percent = bar.getAttribute("data-percent") || "0";
          bar.style.width = percent + "%";
          obs.unobserve(bar);
        }
      });
    },
    { threshold: 0.6 }
  );

  barFills.forEach((bar) => barObserver.observe(bar));
} else {
  barFills.forEach((bar) => {
    const percent = bar.getAttribute("data-percent") || "0";
    bar.style.width = percent + "%";
  });
}

// nav active on scroll
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav a");

function handleScroll() {
  const scrollPos = window.scrollY + 120;

  sections.forEach((sec) => {
    const top = sec.offsetTop;
    const height = sec.offsetHeight;
    const id = sec.getAttribute("id");

    if (scrollPos >= top && scrollPos < top + height) {
      navLinks.forEach((link) => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === "#" + id
        );
      });
    }
  });
}

window.addEventListener("scroll", handleScroll);
handleScroll();
// SKILLS text scroll animation (line stays static)
const skillsText = document.getElementById("skillsText");
const skillsSection = document.getElementById("skillsRail");
const othersSection = document.querySelector(".skills-others");

window.addEventListener("scroll", () => {
  
  let railTop = skillsSection.getBoundingClientRect().top;
  let othersTop = othersSection.getBoundingClientRect().top;

  // Move SKILLS text downward while scrolling
  if (railTop < 150 && othersTop > 250) {
    let offset = window.scrollY * 0.15; 
    skillsText.style.transform = `translateY(${offset}px)`;
  }

  // Stop SKILLS text exactly at OTHERS
  if (othersTop <= 250) {
    skillsText.style.transform = `translateY(200px)`;
  }

  // Scroll up → text goes up
  if (railTop >= 150) {
    skillsText.style.transform = `translateY(0px)`;
  }

});
// --- PROJECTS neon heading PPT-style bar reveal ---
const projectHeading = document.querySelector(".bar-heading");

if (projectHeading) {
  const headingObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          projectHeading.classList.add("animate-bars");
          observer.unobserve(projectHeading); // ekbar-i play hobe
        }
      });
    },
    {
      threshold: 0.5, // heading er 50% screen e ashle animation start
    }
  );

  headingObserver.observe(projectHeading);
}
