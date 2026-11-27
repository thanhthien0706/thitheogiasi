// Carousel dùng scroll-snap của CSS. JS chỉ lo nút bấm, chấm trang và tự chạy.
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const createButton = (className, label) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = className;
    button.setAttribute('aria-label', label);
    return button;
  };

  document.querySelectorAll('[data-carousel]').forEach((carousel) => {
    const track = carousel.querySelector('.carousel__track');
    const slides = [...track.children];
    if (slides.length < 2) return;

    const prev = createButton('carousel__arrow carousel__arrow--prev', 'Slide trước');
    const next = createButton('carousel__arrow carousel__arrow--next', 'Slide sau');
    const dots = document.createElement('div');
    dots.className = 'carousel__dots';
    carousel.append(prev, next, dots);

    const step = () => slides[1].offsetLeft - slides[0].offsetLeft;
    const maxScroll = () => track.scrollWidth - track.clientWidth;
    const lastIndex = () => Math.round(maxScroll() / step());
    const current = () => Math.round(track.scrollLeft / step());
    const perView = () => Math.max(1, slides.length - lastIndex());
    const pageCount = () => Math.ceil(slides.length / perView());
    const currentPage = () => Math.ceil(current() / perView());

    const goTo = (index) => {
      let target = Math.min(index, lastIndex());
      if (index > lastIndex() && current() >= lastIndex()) target = 0; // quay lại đầu
      if (index < 0) target = lastIndex();
      track.scrollTo({ left: target * step(), behavior: reduceMotion ? 'auto' : 'smooth' });
    };

    const markActive = () => {
      [...dots.children].forEach((dot, i) => dot.classList.toggle('is-active', i === currentPage()));
    };

    const buildDots = () => {
      if (!step()) return; // carousel đang bị ẩn
      const count = pageCount();
      dots.textContent = '';
      for (let i = 0; i < count; i += 1) {
        const dot = createButton('carousel__dot', `Tới slide ${i + 1}`);
        dot.addEventListener('click', () => goTo(i * perView()));
        dots.append(dot);
      }
      prev.hidden = next.hidden = count < 2;
      dots.hidden = count < 2 || count > 10; // quá nhiều chấm thì chỉ dùng mũi tên
      markActive();
    };

    prev.addEventListener('click', () => goTo(current() - 1));
    next.addEventListener('click', () => goTo(current() + 1));
    track.addEventListener('scroll', () => requestAnimationFrame(markActive), { passive: true });
    new ResizeObserver(buildDots).observe(track);

    const delay = Number(carousel.dataset.autoplay);
    if (!delay || reduceMotion) return;
    let paused = false;
    ['mouseenter', 'focusin', 'touchstart'].forEach((name) =>
      carousel.addEventListener(name, () => { paused = true; }, { passive: true }));
    ['mouseleave', 'focusout', 'touchend'].forEach((name) =>
      carousel.addEventListener(name, () => { paused = false; }));
    setInterval(() => {
      if (!paused && !document.hidden && step()) goTo(current() + 1);
    }, delay);
  });
})();
