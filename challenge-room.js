const cards = [
  {id:'A', digit:'8', name:'Stadthuys', date:'Giữa thế kỷ XVII', credit:'© CEphoto, Uwe Aranas', alt:'Tòa nhà gỗ và tường đỏ tại Melaka'},
  {id:'B', digit:'3', name:'Tháp đôi Petronas', date:'1999', alt:'Hai tòa tháp cao nối với nhau bằng một cây cầu'},
  {id:'C', digit:'6', name:'A Famosa', date:'Sau năm 1511', alt:'Cổng đá với vòm lớn'},
  {id:'D', digit:'1', name:'Tuyên bố Độc lập', date:'1957', alt:'Một văn kiện có khung và chữ viết'}
];
const order = ['C','A','D','B'];
const code = order.map(id => cards.find(card => card.id === id).digit).join('');
const key = 'malaysia-v6-museum-dossier';

export function render({ main, chapter, read, openImage }) {
  let selected = [];
  try {
    const saved = JSON.parse(sessionStorage.getItem(key) || '[]');
    if (Array.isArray(saved)) selected = [...new Set(saved)].filter(id => cards.some(card => card.id === id));
  } catch {}
  main.innerHTML = chapter('Trang 21 · Hồ sơ bảo tàng','Mật mã thất lạc',
    'Nhận diện bốn hiện vật rồi xếp từ xưa đến nay. Đọc các chữ số trên thẻ theo thứ tự đó để mở hồ sơ.',21) + `
    <section class="container dossier section-pad">
      <div class="dossier-artifacts">${cards.map(({id,digit,alt,credit}) => `<article class="evidence">
        <button type="button" class="evidence-photo" aria-label="Xem lớn ảnh thẻ ${id}" data-evidence="${id}"><img src="edition/artifact-${id.toLowerCase()}.webp" width="190" height="252" alt="${alt}"></button>
        <div class="evidence-meta"><span>Thẻ ${id}</span><strong>${digit}</strong></div>
        ${credit ? `<p class="evidence-credit">${credit}</p>` : ''}
        <button type="button" class="place-card" data-card="${id}">Chọn thẻ ${id}</button>
      </article>`).join('')}</div>
      <div class="dossier-workspace"><div class="clues"><h2>Manh mối</h2><ol>
        <li>Văn kiện tuyên bố độc lập của Liên bang Malaya.</li>
        <li>Dấu tích thành lũy có nguồn gốc từ cuộc xâm lược năm 1511.</li>
        <li>Biểu tượng kiến trúc Kuala Lumpur khánh thành năm 1999.</li>
        <li>Trụ sở chính quyền Hà Lan ở Melaka.</li></ol>
        <details><summary>Gợi ý khi bí</summary><p>Hãy bắt đầu từ cổng thành. Sau đó tìm công trình ra đời khi Hà Lan cai trị Melaka. Văn kiện độc lập xuất hiện trước khi hai tòa tháp được khánh thành.</p><a href="timeline/">Đối chiếu trên dòng thời gian ↗</a></details>
      </div>
      <div class="order-box"><h2>Thứ tự trưng bày</h2><p>Chọn thẻ để đưa vào dãy. Chọn lại một thẻ trong dãy để gỡ.</p>
        <ol class="order-slots" aria-label="Thứ tự hiện vật"></ol>
        <div class="actions"><button class="button" id="check-order" type="button">Kiểm tra thứ tự</button><button class="text-button" id="reset-order" type="button">Xếp lại</button></div>
        <form id="printed-code"><label for="code">Đã giải trên tạp chí giấy?</label><div><input id="code" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" placeholder="4 chữ số" required><button type="submit">Mở khóa</button></div></form>
        <p class="game-feedback" id="feedback" role="status"></p>
      </div></div>
      <section class="dossier-result" id="unlocked" hidden><p class="eyebrow">Hồ sơ đã mở</p><h2>Bốn hiện vật, bốn thời kỳ</h2>
        <ol>${order.map(id => {const card = cards.find(item => item.id === id); return `<li><b>${card.name}</b><span>${card.date}</span></li>`}).join('')}</ol>
        <p>Cổng thành, trụ sở Hà Lan, văn kiện độc lập và đường chân trời Kuala Lumpur lần lượt kể lại những bước chuyển trong lịch sử.</p><a class="text-link" href="./#credits">Khép lại hành trình ↗</a> <a class="text-link" href="${read(21)}">Về trang 21 ↗</a>
      </section>
    </section>`;
  const slots = main.querySelector('.order-slots');
  const result = main.querySelector('#unlocked');
  const feedback = main.querySelector('#feedback');
  const check = main.querySelector('#check-order');
  const choose = [...main.querySelectorAll('[data-card]')];
  function draw() {
    try { sessionStorage.setItem(key, JSON.stringify(selected)); } catch {}
    choose.forEach(button => button.setAttribute('aria-pressed', String(selected.includes(button.dataset.card))));
    slots.innerHTML = order.map((_,i) => {
      const card = cards.find(item => item.id === selected[i]);
      return `<li>${card ? `<button type="button" data-remove="${card.id}" aria-label="Gỡ thẻ ${card.id} ở vị trí ${i+1}"><span>${card.id}</span>${card.digit}</button>` : `<span class="empty-slot" aria-label="Vị trí trống ${i+1}">${i+1}</span>`}</li>`;
    }).join('');
    check.disabled = selected.length !== cards.length;
  }
  function hide() { result.hidden = true; feedback.textContent = ''; }
  function verify(input) {
    result.hidden = input !== code;
    feedback.textContent = result.hidden ?
      'Mật mã chưa khớp. Hãy kiểm tra thời kỳ của từng hiện vật rồi thử lại.' :
      'Chính xác. Hồ sơ cuối cùng đã mở.';
    if (!result.hidden) result.scrollIntoView({ block:'nearest' });
  }
  choose.forEach(button => button.addEventListener('click', () => {
    const id = button.dataset.card;
    selected = selected.includes(id) ? selected.filter(value => value !== id) : [...selected,id];
    hide(); draw();
  }));
  slots.addEventListener('click', event => {
    const id = event.target.closest('[data-remove]')?.dataset.remove;
    if (!id) return;
    selected = selected.filter(value => value !== id);
    hide(); draw();
    choose.find(button => button.dataset.card === id).focus();
  });
  check.addEventListener('click', () => verify(selected.map(id => cards.find(card => card.id === id).digit).join('')));
  main.querySelector('#printed-code').addEventListener('submit', event => {
    event.preventDefault();
    verify(main.querySelector('#code').value);
  });
  main.querySelector('#reset-order').addEventListener('click', () => {
    selected = []; main.querySelector('#code').value = ''; hide(); draw(); choose[0].focus();
  });
  main.querySelectorAll('[data-evidence]').forEach(button => button.addEventListener('click', () => {
    const card = cards.find(item => item.id === button.dataset.evidence);
    openImage('edition/artifact-' + card.id.toLowerCase() + '.webp', card.alt, `Thẻ ${card.id} · Số ${card.digit}${card.credit ? ' · ' + card.credit : ''}`);
  }));
  draw();
}
