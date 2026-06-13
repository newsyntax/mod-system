// hero section slider
let swiper = new Swiper(".mySwiper", {
  slidesPerView: 1,
  spaceBetween: 48,
  navigation: {
    nextEl: ".custom_nav_btn_next",
    prevEl: ".custom_nav_btn_prev",
  },
  breakpoints: {
    576: {
      slidesPerView: 2,
      spaceBetween: 200,
    },
    768: {
      slidesPerView: 3,
      spaceBetween: 340,
    },
    992: {
      slidesPerView: 3,
      spaceBetween: 150,
    },
    1200: {
      slidesPerView: 4,
      spaceBetween: 320,
    },
    1400: {
      slidesPerView: 4,
      spaceBetween: 80,
    },
  },
});

// mobile nav
const mobileNavLinks = document.querySelectorAll(".nav_link");
mobileNavLinks.forEach((item) => {
  item.addEventListener("click", (event) => {
    mobileNavLinks.forEach((item) => {
      item.classList.remove("nav_link--active");
    });
    item.classList.add("nav_link--active");
  });
});

window.addEventListener("load", () => {
  if (location.hash === "#articles-section") {
    mobileNavLinks.forEach((item) => {
      item.classList.remove("nav_link--active");
    });
    document
      .querySelector(".nav_link_articles")
      .classList.add("nav_link--active");
  } else if (location.hash === "#category-section") {
    mobileNavLinks.forEach((item) => {
      item.classList.remove("nav_link--active");
    });
    document
      .querySelector(".nav_link_categories")
      .classList.add("nav_link--active");
  }
});
