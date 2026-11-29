export const title = 'Malaysia — Chuyện kể một quốc gia';
export const tagline = 'Từ những cánh buồm xưa đến đường chân trời mới';
export const team = ['Lê Thiên Lộc', 'Phạm Lan Phương', 'Phan Minh Anh', 'Nguyễn Mỹ Hạnh', 'Nguyễn Ngọc Mỹ Tâm', 'Nguyễn Võ Quốc Anh', 'Nguyễn Anh Tuấn', 'Trần Xuân Trường'];

export const pages = [
  ['Bìa tạp chí', 'Từ những cánh buồm xưa đến đường chân trời mới.', './'],
  ['Lời ngỏ', 'Câu chuyện bắt đầu từ mô hình tàu Flor de la Mar tại Bảo tàng Hàng hải Melaka.', 'archive/'],
  ['Mục lục', 'Đất nước và lịch sử · Con người và di sản · Kiến trúc kể chuyện · Khép lại hành trình.', './#rooms'],
  ['Trước khi Melaka ra đời', 'Dấu tích ở hang Niah, thương cảng cổ Kedah và bia đá Terengganu.', 'timeline/#niah'],
  ['Melaka, nơi những con tàu gặp nhau', 'Parameswara, tàu buôn Trung Quốc, Ấn Độ, Sumatra và eo biển Malacca.', 'map/?place=melaka&era=trade'],
  ['Một đất nước, hai miền lãnh thổ', 'Bán đảo Mã Lai và phía bắc đảo Borneo, ngăn cách bởi Biển Đông.', 'map/'],
  ['Bước ngoặt 1511', 'Bồ Đào Nha đánh chiếm Melaka, xây thành lũy và kiểm soát cảng.', 'timeline/#portuguese'],
  ['Melaka qua những lần đổi chủ', 'Bồ Đào Nha, Hà Lan, Anh và thời Nhật Bản chiếm đóng Malaya.', 'timeline/'],
  ['Cao su, thiếc và những năm tháng thuộc địa', 'Đồn điền cao su, khai thác thiếc và đời sống người lao động ở Malaya.', 'timeline/#rubber'],
  ['Con đường đi đến độc lập', 'Từ Liên hiệp Malaya đến cuộc bầu cử, đàm phán, độc lập và thành lập Malaysia.', 'timeline/#union'],
  ['Tunku Abdul Rahman', 'Bapa Kemerdekaan, người dẫn đầu đoàn thương lượng tại London và thủ tướng đầu tiên.', 'timeline/#tunku'],
  ['Merdeka! Từ lời hẹn đến ngày độc lập', 'Ngày 20/02/1956, Tunku công bố ngày độc lập tại Padang Pahlawan, Melaka.', 'timeline/#promise'],
  ['Một ngày tháng Tám', 'Ngày 31/08/1957 tại sân vận động Merdeka, Kuala Lumpur.', 'timeline/#merdeka'],
  ['Từ đồn điền đến nhà máy điện tử', 'ASEAN và quá trình công nghiệp hóa, với khu thương mại tự do ở Penang năm 1972.', 'timeline/#penang'],
  ['Những di sản vẫn đang sống', 'Songket, Mak Yong và Dondang Sayang trong danh sách UNESCO.', 'heritage/'],
  ['Hương vị và những ngày hội', 'Nasi lemak, satay, roti canai, teh tarik, Hari Raya, Tết, Deepavali, Gawai và Kaamatan.', 'heritage/#food'],
  ['Câu chuyện qua từng nếp áo', 'Baju Melayu, Baju Kurung, Kebaya, songkok, samping, cheongsam và sari.', 'heritage/#clothes'],
  ['Lịch sử qua những công trình', 'A Famosa, Stadthuys, Sultan Abdul Samad và Petronas.', 'heritage/#architecture'],
  ['Hai thành phố, một di sản', 'UNESCO ghi danh hai khu phố lịch sử Melaka và George Town năm 2008.', 'heritage/#twin-cities'],
  ['Giải mã Petronas', 'César Pelli, ngôi sao tám cánh, 88 tầng và Skybridge tầng 41–42.', 'petronas/'],
  ['Hồ sơ bảo tàng — Mật mã thất lạc', 'Bốn hiện vật, bốn chữ số và một thứ tự lịch sử.', 'challenge/'],
  ['Khép lại hành trình', 'Lời kết và ghi công Tổ 2, Lớp 11AP, THPT Châu Văn Liêm.', './#credits']
].map(([name, summary, route], index) => ({number:index + 1, name, summary, route}));

export const sources = {
  history: ['MyGovernment · Lịch sử Malaysia', 'https://www.malaysia.gov.my/en/government/learn-about-malaysia/malaysian-history'],
  period: ['Jabatan Penerangan Malaysia · Biên niên độc lập', 'https://dbook.penerangan.gov.my/dbook/dmdocuments/negaraku_60_tahun_merdeka/files/downloads/negaraku_60_tahun_merdeka.pdf'],
  promise: ['Arkib Negara Malaysia · Công bố ngày độc lập tại Melaka', 'https://www.arkib.gov.my/images/penerbitan/edaran%20awam/Malaysia%20Tanah%20Airku_Low%20Ver.pdf'],
  archive: ['Arkib Negara Malaysia · Tư liệu lễ độc lập', 'https://ofa.arkib.gov.my/ofa/digital/asset/868975'],
  malaysia: ['Arkib Negara Malaysia · Thành lập Malaysia', 'https://www.arkib.gov.my/images/penerbitan/edaran%20awam/50_Fakta_Rukun_Negara.pdf'],
  separation: ['National Library Board Singapore · Federation of Malaysia', 'https://www.nlb.gov.sg/main/article-detail?cmsuuid=139cd6b7-7672-4163-9640-db47447e9399'],
  niah: ['UNESCO · Quần thể hang động Niah', 'https://whc.unesco.org/en/list/1014/'],
  kedah: ['Jabatan Warisan Negara · Thung lũng Bujang', 'https://www.heritage.gov.my/en/component/content/article/arkeologi-penyelidikan-arkeologi-di-malaysia-tapak-arkeologi-sungai-batu-jeniang-kedah-abad-pertama-masihi-2-000-tahun.html?Itemid=982&catid=17'],
  stone: ['UNESCO Memory of the World · Bia đá Terengganu', 'https://www.unesco.org/en/memory-world/batu-bersurat-terengganu-inscribed-stone-terengganu'],
  asean: ['ASEAN · Tuyên bố Bangkok', 'https://asean.org/the-founding-of-asean/'],
  penang: ['InvestPenang · Điện tử tại Bayan Lepas', 'https://investpenang.gov.my/intel-starts-construction-of-new-production-facility-at-bayan-lepas-ftz-3-penang-as-part-of-its-us7-billion-expansion-project/'],
  cities: ['UNESCO · Melaka và George Town', 'https://whc.unesco.org/en/list/1223/'],
  songket: ['UNESCO · Songket', 'https://ich.unesco.org/en/RL/songket-01505'],
  mak: ['UNESCO · Mak Yong', 'https://ich.unesco.org/en/RL/mak-yong-00167'],
  dondang: ['UNESCO · Dondang Sayang', 'https://ich.unesco.org/en/RL/dondang-sayang-01410'],
  kebaya: ['UNESCO · Kebaya', 'https://ich.unesco.org/en/RL/kebaya-knowledge-skills-traditions-and-practices-02090'],
  food: ['Tourism Malaysia · Ẩm thực Malaysia', 'https://storage.ebrochures.malaysia.travel/storage/IDB_PDF_KLD_EN.pdf'],
  petronas: ['PETRONAS Twin Towers · Thiết kế và kết cấu', 'https://www.petronastwintowers.com.my/the-towers/design-structure/'],
  towers: ['PETRONAS Twin Towers · Biên niên xây dựng', 'https://www.petronastwintowers.com.my/the-towers/the-stories/'],
  map: ['Natural Earth · Dữ liệu nền bản đồ 1:110m', 'https://www.naturalearthdata.com/downloads/110m-cultural-vectors/110m-admin-0-countries/']
};

// [fragment, date, heading, interpretation, issue page, source]
export const periods = [
  ['origins', 'Trước Melaka', 'Rừng mưa và thương cảng cổ', 'edition/niah.webp', 'Cửa hang Niah, Sarawak · tạp chí, trang 04', [
    ['niah','Ít nhất 50.000 năm trước','Dấu tích con người ở Niah','Quần thể hang động ở Sarawak lưu lại dấu vết con người thích nghi với môi trường rừng nhiệt đới.',4,'niah'],
    ['kedah','Trước thế kỷ XV','Những thương cảng của Kedah','Di tích ở thung lũng Bujang cho thấy cư dân ven biển từng tham gia mạng lưới giao thương với Ấn Độ và các vùng lân cận.',4,'kedah'],
    ['terengganu','1303','Bia đá Terengganu','Văn khắc chữ Jawi là bằng chứng quan trọng về sự hiện diện của Hồi giáo trên bán đảo Mã Lai.',4,'stone']
  ]],
  ['port','Khoảng 1400–1824','Thương cảng và những lần đổi chủ','edition/melaka-port.webp','Minh họa AI về thương cảng Melaka thế kỷ XV · tạp chí, trang 05',[
    ['melaka','Khoảng 1400','Vương quốc Melaka hình thành','Parameswara đặt nền móng cho vương quốc. Vị trí bên eo biển đưa Melaka vào mạng lưới trao đổi giữa Đông và Tây.',5,'history'],
    ['portuguese','1511','Bồ Đào Nha đánh chiếm Melaka','Lực lượng do Afonso de Albuquerque chỉ huy đánh chiếm cảng. Cổng Porta de Santiago còn lại là một dấu tích của thành lũy thời ấy.',7,'history'],
    ['dutch','1641','Melaka thuộc quyền Hà Lan','Hà Lan phối hợp với Johor, đánh bại người Bồ Đào Nha tại Melaka.',8,'history'],
    ['british','1824','Hiệp ước Anh–Hà Lan','Hiệp ước đưa Melaka về phía Anh. Sau đó, ảnh hưởng của Anh tiếp tục mở rộng trên bán đảo.',8,'history']
  ]],
  ['transition','Thế kỷ XIX–1955','Malaya qua thời thuộc địa','media/tin-old.webp','Khai thác thiếc tại Malaya · H. Conway Belfield, ấn phẩm năm 1902',[
    ['rubber','Cuối thế kỷ XIX – đầu XX','Cao su và thiếc','Các mỏ và đồn điền mở rộng theo nhu cầu xuất khẩu, thu hút lao động từ nhiều nơi, trong đó có Trung Quốc và Ấn Độ.',9,'history'],
    ['occupation','1941–1945','Nhật Bản chiếm đóng Malaya','Cuộc tiến công bắt đầu tháng 12/1941. Sau khi Nhật Bản đầu hàng, Anh trở lại và phong trào đòi quyền tự quyết phát triển.',8,'period'],
    ['union','1946','Liên hiệp Malaya','Anh thành lập Liên hiệp Malaya. Kế hoạch gặp phản đối mạnh, đặc biệt từ nhiều tổ chức và cộng đồng người Malay.',10,'period'],
    ['federation','1948','Liên bang Malaya','Liên bang Malaya thay thế Liên hiệp Malaya.',10,'period'],
    ['tunku','1955','Liên minh Perikatan thắng cử','Liên minh giành 51 trong 52 ghế được bầu. Tunku Abdul Rahman sau đó dẫn đầu phái đoàn thương lượng về nền độc lập tại London.',11,'period']
  ]],
  ['independence','1956–1965','Từ lời hẹn đến Merdeka','edition/merdeka-group.webp','Lễ độc lập Liên bang Malaya · Arkib Negara Malaysia, tạp chí trang 13',[
    ['promise','20/02/1956','Một lời hẹn tại Melaka','Tại Padang Pahlawan, Tunku Abdul Rahman thông báo Liên bang Malaya sẽ giành độc lập vào ngày 31/08/1957.',12,'promise'],
    ['merdeka','31/08/1957','Một ngày tháng Tám','Tunku đọc tuyên bố độc lập tại sân vận động Merdeka ở Kuala Lumpur. Tiếng hô “Merdeka!” được các khán đài hưởng ứng.',13,'archive'],
    ['formation','16/09/1963','Malaysia được thành lập','Liên bang mới gồm Malaya, Sabah, Sarawak và Singapore. Ngày Malaysia được kỷ niệm vào 16 tháng 9.',10,'malaysia'],
    ['singapore','09/08/1965','Singapore tách khỏi Malaysia','Singapore tách khỏi liên bang và trở thành một quốc gia độc lập.',10,'separation']
  ]],
  ['modern','1967 đến nay','Công nghiệp, kiến trúc và di sản','media/skyline.webp','Đường chân trời Kuala Lumpur · Azreey, Wikimedia Commons',[
    ['asean','08/08/1967','Thành lập ASEAN','Malaysia, Indonesia, Philippines, Singapore và Thái Lan ký Tuyên bố Bangkok, mở đầu hợp tác ASEAN.',14,'asean'],
    ['penang','1972','Điện tử ở Penang','Khu thương mại tự do tại Bayan Lepas thu hút các nhà máy điện tử. Intel mở cơ sở lắp ráp ở Penang năm 1972.',14,'penang'],
    ['towers','1999','Khánh thành tháp đôi Petronas','Hai tháp do César Pelli thiết kế, cao 452 m mỗi tháp và nối với nhau ở tầng 41–42.',20,'towers'],
    ['cities','2008','Melaka và George Town','Hai khu phố lịch sử bên eo biển Malacca cùng được ghi vào Danh sách Di sản thế giới.',19,'cities'],
    ['mak-yong','2008','Mak Yong','Sân khấu truyền thống gắn với Kelantan được ghi danh vào Danh sách đại diện của UNESCO.',15,'mak'],
    ['dondang','2018','Dondang Sayang','UNESCO ghi danh nghệ thuật hát đối đáp của các cộng đồng ở Melaka.',15,'dondang'],
    ['songket','2021','Songket','Nghệ thuật dệt bằng sợi ánh kim được UNESCO ghi danh.',15,'songket'],
    ['kebaya','2024','Kebaya','Năm nước Đông Nam Á cùng đề cử tri thức, kỹ năng và tập quán liên quan đến Kebaya.',17,'kebaya'],
    ['niah-unesco','2024','Niah trở thành Di sản thế giới','UNESCO ghi danh quần thể khảo cổ tại Vườn quốc gia Niah ở Sarawak.',4,'niah',true]
  ]]
];
