import { pages, periods, sources, tagline, team } from './edition.js';
import { media } from './media-credits.js';

const main = document.querySelector('main');
const currentRoute = document.body.dataset.route;
const viewer = document.querySelector('#viewer');
const files = new Map(media.map(item => [item.id, item]));
const pageNumber = number => String(number).padStart(2, '0');
const read = number => `read/?page=${number}`;
const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
}[char]));
const source = (key, label) => `<a href="${sources[key][1]}">${label || sources[key][0]}</a>`;
const photo = (id, eager = false) => {
  const item = files.get(id);
  return `<img src="media/${escapeHtml(item.webFile)}" alt="${escapeHtml(item.label)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
};
const chapter = (kicker, title, subtitle, page) => `<header class="chapter-head">
  <div class="container"><p class="eyebrow">${kicker}</p><h1>${title}</h1>
  <p class="lead">${subtitle}</p>${page ? `<a class="text-link" href="${read(page)}">Xem trang ${pageNumber(page)} trong tạp chí <span aria-hidden="true">↗</span></a>` : ''}</div></header>`;
const openImage = (src, alt, caption, allowZoom = false) => {
  const body = document.querySelector('#viewer-body');
  body.innerHTML = `${allowZoom ? '<div class="zoom-tools"><label for="image-zoom">Phóng to</label><input id="image-zoom" type="range" min="100" max="240" value="100" step="20"><output for="image-zoom">100%</output></div>' : ''}
    <div class="zoom-frame"><img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}"></div><p class="caption">${caption}</p>`;
  if (allowZoom) {
    body.querySelector('input').addEventListener('input', ({target}) => {
      body.querySelector('img').style.width = target.value + '%';
      body.querySelector('output').value = target.value + '%';
    });
  }
  viewer.showModal();
};

const rooms = [
  ['map/', '04–06', 'Địa lý và giao thương', 'Từ thương cảng cổ Kedah đến eo biển nơi những con tàu gặp nhau.', 'ship'],
  ['timeline/#port', '07–10', 'Hành trình lịch sử', 'Theo dấu những lần Melaka đổi chủ và cuộc sống dưới thời thuộc địa.', 'melaka-1750'],
  ['timeline/#independence', '10–14', 'Con người và nền độc lập', 'Từ lời hẹn ở Melaka đến ngày tiếng hô Merdeka vang lên ở Kuala Lumpur.', 'edition/merdeka-group.webp'],
  ['heritage/', '15–19', 'Văn hóa và di sản', 'Gặp những người giữ nghề dệt, sân khấu, nếp áo và ký ức phố cổ.', 'songket'],
  ['petronas/', '18–20', 'Kiến trúc và Malaysia hiện đại', 'Tìm hiểu vì sao hai hình vuông và một cây cầu làm nên dấu ấn của tháp đôi.', 'petronas']
];
const views = {
  home() {
    main.innerHTML = `<section class="arrival">
      <div class="arrival-copy"><p class="eyebrow">Bảo tàng số · Lịch sử Malaysia</p>
        <h1>Malaysia <em>Chuyện kể một quốc gia</em></h1><p class="arrival-tagline">${tagline}</p>
        <div class="actions"><a class="button gold" href="./#rooms">Vào khu trưng bày <span aria-hidden="true">↓</span></a><a class="text-link" href="read/">Đọc tạp chí <span aria-hidden="true">↗</span></a></div>
      </div>
      <figure class="arrival-art"><img src="edition/arrival.webp" alt="Tranh bìa vẽ tàu buồm, phố Melaka và tháp đôi Petronas" fetchpriority="high"><figcaption>Tranh minh họa từ bìa tạp chí</figcaption></figure>
    </section>
    <section class="container rooms" id="rooms">
      <p class="eyebrow">Tổ 2 · 11AP</p><h2>Các khu trưng bày</h2>
      <div class="room-list">${rooms.map(([href, range, title, note, image]) => `<article class="room">
        <a href="${href}" class="room-image" tabindex="-1" aria-hidden="true">${image.includes('/') ? `<img src="${image}" alt="" loading="lazy">` : photo(image)}</a>
        <div><p class="eyebrow">Trang ${range}</p><h3><a href="${href}">${title}</a></h3><p>${note}</p></div><a class="arrow-link" href="${href}" aria-label="Mở ${title}">↗</a>
      </article>`).join('')}</div>
    </section>
    <section class="home-dossier"><div class="container split">
      <div><p class="eyebrow">Trang 21 · Hồ sơ bảo tàng</p><h2>Mật mã thất lạc</h2><p>Bốn hiện vật đã bị đảo vị trí. Tìm lại thứ tự lịch sử để mở hồ sơ cuối cùng.</p><a class="button gold" href="challenge/">Giải mật mã <span aria-hidden="true">↗</span></a></div>
      <img src="edition/artifact-d.webp" alt="Khung trưng bày văn kiện Tuyên bố Độc lập" loading="lazy">
    </div></section>
    <section class="container credits" id="credits">
      <div><p class="eyebrow">Trang 22 · Khép lại hành trình</p><h2>Ban biên tập</h2><p>Tổ 2 · Lớp 11AP<br>THPT Châu Văn Liêm</p></div>
      <div><ul class="team">${team.map(name => `<li>${name}</li>`).join('')}</ul><p class="caption">Bảo tàng đồng hành cùng ấn bản V5.3. Các trang trưng bày liên kết về tạp chí và hồ sơ gốc để người đọc đối chiếu.</p><a class="text-link" href="sources/">Nguồn tư liệu và hình ảnh ↗</a></div>
    </section>`;
  },

  timeline() {
    const moments = periods.flatMap(period => period[5]);
    main.innerHTML = chapter('Trang 08 · Đất nước và lịch sử', 'Dòng chảy lịch sử Malaysia',
      'Từ những dấu tích cổ ở Sarawak đến thương cảng Melaka, ngày độc lập và một Malaysia đang đổi thay.', 8) + `
    <div class="timeline-toolbar"><div class="container"><nav aria-label="Các thời kỳ">${periods.map(([id, date]) => `<a href="timeline/#${id}">${date}</a>`).join('')}</nav>
      <label>Đến mốc <select id="moment-jump"><option value="">Chọn mốc lịch sử</option>${moments.map(([id, date, title]) => `<option value="${id}">${date} · ${title}</option>`).join('')}</select></label></div>
      <div class="timeline-meter"><span id="timeline-progress"></span></div></div>
    <div id="timeline-story">${periods.map(([id, date, title, visual, caption, events]) => `
      <section class="era era-${id}" id="${id}"><div class="container era-layout">
      <figure class="era-plate"><p class="eyebrow">${date}</p><h2>${title}</h2><img src="${visual}" alt="${caption}" loading="lazy" decoding="async"><figcaption>${caption}</figcaption>
      ${id === 'port' ? '<a class="text-link" href="map/?place=melaka&era=trade">Theo các tuyến giao thương ↗</a>' : ''}
      ${id === 'independence' ? `<a class="text-link" href="${sources.archive[1]}">Mở hồ sơ lưu trữ ↗</a>` : ''}
      ${id === 'modern' ? '<a class="text-link" href="petronas/">Khám phá tháp đôi ↗</a>' : ''}</figure>
      <ol class="events">${events.map(([event, year, name, text, page, reference, extra]) => `
        <li id="${event}" ${event === 'merdeka' ? 'class="merdeka-event"' : ''}><p class="event-date">${year}</p><h3>${name}</h3><p>${text}</p><div class="event-links"><a href="${read(page)}">Trang ${pageNumber(page)}</a><a href="${sources[reference][1]}">${extra ? 'Đọc mở rộng' : 'Nguồn đối chiếu'} <span aria-hidden="true">↗</span></a></div></li>`).join('')}</ol>
      </div></section>`).join('')}</div>`;
    main.querySelector('#moment-jump').addEventListener('change', ({target}) => {
      if (target.value) location.hash = target.value;
    });
    const story = main.querySelector('#timeline-story');
    const meter = main.querySelector('#timeline-progress');
    const eras = [...story.querySelectorAll('.era')];
    const links = [...main.querySelectorAll('.timeline-toolbar nav a')];
    let pending = false;
    function updateProgress() {
      const bounds = story.getBoundingClientRect();
      const bar = main.querySelector('.timeline-toolbar').getBoundingClientRect().bottom;
      const progress = Math.max(0, Math.min(1, (bar - bounds.top) / Math.max(1, bounds.height - innerHeight + bar)));
      meter.style.transform = `scaleX(${progress})`;
      const active = Math.max(0, eras.findLastIndex(era => era.getBoundingClientRect().top <= bar + 90));
      links.forEach((link, i) => i === active ? link.setAttribute('aria-current', 'location') : link.removeAttribute('aria-current'));
      pending = false;
    }
    addEventListener('scroll', () => {
      if (!pending) requestAnimationFrame(updateProgress);
      pending = true;
    }, { passive:true });
    addEventListener('resize', updateProgress);
    updateProgress();
  },

  async read() {
    const [{ default: searchText }, { turnPaper }] = await Promise.all([
      import('./edition-search.js'),
      import('./reader-turn.js')
    ]);
    main.innerHTML = chapter('Ấn bản V5.3 · 22 trang', 'Đọc tạp chí',
      'Từ bìa đến lời kết. Chọn một trang, phóng to hoặc chuyển sang khu trưng bày tương ứng.') + `
    <div class="container reader">
      <aside class="reading-nav">
        <label for="page-query">Tìm trong tạp chí</label><input id="page-query" type="search" placeholder="Ví dụ: Merdeka, Petronas">
        <p id="search-results" class="caption" role="status"></p><nav id="contents" aria-label="Mục lục"></nav>
      </aside>
      <section aria-label="Trang tạp chí">
        <div class="reader-controls"><button id="previous-page" type="button">← Trước</button><span id="page-range" aria-live="polite"></span><button id="next-page" type="button">Sau →</button><label class="single-toggle"><input type="checkbox" id="one-page"> Một trang</label></div>
        <p class="caption reader-gesture">Vuốt ngang để lật trang. Chạm vào trang để phóng to.</p>
        <div id="sheets" class="sheets"></div>
      </section>
    </div>`;
    const large = matchMedia('(min-width: 880px)');
    const one = main.querySelector('#one-page');
    const query = main.querySelector('#page-query');
    const contents = main.querySelector('#contents');
    const stage = main.querySelector('#sheets');
    const previous = main.querySelector('#previous-page');
    const next = main.querySelector('#next-page');
    const normalize = text => text.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').replaceAll('đ','d');
    const fromUrl = () => {
      const selected = Number(new URL(location.href).searchParams.get('page'));
      return Number.isInteger(selected) && selected >= 1 && selected <= pages.length ? selected : 1;
    };
    let selected = fromUrl();
    let spread = [];
    let touch;
    let handledTouch = false;
    const pathFor = number => `edition/pages/${pageNumber(number)}.webp`;
    const bookMode = () => large.matches && !one.checked;
    const spreadFor = number => {
      if (bookMode() && number > 1 && number < pages.length) {
        const start = number - (number % 2);
        return pages.slice(start - 1, start + 1);
      }
      return pages.slice(number - 1, number);
    };
    function warmNextSpread() {
      const connection = navigator.connection;
      const nextNumber = spread.at(-1).number + 1;
      if (nextNumber > pages.length || connection?.saveData || connection?.effectiveType?.includes('2g')) return;
      for (const { number } of spreadFor(nextNumber)) {
        const image = new Image();
        image.fetchPriority = 'low';
        image.src = pathFor(number);
      }
    }
    const searchable = pages.map(p => normalize(`${p.name} ${p.summary} ${pageNumber(p.number)} ${searchText[p.number - 1]}`));
    function listPages() {
      const words = normalize(query.value.trim()).split(/\s+/).filter(Boolean);
      const found = pages.filter((_,i) => words.every(word => searchable[i].includes(word)));
      main.querySelector('#search-results').textContent = words.length ? `${found.length} trang phù hợp` : '';
      contents.innerHTML = found.map(p => `<a href="${read(p.number)}" data-reader-page="${p.number}" ${p.number === selected ? 'aria-current="page"' : ''}><span>${pageNumber(p.number)}</span> ${p.name}</a>`).join('');
    }
    function render() {
      spread = spreadFor(selected);
      stage.classList.toggle('book', bookMode());
      stage.classList.toggle('double', spread.length === 2);
      stage.classList.toggle('front-cover', bookMode() && selected === 1);
      stage.innerHTML = spread.map(p => {
        const src = pathFor(p.number);
        return `<figure><button class="page-image" type="button" data-zoom-page="${p.number}" aria-label="Phóng to trang ${pageNumber(p.number)}"><img width="950" height="1344" src="${src}" alt="${p.name} – trang ${pageNumber(p.number)}"></button>
          <figcaption><b>${pageNumber(p.number)} · ${p.name}</b><a href="${p.route}">Khám phá trên bảo tàng ↗</a></figcaption></figure>`;
      }).join('');
      main.querySelector('#page-range').textContent = spread.map(p => pageNumber(p.number)).join('–') + ' / 22';
      previous.disabled = spread[0].number === 1;
      next.disabled = spread.at(-1).number === pages.length;
      for (const a of contents.querySelectorAll('a')) {
        if (+a.dataset.readerPage === selected) a.setAttribute('aria-current', 'page');
        else a.removeAttribute('aria-current');
      }
      warmNextSpread();
    }
    function turn(number, direction) {
      if (number < 1 || number > pages.length || number === selected) return;
      const focusWasOnPage = document.activeElement?.matches('.sheets .page-image');
      selected = number;
      history.replaceState(null, '', read(number));
      if (direction) turnPaper(stage, direction, bookMode(), render);
      else render();
      if (focusWasOnPage) stage.querySelector(`[data-zoom-page="${selected}"]`)?.focus({ preventScroll:true });
    }
    const goBack = () => turn(spread[0].number - 1, 'back');
    const goForward = () => turn(spread.at(-1).number + 1, 'forward');
    previous.addEventListener('click', goBack);
    next.addEventListener('click', goForward);
    one.addEventListener('change', render);
    large.addEventListener('change', render);
    query.addEventListener('input', listPages);
    contents.addEventListener('click', event => {
      const link = event.target.closest('[data-reader-page]');
      if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      turn(+link.dataset.readerPage);
    });
    function zoomPage(number) {
      if (viewer.open) return;
      const p = pages[number - 1];
      openImage(pathFor(p.number), p.name, p.name, true);
    }
    stage.addEventListener('pointerdown', event => {
      handledTouch = false;
      const button = event.target.closest('[data-zoom-page]');
      touch = event.pointerType === 'touch' && event.isPrimary && button ?
        { id:event.pointerId, x:event.clientX, y:event.clientY, time:event.timeStamp,
          number:+button.dataset.zoomPage, moved:false } : undefined;
    });
    stage.addEventListener('pointermove', event => {
      if (touch?.id === event.pointerId && Math.hypot(event.clientX - touch.x, event.clientY - touch.y) > 12) {
        touch.moved = true;
      }
    });
    stage.addEventListener('pointercancel', () => { touch = undefined; });
    stage.addEventListener('pointerup', event => {
      if (!touch || event.pointerId !== touch.id) return;
      const { x, y, time, moved, number } = touch;
      touch = undefined;
      const dx = event.clientX - x;
      const dy = event.clientY - y;
      handledTouch = true;
      if (Math.abs(dx) >= 48 && Math.abs(dx) > 1.4 * Math.abs(dy)) {
        if (dx < 0) goForward();
        else goBack();
      } else if (!moved && Math.hypot(dx, dy) <= 12 && event.timeStamp - time < 500) {
        zoomPage(number);
      }
    });
    stage.addEventListener('click', event => {
      if (handledTouch && event.detail !== 0 && event.pointerType !== 'mouse') return;
      const button = event.target.closest('[data-zoom-page]');
      if (button) zoomPage(+button.dataset.zoomPage);
    });
    stage.parentElement.addEventListener('keydown', event => {
      if (viewer.open || event.defaultPrevented || event.altKey || event.metaKey || event.ctrlKey ||
          event.target.matches('input, select')) return;
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goBack();
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        goForward();
      }
    });
    listPages();
    render();
  },

  archive() {
    main.innerHTML = chapter('Bảo tàng số', 'Kho ảnh tư liệu', 'Xem ảnh, hiện vật, họa đồ và ghi công tác giả.') + `
    <div class="container section-pad"><div class="switches" aria-label="Lọc kho ảnh">
      <button data-filter="all">Tất cả</button><button data-filter="historic">Ảnh và văn kiện lịch sử</button><button data-filter="modern">Ảnh chụp hiện nay</button>
    </div><div class="archive-grid" id="collection"></div></div>`;
    const collection = main.querySelector('#collection');
    function filter(kind) {
      main.querySelectorAll('[data-filter]').forEach(button => button.setAttribute('aria-pressed', String(kind === button.dataset.filter)));
      const items = media.filter(item => {
        if (!item.webFile.endsWith('.webp')) return false;
        const historical = /tư liệu|lịch sử|Văn kiện/.test(item.classification);
        return kind === 'all' || (kind === 'historic' ? historical : !historical);
      });
      collection.innerHTML = items.map(item => `<figure><button class="page-image" type="button" data-media="${item.id}" aria-label="Xem lớn: ${escapeHtml(item.label)}">${photo(item.id)}</button>
        <figcaption><b>${escapeHtml(item.label)}</b><br>${escapeHtml(item.author || '')}</figcaption></figure>`).join('');
    }
    main.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => filter(button.dataset.filter)));
    collection.addEventListener('click', event => {
      const item = files.get(event.target.closest('[data-media]')?.dataset.media);
      if (item) openImage('media/' + item.webFile, item.label, `${escapeHtml(item.author)} · ${escapeHtml(item.license)} · <a href="${escapeHtml(item.source)}">Hồ sơ gốc ↗</a>`);
    });
    filter('all');
  },

  sources() {
    main.innerHTML = chapter('Bảo tàng số', 'Nguồn tư liệu', 'Ấn bản tạp chí, hồ sơ gốc và ghi công tác giả hình ảnh.') + `
    <div class="container source-list section-pad">
      <h2>Tạp chí và phương pháp</h2><p><em>Malaysia — Chuyện kể một quốc gia</em>, V5.3, 22 trang. Tổ 2 · 11AP · THPT Châu Văn Liêm.</p>
      <p>Thứ tự chuyên mục, tên bài và trò chơi bám theo ấn bản giấy. Những thông tin bổ sung, như mốc Niah được UNESCO ghi danh, có đường dẫn đến hồ sơ chính thức.</p>
      <p>Tranh bìa, cảnh thương cảng thế kỷ XV và hình minh họa trang phục là minh họa biên tập từ tạp chí. Tuyến giao thương và sơ đồ kết cấu Petronas giải thích nguyên lý.</p>
      <h2>Hồ sơ đối chiếu</h2><ul>${Object.keys(sources).map(key => `<li>${source(key)}</li>`).join('')}</ul>
      <h2>Ghi công hình ảnh trong bộ sưu tập</h2><ul>${media.map(item => `<li><a href="${escapeHtml(item.source)}">${escapeHtml(item.label)}</a> · ${escapeHtml(item.author || '')} · ${item.license_url ? `<a href="${escapeHtml(item.license_url)}">${escapeHtml(item.license)}</a>` : escapeHtml(item.license)}</li>`).join('')}</ul>
    </div>`;
  }
};

document.querySelectorAll('.mast nav a').forEach(link => {
  if (link.getAttribute('href') === currentRoute + '/') link.setAttribute('aria-current', 'page');
});
const featureModules = {
  map: () => import('./map-room.js'),
  heritage: () => import('./heritage-room.js'),
  petronas: () => import('./petronas-room.js'),
  challenge: () => import('./challenge-room.js')
};
if (featureModules[currentRoute]) {
  const { render } = await featureModules[currentRoute]();
  render({ main, chapter, photo, read, source, openImage, files, escapeHtml });
} else {
  await (views[currentRoute] || views.home)();
}
if (location.hash) {
  const id = decodeURIComponent(location.hash.slice(1));
  document.getElementById(id)?.scrollIntoView();
}
