import Splide from "@splidejs/splide";

document.addEventListener("DOMContentLoaded", () => {
  const splide = new Splide(".splide", {
    type: "loop",
    perPage: 1,
    pagination: true,
    arrows: false,
    autoplay: true,
    interval: 5000,
  });

  splide.mount();
});
