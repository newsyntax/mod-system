// hero section slider
let swiper = new Swiper(".mySwiper", {
  slidesPerView: 1,
  spaceBetween: 48,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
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
