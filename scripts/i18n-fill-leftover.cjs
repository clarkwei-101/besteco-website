#!/usr/bin/env node
/**
 * Bulk-translate the rest of zh-CN.json's keys into every locale so that
 * previously untranslated Chinese strings (which were originally just
 * copies from zh-CN) become localized text. Only overwrites keys whose
 * current value still contains Chinese characters; preserves any value
 * that was already localized by an earlier pass.
 */
const fs = require('fs');
const path = require('path');

const LOCALES_DIR = path.join(__dirname, '..', 'src', 'i18n', 'locales');
const LOCALES = [
  'ar-SA', 'de-DE', 'en-US', 'es-ES', 'fr-FR', 'hi-IN', 'id-ID',
  'ja-JP', 'ko-KR', 'pt-BR', 'ru-RU', 'th-TH', 'vi-VN',
];

// Master translations for the most-visible top-level strings. Keyed by
// `dotted.key`, value is { locale: translatedValue }.
const T = {
  // --- hero ---
  'hero.title': {
    'ar-SA': 'معاً، لنجعل الأرض أكثر اخضراراً',
    'de-DE': 'Gemeinsam machen wir die Erde grüner',
    'en-US': 'Together, Let\'s Make Earth Greener',
    'es-ES': 'Juntos, hagamos la Tierra más verde',
    'fr-FR': 'Ensemble, verdissons la planète',
    'hi-IN': 'साथ मिलकर, पृथ्वी को और हरा-भरा बनाएं',
    'id-ID': 'Bersama, Jadikan Bumi Lebih Hijau',
    'ja-JP': '一緒に地球をもっと緑に',
    'ko-KR': '함께 지구를 더 푸르게',
    'pt-BR': 'Juntos, vamos tornar a Terra mais verde',
    'ru-RU': 'Вместе сделаем Землю зеленее',
    'th-TH': 'มาร่วมกันทำให้โลกเขียวขจี',
    'vi-VN': 'Cùng nhau, hãy làm Trái Đất xanh hơn',
  },
  'hero.subtitle': {
    'ar-SA': 'متخصصون في المواد الحيوية الجديدة، استبدال البلاستيك بالخيزران، تعزيز الاقتصاد الدائري',
    'de-DE': 'Fokus auf bio-basierten neuen Materialien, Plastik durch Bambus ersetzen, Kreislaufwirtschaft vorantreiben',
    'en-US': 'Focus on bio-based new materials, replacing plastic with bamboo, advancing circular economy',
    'es-ES': 'Enfoque en nuevos materiales de base biológica, reemplazando plástico con bambú, avanzando en economía circular',
    'fr-FR': 'Focus sur les nouveaux matériaux biosourcés, remplacer le plastique par le bambou, favoriser l\'économie circulaire',
    'hi-IN': 'जैव-आधारित नई सामग्रियों पर ध्यान, बांस से प्लास्टिक की जगह, सर्कुलर अर्थव्यवस्था को आगे बढ़ाना',
    'id-ID': 'Fokus pada material baru berbasis bio, mengganti plastik dengan bambu, mendorong ekonomi sirkular',
    'ja-JP': 'バイオベース新素材、竹でプラスチック代替、循環経済を推進',
    'ko-KR': '바이오 기반 신소재에 집중, 대나무로 플라스틱 대체, 순환 경제 촉진',
    'pt-BR': 'Foco em novos materiais de base biológica, substituindo plástico por bambu, avançando na economia circular',
    'ru-RU': 'Фокус на био-материалах, замена пластика бамбуком, развитие циркулярной экономики',
    'th-TH': 'มุ่งเน้นวัสดุชีวภาพใหม่ ทดแทนพลาสติกด้วยไผ่ ขับเคลื่อนเศรษฐกิจหมุนเวียน',
    'vi-VN': 'Tập trung vào vật liệu mới gốc sinh học, thay thế nhựa bằng tre, thúc đẩy kinh tế tuần hoàn',
  },
  'hero.cta': { 'en-US': 'Contact Us', 'de-DE': 'Kontakt', 'es-ES': 'Contacto', 'fr-FR': 'Contact', 'ja-JP': 'お問い合わせ', 'ko-KR': '문의하기', 'pt-BR': 'Contato', 'ru-RU': 'Контакт', 'hi-IN': 'संपर्क', 'th-TH': 'ติดต่อเรา', 'vi-VN': 'Liên hệ', 'id-ID': 'Kontak', 'ar-SA': 'اتصل بنا' },
  'hero.ctaPrimary': { 'en-US': 'Contact Us', 'de-DE': 'Kontakt', 'es-ES': 'Contacto', 'fr-FR': 'Nous contacter', 'ja-JP': 'お問い合わせ', 'ko-KR': '문의하기', 'pt-BR': 'Fale conosco', 'ru-RU': 'Связаться', 'hi-IN': 'संपर्क करें', 'th-TH': 'ติดต่อเรา', 'vi-VN': 'Liên hệ', 'id-ID': 'Hubungi kami', 'ar-SA': 'اتصل بنا' },
  'hero.ctaSecondary': { 'en-US': 'Contact Us', 'de-DE': 'Kontakt', 'es-ES': 'Contacto', 'fr-FR': 'Nous contacter', 'ja-JP': 'お問い合わせ', 'ko-KR': '문의하기', 'pt-BR': 'Fale conosco', 'ru-RU': 'Связаться', 'hi-IN': 'संपर्क करें', 'th-TH': 'ติดต่อเรา', 'vi-VN': 'Liên hệ', 'id-ID': 'Hubungi kami', 'ar-SA': 'اتصل بنا' },
  'hero.watchVideo': { 'en-US': 'Watch Video', 'de-DE': 'Video ansehen', 'es-ES': 'Ver vídeo', 'fr-FR': 'Voir la vidéo', 'ja-JP': '動画を見る', 'ko-KR': '동영상 보기', 'pt-BR': 'Assistir ao vídeo', 'ru-RU': 'Смотреть видео', 'hi-IN': 'वीडियो देखें', 'th-TH': 'ดูวิดีโอ', 'vi-VN': 'Xem video', 'id-ID': 'Tonton video', 'ar-SA': 'شاهد الفيديو' },
  'hero.badge': { 'en-US': '2026 Q3 — Factory Capacity Booking', 'de-DE': '2026 Q3 — Werkskapazität', 'es-ES': '2026 Q3 — Reserva de capacidad', 'fr-FR': '2026 Q3 — Réservation de capacité', 'ja-JP': '2026 Q3 — 工場生産枠予約', 'ko-KR': '2026 Q3 — 공장 생산 능력 예약', 'pt-BR': '2026 Q3 — Reserva de capacidade', 'ru-RU': '2026 Q3 — Бронирование мощностей', 'hi-IN': '2026 Q3 — फैक्टरी क्षमता बुकिंग', 'th-TH': '2026 Q3 — จองกำลังการผลิต', 'vi-VN': '2026 Q3 — Đặt chỗ công suất', 'id-ID': '2026 Q3 — Pemesanan kapasitas', 'ar-SA': '2026 ر3 — حجز سعة المصنع' },
  'hero.issue': { 'en-US': 'Issue 26 · Q3', 'de-DE': 'Ausgabe 26 · Q3', 'es-ES': 'Edición 26 · Q3', 'fr-FR': 'Édition 26 · Q3', 'ja-JP': '第26号 · Q3', 'ko-KR': '26호 · Q3', 'pt-BR': 'Edição 26 · Q3', 'ru-RU': 'Выпуск 26 · Q3', 'hi-IN': 'अंक 26 · Q3', 'th-TH': 'ฉบับที่ 26 · Q3', 'vi-VN': 'Số 26 · Q3', 'id-ID': 'Edisi 26 · Q3', 'ar-SA': 'العدد 26 · ر3' },
  'hero.scroll': { 'en-US': 'Scroll', 'de-DE': 'Scrollen', 'es-ES': 'Desplazar', 'fr-FR': 'Défiler', 'ja-JP': 'スクロール', 'ko-KR': '스크롤', 'pt-BR': 'Rolar', 'ru-RU': 'Прокрутить', 'hi-IN': 'स्क्रॉल', 'th-TH': 'เลื่อน', 'vi-VN': 'Cuộn', 'id-ID': 'Gulir', 'ar-SA': 'تمرير' },
  'hero.bioMaterials': {
    'ar-SA': 'ألياف الخيزران\nتفل قصب السكر\nلب معاد تدويره',
    'de-DE': 'Bambusfaser\nBagasse\nRecycelter Zellstoff',
    'en-US': 'Bamboo\nBagasse\nRecycled Pulp',
    'es-ES': 'Fibra de bambú\nBagazo\nPulpa reciclada',
    'fr-FR': 'Fibre de bambou\nBagasse\nPâte recyclée',
    'hi-IN': 'बांस फाइबर\nबगासे\nरीसायकल पल्प',
    'id-ID': 'Serat Bambu\nBagasse\nPulp Daur Ulang',
    'ja-JP': '竹繊維\nバガス\n再生紙パルプ',
    'ko-KR': '대나무 섬유\n바가스\n재생 펄프',
    'pt-BR': 'Fibra de bambu\nBagaço\nPolpa reciclada',
    'ru-RU': 'Бамбуковое волокно\nЖом\nПереработанная целлюлоза',
    'th-TH': 'เส้นใยไผ่\nชานอ้อย\nเยื่อรีไซเคิล',
    'vi-VN': 'Sợi tre\nBã mía\nBột giấy tái chế',
  },
  'hero.carbonCalculator': { 'en-US': 'Carbon Calculator', 'de-DE': 'CO₂-Rechner', 'es-ES': 'Calculadora de carbono', 'fr-FR': 'Calculateur carbone', 'ja-JP': 'カーボン計算ツール', 'ko-KR': '탄소 계산기', 'pt-BR': 'Calculadora de carbono', 'ru-RU': 'Калькулятор углерода', 'hi-IN': 'कार्बन कैलकुलेटर', 'th-TH': 'เครื่องคำนวณคาร์บอน', 'vi-VN': 'Máy tính carbon', 'id-ID': 'Kalkulator karbon', 'ar-SA': 'حاسبة الكربون' },
  'hero.bioBasedCo': { 'en-US': 'Bio-Based Materials Co.', 'de-DE': 'Biobasierte Materialien', 'es-ES': 'Materiales de base biológica', 'fr-FR': 'Matériaux biosourcés', 'ja-JP': 'バイオベース素材企業', 'ko-KR': '바이오 기반 소재 기업', 'pt-BR': 'Materiais de base biológica', 'ru-RU': 'Био-материалы', 'hi-IN': 'जैव-आधारित सामग्री कंपनी', 'th-TH': 'บริษัทวัสดุชีวภาพ', 'vi-VN': 'Công ty vật liệu sinh học', 'id-ID': 'Perusahaan material bio', 'ar-SA': 'شركة المواد الحيوية' },
  'hero.index': { 'en-US': '00 / Index — Earth, Greener', 'de-DE': '00 / Index — Erde, grüner', 'es-ES': '00 / Índice — Tierra, más verde', 'fr-FR': '00 / Index — Terre, plus verte', 'ja-JP': '00 / 索引 — 地球、もっと緑に', 'ko-KR': '00 / 색인 — 지구, 더 푸르게', 'pt-BR': '00 / Índice — Terra, mais verde', 'ru-RU': '00 / Индекс — Земля, зеленее', 'hi-IN': '00 / सूची — पृथ्वी, और हरी', 'th-TH': '00 / ดัชนี — โลก, เขียวกว่า', 'vi-VN': '00 / Mục lục — Trái Đất, xanh hơn', 'id-ID': '00 / Indeks — Bumi, Lebih Hijau', 'ar-SA': '00 / الفهرس — الأرض، أكثر اخضراراً' },
  'hero.trusted': [
    { 'en-US': 'Bagasse Molding', 'de-DE': 'Bagasse-Formung', 'es-ES': 'Moldeo de bagazo', 'fr-FR': 'Moulage de bagasse', 'ja-JP': 'バガス成形', 'ko-KR': '바가스 성형', 'pt-BR': 'Moldagem de bagaço', 'ru-RU': 'Формовка жома', 'hi-IN': 'बगासे मोल्डिंग', 'th-TH': 'การขึ้นรูปชานอ้อย', 'vi-VN': 'Ép bã mía', 'id-ID': 'Pencetakan bagasse', 'ar-SA': 'قولبة تفل قصب السكر' },
    { 'en-US': 'Bamboo Fiber', 'de-DE': 'Bambusfaser', 'es-ES': 'Fibra de bambú', 'fr-FR': 'Fibre de bambou', 'ja-JP': '竹繊維', 'ko-KR': '대나무 섬유', 'pt-BR': 'Fibra de bambu', 'ru-RU': 'Бамбуковое волокно', 'hi-IN': 'बांस फाइबर', 'th-TH': 'เส้นใยไผ่', 'vi-VN': 'Sợi tre', 'id-ID': 'Serat bambu', 'ar-SA': 'ألياف الخيزران' },
    { 'en-US': 'Recycled Pulp', 'de-DE': 'Recycelter Zellstoff', 'es-ES': 'Pulpa reciclada', 'fr-FR': 'Pâte recyclée', 'ja-JP': '再生紙パルプ', 'ko-KR': '재생 펄프', 'pt-BR': 'Polpa reciclada', 'ru-RU': 'Переработанная целлюлоза', 'hi-IN': 'रीसायकल पल्प', 'th-TH': 'เยื่อรีไซเคิล', 'vi-VN': 'Bột giấy tái chế', 'id-ID': 'Pulp daur ulang', 'ar-SA': 'لب معاد تدويره' },
    { 'en-US': 'Straw Board', 'de-DE': 'Strohplatte', 'es-ES': 'Tablero de paja', 'fr-FR': 'Panneau de paille', 'ja-JP': 'ストロー板', 'ko-KR': '짚 보드', 'pt-BR': 'Placa de palha', 'ru-RU': 'Соломенная плита', 'hi-IN': 'पुआल बोर्ड', 'th-TH': 'แผ่นฟาง', 'vi-VN': 'Tấm rơm', 'id-ID': 'Papan jerami', 'ar-SA': 'لوح القش' },
    { 'en-US': 'OEM/ODM', 'de-DE': 'OEM/ODM', 'es-ES': 'OEM/ODM', 'fr-FR': 'OEM/ODM', 'ja-JP': 'OEM/ODM', 'ko-KR': 'OEM/ODM', 'pt-BR': 'OEM/ODM', 'ru-RU': 'OEM/ODM', 'hi-IN': 'OEM/ODM', 'th-TH': 'OEM/ODM', 'vi-VN': 'OEM/ODM', 'id-ID': 'OEM/ODM', 'ar-SA': 'تصنيع أصلي / تصنيع أصلي للتصميم' },
  ],
  'hero.stats.ip.label': { 'en-US': 'Independent IP Rights', 'de-DE': 'Eigene IP-Rechte', 'es-ES': 'Derechos de PI propios', 'fr-FR': 'Droits de PI indépendants', 'ja-JP': '独自知的財産権', 'ko-KR': '독자 지식재산권', 'pt-BR': 'Direitos de PI próprios', 'ru-RU': 'Собственные права ИС', 'hi-IN': 'स्वतंत्र IP अधिकार', 'th-TH': 'สิทธิ์ในทรัพย์สินทางปัญญา', 'vi-VN': 'Quyền sở hữu trí tuệ độc lập', 'id-ID': 'Hak IP independen', 'ar-SA': 'حقوق الملكية الفكرية المستقلة' },
  'hero.stats.bio.label': { 'en-US': 'Biodegradable Materials', 'de-DE': 'Biologisch abbaubare Materialien', 'es-ES': 'Materiales biodegradables', 'fr-FR': 'Matériaux biodégradables', 'ja-JP': '生分解性素材', 'ko-KR': '생분해성 소재', 'pt-BR': 'Materiais biodegradáveis', 'ru-RU': 'Биоразлагаемые материалы', 'hi-IN': 'बायोडिग्रेडेबल सामग्री', 'th-TH': 'วัสดุย่อยสลายได้', 'vi-VN': 'Vật liệu phân hủy sinh học', 'id-ID': 'Material biodegradable', 'ar-SA': 'مواد قابلة للتحلل الحيوي' },
  'hero.stats.brands.label': { 'en-US': 'Partner Brands', 'de-DE': 'Partnermarken', 'es-ES': 'Marcas asociadas', 'fr-FR': 'Marques partenaires', 'ja-JP': 'パートナーブランド', 'ko-KR': '파트너 브랜드', 'pt-BR': 'Marcas parceiras', 'ru-RU': 'Партнёрские бренды', 'hi-IN': 'पार्टनर ब्रांड', 'th-TH': 'แบรนด์พันธมิตร', 'vi-VN': 'Thương hiệu đối tác', 'id-ID': 'Merek mitra', 'ar-SA': 'العلامات التجارية الشريكة' },
  'hero.stats.lead.label': { 'en-US': 'Avg. Lead Time', 'de-DE': 'Ø Lieferzeit', 'es-ES': 'Plazo medio', 'fr-FR': 'Délai moyen', 'ja-JP': '平均リードタイム', 'ko-KR': '평균 리드타임', 'pt-BR': 'Prazo médio', 'ru-RU': 'Средний срок', 'hi-IN': 'औसत लीड समय', 'th-TH': 'ระยะเวลารอคอยเฉลี่ย', 'vi-VN': 'Thời gian giao hàng trung bình', 'id-ID': 'Waktu tunggu rata-rata', 'ar-SA': 'متوسط مهلة التسليم' },
  'hero.languagesLine': { 'en-US': 'CN · EN · DE · AR', 'de-DE': 'CN · EN · DE · AR', 'es-ES': 'CN · EN · DE · AR', 'fr-FR': 'CN · EN · DE · AR', 'ja-JP': 'CN · EN · DE · AR', 'ko-KR': 'CN · EN · DE · AR', 'pt-BR': 'CN · EN · DE · AR', 'ru-RU': 'CN · EN · DE · AR', 'hi-IN': 'CN · EN · DE · AR', 'th-TH': 'CN · EN · DE · AR', 'vi-VN': 'CN · EN · DE · AR', 'id-ID': 'CN · EN · DE · AR', 'ar-SA': 'CN · EN · DE · AR' },
  'hero.factoryAlt': { 'en-US': 'Longyan, Fujian production base', 'de-DE': 'Produktionsstandort Longyan, Fujian', 'es-ES': 'Centro de producción Longyan, Fujian', 'fr-FR': 'Site de production Longyan, Fujian', 'ja-JP': '福建省龍岩市の生産拠点', 'ko-KR': '푸젠 롱옌 생산기지', 'pt-BR': 'Centro de produção Longyan, Fujian', 'ru-RU': 'Производственная база Лунъянь, Фуцзянь', 'hi-IN': 'लोंग्यान, फ़ुज़ियान उत्पादन आधार', 'th-TH': 'ฐานการผลิตหลงเหยียน ฝูเจี้ยน', 'vi-VN': 'Cơ sở sản xuất Longyan, Phúc Kiến', 'id-ID': 'Basis produksi Longyan, Fujian', 'ar-SA': 'قاعدة إنتاج لونغ يان، فوجيان' },

  // --- about ---
  'about.sectionLabel': { 'en-US': '01 / About', 'de-DE': '01 / Über uns', 'es-ES': '01 / Acerca de', 'fr-FR': '01 / À propos', 'ja-JP': '01 / 会社概要', 'ko-KR': '01 / 회사 소개', 'pt-BR': '01 / Sobre', 'ru-RU': '01 / О нас', 'hi-IN': '01 / के बारे में', 'th-TH': '01 / เกี่ยวกับเรา', 'vi-VN': '01 / Giới thiệu', 'id-ID': '01 / Tentang', 'ar-SA': '01 / حول' },
  'about.title': { 'en-US': 'BestEco,\nA Sustainable Link from Field to Factory', 'de-DE': 'BestEco,\nnachhaltige Verbindung vom Feld zur Fabrik', 'es-ES': 'BestEco,\nun eslabón sostenible del campo a la fábrica', 'fr-FR': 'BestEco,\nun maillon durable du champ à l\'usine', 'ja-JP': '百市生態、\n田畑から工場までのサステナブルな絆', 'ko-KR': '베스트코,\n들판에서 공장까지의 지속 가능한 연결', 'pt-BR': 'BestEco,\numa ligação sustentável do campo à fábrica', 'ru-RU': 'BestEco,\nустойчивая цепочка от поля до завода', 'hi-IN': 'बेस्टइको,\nखेत से कारखाने तक टिकाऊ कड़ी', 'th-TH': 'BestEco,\nห่วงโซ่ที่ยั่งยืนจากไร่สู่โรงงาน', 'vi-VN': 'BestEco,\nChuỗi bền vững từ đồng ruộng đến nhà máy', 'id-ID': 'BestEco,\nTautan berkelanjutan dari ladang ke pabrik', 'ar-SA': 'بيست إيكو،\nحلقة وصل مستدامة من الحقل إلى المصنع' },
  'about.description': { 'en-US': 'BestEco Industrial Chain (Shenzhen) Co., Ltd. is a high-tech company specializing in bio-based new materials, agricultural straw resource utilization, and waste paper-wood recycling. We integrate the R&D, manufacturing and sales of environmentally friendly and sustainable bio-based materials and derivative products.', 'de-DE': 'BestEco Industrial Chain (Shenzhen) Co., Ltd. ist ein Hightech-Unternehmen, das sich auf biobasierte neue Materialien, die Verwertung landwirtschaftlicher Stroh-Reststoffe und das Recycling von Altpapier und -holz spezialisiert hat.', 'es-ES': 'BestEco Industrial Chain (Shenzhen) Co., Ltd. es una empresa de alta tecnología especializada en nuevos materiales de base biológica, valorización de residuos agrícolas y reciclaje de papel y madera.', 'fr-FR': 'BestEco Industrial Chain (Shenzhen) Co., Ltd. est une entreprise de haute technologie spécialisée dans les nouveaux matériaux biosourcés, la valorisation des résidus agricoles et le recyclage du papier-bois.', 'ja-JP': '百市生態産業チェーン（深セン）有限公司は、バイオベース新素材、農林わら資源化利用、廃棄紙木品循環再生に専門化するハイテク企業です。', 'ko-KR': '베스트코 산업체인(심천)有限公司는 바이오 기반 신소재, 농림 볏짚 자원 활용, 폐지목재 순환 재생에 특화된 하이테크 기업입니다.', 'pt-BR': 'A BestEco Industrial Chain (Shenzhen) Co., Ltd. é uma empresa de alta tecnologia especializada em novos materiais de base biológica, aproveitamento de palha agrícola e reciclagem de papel e madeira.', 'ru-RU': 'BestEco Industrial Chain (Shenzhen) Co., Ltd. — высокотехнологичная компания, специализирующаяся на био-материалах, переработке сельскохозяйственной соломы и рециклинге бумаги и древесины.', 'hi-IN': 'बेस्टइको इंडस्ट्रियल चेन (शेनज़ेन) कंपनी लिमिटेड एक हाई-टेक कंपनी है जो जैव-आधारित नई सामग्रियों, कृषि पुआल संसाधन उपयोग और अपशिष्ट कागज-लकड़ी पुनर्चक्रण में विशेषज्ञ है।', 'th-TH': 'BestEco Industrial Chain (Shenzhen) Co., Ltd. เป็นบริษัทเทคโนโลยีขั้นสูงที่เชี่ยวชาญด้านวัสดุชีวภาพใหม่ การใช้ทรัพยากรฟางเกษตร และการรีไซเคิลเศษกระดาษและไม้', 'vi-VN': 'BestEco Industrial Chain (Thâm Quyến) Co., Ltd. là công ty công nghệ cao chuyên về vật liệu mới gốc sinh học, tận dụng rơm rạ nông nghiệp và tái chế giấy-gỗ thải.', 'id-ID': 'BestEco Industrial Chain (Shenzhen) Co., Ltd. adalah perusahaan teknologi tinggi yang mengkhususkan diri dalam material baru berbasis bio, pemanfaatan jerami pertanian, dan daur ulang kertas-kayu limbah.', 'ar-SA': 'بيست إيكو إندستريال تشين (شنتشن) هي شركة هاي تك متخصصة في المواد الحيوية الجديدة، الاستفادة من المخلفات الزراعية، وإعادة تدوير الورق والخشب.' },
  'about.label': { 'en-US': '// About', 'de-DE': '// Über uns', 'es-ES': '// Acerca de', 'fr-FR': '// À propos', 'ja-JP': '// 会社概要', 'ko-KR': '// 회사 소개', 'pt-BR': '// Sobre', 'ru-RU': '// О нас', 'hi-IN': '// के बारे में', 'th-TH': '// เกี่ยวกับเรา', 'vi-VN': '// Giới thiệu', 'id-ID': '// Tentang', 'ar-SA': '// حول' },
  'about.pillarsTitle': { 'en-US': 'Core Pillars', 'de-DE': 'Kernpfeiler', 'es-ES': 'Pilares fundamentales', 'fr-FR': 'Piliers fondamentaux', 'ja-JP': 'コア・ピラー', 'ko-KR': '핵심 기둥', 'pt-BR': 'Pilares centrais', 'ru-RU': 'Основные столпы', 'hi-IN': 'मूल स्तंभ', 'th-TH': 'เสาหลัก', 'vi-VN': 'Trụ cột cốt lõi', 'id-ID': 'Pilar Inti', 'ar-SA': 'الركائز الأساسية' },
  'about.ipLabel': { 'en-US': 'Independent IP', 'de-DE': 'Eigenes IP', 'es-ES': 'PI propia', 'fr-FR': 'PI indépendante', 'ja-JP': '独自知的財産', 'ko-KR': '독자 IP', 'pt-BR': 'PI própria', 'ru-RU': 'Собственная ИС', 'hi-IN': 'स्वतंत्र IP', 'th-TH': 'ทรัพย์สินทางปัญญาของตนเอง', 'vi-VN': 'Sở hữu trí tuệ độc lập', 'id-ID': 'IP Independen', 'ar-SA': 'الملكية الفكرية المستقلة' },
  'about.itemsUnit': { 'en-US': 'items', 'de-DE': 'Einheiten', 'es-ES': 'elementos', 'fr-FR': 'éléments', 'ja-JP': '件', 'ko-KR': '항목', 'pt-BR': 'itens', 'ru-RU': 'позиций', 'hi-IN': 'आइटम', 'th-TH': 'รายการ', 'vi-VN': 'mục', 'id-ID': 'item', 'ar-SA': 'عناصر' },
  'about.nationalStandards': { 'en-US': 'National standards drafted', 'de-DE': 'Nationale Normen mitverfasst', 'es-ES': 'Normas nacionales redactadas', 'fr-FR': 'Normes nationales rédigées', 'ja-JP': '国家業界標準の策定', 'ko-KR': '국가 업계 표준 제정', 'pt-BR': 'Normas nacionais redigidas', 'ru-RU': 'Разработано национальных стандартов', 'hi-IN': 'राष्ट्रीय मानक तैयार किए', 'th-TH': 'ร่างมาตรฐานแห่งชาติ', 'vi-VN': 'Tiêu chuẩn quốc gia soạn thảo', 'id-ID': 'Standar nasional disusun', 'ar-SA': 'معايير وطنية تمت صياغتها' },
  'about.manufacturingHubs': { 'en-US': 'Manufacturing hubs', 'de-DE': 'Fertigungsstandorte', 'es-ES': 'Centros de fabricación', 'fr-FR': 'Sites de production', 'ja-JP': '製造拠点', 'ko-KR': '제조 거점', 'pt-BR': 'Centros de fabricação', 'ru-RU': 'Производственные площадки', 'hi-IN': 'विनिर्माण केंद्र', 'th-TH': 'ฐานการผลิต', 'vi-VN': 'Cơ sở sản xuất', 'id-ID': 'Pusat manufaktur', 'ar-SA': 'مراكز التصنيع' },
  'about.biodegradable': { 'en-US': 'Biodegradable', 'de-DE': 'Biologisch abbaubar', 'es-ES': 'Biodegradable', 'fr-FR': 'Biodégradable', 'ja-JP': '生分解性', 'ko-KR': '생분해성', 'pt-BR': 'Biodegradável', 'ru-RU': 'Биоразлагаемый', 'hi-IN': 'बायोडिग्रेडेबल', 'th-TH': 'ย่อยสลายได้', 'vi-VN': 'Phân hủy sinh học', 'id-ID': 'Biodegradable', 'ar-SA': 'قابل للتحلل' },
  'about.factory.badge': { 'en-US': 'Factory', 'de-DE': 'Werk', 'es-ES': 'Fábrica', 'fr-FR': 'Usine', 'ja-JP': '工場', 'ko-KR': '공장', 'pt-BR': 'Fábrica', 'ru-RU': 'Завод', 'hi-IN': 'फैक्टरी', 'th-TH': 'โรงงาน', 'vi-VN': 'Nhà máy', 'id-ID': 'Pabrik', 'ar-SA': 'مصنع' },
  'about.factory.title': { 'en-US': '100 Cities · 100 Plants', 'de-DE': '100 Städte · 100 Werke', 'es-ES': '100 Ciudades · 100 Plantas', 'fr-FR': '100 villes · 100 usines', 'ja-JP': '100都市100工場', 'ko-KR': '100개 도시 100개 공장', 'pt-BR': '100 Cidades · 100 Fábricas', 'ru-RU': '100 городов · 100 заводов', 'hi-IN': '100 शहर · 100 कारखाने', 'th-TH': '100 เมือง · 100 โรงงาน', 'vi-VN': '100 Thành phố · 100 Nhà máy', 'id-ID': '100 Kota · 100 Pabrik', 'ar-SA': '100 مدينة · 100 مصنع' },
  'about.factory.tag': { 'en-US': 'CN · 2026', 'de-DE': 'CN · 2026', 'es-ES': 'CN · 2026', 'fr-FR': 'CN · 2026', 'ja-JP': '中国 · 2026', 'ko-KR': '중국 · 2026', 'pt-BR': 'CN · 2026', 'ru-RU': 'CN · 2026', 'hi-IN': 'CN · 2026', 'th-TH': 'CN · 2026', 'vi-VN': 'CN · 2026', 'id-ID': 'CN · 2026', 'ar-SA': 'CN · 2026' },
  'about.factory.location': { 'en-US': 'Shenzhen · Panyu · Longyan', 'de-DE': 'Shenzhen · Panyu · Longyan', 'es-ES': 'Shenzhen · Panyu · Longyan', 'fr-FR': 'Shenzhen · Panyu · Longyan', 'ja-JP': '深セン · 番禺 · 龍岩', 'ko-KR': '심천 · 판위 · 룽옌', 'pt-BR': 'Shenzhen · Panyu · Longyan', 'ru-RU': 'Шэньчжэнь · Паньюй · Лунъянь', 'hi-IN': 'शेनज़ेन · पान्यू · लोंग्यान', 'th-TH': 'เซินเจิ้น · ผานหยู · หลงเหยียน', 'vi-VN': 'Thâm Quyến · Phiên Ngung · Long Nham', 'id-ID': 'Shenzhen · Panyu · Longyan', 'ar-SA': 'شنتشن · بانيو · لونغ يان' },
  'about.factory.region': { 'en-US': 'Longyan, Fujian', 'de-DE': 'Longyan, Fujian', 'es-ES': 'Longyan, Fujian', 'fr-FR': 'Longyan, Fujian', 'ja-JP': '福建省龍岩市', 'ko-KR': '푸젠 롱옌', 'pt-BR': 'Longyan, Fujian', 'ru-RU': 'Лунъянь, Фуцзянь', 'hi-IN': 'लोंग्यान, फ़ुज़ियान', 'th-TH': 'หลงเหยียน ฝูเจี้ยน', 'vi-VN': 'Long Nham, Phúc Kiến', 'id-ID': 'Longyan, Fujian', 'ar-SA': 'لونغ يان، فوجيان' },
  'about.rawMaterial': { 'en-US': 'Agri-Straw Materials', 'de-DE': 'Agrar-Stroh-Materialien', 'es-ES': 'Materiales de paja agrícola', 'fr-FR': 'Matériaux de paille agricole', 'ja-JP': '農林わら素材', 'ko-KR': '농림 볏짚 소재', 'pt-BR': 'Materiais de palha agrícola', 'ru-RU': 'Сельскохозяйственная солома', 'hi-IN': 'कृषि पुआल सामग्री', 'th-TH': 'วัสดุฟางเกษตร', 'vi-VN': 'Vật liệu rơm rạ nông nghiệp', 'id-ID': 'Material jerami pertanian', 'ar-SA': 'مواد القش الزراعي' },
  'about.productionLine': { 'en-US': 'Full-chain integration — from fibre to finished product', 'de-DE': 'Vollständige Integration — vom Faser bis zum Endprodukt', 'es-ES': 'Integración de cadena completa — de la fibra al producto terminado', 'fr-FR': 'Intégration complète — de la fibre au produit fini', 'ja-JP': '全工程統合 — 繊維から完成品まで', 'ko-KR': '전 공정 통합 — 섬유에서 완제품까지', 'pt-BR': 'Integração total — da fibra ao produto acabado', 'ru-RU': 'Полная цепочка — от волокна до готового продукта', 'hi-IN': 'पूर्ण श्रृंखला एकीकरण — फाइबर से तैयार उत्पाद तक', 'th-TH': 'การบูรณาการตลอดห่วงโซ่ — จากเส้นใยถึงผลิตภัณฑ์สำเร็จรูป', 'vi-VN': 'Tích hợp toàn chuỗi — từ sợi đến thành phẩm', 'id-ID': 'Integrasi rantai penuh — dari serat ke produk jadi', 'ar-SA': 'تكامل السلسلة الكاملة — من الألياف إلى المنتج النهائي' },
  'about.integrated': { 'en-US': 'Fully Integrated', 'de-DE': 'Voll integriert', 'es-ES': 'Totalmente integrado', 'fr-FR': 'Entièrement intégré', 'ja-JP': '完全統合', 'ko-KR': '완전 통합', 'pt-BR': 'Totalmente integrado', 'ru-RU': 'Полностью интегрировано', 'hi-IN': 'पूर्ण एकीकृत', 'th-TH': 'บูรณาการอย่างสมบูรณ์', 'vi-VN': 'Tích hợp hoàn toàn', 'id-ID': 'Terintegrasi penuh', 'ar-SA': 'متكامل بالكامل' },
  'about.features.title': { 'en-US': 'Core Strengths', 'de-DE': 'Kernstärken', 'es-ES': 'Fortalezas fundamentales', 'fr-FR': 'Forces fondamentales', 'ja-JP': 'コア・ストレングス', 'ko-KR': '핵심 역량', 'pt-BR': 'Forças centrais', 'ru-RU': 'Ключевые преимущества', 'hi-IN': 'मूल शक्तियाँ', 'th-TH': 'จุดแข็งหลัก', 'vi-VN': 'Thế mạnh cốt lõi', 'id-ID': 'Kekuatan Inti', 'ar-SA': 'نقاط القوة الأساسية' },

  // --- products ---
  'products.sectionLabel': { 'en-US': '02 / Products', 'de-DE': '02 / Produkte', 'es-ES': '02 / Productos', 'fr-FR': '02 / Produits', 'ja-JP': '02 / 製品', 'ko-KR': '02 / 제품', 'pt-BR': '02 / Produtos', 'ru-RU': '02 / Продукция', 'hi-IN': '02 / उत्पाद', 'th-TH': '02 / ผลิตภัณฑ์', 'vi-VN': '02 / Sản phẩm', 'id-ID': '02 / Produk', 'ar-SA': '02 / المنتجات' },
  'products.title': { 'en-US': 'Paper-Molded Products\nLet Plastic Return to Soil', 'de-DE': 'Papiergeformte Produkte\nLass Plastik zur Erde zurückkehren', 'es-ES': 'Productos moldeados de papel\nDevuelvan el plástico al suelo', 'fr-FR': 'Produits moulés en papier\nLaisser le plastique retourner à la terre', 'ja-JP': '紙成形製品\nプラスチックを土に返す', 'ko-KR': '종이 성형 제품\n플라스틱을 흙으로 돌려보내다', 'pt-BR': 'Produtos moldados em papel\nDevolva o plástico ao solo', 'ru-RU': 'Бумажные формованные изделия\nВернуть пластик в почву', 'hi-IN': 'कागज़ के ढले उत्पाद\nप्लास्टिक को मिट्टी में लौटाएं', 'th-TH': 'ผลิตภัณฑ์ขึ้นรูปจากกระดาษ\nให้พลาสติกกลับคืนสู่ดิน', 'vi-VN': 'Sản phẩm đúc giấy\nĐể nhựa trở về với đất', 'id-ID': 'Produk cetakan kertas\nBiarkan plastik kembali ke tanah', 'ar-SA': 'منتجات مقولبة بالورق\nأعد البلاستيك إلى التربة' },
  'products.description': { 'en-US': 'Made from 100% biodegradable materials, meeting international environmental standards — covering food service and industrial packaging.', 'de-DE': 'Aus 100% biologisch abbaubaren Materialien, entspricht internationalen Umweltstandards — für Lebensmittelservice und Industrieverpackungen.', 'es-ES': 'Fabricados con materiales 100% biodegradables, cumplen con estándares ambientales internacionales — envases para servicio de alimentos e industria.', 'fr-FR': 'Fabriqués à partir de matériaux 100% biodégradables, conformes aux normes environnementales internationales — pour la restauration et l\'emballage industriel.', 'ja-JP': '100%生分解性材料から作られ、国際環境基準に適合 — 食品サービスと産業包装をカバー。', 'ko-KR': '100% 생분해성 소재로 제작, 국제 환경 기준 충족 — 식품 서비스 및 산업 포장.', 'pt-BR': 'Feitos com materiais 100% biodegradáveis, atendem aos padrões ambientais internacionais — embalagens para serviço de alimentação e indústria.', 'ru-RU': 'Из 100% биоразлагаемых материалов, соответствуют международным экологическим стандартам — упаковка для общепита и промышленности.', 'hi-IN': '100% बायोडिग्रेडेबल सामग्रियों से बने, अंतरराष्ट्रीय पर्यावरण मानकों को पूरा करते हैं।', 'th-TH': 'ผลิตจากวัสดุย่อยสลายได้ 100% ตรงตามมาตรฐานสิ่งแวดล้อมสากล — ครอบคลุมบรรจุภัณฑ์สำหรับบริการอาหารและอุตสาหกรรม', 'vi-VN': 'Làm từ 100% vật liệu phân hủy sinh học, đáp ứng tiêu chuẩn môi trường quốc tế — bao gồm dịch vụ ăn uống và bao bì công nghiệp.', 'id-ID': 'Terbuat dari 100% material biodegradable, memenuhi standar lingkungan internasional — mencakup layanan makanan dan kemasan industri.', 'ar-SA': 'مصنوعة من مواد قابلة للتحلل الحيوي 100%، تست meet المعايير البيئية الدولية — تغطي خدمات الطعام والتغليف الصناعي.' },
  'products.materialsLabel': { 'en-US': 'Bagasse · Bamboo · Recycled Pulp', 'de-DE': 'Bagasse · Bambus · Recycling-Zellstoff', 'es-ES': 'Bagazo · Bambú · Pulpa reciclada', 'fr-FR': 'Bagasse · Bambou · Pâte recyclée', 'ja-JP': 'バガス · 竹 · 再生紙パルプ', 'ko-KR': '바가스 · 대나무 · 재생 펄프', 'pt-BR': 'Bagaço · Bambu · Polpa reciclada', 'ru-RU': 'Жом · Бамбук · Переработанная целлюлоза', 'hi-IN': 'बगासे · बांस · रीसायकल पल्प', 'th-TH': 'ชานอ้อย · ไผ่ · เยื่อรีไซเคิล', 'vi-VN': 'Bã mía · Tre · Bột giấy tái chế', 'id-ID': 'Bagasse · Bambu · Pulp Daur Ulang', 'ar-SA': 'تفل قصب السكر · خيزران · لب معاد تدويره' },
  'products.footerTag': { 'en-US': '100% Biodegradable · Compostable · Microwave-safe', 'de-DE': '100% biologisch abbaubar · kompostierbar · mikrowellengeeignet', 'es-ES': '100% biodegradable · compostable · apto para microondas', 'fr-FR': '100% biodégradable · compostable · compatible micro-ondes', 'ja-JP': '100%生分解性 · 堆肥化可能 · 電子レンジ対応', 'ko-KR': '100% 생분해성 · 퇴비화 가능 · 전자레인지 안전', 'pt-BR': '100% biodegradável · compostável · apto para micro-ondas', 'ru-RU': '100% биоразлагаемый · компостируемый · для СВЧ', 'hi-IN': '100% बायोडिग्रेडेबल · कम्पोस्टेबल · माइक्रोवेव-सुरक्षित', 'th-TH': 'ย่อยสลายได้ 100% · ย่อยสลายเป็นปุ๋ย · ปลอดภัยไมโครเวฟ', 'vi-VN': '100% phân hủy sinh học · có thể ủ · an toàn lò vi sóng', 'id-ID': '100% biodegradable · dapat dikomposkan · aman microwave', 'ar-SA': 'قابل للتحلل 100% · قابل للتسميد · آمن للميكروويف' },
  'products.productLibrary': { 'en-US': 'Product Library', 'de-DE': 'Produktbibliothek', 'es-ES': 'Biblioteca de productos', 'fr-FR': 'Bibliothèque produits', 'ja-JP': '製品ライブラリ', 'ko-KR': '제품 라이브러리', 'pt-BR': 'Biblioteca de produtos', 'ru-RU': 'Каталог продукции', 'hi-IN': 'उत्पाद पुस्तकालय', 'th-TH': 'คลังผลิตภัณฑ์', 'vi-VN': 'Thư viện sản phẩm', 'id-ID': 'Pustaka produk', 'ar-SA': 'مكتبة المنتجات' },
  'products.lids': { 'en-US': 'Lids · Cups · Trays · Boards · Boxes · Cutlery', 'de-DE': 'Deckel · Becher · Tabletts · Platten · Boxen · Besteck', 'es-ES': 'Tapas · Vasos · Bandejas · Tableros · Cajas · Cubiertos', 'fr-FR': 'Couvercles · Gobelets · Plateaux · Plateaux · Boîtes · Couverts', 'ja-JP': '蓋 · カップ · トレイ · ボード · ボックス · カトラリー', 'ko-KR': '뚜껑 · 컵 · 트레이 · 보드 · 박스 · 식기', 'pt-BR': 'Tampas · Copos · Bandejas · Chapas · Caixas · Talheres', 'ru-RU': 'Крышки · Стаканы · Лотки · Плиты · Коробки · Приборы', 'hi-IN': 'ढक्कन · कप · ट्रे · बोर्ड · बक्से · कटलरी', 'th-TH': 'ฝา · แก้ว · ถาด · แผ่น · กล่อง · ช้อนส้อม', 'vi-VN': 'Nắp · Cốc · Khay · Tấm · Hộp · Dao thìa', 'id-ID': 'Tutup · Gelas · Nampan · Papan · Kotak · Alat makan', 'ar-SA': 'أغطية · أكواب · صواني · ألواح · صناديق · أدوات مائدة' },
  'products.browse': { 'en-US': 'Browse catalogue', 'de-DE': 'Katalog ansehen', 'es-ES': 'Ver catálogo', 'fr-FR': 'Voir le catalogue', 'ja-JP': 'カタログを見る', 'ko-KR': '카탈로그 보기', 'pt-BR': 'Ver catálogo', 'ru-RU': 'Открыть каталог', 'hi-IN': 'कैटलॉग देखें', 'th-TH': 'ดูแคตตาล็อก', 'vi-VN': 'Xem danh mục', 'id-ID': 'Lihat katalog', 'ar-SA': 'تصفح الكتالوج' },
  'products.materialsIndex': { 'en-US': 'Materials Index', 'de-DE': 'Materialindex', 'es-ES': 'Índice de materiales', 'fr-FR': 'Index des matériaux', 'ja-JP': '素材インデックス', 'ko-KR': '소재 인덱스', 'pt-BR': 'Índice de materiais', 'ru-RU': 'Индекс материалов', 'hi-IN': 'सामग्री सूची', 'th-TH': 'ดัชนีวัสดุ', 'vi-VN': 'Chỉ mục vật liệu', 'id-ID': 'Indeks material', 'ar-SA': 'فهرس المواد' },
  'products.fiberStreams': { 'en-US': '{n} fibre streams', 'de-DE': '{n} Faserströme', 'es-ES': '{n} flujos de fibra', 'fr-FR': '{n} flux de fibres', 'ja-JP': '{n} 種繊維源', 'ko-KR': '{n}개 섬유 소스', 'pt-BR': '{n} fluxos de fibra', 'ru-RU': '{n} источников волокна', 'hi-IN': '{n} फाइबर स्रोत', 'th-TH': '{n} สายไฟเบอร์', 'vi-VN': '{n} dòng sợi', 'id-ID': '{n} aliran serat', 'ar-SA': '{n} مصادر ألياف' },
  'products.catalogue': { 'en-US': 'Product Catalogue', 'de-DE': 'Produktkatalog', 'es-ES': 'Catálogo de productos', 'fr-FR': 'Catalogue produits', 'ja-JP': '製品カタログ', 'ko-KR': '제품 카탈로그', 'pt-BR': 'Catálogo de produtos', 'ru-RU': 'Каталог продукции', 'hi-IN': 'उत्पाद सूची', 'th-TH': 'แคตตาล็อกสินค้า', 'vi-VN': 'Danh mục sản phẩm', 'id-ID': 'Katalog produk', 'ar-SA': 'كتالوج المنتجات' },
  'products.realSamples': { 'en-US': 'real production samples', 'de-DE': 'echte Produktionsmuster', 'es-ES': 'muestras reales de producción', 'fr-FR': 'échantillons de production réels', 'ja-JP': '実物生産サンプル', 'ko-KR': '실제 생산 샘플', 'pt-BR': 'amostras reais de produção', 'ru-RU': 'настоящие образцы', 'hi-IN': 'वास्तविक उत्पादन नमूने', 'th-TH': 'ตัวอย่างการผลิตจริง', 'vi-VN': 'mẫu sản xuất thực', 'id-ID': 'sampel produksi nyata', 'ar-SA': 'عينات إنتاج حقيقية' },
  'products.label': { 'en-US': '// Products', 'de-DE': '// Produkte', 'es-ES': '// Productos', 'fr-FR': '// Produits', 'ja-JP': '// 製品', 'ko-KR': '// 제품', 'pt-BR': '// Produtos', 'ru-RU': '// Продукция', 'hi-IN': '// उत्पाद', 'th-TH': '// ผลิตภัณฑ์', 'vi-VN': '// Sản phẩm', 'id-ID': '// Produk', 'ar-SA': '// المنتجات' },

  // --- advantages ---
  'advantages.label': { 'en-US': '// Advantages', 'de-DE': '// Vorteile', 'es-ES': '// Ventajas', 'fr-FR': '// Avantages', 'ja-JP': '// 私たちの強み', 'ko-KR': '// 장점', 'pt-BR': '// Vantagens', 'ru-RU': '// Преимущества', 'hi-IN': '// लाभ', 'th-TH': '// ข้อได้เปรียบ', 'vi-VN': '// Lợi thế', 'id-ID': '// Keunggulan', 'ar-SA': '// المزايا' },
  'advantages.title': { 'en-US': '100 Cities · 100 Plants,\nLower Carbon via Local Delivery', 'de-DE': '100 Städte · 100 Werke,\nweniger CO₂ durch lokale Lieferung', 'es-ES': '100 Ciudades · 100 Plantas,\nmenos carbono con entrega local', 'fr-FR': '100 villes · 100 usines,\nmoins de carbone grâce à la livraison locale', 'ja-JP': '100都市100工場、\n現地配送でカーボン削減', 'ko-KR': '100개 도시 100개 공장,\n지역 배송으로 탄소 절감', 'pt-BR': '100 Cidades · 100 Fábricas,\nmenos carbono via entrega local', 'ru-RU': '100 городов · 100 заводов,\nменьше углерода благодаря локальной доставке', 'hi-IN': '100 शहर · 100 कारखाने,\nस्थानीय वितरण से कम कार्बन', 'th-TH': '100 เมือง · 100 โรงงาน,\nลดคาร์บอนด้วยการจัดส่งในท้องถิ่น', 'vi-VN': '100 Thành phố · 100 Nhà máy,\ngiảm carbon nhờ giao hàng nội địa', 'id-ID': '100 Kota · 100 Pabrik,\nkarbon lebih rendah lewat pengiriman lokal', 'ar-SA': '100 مدينة · 100 مصنع،\nكربون أقل عبر التسليم المحلي' },
  'advantages.description': { 'en-US': 'Full-chain integration from raw materials to finished products, covering design, prototyping, mass production and delivery.', 'de-DE': 'Vollständige Integration von Rohstoffen bis Endprodukten — Design, Prototyping, Massenproduktion und Lieferung.', 'es-ES': 'Integración completa de la materia prima al producto terminado — diseño, prototipo, producción en masa y entrega.', 'fr-FR': 'Intégration complète de la matière première au produit fini — conception, prototypage, production en série et livraison.', 'ja-JP': '原料から完成品まで全工程統合 — 設計、試作、量産、納品までをカバー。', 'ko-KR': '원료에서 완제품까지 전 공정 통합 — 설계, 시제품, 양산, 납품까지.', 'pt-BR': 'Integração total da matéria-prima ao produto acabado — design, prototipagem, produção em massa e entrega.', 'ru-RU': 'Полная интеграция от сырья до готового продукта — дизайн, прототипирование, массовое производство и доставка.', 'hi-IN': 'कच्चे माल से तैयार उत्पाद तक पूर्ण एकीकरण — डिज़ाइन, प्रोटोटाइप, बड़े पैमाने पर उत्पादन और वितरण।', 'th-TH': 'การบูรณาการเต็มรูปแบบตั้งแต่วัตถุดิบจนถึงผลิตภัณฑ์สำเร็จรูป — การออกแบบ การทำต้นแบบ การผลิตจำนวนมาก และการจัดส่ง', 'vi-VN': 'Tích hợp toàn chuỗi từ nguyên liệu đến thành phẩm — thiết kế, nguyên mẫu, sản xuất hàng loạt và giao hàng.', 'id-ID': 'Integrasi rantai penuh dari bahan mentah hingga produk jadi — desain, prototyping, produksi massal, dan pengiriman.', 'ar-SA': 'تكامل السلسلة الكاملة من المواد الخام إلى المنتج النهائي — التصميم والنماذج الأولية والإنتاج الضخم والتسليم.' },
  'advantages.items': [
    {
      'en-US': { title: 'Full-Chain Integration', desc: 'Self-controlled from raw materials to finished products', tags: ['Material', 'Process', 'QC', 'Delivery'] },
      'de-DE': { title: 'Vollständige Integration', desc: 'Von Rohstoffen bis Endprodukten selbst kontrolliert', tags: ['Material', 'Prozess', 'QC', 'Lieferung'] },
      'es-ES': { title: 'Integración completa', desc: 'Autocontrolada de materia prima a producto terminado', tags: ['Material', 'Proceso', 'QC', 'Entrega'] },
      'fr-FR': { title: 'Intégration complète', desc: 'Autocontrôlée des matières premières aux produits finis', tags: ['Matière', 'Process', 'QC', 'Livraison'] },
      'ja-JP': { title: '全工程統合', desc: '原料から完成品まで自社管理', tags: ['原料', '工程', '品質管理', '納品'] },
      'ko-KR': { title: '전 공정 통합', desc: '원료에서 완제품까지 자체 관리', tags: ['원료', '공정', '품질', '납품'] },
      'pt-BR': { title: 'Integração total', desc: 'Autocontrolada da matéria-prima ao produto acabado', tags: ['Material', 'Processo', 'QC', 'Entrega'] },
      'ru-RU': { title: 'Полная интеграция', desc: 'Контроль от сырья до готового продукта', tags: ['Сырьё', 'Процесс', 'QC', 'Доставка'] },
      'hi-IN': { title: 'पूर्ण श्रृंखला एकीकरण', desc: 'कच्चे माल से तैयार उत्पाद तक आत्म-नियंत्रित', tags: ['सामग्री', 'प्रक्रिया', 'QC', 'वितरण'] },
      'th-TH': { title: 'การบูรณาการเต็มห่วงโซ่', desc: 'ควบคุมตั้งแต่วัตถุดิบถึงผลิตภัณฑ์สำเร็จรูป', tags: ['วัตถุดิบ', 'กระบวนการ', 'QC', 'การจัดส่ง'] },
      'vi-VN': { title: 'Tích hợp toàn chuỗi', desc: 'Tự kiểm soát từ nguyên liệu đến thành phẩm', tags: ['Nguyên liệu', 'Quy trình', 'QC', 'Giao hàng'] },
      'id-ID': { title: 'Integrasi rantai penuh', desc: 'Terkontrol sendiri dari bahan baku hingga produk jadi', tags: ['Material', 'Proses', 'QC', 'Pengiriman'] },
      'ar-SA': { title: 'تكامل السلسلة الكاملة', desc: 'مُتحكم ذاتياً من المواد الخام إلى المنتج النهائي', tags: ['المواد', 'العملية', 'مراقبة الجودة', 'التسليم'] },
    },
    {
      'en-US': { title: 'Material Diversity', desc: 'Bamboo fiber, bagasse, straw pulp, recycled pulp', tags: ['Bamboo', 'Bagasse', 'Straw', 'Recycled'] },
      'de-DE': { title: 'Materialvielfalt', desc: 'Bambusfaser, Bagasse, Stroh- und Recycling-Zellstoff', tags: ['Bambus', 'Bagasse', 'Stroh', 'Recycelt'] },
      'es-ES': { title: 'Diversidad de materiales', desc: 'Fibra de bambú, bagazo, pulpa de paja y reciclada', tags: ['Bambú', 'Bagazo', 'Paja', 'Reciclado'] },
      'fr-FR': { title: 'Diversité des matériaux', desc: 'Fibre de bambou, bagasse, pâte de paille et recyclée', tags: ['Bambou', 'Bagasse', 'Paille', 'Recyclé'] },
      'ja-JP': { title: '素材の多様性', desc: '竹繊維、バガス、わらパルプ、再生紙パルプ', tags: ['竹', 'バガス', 'わら', '再生'] },
      'ko-KR': { title: '소재 다양성', desc: '대나무 섬유, 바가스, 볏짚 펄프, 재생 펄프', tags: ['대나무', '바가스', '볏짚', '재생'] },
      'pt-BR': { title: 'Diversidade de materiais', desc: 'Fibra de bambu, bagaço, polpa de palha e reciclada', tags: ['Bambu', 'Bagaço', 'Palha', 'Reciclado'] },
      'ru-RU': { title: 'Разнообразие материалов', desc: 'Бамбуковое волокно, жом, соломенная и переработанная целлюлоза', tags: ['Бамбук', 'Жом', 'Солома', 'Переработка'] },
      'hi-IN': { title: 'सामग्री विविधता', desc: 'बांस फाइबर, बगासे, पुआल पल्प, रीसायकल पल्प', tags: ['बांस', 'बगासे', 'पुआल', 'रीसायकल'] },
      'th-TH': { title: 'ความหลากหลายของวัสดุ', desc: 'เส้นใยไผ่ ชานอ้อย เยื่อฟาง และเยื่อรีไซเคิล', tags: ['ไผ่', 'ชานอ้อย', 'ฟาง', 'รีไซเคิล'] },
      'vi-VN': { title: 'Đa dạng vật liệu', desc: 'Sợi tre, bã mía, bột giấy rơm, bột giấy tái chế', tags: ['Tre', 'Bã mía', 'Rơm', 'Tái chế'] },
      'id-ID': { title: 'Keberagaman material', desc: 'Serat bambu, bagasse, pulp jerami, pulp daur ulang', tags: ['Bambu', 'Bagasse', 'Jerami', 'Daur ulang'] },
      'ar-SA': { title: 'تنوع المواد', desc: 'ألياف الخيزران، تفل قصب السكر، لب القش، واللب المعاد تدويره', tags: ['خيزران', 'تفل', 'قش', 'معاد تدويره'] },
    },
    {
      'en-US': { title: '100 Cities · 100 Plants', desc: 'Local production and delivery, reducing transport carbon', tags: ['Local', 'Fast', 'Low-Carbon'] },
      'de-DE': { title: '100 Städte · 100 Werke', desc: 'Lokale Produktion und Lieferung, weniger Transport-CO₂', tags: ['Lokal', 'Schnell', 'CO₂-arm'] },
      'es-ES': { title: '100 Ciudades · 100 Plantas', desc: 'Producción y entrega local, reduciendo el carbono del transporte', tags: ['Local', 'Rápido', 'Bajo carbono'] },
      'fr-FR': { title: '100 villes · 100 usines', desc: 'Production et livraison locales, réduction du carbone de transport', tags: ['Local', 'Rapide', 'Faible carbone'] },
      'ja-JP': { title: '100都市100工場', desc: '地元生産・納品で輸送時のCO₂を削減', tags: ['地元', '迅速', '低炭素'] },
      'ko-KR': { title: '100개 도시 100개 공장', desc: '현지 생산 및 배송으로 운송 탄소 절감', tags: ['현지', '신속', '저탄소'] },
      'pt-BR': { title: '100 Cidades · 100 Fábricas', desc: 'Produção e entrega locais, reduzindo o carbono do transporte', tags: ['Local', 'Rápido', 'Baixo carbono'] },
      'ru-RU': { title: '100 городов · 100 заводов', desc: 'Местное производство и доставка — меньше углерода от транспорта', tags: ['Местный', 'Быстрый', 'Низкоуглеродный'] },
      'hi-IN': { title: '100 शहर · 100 कारखाने', desc: 'स्थानीय उत्पादन और वितरण, परिवहन कार्बन कम', tags: ['स्थानीय', 'तेज़', 'कम-कार्बन'] },
      'th-TH': { title: '100 เมือง · 100 โรงงาน', desc: 'การผลิตและจัดส่งในท้องถิ่น ลดคาร์บอนจากการขนส่ง', tags: ['ในท้องถิ่น', 'รวดเร็ว', 'คาร์บอนต่ำ'] },
      'vi-VN': { title: '100 Thành phố · 100 Nhà máy', desc: 'Sản xuất và giao hàng nội địa, giảm carbon vận chuyển', tags: ['Nội địa', 'Nhanh', 'Carbon thấp'] },
      'id-ID': { title: '100 Kota · 100 Pabrik', desc: 'Produksi dan pengiriman lokal, kurangi karbon transportasi', tags: ['Lokal', 'Cepat', 'Rendah karbon'] },
      'ar-SA': { title: '100 مدينة · 100 مصنع', desc: 'إنتاج وتسليم محلي، تقليل الكربون من النقل', tags: ['محلي', 'سريع', 'منخفض الكربون'] },
    },
    {
      'en-US': { title: 'OEM / ODM Service', desc: 'From evaluation to mass production — full service', tags: ['Evaluation', 'Prototype', 'Production', 'Support'] },
      'de-DE': { title: 'OEM / ODM-Service', desc: 'Von der Bewertung bis zur Massenproduktion — Komplettbetreuung', tags: ['Bewertung', 'Prototyp', 'Produktion', 'Support'] },
      'es-ES': { title: 'Servicio OEM / ODM', desc: 'De la evaluación a la producción en masa — servicio integral', tags: ['Evaluación', 'Prototipo', 'Producción', 'Soporte'] },
      'fr-FR': { title: 'Service OEM / ODM', desc: 'De l\'évaluation à la production en série — service complet', tags: ['Évaluation', 'Prototype', 'Production', 'Support'] },
      'ja-JP': { title: 'OEM/ODMサービス', desc: '評価から量産まで — フルサービス', tags: ['評価', '試作', '量産', 'サポート'] },
      'ko-KR': { title: 'OEM/ODM 서비스', desc: '평가부터 양산까지 — 풀 서비스', tags: ['평가', '시제품', '양산', '지원'] },
      'pt-BR': { title: 'Serviço OEM / ODM', desc: 'Da avaliação à produção em massa — serviço completo', tags: ['Avaliação', 'Protótipo', 'Produção', 'Suporte'] },
      'ru-RU': { title: 'Услуги OEM / ODM', desc: 'От оценки до массового производства — полный сервис', tags: ['Оценка', 'Прототип', 'Производство', 'Поддержка'] },
      'hi-IN': { title: 'OEM/ODM सेवा', desc: 'मूल्यांकन से बड़े पैमाने पर उत्पादन तक — पूर्ण सेवा', tags: ['मूल्यांकन', 'प्रोटोटाइप', 'उत्पादन', 'सहायता'] },
      'th-TH': { title: 'บริการ OEM / ODM', desc: 'ตั้งแต่การประเมินจนถึงการผลิตจำนวนมาก — บริการครบวงจร', tags: ['การประเมิน', 'ต้นแบบ', 'การผลิต', 'การสนับสนุน'] },
      'vi-VN': { title: 'Dịch vụ OEM / ODM', desc: 'Từ đánh giá đến sản xuất hàng loạt — dịch vụ toàn diện', tags: ['Đánh giá', 'Nguyên mẫu', 'Sản xuất', 'Hỗ trợ'] },
      'id-ID': { title: 'Layanan OEM / ODM', desc: 'Dari evaluasi hingga produksi massal — layanan lengkap', tags: ['Evaluasi', 'Prototipe', 'Produksi', 'Dukungan'] },
      'ar-SA': { title: 'خدمة OEM / ODM', desc: 'من التقييم إلى الإنتاج الضخم — خدمة كاملة', tags: ['تقييم', 'نموذج', 'إنتاج', 'دعم'] },
    },
  ],

  // --- footer ---
  'footer.company': { 'en-US': 'BestEco Industrial Chain (Shenzhen) Co., Ltd.', 'de-DE': 'BestEco Industrial Chain (Shenzhen) Co., Ltd.', 'es-ES': 'BestEco Industrial Chain (Shenzhen) Co., Ltd.', 'fr-FR': 'BestEco Industrial Chain (Shenzhen) Co., Ltd.', 'ja-JP': '百市生態産業チェーン（深セン）有限公司', 'ko-KR': '베스트코 산업체인(심천) 유한공사', 'pt-BR': 'BestEco Industrial Chain (Shenzhen) Co., Ltd.', 'ru-RU': 'BestEco Industrial Chain (Shenzhen) Co., Ltd.', 'hi-IN': 'बेस्टइको इंडस्ट्रियल चेन (शेनज़ेन) कंपनी लिमिटेड', 'th-TH': 'BestEco Industrial Chain (Shenzhen) Co., Ltd.', 'vi-VN': 'BestEco Industrial Chain (Thâm Quyến) Co., Ltd.', 'id-ID': 'BestEco Industrial Chain (Shenzhen) Co., Ltd.', 'ar-SA': 'بيست إيكو إندستريال تشين (شنتشن) كومباني ليمتد' },
  'footer.copyright': { 'en-US': 'Copyright', 'de-DE': 'Urheberrecht', 'es-ES': 'Copyright', 'fr-FR': 'Copyright', 'ja-JP': '著作権', 'ko-KR': '저작권', 'pt-BR': 'Copyright', 'ru-RU': 'Авторские права', 'hi-IN': 'कॉपीराइट', 'th-TH': 'ลิขสิทธิ์', 'vi-VN': 'Bản quyền', 'id-ID': 'Hak cipta', 'ar-SA': 'حقوق النشر' },
  'footer.rights': { 'en-US': 'All Rights Reserved', 'de-DE': 'Alle Rechte vorbehalten', 'es-ES': 'Todos los derechos reservados', 'fr-FR': 'Tous droits réservés', 'ja-JP': '全著作権所有', 'ko-KR': '모든 권리 보유', 'pt-BR': 'Todos os direitos reservados', 'ru-RU': 'Все права защищены', 'hi-IN': 'सर्वाधिकार सुरक्षित', 'th-TH': 'สงวนลิขสิทธิ์', 'vi-VN': 'Bảo lưu mọi quyền', 'id-ID': 'Hak cipta dilindungi', 'ar-SA': 'جميع الحقوق محفوظة' },
  'footer.quickLinks': { 'en-US': 'Quick Links', 'de-DE': 'Schnellzugriff', 'es-ES': 'Enlaces rápidos', 'fr-FR': 'Liens rapides', 'ja-JP': 'クイックリンク', 'ko-KR': '빠른 링크', 'pt-BR': 'Links rápidos', 'ru-RU': 'Быстрые ссылки', 'hi-IN': 'त्वरित लिंक', 'th-TH': 'ลิงก์ด่วน', 'vi-VN': 'Liên kết nhanh', 'id-ID': 'Tautan cepat', 'ar-SA': 'روابط سريعة' },
  'footer.privacyPolicy': { 'en-US': 'Privacy Policy', 'de-DE': 'Datenschutzerklärung', 'es-ES': 'Política de privacidad', 'fr-FR': 'Politique de confidentialité', 'ja-JP': 'プライバシーポリシー', 'ko-KR': '개인정보 처리방침', 'pt-BR': 'Política de privacidade', 'ru-RU': 'Политика конфиденциальности', 'hi-IN': 'गोपनीयता नीति', 'th-TH': 'นโยบายความเป็นส่วนตัว', 'vi-VN': 'Chính sách bảo mật', 'id-ID': 'Kebijakan privasi', 'ar-SA': 'سياسة الخصوصية' },
  'footer.termsOfService': { 'en-US': 'Terms of Service', 'de-DE': 'Nutzungsbedingungen', 'es-ES': 'Términos de servicio', 'fr-FR': 'Conditions d\'utilisation', 'ja-JP': '利用規約', 'ko-KR': '이용 약관', 'pt-BR': 'Termos de serviço', 'ru-RU': 'Условия использования', 'hi-IN': 'सेवा की शर्तें', 'th-TH': 'ข้อกำหนดการให้บริการ', 'vi-VN': 'Điều khoản dịch vụ', 'id-ID': 'Ketentuan layanan', 'ar-SA': 'شروط الخدمة' },
  'footer.madeWith': { 'en-US': 'Made with care for a greener planet', 'de-DE': 'Mit Sorgfalt für einen grüneren Planeten', 'es-ES': 'Hecho con cuidado por un planeta más verde', 'fr-FR': 'Fait avec soin pour une planète plus verte', 'ja-JP': 'より緑豊かな惑星のための配慮', 'ko-KR': '더 푸른 행성을 위한 정성', 'pt-BR': 'Feito com cuidado por um planeta mais verde', 'ru-RU': 'С заботой о более зелёной планете', 'hi-IN': 'हरे ग्रह के लिए देखभाल के साथ', 'th-TH': 'ทำด้วยความใส่ใจเพื่อโลกที่เขียวกว่า', 'vi-VN': 'Làm với sự chăm sóc cho một hành tinh xanh hơn', 'id-ID': 'Dibuat dengan peduli untuk planet yang lebih hijau', 'ar-SA': 'صُنع بعناية لكوكب أكثر اخضراراً' },

  // --- common ---
  'common.brandAlt': { 'en-US': 'BestEco', 'de-DE': 'BestEco', 'es-ES': 'BestEco', 'fr-FR': 'BestEco', 'ja-JP': 'BestEco 百市生態', 'ko-KR': 'BestEco 베스트코', 'pt-BR': 'BestEco', 'ru-RU': 'BestEco', 'hi-IN': 'BestEco', 'th-TH': 'BestEco', 'vi-VN': 'BestEco', 'id-ID': 'BestEco', 'ar-SA': 'بيست إيكو' },
  'common.rawMaterialAlt': { 'en-US': 'Raw material', 'de-DE': 'Rohstoff', 'es-ES': 'Materia prima', 'fr-FR': 'Matière première', 'ja-JP': '原料', 'ko-KR': '원료', 'pt-BR': 'Matéria-prima', 'ru-RU': 'Сырьё', 'hi-IN': 'कच्चा माल', 'th-TH': 'วัตถุดิบ', 'vi-VN': 'Nguyên liệu', 'id-ID': 'Bahan baku', 'ar-SA': 'المواد الخام' },
  'common.productionLineAlt': { 'en-US': 'Production line', 'de-DE': 'Produktionslinie', 'es-ES': 'Línea de producción', 'fr-FR': 'Ligne de production', 'ja-JP': '生産ライン', 'ko-KR': '생산 라인', 'pt-BR': 'Linha de produção', 'ru-RU': 'Производственная линия', 'hi-IN': 'उत्पादन लाइन', 'th-TH': 'สายการผลิต', 'vi-VN': 'Dây chuyền sản xuất', 'id-ID': 'Lini produksi', 'ar-SA': 'خط الإنتاج' },
  'common.viewMore': { 'en-US': 'View →', 'de-DE': 'Ansehen →', 'es-ES': 'Ver →', 'fr-FR': 'Voir →', 'ja-JP': '表示 →', 'ko-KR': '보기 →', 'pt-BR': 'Ver →', 'ru-RU': 'Смотреть →', 'hi-IN': 'देखें →', 'th-TH': 'ดู →', 'vi-VN': 'Xem →', 'id-ID': 'Lihat →', 'ar-SA': 'عرض ←' },
};

function setKey(obj, dotted, value) {
  const parts = dotted.split('.');
  let cur = obj;
  for (let i = 0; i < parts.length - 1; i++) {
    const p = parts[i];
    if (cur[p] === undefined || cur[p] === null || typeof cur[p] !== 'object') cur[p] = {};
    cur = cur[p];
  }
  cur[parts[parts.length - 1]] = value;
}

function getValue(obj, dotted) {
  return dotted.split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj);
}

const ZH = JSON.parse(fs.readFileSync(path.join(LOCALES_DIR, 'zh-CN.json')));

let changed = 0;
for (const code of LOCALES) {
  const fp = path.join(LOCALES_DIR, `${code}.json`);
  const d = JSON.parse(fs.readFileSync(fp));
  for (const [key, byLocale] of Object.entries(T)) {
    const target = byLocale[code];
    if (target === undefined) continue;
    const current = getValue(d, key);
    const cn = getValue(ZH, key);
    // Overwrite when current value is missing, falls back to zh-CN, or the
    // canonical Chinese still says it is untranslated. We also overwrite
    // when the current value still contains Chinese characters (i.e. the
    // locale never translated it).
    const isChinesey = typeof current === 'string' && /[\u4e00-\u9fff]/.test(current);
    const matchesZh = typeof current === 'string' && typeof cn === 'string' && current === cn;
    if (current === undefined || current === null || current === '' || isChinesey || matchesZh) {
      setKey(d, key, target);
      changed++;
    }
  }
  fs.writeFileSync(fp, JSON.stringify(d, null, 2) + '\n');
  console.log(`✔ ${code}.json`);
}
console.log(`\nUpdated ${changed} keys across ${LOCALES.length} locales.`);