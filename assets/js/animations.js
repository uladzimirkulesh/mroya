(() => {
  // src/js/animations/page-archive.js
  function pageArchive() {
    if (!document.body.classList.contains("blog") && !document.body.classList.contains("archive") && !document.body.classList.contains("search")) {
      return;
    }
    const posts = gsap.utils.toArray(".wp-block-post-template.is-layout-grid .wp-block-post");
    if (posts.length) {
      gsap.effects.fadeInUpBatch(posts, { batchMax: 3 });
    }
  }

  // src/js/animations/page-singular.js
  function pageSingular() {
    if (!document.body.classList.contains("wp-singular")) {
      return;
    }
    const entry = document.querySelector(".entry");
    const featuredImg = entry?.querySelector(".wp-block-cover");
    const img = featuredImg?.querySelector(".wp-block-cover__image-background");
    if (img) {
      gsap.effects.parallax(img, {
        yFrom: 0,
        yTo: 5,
        scaleFrom: 1,
        scaleTo: 1.04,
        parent: featuredImg,
        start: "top top"
      });
    }
  }

  // src/js/animations/section-about.js
  function sectionAbout() {
    const sections = gsap.utils.toArray(".section--about");
    sections.forEach((section) => {
      const text = section.querySelector(".section__text");
      if (text) {
        gsap.effects.revealTextWords(text);
      }
    });
  }

  // src/js/animations/section-awards.js
  function sectionAwards() {
    const sections = gsap.utils.toArray(".section--awards");
    sections.forEach((section) => {
      const awardsBlock = section.querySelector(".awards-list");
      const awards = awardsBlock?.children;
      if (!awards?.length) {
        return;
      }
      ScrollTrigger.create({
        trigger: awardsBlock,
        start: ScrollTrigger.defaults().start,
        toggleActions: "play none none none",
        onEnter: () => {
          gsap.effects.fadeInUp(awards);
        },
        once: true
      });
    });
  }

  // src/js/animations/section-clients.js
  function sectionClients() {
    const sections = gsap.utils.toArray(".section--clients");
    sections.forEach((section) => {
      const cards = section.querySelectorAll(".clients-list__item");
      if (cards?.length) {
        gsap.effects.fadeInUpBatch(cards);
      }
    });
  }

  // src/js/animations/section-contact.js
  function sectionContact() {
    const sections = gsap.utils.toArray(".section--contact");
    sections.forEach((section) => {
      const img = section.querySelector(".wp-block-cover__image-background");
      if (img) {
        gsap.effects.parallax(img, { parent: section });
      }
    });
  }

  // src/js/animations/section-contacts.js
  function sectionContacts() {
    const sections = gsap.utils.toArray(".section--contacts");
    sections.forEach((section) => {
      const text = section.querySelector(".section__text");
      if (text) {
        gsap.effects.revealTextWords(text);
      }
    });
  }

  // src/js/animations/section-features.js
  function sectionFeatures() {
    const sections = gsap.utils.toArray(".section--features");
    sections.forEach((section) => {
      const cards = section.querySelectorAll(".featured-list__item");
      if (cards?.length) {
        gsap.effects.fadeInUpBatch(cards);
      }
    });
  }

  // src/js/animations/section-hero.js
  function sectionHero() {
    const sections = gsap.utils.toArray(".section--hero");
    sections.forEach((section) => {
      const img = section.querySelector(".wp-block-cover__image-background");
      if (img) {
        gsap.effects.parallax(img, {
          yFrom: 0,
          yTo: 5,
          scaleFrom: 1,
          scaleTo: 1.04,
          parent: section,
          start: "top top"
        });
      }
    });
  }

  // src/js/animations/section-hero-2.js
  function sectionHero2() {
    const sections = gsap.utils.toArray(".section--hero-2");
    sections.forEach((section) => {
      const cover = section.querySelector(".wp-block-cover");
      const img = section.querySelector(".wp-block-cover__image-background");
      if (cover && img) {
        gsap.effects.parallax(img, {
          parent: cover,
          yFrom: 0,
          scaleFrom: 1,
          start: "top top"
        });
      }
    });
  }

  // src/js/animations/section-hero-3.js
  function sectionHero3() {
    const sections = gsap.utils.toArray(".section--hero-3");
    sections.forEach((section) => {
      const img = section.querySelector(".wp-block-cover__image-background");
      if (img) {
        gsap.effects.parallax(img, {
          yFrom: 0,
          yTo: 5,
          scaleFrom: 1,
          scaleTo: 1.04,
          parent: section,
          start: "top top"
        });
      }
    });
  }

  // src/js/animations/section-keep-reading.js
  function sectionKeepReading() {
    const sections = gsap.utils.toArray(".section--keep-reading");
    sections.forEach((section) => {
      const cards = section.querySelectorAll(".wp-block-post");
      if (cards?.length) {
        gsap.effects.fadeInUpBatch(cards);
      }
    });
  }

  // src/js/animations/section-mission.js
  function sectionMission() {
    const sections = gsap.utils.toArray(".section--mission");
    sections.forEach((section) => {
      const img = section.querySelector(".wp-block-cover__image-background");
      if (img) {
        gsap.effects.parallax(img, { parent: section });
      }
    });
  }

  // src/js/animations/section-team.js
  function sectionTeam() {
    const sections = gsap.utils.toArray(".section--team");
    sections.forEach((section) => {
      const cards = section.querySelectorAll(".members-list__item");
      if (cards?.length) {
        gsap.effects.fadeInUpBatch(cards);
      }
    });
  }

  // src/js/animations/section-services.js
  function sectionServices() {
    const sections = gsap.utils.toArray(".section--services");
    sections.forEach((section) => {
      const servicesList = section.querySelector(".services-list");
      const items = servicesList?.querySelectorAll(".services-list__item");
      if (servicesList) {
        items.forEach((item) => {
          animateItem(item);
        });
      }
    });
    function animateItem(item) {
      const separator = item.querySelector(".wp-block-separator");
      if (!separator) {
        return;
      }
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: item,
          start: ScrollTrigger.defaults().start,
          toggleActions: "play none none none",
          once: true
        }
      });
      gsap.set(item, {
        "--services-line-scale": 0
      });
      tl.fromTo(
        separator,
        {
          width: 0
        },
        {
          width: "100%",
          duration: 1.2
        }
      );
      tl.to(
        item,
        {
          "--services-line-scale": 1,
          duration: 0.9
        },
        "<0.3"
      );
      return () => {
        gsap.set(item, {
          clearProps: "--services-line-scale"
        });
      };
    }
  }

  // src/js/animations/section-testimonials.js
  function sectionTestimonials() {
    const sections = gsap.utils.toArray(".section--testimonials");
    sections.forEach((section) => {
      const cards = section.querySelectorAll(".testimonials-list__item");
      if (cards?.length) {
        gsap.effects.fadeInUpBatch(cards);
      }
    });
  }

  // src/js/animations.js
  var root = document.documentElement;
  var animations = [
    pageArchive,
    pageSingular,
    sectionAbout,
    sectionAwards,
    sectionClients,
    sectionContact,
    sectionContacts,
    sectionFeatures,
    sectionHero,
    sectionHero2,
    sectionHero3,
    sectionKeepReading,
    sectionMission,
    sectionServices,
    sectionTeam,
    sectionTestimonials
  ];
  function run(fns) {
    fns.forEach((fn) => {
      try {
        fn();
      } catch (error) {
        console.error(error);
        root.classList.remove("has-animations");
      }
    });
  }
  function init() {
    if (!root.classList.contains("has-animations")) {
      return;
    }
    run(animations);
  }
  function whenFontsReady() {
    if (!document.fonts?.ready) {
      return Promise.resolve();
    }
    return Promise.race([
      document.fonts.ready,
      new Promise((resolve) => setTimeout(resolve, 1e3))
    ]);
  }
  function animate() {
    whenFontsReady().then(init);
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", animate);
  } else {
    animate();
  }
  window.addEventListener("load", () => {
    if (window.ScrollTrigger) {
      ScrollTrigger.refresh();
    }
  });
})();
