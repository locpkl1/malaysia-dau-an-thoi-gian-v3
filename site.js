const exhibit=window.EXHIBIT;
const main=document.querySelector('main');
const dialogue=document.querySelector('#viewer');
const type=document.body.dataset.route || 'home';
const h=text=>String(text).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const copy=text=>h(text).replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>').replace(/\*([^*]+)\*/g,'<em>$1</em>').split(/\n\s*\n/).map(s=>'<p>'+s.replace(/\n/g,' ')+'</p>').join('');
const page=n=>exhibit.pages[n-1];
const media=new Map(exhibit.manifest.map(item=>[item.id,item]));
const image=(id,extra='')=>{
  const item=media.get(id);
  return item ? `<img src="media/${h(item.webFile)}" alt="${h(item.label)}" ${extra}>` : '';
};
const wrap=(title,lead,body)=>`<div class="container"><header class="page-head"><h1>${title}</h1>${lead?'<p class="lead">'+lead+'</p>':''}</header>${body}</div>`;
const nav=(selector)=>{
  for(const link of document.querySelectorAll('nav a')){
    if(link.getAttribute('href')===selector+'/')link.setAttribute('aria-current','page');
  }
};
const labels=[
  ['map','Hai bờ biển','Xác định Melaka và các địa danh ở hai phần lãnh thổ.'],
  ['timeline','Dòng chảy lịch sử','Theo dấu thương cảng, thời thuộc địa và hành trình độc lập.'],
  ['heritage','Di sản đang sống','Gặp người thợ dệt, tìm hiểu sân khấu và trang phục.'],
  ['archive','Kho ảnh tư liệu','Xem những hiện vật và hình ảnh dùng trong tạp chí.'],
  ['petronas','Giải mã Petronas','Xoay hai hình vuông để đọc mặt bằng tháp đôi.'],
  ['challenge','Thử thách nhà sử học','Mười lăm câu hỏi đi từ Melaka đến Kuala Lumpur.']
];
const timeline=[
  ['≈ 1400','Vương quốc Melaka hình thành','Dưới thời Parameswara, Melaka phát triển nhờ vị trí bên tuyến giao thương hàng hải.'],
  ['1511','Bồ Đào Nha chiếm Melaka','Melaka là một điểm trung chuyển quan trọng trên tuyến biển Đông – Tây.'],
  ['1641','Hà Lan chiếm Melaka','Hà Lan phối hợp với Johor đánh bại Bồ Đào Nha.'],
  ['1824','Hiệp ước Anh–Hà Lan','Hiệp ước đưa Melaka về phía Anh.'],
  ['1941–45','Nhật Bản chiếm đóng Malaya','Cuộc tiến công bắt đầu tháng 12/1941, trong Chiến tranh thế giới thứ hai.'],
  ['1946','Liên hiệp Malaya','Kế hoạch Liên hiệp Malaya gặp nhiều phản đối.'],
  ['1948','Liên bang Malaya ra đời','Liên bang Malaya thay thế Liên hiệp Malaya.'],
  ['1955','Liên minh thắng cử','Các tổ chức chính trị đại diện người Malay, người Hoa và người Ấn hợp tác trong cuộc bầu cử.'],
  ['1956','Đàm phán tại London','Tunku Abdul Rahman dẫn đầu đoàn đại biểu đàm phán về độc lập.'],
  ['1957','Liên bang Malaya độc lập','Ngày 31/8, Tunku đọc tuyên bố độc lập ở sân vận động Merdeka.'],
  ['1963','Thành lập Malaysia','Ngày 16/9, Malaysia thành lập gồm Malaya, Sabah, Sarawak và Singapore.'],
  ['1965','Singapore tách khỏi Malaysia','Singapore rời Liên bang Malaysia ngày 9/8.'],
  ['1967','Malaysia tham gia sáng lập ASEAN','Cùng Indonesia, Philippines, Singapore và Thái Lan, Malaysia thành lập ASEAN ngày 8/8.']
];
const videos={
  songket:'https://ich.unesco.org/en/RL/songket-01505',
  'mak-yong':'https://ich.unesco.org/en/RL/mak-yong-00167',
  dondang:'https://ich.unesco.org/en/video/46656'
};
const routes={
  home(){
    main.innerHTML=`<section class="hero"><div><h1>Malaysia</h1><span class="calligraphy">Dấu ấn thời gian</span><p>Từ thương cảng Melaka đến tháp đôi Petronas.</p><a class="button" href="read/">Đọc tạp chí</a></div>
    <figure>${image('cover','fetchpriority="high"')}</figure></section>
    <ul class="entry-list">${labels.map(([slug,title,desc])=>`<li><h3>${title}</h3><p>${desc}</p><a href="${slug}/">Mở ${title.toLowerCase()}</a></li>`).join('')}</ul>`;
  },
  map(){
    const {background,points}=window.MAP_EXHIBIT;
    main.innerHTML=wrap('Đất nước bên <em>hai bờ biển</em>','Chọn một điểm trên bản đồ để tìm hiểu địa danh.',`<div class="map-stage">
    <svg viewBox="0 0 1000 540" role="img" aria-label="Bản đồ Malaysia và vùng lân cận">${background}</svg>
    ${points.map((p,i)=>`<button type="button" data-point="${i}" style="left:${p.x/10}%;top:${p.y/5.4}%" aria-label="${h(p.name)}" aria-pressed="false">${i+1}</button>`).join('')}</div>
    <div class="map-info"><div class="buttons">${points.map((p,i)=>`<button class="chip" data-point="${i}" aria-pressed="false">${h(p.name)}</button>`).join('')}</div><section aria-live="polite" id="point-detail"></section></div>
    <p class="caption">Bản đồ giản lược từ Natural Earth. Dấu chấm Sabah và Sarawak đại diện cho vị trí của bang.</p>`);
    function select(index){
      const point=points[index];
      document.querySelector('#point-detail').innerHTML='<h3>'+h(point.name)+'</h3><p>'+h(point.description)+'</p>';
      document.querySelectorAll('[data-point]').forEach(button=>button.setAttribute('aria-pressed',String(+button.dataset.point===index)));
    }
    document.querySelectorAll('[data-point]').forEach(button=>button.addEventListener('click',()=>select(+button.dataset.point)));
    select(3);
  },
  timeline(){
    main.innerHTML=wrap('Dòng chảy <em>lịch sử</em>','Từ thương cảng Melaka thế kỷ XV đến vai trò của Malaysia trong ASEAN.',`<ol class="timeline-list">${timeline.map(([date,event,note],i)=>`<li><details ${[0,9,10].includes(i)?'open':''}><summary><b>${date}</b><span>${event}</span></summary><p>${note}</p></details></li>`).join('')}</ol>`);
  },
  heritage(){
    const pieces=[['songket','Songket'],['mak-yong','Mak Yong'],['dondang','Dondang Sayang']];
    main.innerHTML=wrap('Những di sản <em>vẫn đang sống</em>','Nghề dệt, sân khấu, hát đối đáp và trang phục của các cộng đồng Malaysia.',`<div class="exhibits">
    ${pieces.map(([id,title])=>`<article>${image(id,'loading="lazy"')}<h3>${title}</h3>${id==='dondang'?'<p class="caption">Trang nhan đề tuyển tập pantun cổ.</p>':''}${copy(page(12).sections[title])}<a href="${videos[id]}">Xem tư liệu UNESCO</a></article>`).join('')}</div>
    <div class="wardrobe"><figure>${image('fashion','loading="lazy"')}<figcaption class="caption">Minh họa Baju Melayu và Baju Kurung.</figcaption></figure><section><h2>Qua từng nếp áo</h2>${['Baju Melayu','Baju Kurung','Kebaya'].map(title=>'<h3>'+title+'</h3>'+copy(page(14).sections[title])).join('')}</section></div>`);
  },
  archive(){
    const available=exhibit.manifest.filter(item=>item.webFile && item.original && !item.classification.startsWith('Bản đồ'));
    main.innerHTML=wrap('Kho <em>ảnh tư liệu</em>','Chọn một hiện vật hoặc ảnh để xem lớn và đọc thông tin nguồn.',`<div class="buttons"><button class="chip" data-kind="all">Tất cả</button><button class="chip" data-kind="past">Ảnh và văn kiện lịch sử</button><button class="chip" data-kind="present">Ảnh chụp hiện nay</button></div><div class="archive-grid" id="gallery"></div>`);
    const past=item=>/tư liệu|lịch sử|Văn kiện/.test(item.classification);
    const show=kind=>{
      document.querySelectorAll('[data-kind]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.kind===kind)));
      document.querySelector('#gallery').innerHTML=available.filter(item=>kind==='all'||(kind==='past'?past(item):!past(item))).map(item=>`<figure><button data-image="${h(item.id)}" aria-label="Xem lớn: ${h(item.label)}">${image(item.id,'loading="lazy"')}</button><figcaption><b>${h(item.label)}</b><div class="caption">${h(item.classification)}${item.notes?.includes('cạnh ảnh')?' · © '+h(item.author)+' · '+h(item.license):''}</div></figcaption></figure>`).join('');
    };
    document.querySelectorAll('[data-kind]').forEach(button=>button.addEventListener('click',()=>show(button.dataset.kind)));
    document.querySelector('#gallery').addEventListener('click',e=>{
      const button=e.target.closest('[data-image]');
      if(!button)return;
      const item=media.get(button.dataset.image);
      document.querySelector('#viewer-body').innerHTML=image(item.id)+`<p><strong>${h(item.label)}</strong> · ${h(item.author)}</p><p class="caption">${h(item.license)} · <a href="${h(item.source)}">Xem hồ sơ gốc</a></p>`;
      dialogue.showModal();
    });
    show('all');
  },
  petronas(){
    main.innerHTML=wrap('Giải mã <em>Petronas</em>','452 m · 88 tầng mỗi tháp · Khánh thành năm 1999.',`<div class="petronas-visual">${image('petronas')}<section>
    <h2>Hai hình vuông</h2><p>Kiến trúc sư César Pelli lấy cảm hứng từ hình học Hồi giáo. Kéo thanh trượt đến 45° để thấy đường bao ngôi sao tám cánh.</p>
    <div class="geometry-control"><svg viewBox="0 0 320 320" role="img" aria-label="Hai hình vuông đồng tâm tạo hình tám cánh"><circle cx="160" cy="160" r="135" fill="none" stroke="#bc955c" stroke-dasharray="4 6"/><rect width="184" height="184" x="68" y="68" fill="#294a3b33" stroke="#294a3b" stroke-width="3"/><rect id="rotor" width="184" height="184" x="68" y="68" fill="#a52b2b2b" stroke="#a52b2b" stroke-width="3"/></svg>
    <label for="angle">Góc xoay <output id="value">0°</output></label><input id="angle" type="range" min="0" max="45" value="0" step="1"></div>
    <p><strong>Skybridge</strong> nối hai tòa tháp ở tầng 41 và 42. Kết cấu cầu thích ứng với chuyển động của hai tháp dưới tác động của gió.</p><p class="caption">Sơ đồ giải thích nguyên lý hình học.</p></section></div>`);
    document.querySelector('#angle').addEventListener('input',({target})=>{
      document.querySelector('#rotor').setAttribute('transform',`rotate(${Number(target.value)} 160 160)`);
      document.querySelector('#value').value=target.value+'°';
    });
  },
  challenge(){
    main.innerHTML=wrap('Thử thách <em>nhà sử học</em>','Chọn một đáp án. Lời giải hiện ngay sau mỗi câu.',`<section class="game" aria-label="Trắc nghiệm lịch sử"></section>`);
    const box=document.querySelector('.game');
    let i=0, score=0;
    function show(){
      if(i===exhibit.bank.length){
        box.innerHTML=`<h2>Kết quả ${score}/${exhibit.bank.length}</h2><button class="button" id="restart">Chơi lại</button>`;
        box.querySelector('#restart').addEventListener('click',()=>{i=0;score=0;show();box.querySelector('.answers button').focus()});
        box.querySelector('#restart').focus();
        return;
      }
      const q=exhibit.bank[i];
      box.innerHTML=`<p>Câu ${i+1} / ${exhibit.bank.length}</p><h2>${h(q.question)}</h2><div class="answers">${q.answers.map((answer,index)=>`<button data-answer="${index}">${h(answer)}</button>`).join('')}</div><p id="explanation" role="status"></p><button class="button" id="next" hidden>${i===exhibit.bank.length-1?'Xem kết quả':'Câu tiếp theo'}</button>`;
      const buttons=[...box.querySelectorAll('[data-answer]')], next=box.querySelector('#next');
      for(const button of buttons)button.addEventListener('click',()=>{
        const correct=+button.dataset.answer===q.correct;
        score+=Number(correct);
        buttons.forEach(b=>{b.disabled=true;if(+b.dataset.answer===q.correct)b.classList.add('correct')});
        if(!correct)button.classList.add('incorrect');
        box.querySelector('#explanation').textContent=(correct?'Đúng. ':'Đáp án: '+q.answers[q.correct]+'. ')+q.explanation;
        next.hidden=false;
        next.focus();
      });
      next.addEventListener('click',()=>{i++;show();box.querySelector('.answers button')?.focus()});
    }
    show();
  },
  read(){
    main.innerHTML=wrap('Đọc <em>tạp chí</em>','Hai mươi trang từ thương cảng Melaka đến tháp đôi Petronas.',`<div class="reader"><div>
    <h2 id="read-title"></h2><div class="reader-nav"><button class="button" id="back">Trang trước</button><button class="button" id="forward">Trang sau</button></div>
    <label for="choose-page">Chuyển trang</label> <select id="choose-page">${exhibit.pages.map(({number,title},i)=>`<option value="${i+1}">${number} · ${h(title)}</option>`).join('')}</select>
    <p class="site-note"><button class="button" type="button" id="pdf-download">Tải PDF có chữ chọn được</button><span id="pdf-status" role="status"></span></p></div><figure>
    <a id="large-page"><img id="reader-img" width="900" height="1273" alt="Trang tạp chí"></a></figure></div>`);
    let n=1;
    const back=document.querySelector('#back'),forward=document.querySelector('#forward'),choose=document.querySelector('#choose-page');
    function turn(pageNumber){
      n=Math.max(1,Math.min(exhibit.pages.length,pageNumber));
      const p=page(n), src='pages/'+p.number+'.webp';
      document.querySelector('#read-title').textContent=p.title;
      const img=document.querySelector('#reader-img');img.src=src;img.alt='Trang '+p.number+' · '+p.title;
      document.querySelector('#large-page').href=src;
      choose.value=String(n);back.disabled=n===1;forward.disabled=n===exhibit.pages.length;
    }
    back.addEventListener('click',()=>turn(n-1));forward.addEventListener('click',()=>turn(n+1));
    choose.addEventListener('change',()=>turn(+choose.value));
    document.querySelector('#pdf-download').addEventListener('click',async({currentTarget:button})=>{
      const status=document.querySelector('#pdf-status');
      button.disabled=true;status.textContent=' Đang tải PDF…';
      try{
        const response=await fetch('pdf-parts.json');
        if(!response.ok)throw Error('Danh sách PDF');
        const paths=await response.json();
        const pieces=await Promise.all(paths.map(async path=>{
          const part=await fetch(path);
          if(!part.ok)throw Error(path);
          return part.arrayBuffer();
        }));
        const url=URL.createObjectURL(new Blob(pieces,{type:'application/pdf'}));
        const link=document.createElement('a');link.href=url;link.download='Malaysia-Dau-an-thoi-gian.pdf';
        link.click();
        setTimeout(()=>URL.revokeObjectURL(url),30_000);
        status.textContent=' PDF đã sẵn sàng.';
      }catch{
        status.textContent=' Chưa tải được PDF. Hãy thử lại.';
      }finally{button.disabled=false;}
    });
    turn(1);
  },
  sources(){
    const entries=exhibit.manifest.filter(item=>item.original || item.id==='malaysiaMap');
    main.innerHTML=wrap('Nguồn <em>tư liệu</em>','Tài liệu học tập, hồ sơ lịch sử và ghi công tác giả hình ảnh.',`<div class="source-list">
    <p>SGK Lịch sử 11, Kết nối tri thức với cuộc sống, Bài 5 và Bài 6. ISBN 978-604-0-35077-0.</p><h2>Đối chiếu nội dung</h2><ul>
    ${exhibit.sources.map(row=>`<li><strong>Trang ${h(row.pages)}</strong> · ${row.urls.map(url=>`<a href="${h(url)}">${h(new URL(url).hostname)}</a>`).join(' · ')}</li>`).join('')}
    <li><a href="https://ofa.arkib.gov.my/ofa/digital/asset/868975">Arkib Negara Malaysia · Ảnh lễ độc lập ngày 31/08/1957</a></li>
    <li><a href="https://asean.org/the-founding-of-asean/">ASEAN · Tuyên bố thành lập ngày 08/08/1967</a></li>
    </ul><h2>Ghi công hình ảnh</h2><ul>${entries.map(item=>`<li><a href="${h(item.source)}">${h(item.label)}</a> · ${h(item.author||'Tác giả xem trong hồ sơ')}. ${item.license_url?`<a href="${h(item.license_url)}">${h(item.license)}</a>`:h(item.license)}.${item.webFile?' Bản hiển thị web có điều chỉnh kích thước.':''}${item.used_pages?.length?' Trang '+item.used_pages.join(', ')+'.':''}</li>`).join('')}</ul>
    <p>Tranh bìa, thương cảng Melaka và trang phục là minh họa AI. Hoa văn và sơ đồ là đồ họa do nhóm biên tập sản xuất cho tạp chí.</p></div>`);
  }
};
nav(type);
(routes[type] || routes.home)();
