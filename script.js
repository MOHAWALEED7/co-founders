const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

const header = document.getElementById("main-header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.style.backgroundColor = "#0d0d0d";
    header.style.boxShadow = "0 4px 12px rgba(0,0,0,0.3)";
  } else {
    header.style.backgroundColor = "#111311";
    header.style.boxShadow = "0 2px 8px rgba(0,0,0,0.1)";
  }
});

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("#nav-list a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  },
  { threshold: 0.1 }
);

sections.forEach(section => {
  section.style.opacity = "0";
  section.style.transform = "translateY(40px)";
  section.style.transition = "all 0.6s ease";
  observer.observe(section);
});


const form = document.querySelector("form");

if (form) {
  form.addEventListener("submit", e => {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();

    if (name.length < 3) {
      alert("يرجى إدخال اسم صحيح");
      e.preventDefault();
    }

    if (!email.includes("@")) {
      alert("يرجى إدخال بريد إلكتروني صحيح");
      e.preventDefault();
    }
  });
}



let lastScroll = 0;
Window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset;

  if (currentScroll > lastScroll && currentScroll > 120) {
    Header.style.transform = "translateY(-100%)";
} 
  else {
    Header.style.transform = "translateY(0)";
}

  lastScroll = currentScroll;
});



Window.addEventListener("load", () => {
  const hero = document.getElementById("hero");
  Hero.style.opacity = "0";
  Hero.style.transform = "scale(0.95)";

  setTimeout(() => {
    hero.style.transition = "all 0.8s ease";
    hero.style.opacity = "1";
    hero.style.transform = "scale(1)";
  }, 200);
});
const counters = document.querySelectorAll(".counter");

Counters.forEach(counter => {
  const update = () => {
    const target = +counter.dataset.target;
    const current = +counter.innerText;
    const increment = target / 80;

    if (current < target) {
      Counter.innerText = Math.ceil(current + increment);
      setTimeout(update, 30);
    }else {
      Counter.innerText = target;
    }
  };
  Update();
});


Document.addEventListener("mousemove", e => {
  Document.documentElement.style.setProperty(
    "—mouse-x", `${e.clientX}px`
  );
  Document.documentElement.style.setProperty(
    "—mouse-y", `${e.clientY}px`
  );
});

