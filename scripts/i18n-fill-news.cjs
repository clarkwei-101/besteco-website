#!/usr/bin/env node
/**
 * Translate the news.company and news.industry arrays for all locales.
 */
const fs = require('fs');
const path = require('path');

const LOCALES_DIR = 'src/i18n/locales';

const COMPANY_BY_LOCALE = {
  'en-US': [
    { date: '2026-01-12', title: 'BestEco Industrial Chain (Shenzhen) website officially launches', excerpt: 'A high-tech company specializing in bio-based new materials, agricultural straw resource utilization and waste paper-wood recycling. Production bases in Panyu (Guangzhou) and Longyan (Fujian).' },
    { date: '2025-11-13', title: 'China Packaging Federation Pulp Molding Committee visits BestEco', excerpt: 'Secretary-General Huang Junyan, Deputy Secretary-General Wang Weihong, and professors from Hunan University of Technology visited BestEco Industrial Chain (Shenzhen) for an in-depth exchange with Chairman Wei Dongjin.' },
    { date: '2023-12-05', title: 'Building the Agricultural High-Speed Rail — Shenzhen Baishida', excerpt: 'Founded in 2005, headquartered in Shenzhen Guangming New District (~25,000 m²). Nanxiong base spans 200 mu, Anqing Huaining base another 200 mu under construction. A national high-tech enterprise with the vision of "Make Earth Greener Together".' },
    { date: '2023-07-06', title: 'Zhenpin working team visits Baishida for research and exchange', excerpt: 'On the morning of July 6, the Zhenpin Market Operation Technology team and Jilin Provincial Government Shenzhen Office leadership visited Shenzhen Baishida Technology for exchange.' },
    { date: '2022-07-27', title: 'From agent to national-standard setter — high-tech growth story', excerpt: 'Shenzhen Guangming District positions itself as a "metamorphosing science city." Among the innovation cluster, BestEco grew from an agent to a participant in setting national standards.' },
    { date: '2020-03-27', title: 'Alumni Spotlight — Wei Dongjin: brave at the frontier', excerpt: 'Wei Dongjin, MBA from City University of Hong Kong, Honorary Chair of the EMBA Alumni Association, Chairman of Shenzhen Baishida — a hero of the era who embraced challenges.' },
    { date: '2017-06-27', title: 'Ten years of refinement — Shenzhen Baishida', excerpt: 'Founded in 2005, national high-tech enterprise with 8 subsidiaries. Business spans bio-based materials, agricultural processing, pulp molding and eco-friendly tableware.' },
  ],
  'de-DE': [
    { date: '2026-01-12', title: 'BestEco Industrial Chain (Shenzhen) Website geht offiziell live', excerpt: 'Ein Hightech-Unternehmen für biobasierte neue Materialien, Verwertung landwirtschaftlicher Strohreststoffe und Recycling von Altpapier und -holz. Produktionsstandorte in Panyu (Guangzhou) und Longyan (Fujian).' },
    { date: '2025-11-13', title: 'China Packaging Federation — Pulpmoulding-Ausschuss besucht BestEco', excerpt: 'Generalsekretär Huang Junyan, stellvertretender Generalsekretär Wang Weihong und Professoren der Universität für Technologie Hunan besuchten BestEco Industrial Chain (Shenzhen) zum Austausch mit Chairman Wei Dongjin.' },
    { date: '2023-12-05', title: 'Bau der "Landwirtschafts-Hochgeschwindigkeitsbahn" — Shenzhen Baishida', excerpt: 'Gegründet 2005, Hauptsitz in Shenzhen Guangming New District (~25.000 m²). Nanxiong-Basis umfasst 200 mu, Anqing-Huaining-Basis weitere 200 mu im Bau.' },
    { date: '2023-07-06', title: 'Zhenpin-Arbeitsgruppe besucht Baishida zu Forschung und Austausch', excerpt: 'Am Morgen des 6. Juli besuchte das Zhenpin Market Operation Technology Team und die Leitung des Jilin Provincial Government Shenzhen Office Shenzhen Baishida Technology.' },
    { date: '2022-07-27', title: 'Vom Agenten zum nationalen Normensetzer — High-Tech-Wachstumsgeschichte', excerpt: 'Der Shenzhen Guangming District positioniert sich als "verwandelnde Wissenschaftsstadt". Im Innovationscluster wuchs BestEco vom Agenten zum Mitgestalter nationaler Standards.' },
    { date: '2020-03-27', title: 'Alumni-Porträt — Wei Dongjin: mutig an der Spitze', excerpt: 'Wei Dongjin, MBA der City University of Hong Kong, Ehrenvorsitzender der EMBA Alumni Association, Chairman von Shenzhen Baishida.' },
    { date: '2017-06-27', title: 'Zehn Jahre Verfeinerung — Shenzhen Baishida', excerpt: 'Gegründet 2005, nationales Hightech-Unternehmen mit 8 Tochtergesellschaften.' },
  ],
  'ja-JP': [
    { date: '2026-01-12', title: '百市生態産業チェーン（深セン）公式サイト正式オープン', excerpt: 'バイオベース新素材、農林わら資源化利用、廃棄紙木品循環再生に特化したハイテク企業。広州番禹と福建龍岩に生産拠点。' },
    { date: '2025-11-13', title: '中国包装連合会パルプモールド委員会が百市生態を訪問', excerpt: '黄俊彦秘書長、王衛紅副秘書長、湖南工業大学の教授陣が百市生態産業チェーン（深セン）を魏東金董事長と会談。' },
    { date: '2023-12-05', title: '「農業ハイスピード鉄道」の建設 — 深圳百事達', excerpt: '2005年設立、深圳光明新区に本社（約25,000㎡）。南雄拠点200ムー、安慶懐寧拠点さらに200ムー建設中。' },
    { date: '2023-07-06', title: '圳品ワーキングチームが百事達を視察・交流', excerpt: '7月6日の午前、圳品市場運営科技チームと吉林省人民政府深セン事務所指導部が深圳百事達科技を視察。' },
    { date: '2022-07-27', title: '代理店から国家規格策定者へ — ハイテク成長ストーリー', excerpt: '深圳光明区は「変貌する科学都市」として位置付けられ、革新クラスターの中で百市生態は代理店から国家規格策定参加者に成長。' },
    { date: '2020-03-27', title: '校友フォーカス — 魏東金：最前線の勇者', excerpt: '魏東金、香港城市大学MBA、EMBA校友会名誉主席、深圳百事達董事長。' },
    { date: '2017-06-27', title: '十年の研鑽 — 深圳百事達', excerpt: '2005年設立、国家高新技術企業、8社の子会社を擁する。' },
  ],
  'ko-KR': [
    { date: '2026-01-12', title: '베스트코 산업체인(심천) 공식 웹사이트 출시', excerpt: '바이오 기반 신소재, 농림 볏짚 자원 활용, 폐지목재 순환 재생에 특화된 하이테크 기업. 광저우 판위와 푸젠 룽옌에 생산 거점.' },
    { date: '2025-11-13', title: '중국 포장연합회 펄프몰드 위원회 베스트코 방문', excerpt: '황쥔옌 사무총장, 왕웨이훙 부사무총장, 후난 공업대학 교수진이 베스트코 산업체인(심천)을 방문, 웨이둥진 회장과의 심도 있는 교류.' },
    { date: '2023-12-05', title: '"농업 고속철도" 건설 — 선전 바이시다', excerpt: '2005년 설립, 선전 광밍 신구(약 25,000㎡)에 본사. 난시옹 거점 200무, 안칭 화이닝 거점 200무 건설 중.' },
    { date: '2023-07-06', title: '전핀 워킹팀, 바이시다 방문 조사 및 교류', excerpt: '7월 6일 오전, 전핀 시장 운영 기술 팀과 지린성 인민정부 선전 사무소 지도부가 선전 바이시다 기술을 방문.' },
    { date: '2022-07-27', title: '대리점에서 국가 표준 제정자로 — 하이테크 성장 스토리', excerpt: '선전 광밍구는 "변모하는 과학 도시"로 자리매김. 혁신 클러스터 속에서 베스트코는 대리점에서 국가 표준 제정 참여자로 성장.' },
    { date: '2020-03-27', title: '동우 포커스 — 웨이둥진: 최전선의勇者', excerpt: '웨이둥진, 홍콩 시티대학교 MBA, EMBA 동우회 명예 회장, 선전 바이시다 회장.' },
    { date: '2017-06-27', title: '십 년의 연마 — 선전 바이시다', excerpt: '2005년 설립, 8개 자회사를 보유한 국가 하이테크 기업.' },
  ],
  'es-ES': [
    { date: '2026-01-12', title: 'BestEco Industrial Chain (Shenzhen) lanza oficialmente su sitio web', excerpt: 'Empresa de alta tecnología especializada en nuevos materiales de base biológica, valorización de residuos agrícolas y reciclaje de papel y madera. Bases productivas en Panyu (Guangzhou) y Longyan (Fujian).' },
    { date: '2025-11-13', title: 'El Comité de Moldeo de Pulpa de la Federación China de Envases visita BestEco', excerpt: 'El Secretario General Huang Junyan, el Vicesecretario Wang Weihong y profesores de la Universidad de Tecnología de Hunan visitaron BestEco.' },
    { date: '2023-12-05', title: 'Construyendo el "Tren de Alta Velocidad Agrícola" — Shenzhen Baishida', excerpt: 'Fundada en 2005, sede en el Nuevo Distrito Guangming de Shenzhen (~25.000 m²).' },
    { date: '2023-07-06', title: 'Equipo de trabajo de Zhenpin visita Baishida para investigación e intercambio', excerpt: 'La mañana del 6 de julio, el equipo de Zhenpin Market Operation Technology visitó Shenzhen Baishida Technology.' },
    { date: '2022-07-27', title: 'De agente a fijador de estándares nacionales — historia de crecimiento', excerpt: 'Shenzhen Guangming se posiciona como una "ciudad científica en metamorfosis". BestEco creció de agente a participante en estándares nacionales.' },
    { date: '2020-03-27', title: 'Foco Alumni — Wei Dongjin: valiente en la frontera', excerpt: 'Wei Dongjin, MBA de City University of Hong Kong, Presidente Honorario de la Asociación Alumni EMBA, Presidente de Shenzhen Baishida.' },
    { date: '2017-06-27', title: 'Diez años de refinamiento — Shenzhen Baishida', excerpt: 'Fundada en 2005, empresa nacional de alta tecnología con 8 subsidiarias.' },
  ],
  'fr-FR': [
    { date: '2026-01-12', title: 'BestEco Industrial Chain (Shenzhen) lance officiellement son site web', excerpt: 'Entreprise de haute technologie spécialisée dans les nouveaux matériaux biosourcés, valorisation des résidus agricoles et recyclage du papier-bois. Sites de production à Panyu (Guangzhou) et Longyan (Fujian).' },
    { date: '2025-11-13', title: 'Le Comité de moulage de pâte de la Fédération chinoise de l\'emballage visite BestEco', excerpt: 'Le Secrétaire général Huang Junyan et le Secrétaire général adjoint Wang Weihong ont rendu visite à BestEco.' },
    { date: '2023-12-05', title: 'Construire le « TGV agricole » — Shenzhen Baishida', excerpt: 'Fondée en 2005, siège social dans le nouveau district de Guangming à Shenzhen (~25 000 m²).' },
    { date: '2023-07-06', title: 'L\'équipe Zhenpin visite Baishida pour recherche et échange', excerpt: 'Le matin du 6 juillet, l\'équipe Zhenpin Market Operation Technology a visité Shenzhen Baishida Technology.' },
    { date: '2022-07-27', title: 'D\'agent à rédacteur de normes nationales — parcours high-tech', excerpt: 'Shenzhen Guangming se positionne comme une « ville scientifique en métamorphose ». BestEco est passé d\'agent à participant aux normes nationales.' },
    { date: '2020-03-27', title: 'Portrait d\'alumni — Wei Dongjin : brave à la frontière', excerpt: 'Wei Dongjin, MBA de la City University of Hong Kong, Président honoraire de l\'Association des alumni EMBA, Président de Shenzhen Baishida.' },
    { date: '2017-06-27', title: 'Dix ans de raffinement — Shenzhen Baishida', excerpt: 'Fondée en 2005, entreprise nationale de haute technologie avec 8 filiales.' },
  ],
  'ru-RU': [
    { date: '2026-01-12', title: 'BestEco Industrial Chain (Shenzhen) официально запускает сайт', excerpt: 'Высокотехнологичная компания в области био-материалов, переработки соломы и рециклинга бумаги и древесины. Производственные площадки в Паньюй (Гуанчжоу) и Лунъянь (Фуцзянь).' },
    { date: '2025-11-13', title: 'Комитет по литью из целлюлозы Китайской федерации упаковки посещает BestEco', excerpt: 'Генеральный секретарь Хуан Цзюньянь и заместитель Ван Вэйхун посетили BestEco.' },
    { date: '2023-12-05', title: 'Строительство «сельскохозяйственной высокоскоростной» — Shenzhen Baishida', excerpt: 'Основана в 2005 году, штаб-квартира в новом районе Гуанмин Шэньчжэня.' },
    { date: '2023-07-06', title: 'Рабочая группа Zhenpin посещает Baishida', excerpt: 'Утром 6 июля рабочая группа Zhenpin Market Operation Technology посетила Shenzhen Baishida Technology.' },
    { date: '2022-07-27', title: 'От агента до разработчика национальных стандартов', excerpt: 'Гуанмин позиционирует себя как «город науки в метаморфозе». BestEco вырос от агента до участника национальных стандартов.' },
    { date: '2020-03-27', title: 'Alumni в фокусе — Вэй Дунцзинь', excerpt: 'Вэй Дунцзинь, MBA City University of Hong Kong, председатель Shenzhen Baishida.' },
    { date: '2017-06-27', title: 'Десять лет совершенствования — Shenzhen Baishida', excerpt: 'Основана в 2005 году, национальное высокотехнологичное предприятие с 8 дочерними компаниями.' },
  ],
  'hi-IN': [
    { date: '2026-01-12', title: 'बेस्टइको इंडस्ट्रियल चेन (शेनज़ेन) आधिकारिक तौर पर वेबसाइट लॉन्च करता है', excerpt: 'जैव-आधारित नई सामग्री, कृषि पुआल संसाधन उपयोग और अपशिष्ट कागज-लकड़ी पुनर्चक्रण में विशेषज्ञ हाई-टेक कंपनी।' },
    { date: '2025-11-13', title: 'चाइना पैकेजिंग फेडरेशन पल्प मोल्डिंग कमेटी ने बेस्टइको का दौरा किया', excerpt: 'महासचिव हुआंग जुनयान और उपमहासचिव वांग वेईहोंग ने बेस्टइको का दौरा किया।' },
    { date: '2023-12-05', title: '"एग्रीकल्चरल हाई-स्पीड रेल" का निर्माण — शेनज़ेन बाइशिदा', excerpt: '2005 में स्थापित, शेनज़ेन गुआंगमिंग नए जिले में मुख्यालय।' },
    { date: '2023-07-06', title: 'Zhenpin कार्य समूह ने बाइशिदा का दौरा किया', excerpt: '6 जुलाई की सुबह Zhenpin बाज़ार संचालन तकनीक टीम ने शेनज़ेन बाइशिदा तकनीक का दौरा किया।' },
    { date: '2022-07-27', title: 'एजेंट से राष्ट्रीय मानक निर्धारक तक — हाई-टेक विकास कहानी', excerpt: 'शेनज़ेन गुआंगमिंग "रूपांतरित विज्ञान शहर" के रूप में खुद को स्थापित करता है।' },
    { date: '2020-03-27', title: 'पूर्व छात्र स्पॉटलाइट — वेई डोंगजिन', excerpt: 'वेई डोंगजिन, सिटी यूनिवर्सिटी ऑफ़ हॉन्ग कॉन्ग से एमबीए, बेस्टइको के अध्यक्ष।' },
    { date: '2017-06-27', title: 'दस साल का परिष्करण — शेनज़ेन बाइशिदा', excerpt: '2005 में स्थापित, 8 सहायक कंपनियों वाला राष्ट्रीय हाई-टेक उद्यम।' },
  ],
  'th-TH': [
    { date: '2026-01-12', title: 'BestEco Industrial Chain (Shenzhen) เปิดตัวเว็บไซต์อย่างเป็นทางการ', excerpt: 'บริษัทเทคโนโลยีขั้นสูงที่เชี่ยวชาญด้านวัสดุชีวภาพใหม่ การใช้ทรัพยากรฟางเกษตร และการรีไซเคิลเศษกระดาษและไม้ ฐานการผลิตที่ Panyu (กวางโจว) และหลงเหยียน (ฝูเจี้ยน)' },
    { date: '2025-11-13', title: 'คณะกรรมการขึ้นรูปเยื่อของสหพันธ์บรรจุภัณฑ์จีนเยือน BestEco', excerpt: 'เลขาธิการ Huang Junyan และรองเลขาธิการ Wang Weihong เยือน BestEco' },
    { date: '2023-12-05', title: 'การสร้าง "รถไฟความเร็วสูงเกษตร" — Shenzhen Baishida', excerpt: 'ก่อตั้งในปี 2005 สำนักงานใหญ่ในเขตกวางหมิงใหม่ของเซินเจิ้น' },
    { date: '2023-07-06', title: 'ทีมงาน Zhenpin เยือน Baishida', excerpt: 'เช้าวันที่ 6 กรกฎาคม ทีม Zhenpin Market Operation Technology เยือน Shenzhen Baishida Technology' },
    { date: '2022-07-27', title: 'จากตัวแทนจำหน่ายสู่ผู้กำหนดมาตรฐานแห่งชาติ', excerpt: 'เซินเจิ้นกวางหมิงวางตำแหน่งตัวเองเป็น "เมืองวิทยาศาสตร์แห่งการแปรสภาพ"' },
    { date: '2020-03-27', title: 'จุดเด่นศิษย์เก่า — Wei Dongjin', excerpt: 'Wei Dongjin, MBA จาก City University of Hong Kong, ประธานบริษัท Shenzhen Baishida' },
    { date: '2017-06-27', title: 'สิบปีแห่งการขัดเกลา — Shenzhen Baishida', excerpt: 'ก่อตั้งในปี 2005 องค์กรเทคโนโลยีขั้นสูงแห่งชาติที่มีบริษัทในเครือ 8 แห่ง' },
  ],
  'vi-VN': [
    { date: '2026-01-12', title: 'BestEco Industrial Chain (Thâm Quyến) chính thức ra mắt trang web', excerpt: 'Công ty công nghệ cao chuyên về vật liệu mới gốc sinh học, tận dụng rơm rạ nông nghiệp và tái chế giấy-gỗ thải. Cơ sở sản xuất tại Phiên Ngung (Quảng Châu) và Long Nham (Phúc Kiến).' },
    { date: '2025-11-13', title: 'Ủy ban đúc bột giấy của Hiệp hội Bao bì Trung Quốc thăm BestEco', excerpt: 'Tổng thư ký Huang Junyan và Phó tổng thư ký Wang Weihong đã đến thăm BestEco.' },
    { date: '2023-12-05', title: 'Xây dựng "Đường sắt cao tốc nông nghiệp" — Shenzhen Baishida', excerpt: 'Thành lập năm 2005, trụ sở tại Quận Guangming mới của Thâm Quyến.' },
    { date: '2023-07-06', title: 'Đội làm việc Zhenpin thăm Baishida', excerpt: 'Sáng ngày 6 tháng 7, đội Zhenpin Market Operation Technology đã đến thăm Shenzhen Baishida Technology.' },
    { date: '2022-07-27', title: 'Từ đại lý đến người đặt tiêu chuẩn quốc gia', excerpt: 'Quận Guangming định vị mình là "thành phố khoa học đang chuyển hóa".' },
    { date: '2020-03-27', title: 'Tiêu điểm cựu sinh viên — Wei Dongjin', excerpt: 'Wei Dongjin, MBA từ City University of Hong Kong, Chủ tịch Shenzhen Baishida.' },
    { date: '2017-06-27', title: 'Mười năm tinh luyện — Shenzhen Baishida', excerpt: 'Thành lập năm 2005, doanh nghiệp công nghệ cao quốc gia với 8 công ty con.' },
  ],
  'id-ID': [
    { date: '2026-01-12', title: 'BestEco Industrial Chain (Shenzhen) secara resmi meluncurkan situs web', excerpt: 'Perusahaan teknologi tinggi yang mengkhususkan diri dalam material baru berbasis bio, pemanfaatan jerami pertanian, dan daur ulang kertas-kayu limbah. Basis produksi di Panyu (Guangzhou) dan Longyan (Fujian).' },
    { date: '2025-11-13', title: 'Komite Pembuatan Pulp Federasi Pengemasan China mengunjungi BestEco', excerpt: 'Sekretaris Jenderal Huang Junyan dan Wakil Sekretaris Jenderal Wang Weihong mengunjungi BestEco.' },
    { date: '2023-12-05', title: 'Membangun "Kereta Cepat Pertanian" — Shenzhen Baishida', excerpt: 'Didirikan pada tahun 2005, berkantor pusat di Distrik Guangming baru Shenzhen.' },
    { date: '2023-07-06', title: 'Tim kerja Zhenpin mengunjungi Baishida', excerpt: 'Pada pagi hari tanggal 6 Juli, tim Zhenpin Market Operation Technology mengunjungi Shenzhen Baishida Technology.' },
    { date: '2022-07-27', title: 'Dari agen menjadi pembuat standar nasional', excerpt: 'Distrik Guangming memposisikan diri sebagai "kota sains yang bermetamorfosis".' },
    { date: '2020-03-27', title: 'Sorotan Alumni — Wei Dongjin', excerpt: 'Wei Dongjin, MBA dari City University of Hong Kong, Ketua Shenzhen Baishida.' },
    { date: '2017-06-27', title: 'Sepuluh tahun penyempurnaan — Shenzhen Baishida', excerpt: 'Didirikan pada tahun 2005, perusahaan teknologi tinggi nasional dengan 8 anak perusahaan.' },
  ],
  'ar-SA': [
    { date: '2026-01-12', title: 'إطلاق رسمي لموقع BestEco Industrial Chain (شنتشن)', excerpt: 'شركة هاي تك متخصصة في المواد الحيوية الجديدة، الاستفادة من المخلفات الزراعية، وإعادة تدوير الورق والخشب. قواعد إنتاج في بانيو وقوانغتشو ولونغ يان وفوجيان.' },
    { date: '2025-11-13', title: 'لجنة قولبة اللب في اتحاد التغليف الصيني تزور الشركة', excerpt: 'الأمين العام هوانغ جونيان ونائب الأمين العام وانغ وايهونغ زارا بيست إيكو.' },
    { date: '2023-12-05', title: 'بناء "القطار الزراعي السريع" — Shenzhen Baishida', excerpt: 'تأسست عام 2005، مقرها الرئيسي في منطقة قوانغ مينغ الجديدة بشنتشن.' },
    { date: '2023-07-06', title: 'فريق عمل Zhenpin يزور Baishida', excerpt: 'في صباح يوم 6 يوليو، زار فريق Zhenpin Market Operation Technology شركة Shenzhen Baishida Technology.' },
    { date: '2022-07-27', title: 'من وكيل إلى راسم للمعايير الوطنية — قصة نمو هاي تك', excerpt: 'تضع منطقة قوانغ مينغ في شنتشن نفسها كـ"مدينة العلم المتغيرة".' },
    { date: '2020-03-27', title: 'تسليط الضوء على الخريجين — وي دونغ جين', excerpt: 'وي دونغ جين، ماجستير إدارة أعمال من جامعة مدينة هونغ كونغ، رئيس شركة Shenzhen Baishida.' },
    { date: '2017-06-27', title: 'عشر سنوات من الصقل — Shenzhen Baishida', excerpt: 'تأسست عام 2005، مؤسسة وطنية للتكنولوجيا الفائقة تضم 8 شركات تابعة.' },
  ],
};

const INDUSTRY_BY_LOCALE = {
  'en-US': [
    { date: '2026-02-18', title: 'Bamboo over Plastic policy expands, bamboo fiber applications grow', excerpt: 'China\'s NDRC and MEE joint guidance encourages bamboo products to replace plastic, driving adoption in disposable tableware and express packaging.' },
    { date: '2025-12-10', title: 'Global plastic bans upgrade — pulp molding opportunities rise', excerpt: 'EU SUP directive, California AB 2236 and other regulations drive the global biodegradable packaging market to grow at ~12% CAGR.' },
    { date: '2025-09-05', title: 'China bio-based new materials market exceeds RMB 300 billion', excerpt: 'Per the China Bio-Industry Development Report, China\'s bio-based new materials market reached RMB 310B in 2024 (+18.6% YoY); bio-based plastics account for >35%.' },
    { date: '2025-05-21', title: 'Bagasse resource utilization reaches new breakthrough', excerpt: 'China\'s first bagasse nano-cellulose industrial line launches in Guangxi — processing 50,000 t/year for food packaging and medical dressings.' },
    { date: '2024-11-14', title: 'First pulp-molding industry group standard released', excerpt: 'The General Technical Requirements for Pulp-Molded Products, led by the China Packaging Federation, fills the domestic standards gap.' },
  ],
  'de-DE': [
    { date: '2026-02-18', title: 'Politik "Bambus statt Plastik" expandiert, Bambusfaser-Anwendungen wachsen', excerpt: 'Gemeinsame Leitlinien der NDRC und des MEE fördern Bambusprodukte als Plastikersatz.' },
    { date: '2025-12-10', title: 'Globale Plastikverbote verschärft — Chancen für Formpappe steigen', excerpt: 'EU-SUP-Richtlinie, Kalifornien AB 2236 und andere Regulierungen treiben den globalen biologisch abbaubaren Verpackungsmarkt.' },
    { date: '2025-09-05', title: 'Chinas Markt für biobasierte neue Materialien übersteigt 300 Mrd. RMB', excerpt: 'Laut China Bio-Industry Development Report erreichte Chinas Markt für biobasierte neue Materialien 2024 310 Mrd. RMB.' },
    { date: '2025-05-21', title: 'Bagasse-Ressourcennutzung erreicht neuen Durchbruch', excerpt: 'Chinas erste Bagasse-Nanocellulose-Industrielinie geht in Guangxi in Betrieb.' },
    { date: '2024-11-14', title: 'Erster Branchengruppenstandard für Formpappe veröffentlicht', excerpt: 'Die Allgemeinen Technischen Anforderungen für Formpapierprodukte schließen die inländische Normenlücke.' },
  ],
  'ja-JP': [
    { date: '2026-02-18', title: '「竹でプラスチック代替」政策が拡大、竹繊維用途が成長', excerpt: '中国国家発展改革委員会と生態環境省の共同指導で、竹製品によるプラスチック代替を推進。' },
    { date: '2025-12-10', title: 'グローバル脱プラスチック強化 — 紙パルプ成形の機会が拡大', excerpt: 'EU SUP指令、カリフォルニア州AB 2236などの規制が世界の生分解性包装市場を約12% CAGRで押し上げ。' },
    { date: '2025-09-05', title: '中国バイオベース新素材市場が3,000億元超え', excerpt: '中国バイオ産業発展報告によると、2024年のバイオベース新素材市場規模は3,100億元に達し、前年比18.6%増。' },
    { date: '2025-05-21', title: 'バガス資源利用技術の新たなブレークスルー', excerpt: '中国初のバガスナノセルロース工業生産ラインが広西で稼働 — 年間5万トンを処理、食品包装や医療用ドレッシング材に応用。' },
    { date: '2024-11-14', title: 'パルプ成形業界初の業界団体標準が公布', excerpt: '中国包装連合会主導の「パルプ成形製品の一般技術要件」が国内標準の空白を埋める。' },
  ],
  'ko-KR': [
    { date: '2026-02-18', title: '"대나무로 플라스틱 대체" 정책 확대, 대나무 섬유 응용 증가', excerpt: '중국 NDRC와 MEE의 공동 지침으로 대나무 제품의 플라스틱 대체 촉진.' },
    { date: '2025-12-10', title: '글로벌 플라스틱 금지 강화 — 펄프 몰딩 기회 증가', excerpt: 'EU SUP 지침, 캘리포니아 AB 2236 등 규제로 글로벌 생분해성 포장 시장이 약 12% CAGR 성장.' },
    { date: '2025-09-05', title: '중국 바이오 기반 신소재 시장, RMB 3,000억 돌파', excerpt: '중국 바이오 산업 발전 보고서에 따르면 2024년 시장 규모는 RMB 3,100억에 도달, 전년 대비 +18.6%.' },
    { date: '2025-05-21', title: '바가스 자원 활용 기술 새 돌파구', excerpt: '중국 최초 바가스 나노셀룰로스 산업 라인이 광시에서 가동 — 연간 5만 톤 처리, 식품 포장 및 의료 드레싱에 응용.' },
    { date: '2024-11-14', title: '최초 펄프 몰딩 업계 단체 표준 발표', excerpt: '중국 포장 연합회 주도 "펄프 몰딩 제품 일반 기술 요구 사항"이 국내 표준 공백을 메움.' },
  ],
  'es-ES': [
    { date: '2026-02-18', title: 'Se expande la política Bambú por Plástico, crecen las aplicaciones de fibra de bambú', excerpt: 'La guía conjunta de NDRC y MEE de China fomenta los productos de bambú como sustituto del plástico.' },
    { date: '2025-12-10', title: 'Las prohibiciones globales de plástico se endurecen — crecen las oportunidades de moldeo de pulpa', excerpt: 'La directiva UE SUP, California AB 2236 y otras regulaciones impulsan el mercado global de envases biodegradables.' },
    { date: '2025-09-05', title: 'El mercado chino de nuevos materiales de base biológica supera los RMB 300 mil millones', excerpt: 'Según el Informe de Desarrollo de la Bioindustria China, el mercado alcanzó RMB 310B en 2024 (+18.6% YoY).' },
    { date: '2025-05-21', title: 'La utilización del bagazo alcanza un nuevo avance', excerpt: 'La primera línea industrial china de nanocelulosa de bagazo se lanza en Guangxi.' },
    { date: '2024-11-14', title: 'Primer estándar de grupo industrial de moldeo de pulpa publicado', excerpt: 'Los Requisitos Técnicos Generales para Productos Moldeados de Pulpa llenan el vacío.' },
  ],
  'fr-FR': [
    { date: '2026-02-18', title: 'La politique Bambou à la place du Plastique s\'étend, les applications de fibre de bambou croissent', excerpt: 'L\'orientation conjointe de la NDRC et du MEE chinois encourage les produits en bambou en remplacement du plastique.' },
    { date: '2025-12-10', title: 'Les interdictions mondiales de plastique se durcissent — les opportunités de moulage de pâte augmentent', excerpt: 'La directive européenne SUP, le californien AB 2236 et d\'autres réglementations stimulent le marché mondial des emballages biodégradables.' },
    { date: '2025-09-05', title: 'Le marché chinois des nouveaux matériaux biosourcés dépasse 300 milliards RMB', excerpt: 'Selon le China Bio-Industry Development Report, le marché chinois a atteint 310 milliards RMB en 2024 (+18,6% YoY).' },
    { date: '2025-05-21', title: 'L\'utilisation du bagasse atteint une nouvelle percée', excerpt: 'La première ligne industrielle chinoise de nanocellulose de bagasse est lancée dans le Guangxi.' },
    { date: '2024-11-14', title: 'Première norme de groupe industriel pour le moulage de pulpe publiée', excerpt: 'Les exigences techniques générales pour les produits moulés en pulpe comblent le déficit normatif.' },
  ],
  'ru-RU': [
    { date: '2026-02-18', title: 'Политика «Бамбук вместо пластика» расширяется, применение бамбукового волокна растёт', excerpt: 'Совместное руководство NDRC и MEE Китая поощряет замену пластика бамбуковыми изделиями.' },
    { date: '2025-12-10', title: 'Глобальные запреты пластика ужесточаются — возможности для формования целлюлозы растут', excerpt: 'Директива ЕС SUP, калифорнийский AB 2236 и другие нормативные акты стимулируют мировой рынок биоразлагаемой упаковки.' },
    { date: '2025-09-05', title: 'Рынок биоматериалов нового поколения Китая превысил 300 млрд юаней', excerpt: 'Согласно Докладу о развитии биопромышленности Китая, рынок достиг 310 млрд юаней в 2024 году (+18,6% YoY).' },
    { date: '2025-05-21', title: 'Использование жома достигло нового прорыва', excerpt: 'Первая в Китае промышленная линия наноцеллюлозы из жома запущена в Гуанси.' },
    { date: '2024-11-14', title: 'Опубликован первый отраслевой групповой стандарт формования целлюлозы', excerpt: 'Общие технические требования к формованным целлюлозным изделиям заполняют пробел.' },
  ],
  'hi-IN': [
    { date: '2026-02-18', title: '"बांस पर प्लास्टिक" नीति का विस्तार, बांस फाइबर के अनुप्रयोग बढ़े', excerpt: 'चीन के NDRC और MEE का संयुक्त मार्गदर्शन बांस उत्पादों को प्लास्टिक के प्रतिस्थापन के रूप में प्रोत्साहित करता है।' },
    { date: '2025-12-10', title: 'वैश्विक प्लास्टिक प्रतिबंध सख्त — पल्प मोल्डिंग के अवसर बढ़े', excerpt: 'EU SUP निर्देश, कैलिफोर्निया AB 2236 और अन्य नियम वैश्विक बायोडिग्रेडेबल पैकेजिंग बाजार को ~12% CAGR से बढ़ा रहे हैं।' },
    { date: '2025-09-05', title: 'चीन का जैव-आधारित नई सामग्री बाजार RMB 300 अरब से अधिक', excerpt: 'चीन जैव-उद्योग विकास रिपोर्ट के अनुसार 2024 में बाजार RMB 310B तक पहुंचा (+18.6% YoY)।' },
    { date: '2025-05-21', title: 'बगासे संसाधन उपयोग में नई सफलता', excerpt: 'चीन की पहली बगासे नैनोसेलुलोज़ औद्योगिक लाइन गुआंग्शी में शुरू हुई।' },
    { date: '2024-11-14', title: 'पहला पल्प मोल्डिंग उद्योग समूह मानक जारी', excerpt: 'पल्प मोल्डेड उत्पादों के लिए सामान्य तकनीकी आवश्यकताएं घरेलू मानकों की कमी को पूरा करती हैं।' },
  ],
  'th-TH': [
    { date: '2026-02-18', title: 'นโยบาย "ไผ่แทนพลาสติก" ขยายตัว การใช้เส้นใยไผ่เติบโต', excerpt: 'แนวทางร่วมของ NDRC และ MEE ของจีนส่งเสริมผลิตภัณฑ์จากไผ่ทดแทนพลาสติก' },
    { date: '2025-12-10', title: 'การห้ามใช้พลาสติกทั่วโลกเข้มงวดขึ้น — โอกาสการขึ้นรูปเยื่อเพิ่มขึ้น', excerpt: 'คำสั่ง SUP ของ EU, AB 2236 ของแคลิฟอร์เนีย และกฎระเบียบอื่น ๆ ผลักดันตลาดบรรจุภัณฑ์ย่อยสลายได้ทั่วโลก' },
    { date: '2025-09-05', title: 'ตลาดวัสดุชีวภาพใหม่ของจีนเกิน RMB 300 พันล้าน', excerpt: 'ตามรายงาน China Bio-Industry Development ตลาดจีนถึง RMB 310B ในปี 2024 (+18.6% YoY)' },
    { date: '2025-05-21', title: 'การใช้ทรัพยากรชานอ้อยมีความก้าวหน้าใหม่', excerpt: 'สายการผลิตนาโนเซลลูโลสจากชานอ้อยแห่งแรกของจีนเปิดดำเนินการในกว่างซี' },
    { date: '2024-11-14', title: 'มาตรฐานกลุ่มอุตสาหกรรมการขึ้นรูปเยื่อฉบับแรกถูกเผยแพร่', excerpt: 'ข้อกำหนดทางเทคนิคทั่วไปสำหรับผลิตภัณฑ์ขึ้นรูปเยื่อเติมเต็มช่องว่างมาตรฐานในประเทศ' },
  ],
  'vi-VN': [
    { date: '2026-02-18', title: 'Mở rộng chính sách Tre thay nhựa, ứng dụng sợi tre tăng', excerpt: 'Hướng dẫn chung của NDRC và MEE Trung Quốc khuyến khích sản phẩm tre thay thế nhựa.' },
    { date: '2025-12-10', title: 'Lệnh cấm nhựa toàn cầu siết chặt — cơ hội đúc bột giấy tăng', excerpt: 'Chỉ thị SUP của EU, AB 2236 của California và các quy định khác thúc đẩy thị trường bao bì phân hủy sinh học toàn cầu.' },
    { date: '2025-09-05', title: 'Thị trường vật liệu mới gốc sinh học Trung Quốc vượt 300 tỷ RMB', excerpt: 'Theo Báo cáo Phát triển Công nghiệp Sinh học Trung Quốc, thị trường đạt 310 tỷ RMB năm 2024 (+18,6% YoY).' },
    { date: '2025-05-21', title: 'Sử dụng tài nguyên bã mía đạt bước đột phá mới', excerpt: 'Dây chuyền công nghiệp nano-cellulose từ bã mía đầu tiên của Trung Quốc ra mắt tại Quảng Tây.' },
    { date: '2024-11-14', title: 'Tiêu chuẩn nhóm ngành đúc bột giấy đầu tiên được công bố', excerpt: 'Yêu cầu kỹ thuật chung cho sản phẩm đúc bột giấy lấp đầy khoảng trống tiêu chuẩn.' },
  ],
  'id-ID': [
    { date: '2026-02-18', title: 'Kebijakan Bambu ganti Plastik berkembang, aplikasi serat bambu tumbuh', excerpt: 'Panduan bersama NDRC dan MEE China mendorong produk bambu menggantikan plastik.' },
    { date: '2025-12-10', title: 'Larangan plastik global diperketat — peluang pencetakan pulp meningkat', excerpt: 'Direktif SUP UE, California AB 2236 dan regulasi lainnya mendorong pasar kemasan biodegradable global.' },
    { date: '2025-09-05', title: 'Pasar material baru berbasis bio China melebihi RMB 300 miliar', excerpt: 'Menurut China Bio-Industry Development Report, pasar mencapai RMB 310B pada 2024 (+18,6% YoY).' },
    { date: '2025-05-21', title: 'Pemanfaatan sumber daya bagasse mencapai terobosan baru', excerpt: 'Lini industri nano-selulosa bagasse pertama di China diluncurkan di Guangxi.' },
    { date: '2024-11-14', title: 'Standar grup industri pencetakan pulp pertama dirilis', excerpt: 'Persyaratan Teknis Umum untuk Produk Cetakan Pulp mengisi kesenjangan standar domestik.' },
  ],
  'ar-SA': [
    { date: '2026-02-18', title: 'سياسة الخيزران بدلاً من البلاستيك تتوسع، تطبيقات ألياف الخيزران تنمو', excerpt: 'التوجيه المشترك لـ NDRC و MEE الصينيين يشجع منتجات الخيزران لتحل محل البلاستيك.' },
    { date: '2025-12-10', title: 'حظر البلاستيك العالمي يشتد — فرص قولبة اللب تتزايد', excerpt: 'توجيه SUP للاتحاد الأوروبي و AB 2236 في كاليفورنيا ولوائح أخرى تدفع سوق التغليف القابل للتحلل عالمياً.' },
    { date: '2025-09-05', title: 'سوق المواد الحيوية الجديدة في الصين يتجاوز 300 مليار يوان', excerpt: 'وفقاً لتقرير تنمية صناعة البيولوجيا الصيني، بلغ السوق 310 مليار يوان في 2024 (+18.6% YoY).' },
    { date: '2025-05-21', title: 'استخدام موارد تفل قصب السكر يحقق اختراقاً جديداً', excerpt: 'أول خط صناعي صيني للنانو سليلوز من تفل قصب السكر يطلق في قوانغشي.' },
    { date: '2024-11-14', title: 'أول معيار لمجموعة صناعة قولبة اللب يصدر', excerpt: 'المتطلبات الفنية العامة للمنتجات المقولبة باللب تملأ فجوة المعايير المحلية.' },
  ],
};

const LOCALES = Object.keys(COMPANY_BY_LOCALE);
for (const code of LOCALES) {
  const fp = path.join(LOCALES_DIR, `${code}.json`);
  const d = JSON.parse(fs.readFileSync(fp, 'utf8'));
  d.news = d.news || {};
  d.news.company = COMPANY_BY_LOCALE[code];
  d.news.industry = INDUSTRY_BY_LOCALE[code];
  fs.writeFileSync(fp, JSON.stringify(d, null, 2) + '\n', 'utf8');
  console.log(`✔ ${code}.json`);
}