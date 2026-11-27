// Menu dạng ngăn kéo trên điện thoại và máy tính bảng.
(() => {
  const menu = document.querySelector('#menuSide');
  const opener = document.querySelector('.menu-toggle');
  if (!menu || !opener) return;

  const setOpen = (open) => {
    menu.classList.toggle('active', open);
    document.body.classList.toggle('menu-open', open);
    opener.setAttribute('aria-expanded', String(open));
  };

  opener.addEventListener('click', () => setOpen(true));
  menu.querySelector('#close-menumobile')?.addEventListener('click', () => setOpen(false));
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') setOpen(false); });

  menu.querySelectorAll('.toggle-btn').forEach((button) => {
    button.setAttribute('aria-label', 'Mở danh mục con');
    button.addEventListener('click', (event) => {
      event.preventDefault();
      const submenu = button.closest('li').querySelector(':scope > ul');
      if (!submenu) return;
      const open = submenu.style.display === 'none';
      submenu.style.display = open ? 'block' : 'none';
      button.classList.toggle('active', open);
    });
  });
})();
