// Header: bật/tắt ô tìm kiếm và gợi ý trong các sản phẩm có sẵn.
(() => {
  const PRODUCTS = [
    ['Ba chỉ có sườn', 'ba-chi-co-suon'],
    ['Ba chỉ rút sườn', 'ba-chi-rut-suon'],
    ['Sườn già (sườn cây)', 'suon-gia-suon-cay'],
    ['Nạc vai', 'nac-vai'],
    ['Thịt đùi', 'thit-dui'],
    ['Má heo', 'ma-heo'],
    ['Chân giò trước', 'chan-gio-truoc'],
    ['Chân giò sau', 'chan-gio-sau'],
    ['Lòng non', 'long-non'],
    ['Phèo (ruột già)', 'pheo-ruot-gia'],
    ['Dạ dày (bao tử)', 'da-day-bao-tu'],
    ['Tim heo', 'tim-heo'],
    ['Gan heo', 'gan-heo'],
    ['Cật heo', 'cat-heo'],
    ['xương đầu heo', 'xuong-dau-heo'],
    ['Xương lộn xộn', 'xuong-lon-xon'],
    ['Tiết heo', 'tiet-heo'],
    ['Mỡ phần', 'mo-phan'],
    ['Óc heo', 'oc-heo'],
    ['Tai heo', 'tai-heo'],
    ['Lưỡi heo', 'luoi-heo'],
  ];
  const base = location.pathname.includes('/products/') ? '' : 'products/';
  const normalize = (text) => text.toLowerCase().normalize('NFD')
    .replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').trim();

  const bindSuggest = (input, list, button) => {
    if (!input || !list) return;
    const matches = () => {
      const keyword = normalize(input.value);
      return keyword ? PRODUCTS.filter(([name]) => normalize(name).includes(keyword)) : [];
    };
    const render = () => {
      list.textContent = '';
      if (!input.value.trim()) { list.classList.remove('is-open'); return; }
      const found = matches();
      found.forEach(([name, slug]) => {
        const link = document.createElement('a');
        link.href = `${base}${slug}.html`;
        link.textContent = name;
        list.append(link);
      });
      if (!found.length) {
        const empty = document.createElement('span');
        empty.textContent = 'Không tìm thấy sản phẩm';
        list.append(empty);
      }
      list.classList.add('is-open');
    };
    const goToFirst = () => {
      const [first] = matches();
      if (first) location.href = `${base}${first[1]}.html`;
      else render();
    };
    input.addEventListener('input', render);
    input.addEventListener('keydown', (event) => { if (event.key === 'Enter') goToFirst(); });
    button?.addEventListener('click', goToFirst);
  };

  const panel = document.querySelector('.nav-menu__formsearchheader');
  const input = document.querySelector('#keywordspc');
  const toggle = (open) => {
    panel?.classList.toggle('is-open', open);
    if (open) setTimeout(() => input?.focus(), 150);
  };

  document.querySelectorAll('.search-Click, .search-Clicks').forEach((trigger) => {
    trigger.setAttribute('role', 'button');
    trigger.setAttribute('tabindex', '0');
    trigger.setAttribute('aria-label', panel?.contains(trigger) ? 'Đóng tìm kiếm' : 'Mở tìm kiếm');
    const run = () => toggle(!panel?.contains(trigger));
    trigger.addEventListener('click', run);
    trigger.addEventListener('keydown', (event) => { if (event.key === 'Enter') run(); });
  });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') toggle(false); });

  bindSuggest(input, panel?.querySelector('.search-autocomplete'),
    panel?.querySelector('.nav-menu__formsearchheader-button'));
  bindSuggest(document.querySelector('#keywords-mmenu'),
    document.querySelector('.search-autocompletes'),
    document.querySelector('.button-search-mmenu'));
})();
