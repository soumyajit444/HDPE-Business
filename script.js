document.addEventListener("DOMContentLoaded", () => {
  // Header — hide on scroll down, show on scroll up
  const header = document.getElementById("header");
  const menuBtn = document.getElementById("menuBtn");
  const mobileNav = document.getElementById("mobileNav");

  let lastScrollY = window.scrollY;
  header.classList.add("show");

  window.addEventListener("scroll", () => {
    const currentScrollY = window.scrollY;
    if (currentScrollY < lastScrollY && currentScrollY > 100) {
      header.classList.remove("show");
    } else {
      header.classList.add("show");
    }
    lastScrollY = currentScrollY;
  });

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", () => {
      mobileNav.classList.toggle("show");
    });
  }

  // Carousel thumbnails
  const thumbs = document.querySelectorAll(".thumb");
  const mainImage = document.getElementById("mainImage");

  thumbs.forEach((thumb) => {
    thumb.addEventListener("click", () => {
      thumbs.forEach((item) => item.classList.remove("active"));
      thumb.classList.add("active");
      if (mainImage) mainImage.src = thumb.src;
    });
  });

  // FAQ Accordion — icon rotation handled by CSS via .faq-item.active
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");
    if (question) {
      question.addEventListener("click", () => {
        faqItems.forEach((faq) => {
          if (faq !== item) faq.classList.remove("active");
        });
        item.classList.toggle("active");
      });
    }
  });

  // Carousel prev/next navigation
  const carouselImages = [
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1509395176047-4a66953fd231?q=80&w=1200&auto=format&fit=crop",
  ];

  let currentIndex = 0;
  const prevBtn = document.querySelector(".prev");
  const nextBtn = document.querySelector(".next");

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      currentIndex = (currentIndex + 1) % carouselImages.length;
      updateCarousel();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      currentIndex =
        (currentIndex - 1 + carouselImages.length) % carouselImages.length;
      updateCarousel();
    });
  }

  function updateCarousel() {
    if (mainImage) mainImage.src = carouselImages[currentIndex];
    thumbs.forEach((thumb, index) => {
      thumb.classList.toggle("active", index === currentIndex);
    });
  }

  // Advanced hover zoom effect
  const zoomPreview = document.getElementById("zoomPreview");
  const zoomIcon = document.querySelector(".zoom-icon");

  if (mainImage && zoomPreview && zoomIcon) {
    const ZOOM = 2.2;

    mainImage.addEventListener("mouseenter", () => {
      zoomPreview.style.display = "block";
      zoomIcon.classList.add("active");
    });

    mainImage.addEventListener("mousemove", (e) => {
      const rect = mainImage.getBoundingClientRect();

      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const xPercent = (x / rect.width) * 100;
      const yPercent = (y / rect.height) * 100;

      // Move floating zoom cursor
      zoomIcon.style.left = `${x}px`;
      zoomIcon.style.top = `${y}px`;

      // Zoom preview image
      zoomPreview.style.backgroundImage = `url(${mainImage.src})`;
      zoomPreview.style.backgroundSize = `${ZOOM * 100}%`;
      zoomPreview.style.backgroundPosition = `${xPercent}% ${yPercent}%`;
    });

    mainImage.addEventListener("mouseleave", () => {
      zoomPreview.style.display = "none";
      zoomIcon.classList.remove("active");
    });
  }

  // Modals
  const callbackModal = document.getElementById("callbackModal");
  const catalogueModal = document.getElementById("catalogueModal");

  const openCallbackModal = document.getElementById("openCallbackModal");
  const openCatalogueModal = document.getElementById("openCatalogueModal");
  const openHeroQuoteModal = document.getElementById("openHeroQuoteModal");
  const openFeatureQuoteModal = document.getElementById(
    "openFeatureQuoteModal",
  );

  function openModal(modal) {
    if (!modal) return;
    modal.classList.add("active");
    document.body.classList.add("modal-open");
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove("active");
    document.body.classList.remove("modal-open");
  }

  if (openCallbackModal) {
    openCallbackModal.addEventListener("click", (e) => {
      e.preventDefault();
      openModal(callbackModal);
    });
  }

  if (openCatalogueModal) {
    openCatalogueModal.addEventListener("click", (e) => {
      e.preventDefault();
      openModal(catalogueModal);
    });
  }

  if (openHeroQuoteModal) {
    openHeroQuoteModal.addEventListener("click", (e) => {
      e.preventDefault();
      openModal(catalogueModal);
    });
  }

  // "Request a Quote" button in the features section
  if (openFeatureQuoteModal) {
    openFeatureQuoteModal.addEventListener("click", (e) => {
      e.preventDefault();
      openModal(catalogueModal);
    });
  }

  document.querySelectorAll(".close-modal").forEach((button) => {
    button.addEventListener("click", () => {
      closeModal(button.closest(".modal-overlay"));
    });
  });

  window.addEventListener("click", (e) => {
    if (e.target.classList.contains("modal-overlay")) {
      closeModal(e.target);
    }
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (callbackModal) closeModal(callbackModal);
      if (catalogueModal) closeModal(catalogueModal);
    }
  });

  document.querySelectorAll(".modal-form").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      closeModal(form.closest(".modal-overlay"));
    });
  });

  // Applications slider — scroll left/right buttons
  const applicationsSlider = document.getElementById("applicationsSlider");
  const appPrev = document.getElementById("appPrev");
  const appNext = document.getElementById("appNext");

  if (applicationsSlider && appPrev && appNext) {
    appNext.addEventListener("click", () => {
      applicationsSlider.scrollBy({ left: 420, behavior: "smooth" });
    });
    appPrev.addEventListener("click", () => {
      applicationsSlider.scrollBy({ left: -420, behavior: "smooth" });
    });
  }

  // Process tabs — switch content and image gallery per step
  const processData = {
    raw: {
      title: "High-Grade Raw Material Selection",
      description:
        "Premium PE100 raw materials are carefully selected to ensure long-term durability, flexibility, and chemical resistance.",
      features: [
        "PE100 grade material",
        "Optimal molecular distribution",
        "High durability standards",
      ],
      images: [
        "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1200&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?q=80&w=1200&auto=format&fit=crop",
      ],
    },
    extrusion: {
      title: "Precision Extrusion Technology",
      description:
        "Advanced extrusion systems maintain consistent temperature and pressure control throughout manufacturing.",
      features: [
        "Automated extrusion control",
        "Uniform wall thickness",
        "High-speed processing",
      ],
      images: [
        "https://images.unsplash.com/photo-1509395176047-4a66953fd231?q=80&w=1200&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?q=80&w=1200&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?q=80&w=1200&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1200&auto=format&fit=crop",
      ],
    },
    cooling: {
      title: "Controlled Cooling Process",
      description:
        "Multi-stage cooling ensures structural integrity and dimensional consistency.",
      features: ["Rapid cooling", "Pipe stability", "Structural consistency"],
      images: [
        "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?q=80&w=1200&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1200&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop",
      ],
    },
    sizing: {
      title: "Accurate Pipe Sizing",
      description:
        "Vacuum sizing systems maintain precise diameter and wall thickness uniformity.",
      features: [
        "Perfect roundness",
        "Dimension accuracy",
        "Pressure optimization",
      ],
      images: [
        "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1200&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?q=80&w=1200&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1509395176047-4a66953fd231?q=80&w=1200&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&auto=format&fit=crop",
      ],
    },
    quality: {
      title: "Rigorous Quality Control",
      description:
        "Each pipe undergoes strict inspection and testing before dispatch.",
      features: ["ISO testing", "Pressure testing", "Leak-proof verification"],
      images: [
        "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1200&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?q=80&w=1200&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?q=80&w=1200&auto=format&fit=crop",
      ],
    },
    marking: {
      title: "Automated Product Marking",
      description:
        "Permanent markings ensure identification and product traceability.",
      features: [
        "Industrial printing",
        "Batch tracking",
        "Long-term readability",
      ],
      images: [
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?q=80&w=1200&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop",
      ],
    },
    cutting: {
      title: "Precision Pipe Cutting",
      description:
        "Automated cutting systems provide precise lengths and smooth finishing.",
      features: ["Precision cuts", "Automated control", "Smooth finishing"],
      images: [
        "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?q=80&w=1200&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1200&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?q=80&w=1200&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?q=80&w=1200&auto=format&fit=crop",
      ],
    },
    packaging: {
      title: "Secure Packaging & Dispatch",
      description:
        "Finished pipes are packaged securely for safe transportation.",
      features: [
        "Protective packaging",
        "Efficient logistics",
        "Damage prevention",
      ],
      images: [
        "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?q=80&w=1200&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?q=80&w=1200&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1200&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop",
      ],
    },
  };

  const processTabs = document.querySelectorAll(".process-tab");
  const processTitle = document.getElementById("processTitle");
  const processDescription = document.getElementById("processDescription");
  const processFeatures = document.getElementById("processFeatures");
  const processImage = document.getElementById("processImage");

  let currentProcessKey = "raw";
  let currentProcessImageIndex = 0;

  const processPrevBtn = document.querySelector(".process-arrow.left");
  const processNextBtn = document.querySelector(".process-arrow.right");

  function renderProcessContent(key) {
    const data = processData[key];
    processTitle.textContent = data.title;
    processDescription.textContent = data.description;
    processFeatures.innerHTML = data.features
      .map((item) => `<li>${item}</li>`)
      .join("");
    processImage.src = data.images[currentProcessImageIndex];
  }

  processTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      processTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      currentProcessKey = tab.dataset.process;
      currentProcessImageIndex = 0;
      renderProcessContent(currentProcessKey);
    });
  });

  if (processNextBtn) {
    processNextBtn.addEventListener("click", () => {
      const images = processData[currentProcessKey].images;
      currentProcessImageIndex = (currentProcessImageIndex + 1) % images.length;
      processImage.src = images[currentProcessImageIndex];
    });
  }

  if (processPrevBtn) {
    processPrevBtn.addEventListener("click", () => {
      const images = processData[currentProcessKey].images;
      currentProcessImageIndex =
        (currentProcessImageIndex - 1 + images.length) % images.length;
      processImage.src = images[currentProcessImageIndex];
    });
  }

  // Testimonials — drag to scroll
  const testimonialSlider = document.querySelector(".testimonials-slider");
  let isDown = false;
  let startX;
  let scrollLeft;

  if (testimonialSlider) {
    testimonialSlider.addEventListener("mousedown", (e) => {
      isDown = true;
      startX = e.pageX - testimonialSlider.offsetLeft;
      scrollLeft = testimonialSlider.scrollLeft;
    });

    testimonialSlider.addEventListener("mouseleave", () => {
      isDown = false;
    });
    testimonialSlider.addEventListener("mouseup", () => {
      isDown = false;
    });

    testimonialSlider.addEventListener("mousemove", (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - testimonialSlider.offsetLeft;
      const walk = (x - startX) * 2;
      testimonialSlider.scrollLeft = scrollLeft - walk;
    });
  }
});
