#!/usr/bin/env node
/**
 * Translate certificate.items.patent/honor/product and a few other
 * remaining hardcoded Chinese arrays.
 */
const fs = require('fs');
const path = require('path');

const LOCALES_DIR = 'src/i18n/locales';

const PATENTS_BY_LOCALE = {
  'en-US': [
    { code: 'Invention', name: 'Bagasse fiber reinforced bio-based composite and method', img: 'h1.jpg' },
    { code: 'Invention', name: 'Bamboo fiber / PLA biodegradable composite and use', img: 'h2.jpg' },
    { code: 'Utility', name: 'Temperature control device for pulp molding machine', img: 'h3.jpg' },
    { code: 'Utility', name: 'Integrated bagasse pulp dewatering & forming machine', img: 'h4.jpg' },
    { code: 'Invention', name: 'High-strength straw fiber board manufacturing process', img: 'h5.jpg' },
    { code: 'Design', name: 'Compostable food tray (3-section)', img: 'h6.jpg' },
  ],
  'de-DE': [
    { code: 'Erfindung', name: 'Bagassefaserverstärkter biobasierter Verbundwerkstoff und Verfahren', img: 'h1.jpg' },
    { code: 'Erfindung', name: 'Bambusfaser / PLA bioabbaubarer Verbundwerkstoff und Verwendung', img: 'h2.jpg' },
    { code: 'Gebrauchsmuster', name: 'Temperaturregelvorrichtung für Formpulpenmaschine', img: 'h3.jpg' },
    { code: 'Gebrauchsmuster', name: 'Integrierte Bagasse-Entwässerungs- und Formmaschine', img: 'h4.jpg' },
    { code: 'Erfindung', name: 'Verfahren zur Herstellung hochfester Strohfaserplatten', img: 'h5.jpg' },
    { code: 'Design', name: 'Kompostierbare Lebensmittel-Schale (3-Fächer)', img: 'h6.jpg' },
  ],
  'ja-JP': [
    { code: '発明', name: 'バガス繊維強化バイオベース複合材料及びその製造方法', img: 'h1.jpg' },
    { code: '発明', name: '竹繊維／PLA 生分解性複合材料及びその用途', img: 'h2.jpg' },
    { code: '実用新案', name: 'パルプ成形機の温度制御装置', img: 'h3.jpg' },
    { code: '実用新案', name: '一体型バガスパルプ脱水・成形機', img: 'h4.jpg' },
    { code: '発明', name: '高強度ストロー繊維板の製造方法', img: 'h5.jpg' },
    { code: '意匠', name: '堆肥化可能食品トレイ（3区画）', img: 'h6.jpg' },
  ],
  'ko-KR': [
    { code: '발명', name: '바가스 섬유 강화 바이오 기반 복합재 및 방법', img: 'h1.jpg' },
    { code: '발명', name: '대나무 섬유 / PLA 생분해성 복합재 및 용도', img: 'h2.jpg' },
    { code: '실용신안', name: '펄프 몰딩기 온도 제어 장치', img: 'h3.jpg' },
    { code: '실용신안', name: '일체형 바가스 펄프 탈수·성형기', img: 'h4.jpg' },
    { code: '발명', name: '고강도 짚 섬유 보드 제조 공정', img: 'h5.jpg' },
    { code: '디자인', name: '퇴비화 가능 식품 트레이 (3칸)', img: 'h6.jpg' },
  ],
  'es-ES': [
    { code: 'Invención', name: 'Compuesto de base biológica reforzado con fibra de bagazo y método', img: 'h1.jpg' },
    { code: 'Invención', name: 'Compuesto biodegradable de fibra de bambú / PLA y uso', img: 'h2.jpg' },
    { code: 'Utilidad', name: 'Dispositivo de control de temperatura para máquina de moldeo de pulpa', img: 'h3.jpg' },
    { code: 'Utilidad', name: 'Máquina integrada de deshidratación y formado de pulpa de bagazo', img: 'h4.jpg' },
    { code: 'Invención', name: 'Proceso de fabricación de tablero de fibra de paja de alta resistencia', img: 'h5.jpg' },
    { code: 'Diseño', name: 'Bandeja alimentaria compostable (3 secciones)', img: 'h6.jpg' },
  ],
  'fr-FR': [
    { code: 'Invention', name: 'Composite biosourcé renforcé de fibres de bagasse et procédé', img: 'h1.jpg' },
    { code: 'Invention', name: 'Composite biodégradable en fibre de bambou / PLA et utilisation', img: 'h2.jpg' },
    { code: 'Utilité', name: 'Dispositif de contrôle de température pour machine de moulage de pâte', img: 'h3.jpg' },
    { code: 'Utilité', name: 'Machine intégrée de déshydratation et formage de pâte de bagasse', img: 'h4.jpg' },
    { code: 'Invention', name: 'Procédé de fabrication de panneaux de fibres de paille haute résistance', img: 'h5.jpg' },
    { code: 'Design', name: 'Barquette alimentaire compostable (3 compartiments)', img: 'h6.jpg' },
  ],
  'ru-RU': [
    { code: 'Изобретение', name: 'Био-композит, армированный волокном жома, и способ', img: 'h1.jpg' },
    { code: 'Изобретение', name: 'Биоразлагаемый композит из бамбукового волокна / PLA и его применение', img: 'h2.jpg' },
    { code: 'Полезная модель', name: 'Устройство терморегулирования для формовочной машины', img: 'h3.jpg' },
    { code: 'Полезная модель', name: 'Интегрированная машина обезвоживания и формования целлюлозы', img: 'h4.jpg' },
    { code: 'Изобретение', name: 'Способ изготовления высокопрочной плиты из соломенного волокна', img: 'h5.jpg' },
    { code: 'Промышленный образец', name: 'Компостируемый пищевой лоток (3 секции)', img: 'h6.jpg' },
  ],
  'hi-IN': [
    { code: 'आविष्कार', name: 'बगासे फाइबर प्रबलित बायो-आधारित कम्पोजिट और विधि', img: 'h1.jpg' },
    { code: 'आविष्कार', name: 'बांस फाइबर / PLA बायोडिग्रेडेबल कम्पोजिट और उपयोग', img: 'h2.jpg' },
    { code: 'उपयोगिता', name: 'पल्प मोल्डिंग मशीन के लिए तापमान नियंत्रण उपकरण', img: 'h3.jpg' },
    { code: 'उपयोगिता', name: 'एकीकृत बगासे पल्प निर्जलीकरण और फॉर्मिंग मशीन', img: 'h4.jpg' },
    { code: 'आविष्कार', name: 'उच्च शक्ति पुआल फाइबर बोर्ड निर्माण प्रक्रिया', img: 'h5.jpg' },
    { code: 'डिज़ाइन', name: 'कम्पोस्टेबल खाद्य ट्रे (3-खंड)', img: 'h6.jpg' },
  ],
  'th-TH': [
    { code: 'การประดิษฐ์', name: 'วัสดุคอมโพสิตฐานชีวภาพเสริมแรงด้วยเส้นใยชานอ้อยและวิธีการ', img: 'h1.jpg' },
    { code: 'การประดิษฐ์', name: 'วัสดุคอมโพสิตย่อยสลายได้จากเส้นใยไผ่ / PLA และการใช้งาน', img: 'h2.jpg' },
    { code: 'อรรถประโยชน์', name: 'อุปกรณ์ควบคุมอุณหภูมิสำหรับเครื่องขึ้นรูปเยื่อ', img: 'h3.jpg' },
    { code: 'อรรถประโยชน์', name: 'เครื่องระเหยน้ำและขึ้นรูปเยื่อชานอ้อยแบบบูรณาการ', img: 'h4.jpg' },
    { code: 'การประดิษฐ์', name: 'กระบวนการผลิตแผ่นเส้นใยฟางความแข็งแรงสูง', img: 'h5.jpg' },
    { code: 'การออกแบบ', name: 'ถาดอาหารย่อยสลายได้ (3 ช่อง)', img: 'h6.jpg' },
  ],
  'vi-VN': [
    { code: 'Sáng chế', name: 'Vật liệu composite gốc sinh học gia cố sợi bã mía và phương pháp', img: 'h1.jpg' },
    { code: 'Sáng chế', name: 'Vật liệu composite phân hủy sinh học sợi tre / PLA và ứng dụng', img: 'h2.jpg' },
    { code: 'Kiểu dáng công nghiệp', name: 'Thiết bị điều khiển nhiệt độ cho máy đúc bột giấy', img: 'h3.jpg' },
    { code: 'Kiểu dáng công nghiệp', name: 'Máy tách nước và đúc bột giấy bã mía tích hợp', img: 'h4.jpg' },
    { code: 'Sáng chế', name: 'Quy trình sản xuất tấm sợi rơm cường độ cao', img: 'h5.jpg' },
    { code: 'Kiểu dáng', name: 'Khay thực phẩm có thể ủ (3 ngăn)', img: 'h6.jpg' },
  ],
  'id-ID': [
    { code: 'Penemuan', name: 'Komposit bio-basis diperkuat serat bagasse dan metode', img: 'h1.jpg' },
    { code: 'Penemuan', name: 'Komposit biodegradable serat bambu / PLA dan penggunaan', img: 'h2.jpg' },
    { code: 'Kegunaan', name: 'Perangkat kontrol suhu untuk mesin cetak pulp', img: 'h3.jpg' },
    { code: 'Kegunaan', name: 'Mesin dewatering dan pembentukan pulp bagasse terintegrasi', img: 'h4.jpg' },
    { code: 'Penemuan', name: 'Proses manufaktur papan serat jerami berkekuatan tinggi', img: 'h5.jpg' },
    { code: 'Desain', name: 'Nampan makanan dapat dikomposkan (3 sekat)', img: 'h6.jpg' },
  ],
  'ar-SA': [
    { code: 'اختراع', name: 'مادة مركبة حيوية مقواة بألياف تفل قصب السكر وطريقة', img: 'h1.jpg' },
    { code: 'اختراع', name: 'مادة مركبة قابلة للتحلل من ألياف الخيزران / PLA واستخدامها', img: 'h2.jpg' },
    { code: 'نموذج منفعة', name: 'جهاز تحكم في درجة الحرارة لآلة قولبة اللب', img: 'h3.jpg' },
    { code: 'نموذج منفعة', name: 'آلة متكاملة لتجفيف وتشكيل لب تفل قصب السكر', img: 'h4.jpg' },
    { code: 'اختراع', name: 'عملية تصنيع لوح ألياف قش عالي المقاومة', img: 'h5.jpg' },
    { code: 'تصميم', name: 'صينية طعام قابلة للتسميد (3 أقسام)', img: 'h6.jpg' },
  ],
  'pt-BR': [
    { code: 'Invenção', name: 'Composto de base biológica reforçado com fibra de bagaço e método', img: 'h1.jpg' },
    { code: 'Invenção', name: 'Composto biodegradável de fibra de bambu / PLA e uso', img: 'h2.jpg' },
    { code: 'Utilidade', name: 'Dispositivo de controle de temperatura para máquina de moldagem de polpa', img: 'h3.jpg' },
    { code: 'Utilidade', name: 'Máquina integrada de desidratação e formação de polpa de bagaço', img: 'h4.jpg' },
    { code: 'Invenção', name: 'Processo de fabricação de painel de fibra de palha de alta resistência', img: 'h5.jpg' },
    { code: 'Design', name: 'Bandeja de alimentos compostável (3 seções)', img: 'h6.jpg' },
  ],
};

const HONORS_BY_LOCALE = {
  'en-US': [
    { code: 'Hi-Tech', name: 'National High-Tech Enterprise Certificate', img: 'h7.jpg' },
    { code: 'SME', name: 'Guangdong Specialized & Sophisticated SME', img: 'h8.jpg' },
    { code: 'ISO 9001', name: 'Quality Management System', img: 'h9.jpg' },
    { code: 'ISO 14001', name: 'Environmental Management System', img: 'h10.jpg' },
    { code: 'FSC', name: 'Forest Stewardship Council Certification', img: 'h11.jpg' },
    { code: 'BRC', name: 'BRC Global Food Safety Standard', img: 'h12.jpg' },
  ],
  'de-DE': [
    { code: 'Hi-Tech', name: 'Nationale Hightech-Unternehmenszertifikat', img: 'h7.jpg' },
    { code: 'KMU', name: 'Guangdong Spezialisiertes & Sophistisches KMU', img: 'h8.jpg' },
    { code: 'ISO 9001', name: 'Qualitätsmanagementsystem', img: 'h9.jpg' },
    { code: 'ISO 14001', name: 'Umweltmanagementsystem', img: 'h10.jpg' },
    { code: 'FSC', name: 'Forest Stewardship Council Zertifizierung', img: 'h11.jpg' },
    { code: 'BRC', name: 'BRC Global Food Safety Standard', img: 'h12.jpg' },
  ],
  'ja-JP': [
    { code: 'ハイテク', name: '国家ハイテク企業認証書', img: 'h7.jpg' },
    { code: '中小企業', name: '広東省専門特化中小企業', img: 'h8.jpg' },
    { code: 'ISO 9001', name: '品質マネジメントシステム', img: 'h9.jpg' },
    { code: 'ISO 14001', name: '環境マネジメントシステム', img: 'h10.jpg' },
    { code: 'FSC', name: '森林管理協議会認証', img: 'h11.jpg' },
    { code: 'BRC', name: 'BRCグローバル食品安全規格', img: 'h12.jpg' },
  ],
  'ko-KR': [
    { code: '하이테크', name: '국가 하이테크 기업 인증서', img: 'h7.jpg' },
    { code: '중소기업', name: '광둥성 전문 특화 중소기업', img: 'h8.jpg' },
    { code: 'ISO 9001', name: '품질 경영 시스템', img: 'h9.jpg' },
    { code: 'ISO 14001', name: '환경 경영 시스템', img: 'h10.jpg' },
    { code: 'FSC', name: '산림 관리 위원회 인증', img: 'h11.jpg' },
    { code: 'BRC', name: 'BRC 글로벌 식품 안전 표준', img: 'h12.jpg' },
  ],
  'es-ES': [
    { code: 'Hi-Tech', name: 'Certificado Nacional de Empresa de Alta Tecnología', img: 'h7.jpg' },
    { code: 'PyME', name: 'PyME especializada y sofisticada de Guangdong', img: 'h8.jpg' },
    { code: 'ISO 9001', name: 'Sistema de Gestión de Calidad', img: 'h9.jpg' },
    { code: 'ISO 14001', name: 'Sistema de Gestión Ambiental', img: 'h10.jpg' },
    { code: 'FSC', name: 'Certificación del Consejo de Manejo Forestal', img: 'h11.jpg' },
    { code: 'BRC', name: 'Norma Mundial BRC de Inocuidad Alimentaria', img: 'h12.jpg' },
  ],
  'fr-FR': [
    { code: 'Hi-Tech', name: 'Certificat National d\'Entreprise de Haute Technologie', img: 'h7.jpg' },
    { code: 'PME', name: 'PME spécialisée et sophistiquée du Guangdong', img: 'h8.jpg' },
    { code: 'ISO 9001', name: 'Système de Management de la Qualité', img: 'h9.jpg' },
    { code: 'ISO 14001', name: 'Système de Management Environnemental', img: 'h10.jpg' },
    { code: 'FSC', name: 'Certification du Forest Stewardship Council', img: 'h11.jpg' },
    { code: 'BRC', name: 'Norme Mondiale BRC pour la Sécurité des Aliments', img: 'h12.jpg' },
  ],
  'ru-RU': [
    { code: 'Hi-Tech', name: 'Сертификат национального высокотехнологичного предприятия', img: 'h7.jpg' },
    { code: 'МСП', name: 'Специализированное и сложное МСП Гуандун', img: 'h8.jpg' },
    { code: 'ISO 9001', name: 'Система менеджмента качества', img: 'h9.jpg' },
    { code: 'ISO 14001', name: 'Система экологического менеджмента', img: 'h10.jpg' },
    { code: 'FSC', name: 'Сертификация Лесного попечительского совета', img: 'h11.jpg' },
    { code: 'BRC', name: 'Глобальный стандарт BRC безопасности пищевых продуктов', img: 'h12.jpg' },
  ],
  'hi-IN': [
    { code: 'हाई-टेक', name: 'राष्ट्रीय हाई-टेक उद्यम प्रमाणपत्र', img: 'h7.jpg' },
    { code: 'SME', name: 'गुआंग्डोंग विशिष्ट और परिष्कृत SME', img: 'h8.jpg' },
    { code: 'ISO 9001', name: 'गुणवत्ता प्रबंधन प्रणाली', img: 'h9.jpg' },
    { code: 'ISO 14001', name: 'पर्यावरण प्रबंधन प्रणाली', img: 'h10.jpg' },
    { code: 'FSC', name: 'वन प्रबंधन परिषद प्रमाणन', img: 'h11.jpg' },
    { code: 'BRC', name: 'BRC वैश्विक खाद्य सुरक्षा मानक', img: 'h12.jpg' },
  ],
  'th-TH': [
    { code: 'ไฮเทค', name: 'ใบรับรององค์กรเทคโนโลยีขั้นสูงระดับชาติ', img: 'h7.jpg' },
    { code: 'SME', name: 'SME เฉพาะทางและซับซ้อนของกวางตง', img: 'h8.jpg' },
    { code: 'ISO 9001', name: 'ระบบบริหารคุณภาพ', img: 'h9.jpg' },
    { code: 'ISO 14001', name: 'ระบบบริหารสิ่งแวดล้อม', img: 'h10.jpg' },
    { code: 'FSC', name: 'การรับรองจากสภาพ่าไม้', img: 'h11.jpg' },
    { code: 'BRC', name: 'มาตรฐานความปลอดภัยอาหารโลก BRC', img: 'h12.jpg' },
  ],
  'vi-VN': [
    { code: 'Hi-Tech', name: 'Chứng nhận Doanh nghiệp Công nghệ cao Quốc gia', img: 'h7.jpg' },
    { code: 'SME', name: 'SME chuyên biệt và tinh vi Quảng Đông', img: 'h8.jpg' },
    { code: 'ISO 9001', name: 'Hệ thống Quản lý Chất lượng', img: 'h9.jpg' },
    { code: 'ISO 14001', name: 'Hệ thống Quản lý Môi trường', img: 'h10.jpg' },
    { code: 'FSC', name: 'Chứng nhận Hội đồng Quản lý Rừng', img: 'h11.jpg' },
    { code: 'BRC', name: 'Tiêu chuẩn An toàn Thực phẩm Toàn cầu BRC', img: 'h12.jpg' },
  ],
  'id-ID': [
    { code: 'Hi-Tech', name: 'Sertifikat Perusahaan Teknologi Tinggi Nasional', img: 'h7.jpg' },
    { code: 'UKM', name: 'UKM Terspesialisasi & Canggih Guangdong', img: 'h8.jpg' },
    { code: 'ISO 9001', name: 'Sistem Manajemen Mutu', img: 'h9.jpg' },
    { code: 'ISO 14001', name: 'Sistem Manajemen Lingkungan', img: 'h10.jpg' },
    { code: 'FSC', name: 'Sertifikasi Forest Stewardship Council', img: 'h11.jpg' },
    { code: 'BRC', name: 'Standar Keamanan Pangan Global BRC', img: 'h12.jpg' },
  ],
  'ar-SA': [
    { code: 'هاي تك', name: 'شهادة المؤسسة الوطنية للتكنولوجيا الفائقة', img: 'h7.jpg' },
    { code: 'المنشآت الصغيرة', name: 'المنشآت الصغيرة والمتوسطة المتخصصة في قوانغدونغ', img: 'h8.jpg' },
    { code: 'ISO 9001', name: 'نظام إدارة الجودة', img: 'h9.jpg' },
    { code: 'ISO 14001', name: 'نظام إدارة البيئة', img: 'h10.jpg' },
    { code: 'FSC', name: 'شهادة مجلس رعاية الغابات', img: 'h11.jpg' },
    { code: 'BRC', name: 'معيار BRC العالمي لسلامة الأغذية', img: 'h12.jpg' },
  ],
  'pt-BR': [
    { code: 'Hi-Tech', name: 'Certificado Nacional de Empresa de Alta Tecnologia', img: 'h7.jpg' },
    { code: 'PME', name: 'PME Especializada e Sofisticada de Guangdong', img: 'h8.jpg' },
    { code: 'ISO 9001', name: 'Sistema de Gestão da Qualidade', img: 'h9.jpg' },
    { code: 'ISO 14001', name: 'Sistema de Gestão Ambiental', img: 'h10.jpg' },
    { code: 'FSC', name: 'Certificação do Forest Stewardship Council', img: 'h11.jpg' },
    { code: 'BRC', name: 'Padrão Global BRC de Segurança Alimentar', img: 'h12.jpg' },
  ],
};

const PRODUCTS_BY_LOCALE = {
  'en-US': [
    { code: 'FDA', name: 'US FDA Food Contact Certification', img: 'h1.jpg' },
    { code: 'LFGB', name: 'Germany LFGB Food Safety', img: 'h2.jpg' },
    { code: 'OK Compost', name: 'EU OK Compost Certification', img: 'h3.jpg' },
    { code: 'BPI', name: 'North America BPI Compostable', img: 'h4.jpg' },
    { code: 'SGS', name: 'SGS Biodegradation Test Report', img: 'h5.jpg' },
    { code: 'CNAS', name: 'CNAS Lab Test Report', img: 'h6.jpg' },
  ],
  'de-DE': [
    { code: 'FDA', name: 'US FDA Lebensmittelkontakt-Zertifizierung', img: 'h1.jpg' },
    { code: 'LFGB', name: 'Deutschland LFGB Lebensmittelsicherheit', img: 'h2.jpg' },
    { code: 'OK Compost', name: 'EU OK Kompost Zertifizierung', img: 'h3.jpg' },
    { code: 'BPI', name: 'Nordamerika BPI Kompostierbar', img: 'h4.jpg' },
    { code: 'SGS', name: 'SGS Bioabbaubarkeitstest-Bericht', img: 'h5.jpg' },
    { code: 'CNAS', name: 'CNAS Labortest-Bericht', img: 'h6.jpg' },
  ],
  'ja-JP': [
    { code: 'FDA', name: '米国FDA食品接触認証', img: 'h1.jpg' },
    { code: 'LFGB', name: 'ドイツLFGB食品安全', img: 'h2.jpg' },
    { code: 'OKコンポスト', name: 'EU OKコンポスト認証', img: 'h3.jpg' },
    { code: 'BPI', name: '北米BPI堆肥化可能', img: 'h4.jpg' },
    { code: 'SGS', name: 'SGS生分解性テストレポート', img: 'h5.jpg' },
    { code: 'CNAS', name: 'CNAS試験所テストレポート', img: 'h6.jpg' },
  ],
  'ko-KR': [
    { code: 'FDA', name: '미국 FDA 식품 접촉 인증', img: 'h1.jpg' },
    { code: 'LFGB', name: '독일 LFGB 식품 안전', img: 'h2.jpg' },
    { code: 'OK 퇴비', name: 'EU OK 퇴비 인증', img: 'h3.jpg' },
    { code: 'BPI', name: '북미 BPI 퇴비화 가능', img: 'h4.jpg' },
    { code: 'SGS', name: 'SGS 생분해성 테스트 보고서', img: 'h5.jpg' },
    { code: 'CNAS', name: 'CNAS 실험실 테스트 보고서', img: 'h6.jpg' },
  ],
  'es-ES': [
    { code: 'FDA', name: 'Certificación FDA de EE.UU. para contacto alimentario', img: 'h1.jpg' },
    { code: 'LFGB', name: 'Seguridad alimentaria LFGB de Alemania', img: 'h2.jpg' },
    { code: 'OK Compost', name: 'Certificación europea OK Compost', img: 'h3.jpg' },
    { code: 'BPI', name: 'BPI compostable de América del Norte', img: 'h4.jpg' },
    { code: 'SGS', name: 'Informe de prueba de biodegradación SGS', img: 'h5.jpg' },
    { code: 'CNAS', name: 'Informe de prueba de laboratorio CNAS', img: 'h6.jpg' },
  ],
  'fr-FR': [
    { code: 'FDA', name: 'Certification FDA US pour contact alimentaire', img: 'h1.jpg' },
    { code: 'LFGB', name: 'Sécurité alimentaire LFGB Allemagne', img: 'h2.jpg' },
    { code: 'OK Compost', name: 'Certification européenne OK Compost', img: 'h3.jpg' },
    { code: 'BPI', name: 'BPI Amérique du Nord compostable', img: 'h4.jpg' },
    { code: 'SGS', name: 'Rapport de test de biodégradation SGS', img: 'h5.jpg' },
    { code: 'CNAS', name: 'Rapport de test laboratoire CNAS', img: 'h6.jpg' },
  ],
  'ru-RU': [
    { code: 'FDA', name: 'Сертификация FDA США для контакта с пищевыми продуктами', img: 'h1.jpg' },
    { code: 'LFGB', name: 'Германия LFGB — безопасность пищевых продуктов', img: 'h2.jpg' },
    { code: 'OK Compost', name: 'Сертификация EU OK Compost', img: 'h3.jpg' },
    { code: 'BPI', name: 'Североамериканский BPI компостируемый', img: 'h4.jpg' },
    { code: 'SGS', name: 'Отчёт SGS о тестировании биоразложения', img: 'h5.jpg' },
    { code: 'CNAS', name: 'Отчёт CNAS о лабораторных испытаниях', img: 'h6.jpg' },
  ],
  'hi-IN': [
    { code: 'FDA', name: 'अमेरिकी FDA खाद्य संपर्क प्रमाणन', img: 'h1.jpg' },
    { code: 'LFGB', name: 'जर्मन LFGB खाद्य सुरक्षा', img: 'h2.jpg' },
    { code: 'OK कम्पोस्ट', name: 'EU OK कम्पोस्ट प्रमाणन', img: 'h3.jpg' },
    { code: 'BPI', name: 'उत्तरी अमेरिका BPI कम्पोस्टेबल', img: 'h4.jpg' },
    { code: 'SGS', name: 'SGS जैव अपघटन परीक्षण रिपोर्ट', img: 'h5.jpg' },
    { code: 'CNAS', name: 'CNAS प्रयोगशाला परीक्षण रिपोर्ट', img: 'h6.jpg' },
  ],
  'th-TH': [
    { code: 'FDA', name: 'ใบรับรองการสัมผัสอาหารของ FDA สหรัฐอเมริกา', img: 'h1.jpg' },
    { code: 'LFGB', name: 'ความปลอดภัยอาหาร LFGB ของเยอรมนี', img: 'h2.jpg' },
    { code: 'OK Compost', name: 'ใบรับรอง OK Compost ของสหภาพยุโรป', img: 'h3.jpg' },
    { code: 'BPI', name: 'BPI ย่อยสลายได้ของอเมริกาเหนือ', img: 'h4.jpg' },
    { code: 'SGS', name: 'รายงานการทดสอบการย่อยสลายทางชีวภาพของ SGS', img: 'h5.jpg' },
    { code: 'CNAS', name: 'รายงานการทดสอบห้องปฏิบัติการ CNAS', img: 'h6.jpg' },
  ],
  'vi-VN': [
    { code: 'FDA', name: 'Chứng nhận tiếp xúc thực phẩm FDA Hoa Kỳ', img: 'h1.jpg' },
    { code: 'LFGB', name: 'An toàn thực phẩm LFGB Đức', img: 'h2.jpg' },
    { code: 'OK Compost', name: 'Chứng nhận OK Compost EU', img: 'h3.jpg' },
    { code: 'BPI', name: 'BPI Bắc Mỹ có thể ủ', img: 'h4.jpg' },
    { code: 'SGS', name: 'Báo cáo kiểm tra phân hủy sinh học SGS', img: 'h5.jpg' },
    { code: 'CNAS', name: 'Báo cáo kiểm tra phòng thí nghiệm CNAS', img: 'h6.jpg' },
  ],
  'id-ID': [
    { code: 'FDA', name: 'Sertifikasi Kontak Makanan FDA AS', img: 'h1.jpg' },
    { code: 'LFGB', name: 'Keamanan Pangan LFGB Jerman', img: 'h2.jpg' },
    { code: 'OK Compost', name: 'Sertifikasi OK Compost UE', img: 'h3.jpg' },
    { code: 'BPI', name: 'BPI Amerika Utara dapat dikomposkan', img: 'h4.jpg' },
    { code: 'SGS', name: 'Laporan Uji Biodegradasi SGS', img: 'h5.jpg' },
    { code: 'CNAS', name: 'Laporan Uji Laboratorium CNAS', img: 'h6.jpg' },
  ],
  'ar-SA': [
    { code: 'FDA', name: 'شهادة FDA الأمريكية لملامسة الأغذية', img: 'h1.jpg' },
    { code: 'LFGB', name: 'سلامة الأغذية LFGB الألمانية', img: 'h2.jpg' },
    { code: 'OK Compost', name: 'شهادة OK Compost الأوروبية', img: 'h3.jpg' },
    { code: 'BPI', name: 'BPI أمريكا الشمالية قابل للتسميد', img: 'h4.jpg' },
    { code: 'SGS', name: 'تقرير اختبار التحلل البيولوجي SGS', img: 'h5.jpg' },
    { code: 'CNAS', name: 'تقرير الاختبار المختبري CNAS', img: 'h6.jpg' },
  ],
  'pt-BR': [
    { code: 'FDA', name: 'Certificação de contato alimentar FDA dos EUA', img: 'h1.jpg' },
    { code: 'LFGB', name: 'Segurança alimentar LFGB Alemanha', img: 'h2.jpg' },
    { code: 'OK Compost', name: 'Certificação europeia OK Compost', img: 'h3.jpg' },
    { code: 'BPI', name: 'BPI América do Norte compostável', img: 'h4.jpg' },
    { code: 'SGS', name: 'Relatório de teste de biodegradação SGS', img: 'h5.jpg' },
    { code: 'CNAS', name: 'Relatório de teste de laboratório CNAS', img: 'h6.jpg' },
  ],
};

const LOCALES = Object.keys(PATENTS_BY_LOCALE);
for (const code of LOCALES) {
  const fp = path.join(LOCALES_DIR, `${code}.json`);
  const d = JSON.parse(fs.readFileSync(fp, 'utf8'));
  d.certificates = d.certificates || {};
  d.certificates.items = d.certificates.items || {};
  d.certificates.items.patent = PATENTS_BY_LOCALE[code];
  d.certificates.items.honor = HONORS_BY_LOCALE[code];
  d.certificates.items.product = PRODUCTS_BY_LOCALE[code];
  fs.writeFileSync(fp, JSON.stringify(d, null, 2) + '\n', 'utf8');
  console.log(`✔ ${code}.json`);
}