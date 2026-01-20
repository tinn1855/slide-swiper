const slidesData = [
  {
    src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80",
    alt: "Waves rolling under a pastel sunset.",
  },
  {
    src: "https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=1600&q=80",
    alt: "Calm shoreline with distant boats.",
  },
  {
    src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1600&q=80",
    alt: "Rugged coastal cliffs in golden light.",
  },
  {
    src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80",
    alt: "Minimalist view of sea and horizon.",
  },
  {
    src: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1600&q=80",
    alt: "Misty coast with soft ambient light.",
  },
];

const swiperWrapper = document.querySelector(".swiper-wrapper");
swiperWrapper.innerHTML = slidesData
  .map(
    (slide) => `
  <div class="swiper-slide">
    <section class="slide">
      <img src="${slide.src}" alt="${slide.alt}" />
    </section>
  </div>
`,
  )
  .join("");

const totalSlides = slidesData.length;
const countEl = document.querySelector(".nav-count");

const swiper = new Swiper(".swiper", {
  effect: "fade",
  fadeEffect: {
    crossFade: true,
  },
  loop: true,
  speed: 650,
  allowTouchMove: true,
  navigation: {
    nextEl: ".nav-next",
    prevEl: ".nav-prev",
  },
  on: {
    init() {
      updateCount(this);
    },
    slideChange() {
      updateCount(this);
    },
  },
});

function updateCount(instance) {
  if (!countEl) {
    return;
  }
  const current = instance.realIndex + 1;
  countEl.textContent = `${current} of ${totalSlides}`;
}
