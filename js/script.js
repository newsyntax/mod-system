// hero section slider
let swiper = new Swiper(".mySwiper", {
  slidesPerView: 1,
  spaceBetween: 48,
  navigation: {
    nextEl: ".custom_nav_btn_next",
    prevEl: ".custom_nav_btn_prev",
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
