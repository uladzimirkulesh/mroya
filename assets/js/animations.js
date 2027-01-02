(() => {
  // src/js/animations/reveal.js
  function markTargets(targets, className) {
    const { gsap } = window.MroyaAnimations;
    const elements = gsap.utils.toArray(targets).filter(
      (element) => !element.classList.contains(className)
    );
    gsap.context().add(() => () => {
      elements.forEach((element) => element.classList.remove(className));
    });
    elements.forEach((element) => element.classList.add(className));
    return elements;
  }
  function prepareReveal(targets) {
    return markTargets(targets, "mroya-theme-reveal");
  }
  function revealBatch(targets, options = {}) {
    const { gsap } = window.MroyaAnimations;
    const elements = prepareReveal(targets);
    if (elements.length) {
      gsap.effects.fadeInUpBatch(elements, options);
    }
  }

  // src/js/animations/page-archive.js
  function pageArchive() {
    const { gsap } = window.MroyaAnimations;
    if (!document.body.classList.contains("blog") && !document.body.classList.contains("archive") && !document.body.classList.contains("search")) {
      return;
    }
    const posts = gsap.utils.toArray(".wp-block-post-template.is-layout-grid .wp-block-post");
    if (posts.length) {
      revealBatch(posts, { batchMax: 3 });
    }
  }

  // src/js/animations/page-singular.js
  function pageSingular() {
    const { gsap } = window.MroyaAnimations;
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
    const { gsap } = window.MroyaAnimations;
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
    const { gsap, ScrollTrigger } = window.MroyaAnimations;
    const sections = gsap.utils.toArray(".section--awards");
    sections.forEach((section) => {
      const awardsBlock = section.querySelector(".awards-list");
      const awards = awardsBlock ? prepareReveal(awardsBlock.children) : [];
      if (!awards.length) {
        return;
      }
      const context = gsap.context();
      ScrollTrigger.create({
        trigger: awardsBlock,
        start: window.MroyaAnimations.getConfig().scrollTrigger.start,
        toggleActions: "play none none none",
        onEnter: context.add(null, () => {
          gsap.effects.fadeInUp(awards);
        }),
        once: true
      });
    });
  }

  // src/js/animations/section-clients.js
  function sectionClients() {
    const { gsap } = window.MroyaAnimations;
    const sections = gsap.utils.toArray(".section--clients");
    sections.forEach((section) => {
      const cards = section.querySelectorAll(".clients-list__item");
      if (cards?.length) {
        revealBatch(cards);
      }
    });
  }

  // src/js/animations/section-contact.js
  function sectionContact() {
    const { gsap } = window.MroyaAnimations;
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
    const { gsap } = window.MroyaAnimations;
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
    const { gsap } = window.MroyaAnimations;
    const sections = gsap.utils.toArray(".section--features");
    sections.forEach((section) => {
      const cards = section.querySelectorAll(".featured-list__item");
      if (cards?.length) {
        revealBatch(cards);
      }
    });
  }

  // src/js/animations/section-hero.js
  function sectionHero() {
    const { gsap } = window.MroyaAnimations;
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
    const { gsap } = window.MroyaAnimations;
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
    const { gsap } = window.MroyaAnimations;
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
    const { gsap } = window.MroyaAnimations;
    const sections = gsap.utils.toArray(".section--keep-reading");
    sections.forEach((section) => {
      const cards = section.querySelectorAll(".wp-block-post");
      if (cards?.length) {
        revealBatch(cards);
      }
    });
  }

  // src/js/animations/section-mission.js
  function sectionMission() {
    const { gsap } = window.MroyaAnimations;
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
    const { gsap } = window.MroyaAnimations;
    const sections = gsap.utils.toArray(".section--team");
    sections.forEach((section) => {
      const cards = section.querySelectorAll(".members-list__item");
      if (cards?.length) {
        revealBatch(cards);
      }
    });
  }

  // src/js/animations/section-services.js
  function sectionServices() {
    const { gsap } = window.MroyaAnimations;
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
          start: window.MroyaAnimations.getConfig().scrollTrigger.start,
          toggleActions: "play none none none",
          once: true
        }
      });
      markTargets([item], "mroya-theme-services-animated");
      gsap.set(item, {
        "--services-line-scale": 0
      });
      tl.fromTo(
        separator,
        {
          scaleX: 0,
          transformOrigin: "left center"
        },
        {
          scaleX: 1,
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
    }
  }

  // src/js/animations/section-testimonials.js
  function sectionTestimonials() {
    const { gsap } = window.MroyaAnimations;
    const sections = gsap.utils.toArray(".section--testimonials");
    sections.forEach((section) => {
      const cards = section.querySelectorAll(".testimonials-list__item");
      if (cards?.length) {
        revealBatch(cards);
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
  function init() {
    const api = window.MroyaAnimations;
    if (!api?.gsap?.matchMedia || !api.ScrollTrigger || typeof api.isActive !== "function") {
      return;
    }
    const { gsap } = api;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      let context;
      let failed = false;
      let disposed = false;
      function cleanup() {
        if (context) {
          context.revert();
          context = void 0;
        }
      }
      function sync() {
        if (disposed) {
          return;
        }
        if (!api.isActive()) {
          cleanup();
          return;
        }
        if (context || failed) {
          return;
        }
        context = gsap.context(() => {
        });
        context.add(() => {
          try {
            animations.forEach((fn) => fn());
          } catch (error) {
            failed = true;
            console.error(error);
          }
        });
        if (failed) {
          cleanup();
        }
      }
      const observer = new window.MutationObserver(sync);
      observer.observe(root, {
        attributes: true,
        attributeFilter: ["class"]
      });
      window.queueMicrotask(sync);
      return () => {
        disposed = true;
        observer.disconnect();
        cleanup();
      };
    });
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
    const api = window.MroyaAnimations;
    if (api?.isActive?.()) {
      api.ScrollTrigger.refresh();
    }
  });
})();
