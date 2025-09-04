function responsivemenu() {
  let menu = document.querySelector("#menu");
  let closeBtn = document.querySelector("#close");
  let main = document.querySelector(".main");
  // Open Menu
  menu.addEventListener("click", () => {
    gsap.to(".nav-links", {
      right: "0%", // slide in
      duration: 0.8,
      ease: "power3.out",
    });
  });

  // Close Menu
  closeBtn.addEventListener("click", () => {
    gsap.to(".nav-links", {
      right: "-50%", // slide back out
      duration: 0.4,
    });
  });
  main.addEventListener("click", () => {
    gsap.to(".nav-links", {
      right: "-50%", // slide back out
      duration: 0.4,
    });
  });
  let isScrollingDown = false;

  main.addEventListener("wheel", (dets) => {
    if (dets.deltaY > 0 && !isScrollingDown) {
      isScrollingDown = true;
      gsap.to("nav", {
        top: "-100px",
        duration: 0.6,
        ease: "power3.out",
      });
        gsap.to(".nav-links", {
      right: "-50%", // slide back out
      duration: 0.4,
    });
    } else if (dets.deltaY < 0 && isScrollingDown) {
      isScrollingDown = false;
      gsap.to("nav", {
        top: 0,
        duration: 0.6,
        ease: "power3.out",
      });
        gsap.to(".nav-links", {
      right: "-50%", // slide back out
      duration: 0.4,
    });
    }
   
  });
}
responsivemenu();
function bubbleteaanimation() {
  // Animate side cups appearing smoothly from behind the middle cup
  gsap.registerPlugin(ScrollTrigger);

  // Middle cup appears first
  gsap.from("#bubbletea2", {
    scrollTrigger: {
      trigger: ".landingpage-2",
      start: "top 65%", // animation starts when section enters viewport
      toggleActions: "play none none reverse",
    },
    scale: 0.8,
    opacity: 0,
    duration: 1.5,
    ease: "back.out(1.7)",
  });

  // Left side cup
  gsap.from("#bubbletea1", {
    scrollTrigger: {
      trigger: ".landingpage-2",
      start: "top 65%",
      toggleActions: "play none none reverse",
    },
    x: -200, // from left
    y: 100, // slightly from below
    opacity: 0,
    rotate: -20, // rotates into place (-30deg to final -10deg)
    duration: 1.5,
    ease: "power3.out",
    delay: 0.3,
  });

  // Right side cup
  gsap.from("#bubbletea3", {
    scrollTrigger: {
      trigger: ".landingpage-2",
      start: "top 65%",
      toggleActions: "play none none reverse",
    },
    x: 200, // from right
    y: 100,
    opacity: 0,
    rotate: 20, // rotates into place (40deg to final 13deg)
    duration: 1.5,
    ease: "power3.out",
    delay: 0.3,
  });
}
bubbleteaanimation();
function textanimation() {
  gsap.from(".txt h1, .txt h2, .txt h5", {
    delay: 0.4,
    y: 100,
    duration: 1.5,
    stagger: 0.1,
    ease: "power3.out",
    opacity: 0,
  });
  gsap.to("nav", {
    delay: 0.4,
    transform: "translate(0px)",
    duration: 1.5,
    ease: "power3.out",
  });
  gsap.from("#tealeaf", {
    delay: 0.4,
    y: 400,
    duration: 1.5,
  });
  gsap.from("#coffee", {
    delay: 0.4,
    x: 600,
    duration: 1.5,
  });
  gsap.from(".text1 h1, .text1 h3", {
    y: 100,
    duration: 1.5,
    stagger: 0.2,
    ease: "power3.out",
    opacity: 0,
    scrollTrigger: {
      trigger: ".landingpage-2",
      start: "top 65%",
      toggleActions: "play none none reverse",
    },
  });
  gsap.from(".text2 h1, .text2 h3", {
    y: 100,
    duration: 1.5,
    stagger: 0.2,
    ease: "power3.out",
    opacity: 0,
    scrollTrigger: {
      trigger: ".landingpage-2",
      start: "top 35%",
      toggleActions: "play none none reverse",
    },
  });
}
textanimation();
function page3animation() {
  gsap.from("#coffeeimg", {
    x: -500,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
      trigger: ".landingpage-3",
      start: "top 65%", // animation starts when 80% of viewport hits
    },
  });

  gsap.from(".landingpage3-text .text h1, .landingpage3-text .text h3", {
    y: 100,
    opacity: 0,
    stagger: 0.2,
    duration: 1,
    scrollTrigger: {
      trigger: ".landingpage-3",
      start: "top 65%",
    },
  });
}
page3animation();
function lastpageanimation() {
  gsap.from(".landingpage-4 img", {
    x: 500,
    opacity: 0,
    duration: 1.3,
    scrollTrigger: {
      trigger: ".landingpage-4",
      start: "top 75%",
    },
  });
  gsap.from(".txt4 h2", {
    y: 120,
    opacity: 0,
    duration: 1.3,
    scrollTrigger: {
      trigger: ".landingpage-4",
      start: "top 75%",
    },
  });
}
lastpageanimation();
