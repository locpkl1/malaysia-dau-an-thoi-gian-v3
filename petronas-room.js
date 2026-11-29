const specifications = [['452 m','Chiều cao mỗi tháp'],['88','Tầng mỗi tháp'],['1999','Năm khánh thành'],['41–42','Hai tầng nối bởi Skybridge']];
const layers = [
  ['spires','Đỉnh tháp','Hình dáng thu nhỏ dần và đỉnh nhọn tạo đường viền nổi bật khi nhìn từ xa. Chiều cao kiến trúc tính đến đỉnh là 452 m.'],
  ['body','Thân tháp','Hai tòa cùng có 88 tầng. Những mảng thép không gỉ và kính bám theo hình học của mặt bằng.'],
  ['bridge','Skybridge','Cầu hai tầng ở độ cao khoảng 170 m, dài 58,4 m. Liên kết cho phép hai tháp chuyển động tương đối khi gió tác động.']
];
const tower = 'M-45 390V151H-37V108H-29V75H-22V54H-14V43H-8V26H-3V4H3V26H8V43H14V54H22V75H29V108H37V151H45V390Z';
const floors = Array.from({length:24}, (_,i) => `<path d="M-44 ${160+i*9}h88"/>`).join('');

export function render({ main, chapter, photo, source }) {
  main.innerHTML = chapter('Trang 20 · Kiến trúc kể chuyện','Giải mã Petronas','Dấu ấn của một Malaysia hiện đại',20) + `
    <section class="container petronas-opening">
      <figure>${photo('petronas-dusk', true)}<figcaption>Tháp đôi Petronas lúc chạng vạng · James Kerwin, <a href="https://commons.wikimedia.org/wiki/File:The_Twins_SE_Asia_2019_(49171985716).jpg">Wikimedia Commons</a>.</figcaption></figure>
      <div><p class="eyebrow">Kuala Lumpur · César Pelli</p><h2>Từ ý tưởng đến đường chân trời</h2><p>Đầu thập niên 1990, Petronas cần một trụ sở mới. César Pelli dùng hình học Hồi giáo làm điểm xuất phát và phát triển hình khối cho hai tòa nhà cao tầng.</p>
      <dl class="specs">${specifications.map(([value,label]) => `<div><dt>${value}</dt><dd>${label}</dd></div>`).join('')}</dl>
      ${source('towers','Biên niên xây dựng ↗')}</div>
    </section>
    <section class="lab-section" id="geometry"><div class="container lab-layout">
      <div><p class="eyebrow">Mặt bằng</p><h2>Bí mật từ hai hình vuông</h2><p>Giữ một hình vuông đứng yên và xoay hình còn lại quanh tâm. Ở góc 45°, tám đỉnh cách đều nhau về góc quanh tâm. Những phần bo cong trong thiết kế tòa nhà giúp mở rộng diện tích sử dụng.</p><button id="angle-preset" type="button" class="button">Xoay đến 45°</button></div>
      <div class="drawing geometry-drawing">
        <svg viewBox="0 0 320 270" role="img" aria-label="Sơ đồ hai hình vuông đồng tâm"><defs><pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#e6dbc7"/></pattern></defs>
          <rect width="320" height="270" fill="url(#grid)"/><circle cx="160" cy="135" r="110" fill="none" stroke="#9b8057" stroke-dasharray="3 5"/>
          <path d="M23 135h274M160 10v250" stroke="#a5957a" stroke-dasharray="5 6"/>
          <rect width="148" height="148" x="86" y="61" fill="#3b62414a" stroke="#285443" stroke-width="2"/>
          <rect id="rotor" width="148" height="148" x="86" y="61" fill="#a8402c48" stroke="#913d30" stroke-width="3"/>
          <circle cx="160" cy="135" r="4.5" fill="#102c40"/></svg>
        <label for="angle">Góc xoay <output id="angle-value" for="angle">0°</output></label>
        <input id="angle" type="range" min="0" max="45" value="0" step="1">
        <p id="angle-status" class="caption" role="status">Hai hình vuông đang chồng khít.</p>
      </div>
    </div></section>
    <section class="container gallery-room" id="skybridge"><div class="lab-layout">
      <div><p class="eyebrow">Mặt đứng và chuyển động</p><h2>Cây cầu giữa không trung</h2><p>Chọn một phần của công trình, sau đó kéo thanh mô phỏng để xem hai tháp dịch chuyển tương đối và cầu đổi vị trí theo.</p>
      <div class="switches" aria-label="Bộ phận công trình">${layers.map(([id,name]) => `<button data-layer="${id}">${name}</button>`).join('')}</div>
      <p class="component-note" id="component-note" aria-live="polite"></p>
      <label for="wind">Mô phỏng độ lệch <output id="wind-value" for="wind">Cân bằng</output></label><input id="wind" type="range" min="-12" max="12" value="0"><p class="caption">Chuyển động phóng đại để minh họa. Sơ đồ nguyên lý, không theo tỷ lệ.</p><p>${source('petronas','PETRONAS Twin Towers · Kết cấu công trình ↗')}</p></div>
      <div class="drawing"><svg id="tower-drawing" viewBox="0 0 400 422" aria-label="Mặt đứng giản lược tháp đôi với cầu nối ở tầng 41 và 42" role="img">
      <path d="M28 392H366M50 26V392M44 26H56M44 392H56" stroke="#8e7958" fill="none"/><text x="57" y="43">452 m</text>
      <g id="left-tower" transform="translate(125 0)"><path class="tower" d="${tower}"/><g class="floor-lines">${floors}</g><path class="spire" d="M-8 43H8L3 4H-3Z"/></g>
      <g id="right-tower" transform="translate(261 0)"><path class="tower" d="${tower}"/><g class="floor-lines">${floors}</g><path class="spire" d="M-8 43H8L3 4H-3Z"/></g>
      <path id="bridge-shape" d="M158 240H228L226 252H160Z" class="skybridge"/><path id="bridge-support" d="M164 253L188 295M222 253L198 295" fill="none" stroke="#886a39" stroke-width="3"/>
      <path d="M282 244H347" stroke="#8e7958" stroke-dasharray="4 4"/><text x="342" y="235" text-anchor="end">Tầng 41–42</text></svg></div>
    </div></section>`;
  const angle = main.querySelector('#angle');
  function rotate() {
    const value = Number(angle.value);
    main.querySelector('#rotor').setAttribute('transform', `rotate(${value} 160 135)`);
    main.querySelector('#angle-value').value = value + '°';
    main.querySelector('#angle-status').textContent = value === 45 ? 'Tám cánh sao hiện rõ ở góc 45°.' :
      value === 0 ? 'Hai hình vuông đang chồng khít.' : 'Tiếp tục xoay đến 45° để các cánh cách đều.';
  }
  angle.addEventListener('input', rotate);
  main.querySelector('#angle-preset').addEventListener('click', () => { angle.value = '45'; rotate(); });
  const drawing = main.querySelector('#tower-drawing');
  const buttons = [...main.querySelectorAll('[data-layer]')];
  function highlight(id) {
    drawing.dataset.layer = id;
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.layer === id)));
    main.querySelector('#component-note').textContent = layers.find(layer => layer[0] === id)[2];
  }
  buttons.forEach(button => button.addEventListener('click', () => highlight(button.dataset.layer)));
  main.querySelector('#wind').addEventListener('input', ({target}) => {
    const left = +target.value, right = -left*0.55;
    drawing.querySelector('#left-tower').setAttribute('transform', `translate(${125+left} 0)`);
    drawing.querySelector('#right-tower').setAttribute('transform', `translate(${261+right} 0)`);
    drawing.querySelector('#bridge-shape').setAttribute('d', `M${158+left} 240H${228+right}L${226+right} 252H${160+left}Z`);
    drawing.querySelector('#bridge-support').setAttribute('d', `M${164+left} 253L${188+(left+right)/2} 295M${222+right} 253L${198+(left+right)/2} 295`);
    main.querySelector('#wind-value').value = left === 0 ? 'Cân bằng' : left < 0 ? 'Lệch về trái' : 'Lệch về phải';
  });
  highlight('bridge');
}
