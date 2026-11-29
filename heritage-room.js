const living = [
  ['songket','Songket','2021','Dệt thêm sợi ánh kim lên nền lụa hoặc bông để tạo hoa văn. Songket được mặc trong lễ cưới và những dịp trang trọng. Với người dệt, luồn từng sợi hoa văn là phần việc cần sự chính xác.','songket'],
  ['mak-yong','Mak Yong','2008','Sân khấu truyền thống ở Kelantan kết hợp diễn xuất, hát, múa và nhạc cụ. Nghệ nhân học vai diễn và nhịp điệu qua thực hành với những người có kinh nghiệm.','mak'],
  ['dondang','Dondang Sayang','2018','Các nghệ nhân ở Melaka dùng thơ pantun bốn câu để hát đối đáp theo nhạc. Người Malay, Baba Nyonya, Chitty và cộng đồng gốc Bồ Đào Nha cùng gìn giữ lối hát này.','dondang'],
  ['kebaya','Kebaya','2024','Chiếc áo mở phía trước thường được phối với vải quấn hoặc váy. Di sản ghi danh gồm cả kỹ năng may, thêu và cách mặc được truyền lại. Hồ sơ do năm nước Đông Nam Á cùng đệ trình.','kebaya']
];
const meals = [
  ['nasi','Nasi lemak','Cơm nấu nước cốt dừa, thường ăn cùng sambal, cá cơm, đậu phộng và trứng. Quen thuộc trong bữa sáng và các hàng quán.'],
  ['satay','Satay','Những xiên thịt tẩm gia vị nướng trên than, hay ăn cùng sốt đậu phộng. Một món thường gặp ở chợ đêm và các dịp tụ họp.'],
  ['roti','Roti canai','Bánh dẹt nhiều lớp, trở mặt trên chảo nóng. Món ăn gắn với các quán mamak, thường dùng với cà ri.'],
  ['roti','Teh tarik','Trà đen pha sữa được rót qua lại giữa hai ca để tạo bọt. Nhiều thực khách gọi một ly cùng roti canai.']
];
const festivals = [
  ['Hari Raya Aidilfitri','Đánh dấu kết thúc tháng Ramadan. Các gia đình Hồi giáo đi thăm nhau và mời khách dùng bữa.'],
  ['Tết Nguyên đán','Dịp sum họp của nhiều gia đình người Hoa, đi cùng những hoạt động mừng năm mới.'],
  ['Deepavali','Lễ hội ánh sáng của người theo đạo Hindu, thường có đèn dầu và trang trí trước cửa nhà.'],
  ['Gawai Dayak','Lễ mừng mùa thu hoạch tại Sarawak, gắn với nhiều cộng đồng Dayak.'],
  ['Kaamatan','Lễ hội thu hoạch tại Sabah, gắn với văn hóa trồng lúa và các cộng đồng bản địa.']
];
const architecture = [
  ['a-famosa','A Famosa','Sau năm 1511','Cổng Porta de Santiago là dấu tích còn lại của hệ thống thành lũy Bồ Đào Nha tại Melaka.'],
  ['stadthuys','Stadthuys','Giữa thế kỷ XVII','Trụ sở chính quyền Hà Lan tại Melaka, dễ nhận ra nhờ các mảng tường đỏ.'],
  ['samad','Sultan Abdul Samad','Cuối thế kỷ XIX','Tòa nhà hành chính ở Kuala Lumpur với tháp đồng hồ, mái vòm và những chi tiết mang cảm hứng Moorish.'],
  ['petronas','Petronas','1999','César Pelli kết hợp hình học Hồi giáo với kỹ thuật xây dựng cao tầng tại Kuala Lumpur.']
];
const clothing = [
  ['Songkok',24,10,'Mũ sẫm màu đội cùng Baju Melayu, thường gặp trong các dịp trang trọng.'],
  ['Áo dài tay',27,37,'Áo rộng, dài tay và quần dài tạo thành bộ Baju Melayu.'],
  ['Samping',26,61,'Tấm vải quấn hông, thường có hoa văn và được mặc bên ngoài quần.'],
  ['Áo Baju Kurung',75,34,'Áo nữ dáng rộng, dài qua hông, thường được kết hợp với váy dài.'],
  ['Váy dài',76,76,'Váy dài của bộ Baju Kurung, trang phục dùng cả trong sinh hoạt và dịp lễ.']
];

export function render({ main, chapter, photo, read, source, files, openImage, escapeHtml }) {
  const imageCaption = id => {
    const item = files.get(id);
    return `${escapeHtml(item.author)} · <a href="${item.source}">Ảnh gốc ${escapeHtml(item.license)}</a>`;
  };
  const plate = (id, className = '') => `<figure class="${className}"><button type="button" class="page-image" data-gallery="${id}" aria-label="Xem lớn: ${escapeHtml(files.get(id).label)}">${photo(id)}</button><figcaption>${imageCaption(id)}</figcaption></figure>`;
  const sectionHead = (n, name) => `<p class="eyebrow"><a href="${read(n)}">Trang ${n} · Tạp chí</a></p><h2>${name}</h2>`;
  main.innerHTML = chapter('Trang 15–19 · Con người và di sản', 'Những di sản vẫn đang sống',
    'Từ tấm vải Songket đến phố cổ Melaka. Mỗi phòng trưng bày gắn một hiện vật với đời sống của cộng đồng làm nên nó.', 15) + `
    <nav class="container gallery-nav" aria-label="Các phòng trưng bày">
      ${[['living','Di sản phi vật thể'],['food','Ẩm thực'],['festivals','Lễ hội'],['clothes','Trang phục'],['architecture','Kiến trúc']].map(([id,label]) => `<a href="heritage/#${id}">${label}</a>`).join('')}
    </nav>
    <section class="container gallery-room" id="living">${sectionHead(15,'Nghề dệt, sân khấu và câu hát')}
      ${living.map(([id,name,year,note,reference]) => `<article class="gallery-feature">${plate(id)}<div>
      <p class="eyebrow">UNESCO · ${year}</p><h3>${name}</h3><p>${note}</p><a class="text-link" href="${reference === 'kebaya' ? read(17) : read(15)}">Đọc trong tạp chí ↗</a><p class="caption">${source(reference,'Hồ sơ và video từ UNESCO ↗')}</p></div></article>`).join('')}
    </section>
    <section class="food-band" id="food"><div class="container gallery-room">${sectionHead(16,'Hương vị thường ngày')}
      <div class="food-layout"><div class="food-photos">${['nasi','satay','roti'].map(id => plate(id)).join('')}</div>
      <dl class="exhibit-list">${meals.map(([,name,note]) => `<div><dt>${name}</dt><dd>${note}</dd></div>`).join('')}</dl></div>
      <p class="caption">${source('food','Đọc mở rộng · Tourism Malaysia ↗')}</p>
    </div></section>
    <section class="container gallery-room" id="festivals">${sectionHead(16,'Những ngày hội')}
      <div class="food-layout">${plate('gawai-sign')}<dl class="exhibit-list">${festivals.map(([name,note]) => `<div><dt>${name}</dt><dd>${note}</dd></div>`).join('')}</dl></div>
    </section>
    <section class="wardrobe-band" id="clothes"><div class="container gallery-room">${sectionHead(17,'Câu chuyện qua từng nếp áo')}
      <div class="wardrobe-layout"><figure><div class="hotspot-plate"><img src="edition/clothing-study.webp" alt="Minh họa Baju Melayu ở bên trái và Baju Kurung ở bên phải" loading="lazy">
      ${clothing.map(([name,x,y],i) => `<button data-garment="${i}" style="left:${x}%;top:${y}%" aria-label="${name}">${i+1}</button>`).join('')}</div><figcaption>Minh họa trang phục từ tạp chí · trang 17.</figcaption></figure>
      <div><div class="switches garment-index">${clothing.map(([name],i) => `<button data-garment="${i}">${name}</button>`).join('')}</div><div class="garment-fact" aria-live="polite"></div>
      <p>Malaysia còn có Cheongsam của người Hoa, Sari của người Ấn và nhiều trang phục bản địa ở Sabah và Sarawak.</p></div></div>
    </div></section>
    <section class="container gallery-room" id="architecture">${sectionHead(18,'Lịch sử qua những công trình')}
      ${architecture.map(([id,name,year,note]) => `<article class="gallery-feature">${plate(id)}<div>
      <p class="eyebrow">${year}</p><h3>${name}</h3><p>${note}</p>${id === 'petronas' ? '<a class="text-link" href="petronas/">Mở phòng kết cấu ↗</a>' : ''}</div></article>`).join('')}
      <article id="twin-cities" class="gallery-feature">${plate('george')}<div><p class="eyebrow">Trang 19 · UNESCO 2008</p><h3>Hai thành phố, một di sản</h3><p>Melaka lưu dấu các thời kỳ vương quốc Melaka, Bồ Đào Nha và Hà Lan. George Town cho thấy ảnh hưởng của thời Anh và lối sống của cư dân thương cảng. UNESCO ghi danh chung hai khu phố lịch sử năm 2008.</p><p>${source('cities','Hồ sơ Di sản thế giới ↗')}</p><a class="text-link" href="map/?place=george-town">Xem George Town trên bản đồ ↗</a></div></article>
    </section>`;
  const spots = [...main.querySelectorAll('[data-garment]')];
  function show(index) {
    const [name,,,text] = clothing[index];
    spots.forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.garment) === index)));
    main.querySelector('.garment-fact').innerHTML = `<h3>${name}</h3><p>${text}</p>`;
  }
  spots.forEach(button => button.addEventListener('click', () => show(+button.dataset.garment)));
  main.addEventListener('click', event => {
    const item = files.get(event.target.closest('[data-gallery]')?.dataset.gallery);
    if (item) openImage('media/' + item.webFile, item.label, imageCaption(item.id), true);
  });
  show(0);
}
