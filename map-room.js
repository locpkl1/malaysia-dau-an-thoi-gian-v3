const places = [
  ['kuala-lumpur','Kuala Lumpur',101.687,3.139,'Đô thị','Tây','Thủ đô của Malaysia. Những công trình quanh Quảng trường Merdeka và tháp đôi Petronas kể về hai giai đoạn phát triển của thành phố.','skyline','petronas/'],
  ['putrajaya','Putrajaya',101.696,2.926,'Đô thị','Tây','Trung tâm hành chính liên bang, nằm về phía nam Kuala Lumpur. Nhà thờ Hồi giáo Putra là một điểm nhận diện bên hồ.','putra'],
  ['melaka','Melaka',102.250,2.189,'Giao thương','Tây','Cảng Melaka phát triển ở thế kỷ XV, nơi tàu buôn trao đổi tơ lụa, đồ sứ, vải vóc, hồ tiêu và thiếc. Hàng hóa, con người và tín ngưỡng cùng đi qua eo biển.','edition/melaka-port.webp','timeline/#melaka'],
  ['george-town','George Town',100.328,5.414,'Di sản','Tây','Đô thị cảng ở Penang, được UNESCO ghi danh cùng Melaka năm 2008. Những dãy nhà phố từng phục vụ cả buôn bán và sinh hoạt.','george','heritage/#twin-cities'],
  ['kedah','Kedah',100.367,6.13,'Giao thương','Tây','Vùng ven biển phía bắc bán đảo Mã Lai từng là một trung tâm giao thương. Kedah cũng là quê hương của Tunku Abdul Rahman.','edition/bujang.webp','timeline/#kedah'],
  ['bujang','Thung lũng Bujang',100.428,5.744,'Di sản','Tây','Các đền và di tích khảo cổ ở thung lũng cho thấy cư dân từng giao lưu với nhiều vùng đất.','edition/bujang.webp','timeline/#kedah'],
  ['terengganu','Terengganu',103.131,5.329,'Di sản','Tây','Bang ở bờ đông bán đảo. Bia đá Terengganu đầu thế kỷ XIV là dấu vết sớm về sự hiện diện của Hồi giáo ở vùng đất này.','edition/terengganu.webp','timeline/#terengganu'],
  ['sabah','Sabah',116.9,5.4,'Di sản','Đông','Bang ở phía đông bắc Borneo, nơi có lễ hội thu hoạch Kaamatan.','', 'heritage/#festivals'],
  ['sarawak','Sarawak',113.8,2.7,'Di sản','Đông','Phần phía tây của Malaysia trên đảo Borneo. Gawai Dayak là lễ hội thu hoạch của nhiều cộng đồng Dayak.','gawai-sign','heritage/#festivals'],
  ['niah','Hang động Niah',113.784,3.819,'Di sản','Đông','Quần thể hang động ở Sarawak lưu lại bằng chứng con người tương tác với rừng mưa từ ít nhất 50.000 năm trước.','edition/niah.webp','timeline/#niah'],
  ['strait','Eo biển Malacca',100.7,3.5,'Giao thương','Tây','Tuyến hàng hải nối phía Ấn Độ Dương với các vùng biển Đông Nam Á. Vị trí này giúp giải thích vì sao Melaka trở thành một thương cảng lớn.','old-map','timeline/#port']
].map(([id,name,lon,lat,category,region,text,image,link]) => ({
  id, name, x:(lon-94)*1000/29, y:(12-lat)*540/14.7, category, region, text, image, link
}));
const routes = [
  ['M26 199 Q110 227 176 296 T284 360','Ấn Độ',25,181],
  ['M868 32 C703 113 543 178 453 310 S395 424 284 360','Trung Quốc',746,59],
  ['M215 479 Q256 425 284 360','Sumatra',146,492]
];

export function render({ main, chapter, photo, source }) {
  const modes = [['today','Hiện đại'],['trade','Thế kỷ XV'],['early','Trước Melaka']];
  const params = new URL(location.href).searchParams;
  let era = modes.some(([id]) => id === params.get('era')) ? params.get('era') : 'today';
  let selected = places.find(place => place.id === params.get('place')) || places[2];
  let filter = 'Tất cả';
  let zoom = 1;
  let x = 0;
  let y = 0;
  let drag;
  const svg = window.MAP_EXHIBIT.background;
  main.innerHTML = chapter('Trang 06 · Địa lý và giao thương', 'Một đất nước, hai miền lãnh thổ',
    'Biển Đông nằm giữa bán đảo Mã Lai và phần Malaysia trên đảo Borneo. Chọn một địa danh để đọc câu chuyện của nơi ấy.', 6) + `
    <section class="container section-pad map-room">
      <div class="map-toolbar"><div class="switches" aria-label="Thời kỳ">${modes.map(([id,label]) => `<button data-era="${id}">${label}</button>`).join('')}</div><div class="switches map-zoom" aria-label="Ứng dụng bản đồ"><button id="zoom-out" aria-label="Thu nhỏ">−</button><button id="zoom-in" aria-label="Phóng to">+</button><button id="zoom-reset">Đặt lại</button></div></div>
      <div class="map-layout">
        <div><div class="map-viewport">
          <svg id="atlas" viewBox="0 0 1000 540" aria-label="Bản đồ Malaysia. Có thể dùng các phím mũi tên để kéo khi đã phóng to." role="group" tabindex="0">
            <g id="base-map">${svg}</g>
            <g class="trade-layer" hidden>${routes.map(([d,label,lx,ly]) => `<path d="${d}" pathLength="100"/><text x="${lx}" y="${ly}">${label}</text>`).join('')}</g>
            <g id="map-markers">${places.map((p,i) => `<g class="pin ${p.category === 'Giao thương' ? 'port-pin' : ''}" data-place="${p.id}" transform="translate(${p.x} ${p.y})" aria-hidden="true"><circle r="15"/><text dy=".36em" text-anchor="middle">${i+1}</text></g>`).join('')}</g>
          </svg></div>
          <p class="caption" id="map-context"></p>
          <p class="caption">Đường bờ và biên giới hiện đại từ ${source('map','Natural Earth (1:110m)')}. Biểu tượng bang đặt theo vị trí đại diện.</p>
        </div>
        <section class="map-panel" id="place-detail" aria-live="polite"></section>
      </div>
      <div class="map-index"><div class="switches" aria-label="Lọc địa danh">${['Tất cả','Đô thị','Giao thương','Di sản','Tây','Đông'].map(value => `<button data-map-filter="${value}">${value === 'Tây' ? 'Bán đảo Mã Lai' : value === 'Đông' ? 'Đông Malaysia' : value}</button>`).join('')}</div>
      <div id="place-buttons" aria-label="Danh sách địa danh"></div></div>
      <p class="caption map-cross"><a href="timeline/">Dòng thời gian ↗</a> <a href="heritage/">Di sản ↗</a> <a href="petronas/">Kiến trúc ↗</a></p>
    </section>`;
  const atlas = main.querySelector('#atlas');
  const detail = main.querySelector('#place-detail');
  const buttons = main.querySelector('#place-buttons');
  const modeButtons = [...main.querySelectorAll('[data-era]')];
  const filterButtons = [...main.querySelectorAll('[data-map-filter]')];
  const visible = place => filter === 'Tất cả' || place.category === filter || place.region === filter;
  function filterPlaces() {
    const active = document.activeElement?.dataset.pick;
    buttons.innerHTML = places.map((p,i) => visible(p) ? `<button data-pick="${p.id}"><span aria-hidden="true">${i+1}</span>${p.name}</button>` : '').join('');
    if (active) buttons.querySelector(`[data-pick="${active}"]`)?.focus();
    filterButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.mapFilter === filter)));
    atlas.querySelectorAll('[data-place]').forEach(pin => pin.toggleAttribute('hidden', !visible(places.find(p => p.id === pin.dataset.place))));
  }
  function display() {
    const showRoutes = era === 'trade' && ['melaka','strait'].includes(selected.id);
    atlas.dataset.era = era;
    atlas.querySelector('.trade-layer').toggleAttribute('hidden', !showRoutes);
    atlas.querySelectorAll('[data-place]').forEach(pin => pin.classList.toggle('selected', pin.dataset.place === selected.id));
    modeButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.era === era)));
    buttons.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.pick === selected.id)));
    const placeImage = selected.image.includes('/') ? `<img src="${selected.image}" alt="${selected.name}" loading="lazy">` : selected.image ? photo(selected.image) : '';
    const credit = selected.id === 'melaka' ? 'Minh họa AI · tạp chí, trang 05' :
      selected.image.startsWith('edition/') ? 'Ảnh trong tạp chí, trang 04' : '';
    detail.innerHTML = `<p class="eyebrow">${selected.category} · ${selected.region === 'Tây' ? 'Bán đảo Mã Lai và eo biển' : 'Đông Malaysia'}</p>
      <h2>${selected.name}</h2><p>${selected.text}</p>${placeImage ? `<figure>${placeImage}${credit ? `<figcaption>${credit}</figcaption>` : ''}</figure>` : ''}
      ${selected.link ? `<a class="text-link" href="${selected.link}">Đi tiếp câu chuyện ↗</a>` : ''}
      ${era === 'trade' ? `<figure class="historic-map">${photo('old-map')}<figcaption>Melaka trong Atlas Miller (1519), Wikimedia Commons.</figcaption></figure>` : ''}`;
    main.querySelector('#map-context').textContent = showRoutes ?
      'Tuyến biển thế kỷ XV được vẽ minh họa cho hướng giao thương giữa Melaka, Trung Quốc, Ấn Độ và Sumatra.' :
      era === 'early' ? 'Theo dấu Niah, Bujang và Terengganu trên địa hình hiện đại.' :
      era === 'trade' ? 'Chọn Melaka hoặc eo Malacca để xem các hướng tàu buôn. Nền địa lý dùng đường bờ hiện đại.' :
      'Chọn địa danh hoặc nhóm chủ đề. Dùng + / − để đổi tỉ lệ, rồi kéo hoặc dùng phím mũi tên để di chuyển.';
  }
  function select(id) {
    selected = places.find(place => place.id === id);
    display();
  }
  modeButtons.forEach(button => button.addEventListener('click', () => {
    era = button.dataset.era;
    filter = 'Tất cả';
    filterPlaces();
    select(era === 'early' ? 'niah' : 'melaka');
  }));
  filterButtons.forEach(button => button.addEventListener('click', () => {
    filter = button.dataset.mapFilter;
    filterPlaces();
    if (!visible(selected)) select(places.find(visible).id);
    else display();
  }));
  buttons.addEventListener('click', event => {
    const button = event.target.closest('[data-pick]');
    if (button) select(button.dataset.pick);
  });
  atlas.addEventListener('click', event => {
    const pin = event.target.closest('[data-place]');
    if (pin && !drag?.moved) select(pin.dataset.place);
  });
  function frame() {
    const w = 1000 / zoom, h = 540 / zoom;
    x = Math.max(0, Math.min(1000-w,x));
    y = Math.max(0, Math.min(540-h,y));
    atlas.setAttribute('viewBox', `${x} ${y} ${w} ${h}`);
    atlas.classList.toggle('can-pan', zoom > 1);
    main.querySelector('#zoom-in').disabled = zoom === 4;
    main.querySelector('#zoom-out').disabled = zoom === 1;
  }
  function scale(delta) {
    const next = Math.max(1, Math.min(4, zoom + delta));
    x += 500/zoom - 500/next; y += 270/zoom - 270/next; zoom = next;
    frame();
  }
  main.querySelector('#zoom-in').addEventListener('click', () => scale(0.5));
  main.querySelector('#zoom-out').addEventListener('click', () => scale(-0.5));
  main.querySelector('#zoom-reset').addEventListener('click', () => { zoom = 1; frame(); });
  atlas.addEventListener('pointerdown', event => {
    drag = undefined;
    if (zoom === 1 || event.button !== 0 || event.target.closest('.pin')) return;
    drag = { id:event.pointerId, clientX:event.clientX, clientY:event.clientY, x, y, moved:false };
    atlas.setPointerCapture(event.pointerId);
  });
  atlas.addEventListener('pointermove', event => {
    if (!drag || drag.id !== event.pointerId || !atlas.hasPointerCapture(event.pointerId)) return;
    const ratio = 1000 / (zoom * atlas.getBoundingClientRect().width);
    x = drag.x + (drag.clientX - event.clientX) * ratio;
    y = drag.y + (drag.clientY - event.clientY) * ratio;
    drag.moved = true;
    frame();
  });
  atlas.addEventListener('keydown', event => {
    const change = {ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[event.key];
    if (!change || zoom === 1) return;
    event.preventDefault();
    x += change[0] * 65/zoom; y += change[1] * 65/zoom;
    frame();
  });
  filterPlaces();
  display();
  frame();
}
