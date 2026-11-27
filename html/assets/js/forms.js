// Kiểm tra dữ liệu form. Bản tĩnh chưa có máy chủ nhận dữ liệu:
// muốn gửi thật, thay phần cuối của sự kiện submit bằng lệnh fetch() tới API của bạn.
(() => {
  document.querySelectorAll('form[data-validate]').forEach((form) => {
    const message = form.querySelector('.form-message');
    form.noValidate = true;
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const invalid = [...form.elements].find((field) => field.willValidate && !field.checkValidity());
      message.hidden = false;
      if (invalid) {
        const label = invalid.getAttribute('aria-label') || 'thông tin';
        message.textContent = `Vui lòng kiểm tra lại: ${label}.`;
        invalid.focus();
        return;
      }
      const hotline = form.dataset.hotline || '0906.388.789';
      message.textContent = `Form chưa được kết nối máy chủ. Vui lòng gọi hotline ${hotline}.`;
    });
  });
})();
