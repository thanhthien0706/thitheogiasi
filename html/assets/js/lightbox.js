// Trang chi tiết sản phẩm: chuyển ảnh trong gallery và phóng to ảnh.
(() => {
  const gallery = document.querySelector('.slider-detail-product');
  if (!gallery) return;
  const slides = [...gallery.querySelectorAll('.item-slide')];
  const actions = gallery.querySelector('.cl-action');
  let index = 0;

  const show = (target) => {
    index = (target + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.hidden = i !== index; });
  };
  if (slides.length > 1) {
    actions?.querySelector('.prev')?.addEventListener('click', () => show(index - 1));
    actions?.querySelector('.next')?.addEventListener('click', () => show(index + 1));
    show(0);
  } else if (actions) {
    actions.hidden = true;
  }

  const dialog = document.createElement('dialog');
  dialog.className = 'lightbox';
  const image = document.createElement('img');
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'lightbox__close';
  close.setAttribute('aria-label', 'Đóng');
  close.textContent = '×';
  dialog.append(close, image);
  document.body.append(dialog);

  slides.forEach((slide) => {
    const link = slide.querySelector('a');
    link?.addEventListener('click', (event) => {
      event.preventDefault();
      image.src = link.href;
      image.alt = link.title;
      dialog.showModal();
    });
  });
  dialog.addEventListener('click', (event) => {
    if (event.target !== image) dialog.close();
  });
})();
