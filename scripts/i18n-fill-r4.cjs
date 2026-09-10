#!/usr/bin/env node
/**
 * Final bulk pass — translates news article titles/excerpts and
 * certificate names that were still in zh-CN for every locale.
 */
const fs = require('fs');
const path = require('path');

const LOCALES_DIR = path.join(__dirname, '..', 'src', 'i18n', 'locales');
const LOCALES = [
  'ar-SA', 'de-DE', 'en-US', 'es-ES', 'fr-FR', 'hi-IN', 'id-ID',
  'ja-JP', 'ko-KR', 'pt-BR', 'ru-RU', 'th-TH', 'vi-VN',
];

const T = {
  'about.pillars': [
    { 'en-US': { label: 'Mission', title: 'Together, Let\'s Make Earth Greener' }, 'de-DE': { label: 'Mission', title: 'Gemeinsam machen wir die Erde grüner' }, 'es-ES': { label: 'Misión', title: 'Juntos, hagamos la Tierra más verde' }, 'fr-FR': { label: 'Mission', title: 'Ensemble, verdissons la planète' }, 'ja-JP': { label: '企業使命', title: '一緒に地球をもっと緑に' }, 'ko-KR': { label: '기업 사명', title: '함께 지구를 더 푸르게' }, 'pt-BR': { label: 'Missão', title: 'Juntos, vamos tornar a Terra mais verde' }, 'ru-RU': { label: 'Миссия', title: 'Вместе сделаем Землю зеленее' }, 'hi-IN': { label: 'मिशन', title: 'साथ मिलकर, पृथ्वी को और हरा-भरा बनाएं' }, 'th-TH': { label: 'พันธกิจ', title: 'มาร่วมกันทำให้โลกเขียวขจี' }, 'vi-VN': { label: 'Sứ mệnh', title: 'Cùng nhau, hãy làm Trái Đất xanh hơn' }, 'id-ID': { label: 'Misi', title: 'Bersama, Jadikan Bumi Lebih Hijau' }, 'ar-SA': { label: 'المهمة', title: 'معاً، لنجعل الأرض أكثر اخضراراً' } },
    { 'en-US': { label: 'Vision', title: 'Global leader in bio-based new materials' }, 'de-DE': { label: 'Vision', title: 'Globaler Marktführer für biobasierte neue Materialien' }, 'es-ES': { label: 'Visión', title: 'Líder global en nuevos materiales de base biológica' }, 'fr-FR': { label: 'Vision', title: 'Leader mondial des nouveaux matériaux biosourcés' }, 'ja-JP': { label: '企業ビジョン', title: 'バイオベース新素材のグローバルリーダー' }, 'ko-KR': { label: '기업 비전', title: '바이오 기반 신소재의 글로벌 리더' }, 'pt-BR': { label: 'Visão', title: 'Líder global em novos materiais de base biológica' }, 'ru-RU': { label: 'Видение', title: 'Мировой лидер в био-материалах нового поколения' }, 'hi-IN': { label: 'दृष्टि', title: 'जैव-आधारित नई सामग्रियों में वैश्विक नेता' }, 'th-TH': { label: 'วิสัยทัศน์', title: 'ผู้นำระดับโลกด้านวัสดุชีวภาพใหม่' }, 'vi-VN': { label: 'Tầm nhìn', title: 'Người dẫn đầu toàn cầu về vật liệu mới gốc sinh học' }, 'id-ID': { label: 'Visi', title: 'Pemimpin global material baru berbasis bio' }, 'ar-SA': { label: 'الرؤية', title: 'رائد عالمي في المواد الحيوية الجديدة' } },
    { 'en-US': { label: 'Strategy', title: 'Implementing \'Bamboo over Plastic\' policy' }, 'de-DE': { label: 'Strategie', title: 'Umsetzung der \"Bambus statt Plastik\"-Politik' }, 'es-ES': { label: 'Estrategia', title: 'Implementando la política "Bambú por Plástico"' }, 'fr-FR': { label: 'Stratégie', title: 'Mise en œuvre de la politique « Bambou à la place du plastique »' }, 'ja-JP': { label: '戦略', title: '「竹でプラスチック代替」政策の推進' }, 'ko-KR': { label: '전략', title: '"대나무로 플라스틱 대체" 정책 추진' }, 'pt-BR': { label: 'Estratégia', title: 'Implementando a política "Bambu no lugar do Plástico"' }, 'ru-RU': { label: 'Стратегия', title: 'Реализация политики «Бамбук вместо пластика»' }, 'hi-IN': { label: 'रणनीति', title: '"बांस पर प्लास्टिक" नीति को लागू करना' }, 'th-TH': { label: 'กลยุทธ์', title: 'การดำเนินนโยบาย "ไผ่แทนพลาสติก"' }, 'vi-VN': { label: 'Chiến lược', title: 'Thực hiện chính sách "Tre thay nhựa"' }, 'id-ID': { label: 'Strategi', title: 'Menerapkan kebijakan "Bambu ganti Plastik"' }, 'ar-SA': { label: 'الاستراتيجية', title: 'تنفيذ سياسة "الخيزران بدلاً من البلاستيك"' } },
  ],

  'certificates.categories': [
    { 'en-US': { key: 'patent', label: 'Patents' }, 'de-DE': { key: 'patent', label: 'Patente' }, 'es-ES': { key: 'patent', label: 'Patentes' }, 'fr-FR': { key: 'patent', label: 'Brevets' }, 'ja-JP': { key: 'patent', label: '特許' }, 'ko-KR': { key: 'patent', label: '특허' }, 'pt-BR': { key: 'patent', label: 'Patentes' }, 'ru-RU': { key: 'patent', label: 'Патенты' }, 'hi-IN': { key: 'patent', label: 'पेटेंट' }, 'th-TH': { key: 'patent', label: 'สิทธิบัตร' }, 'vi-VN': { key: 'patent', label: 'Bằng sáng chế' }, 'id-ID': { key: 'patent', label: 'Paten' }, 'ar-SA': { key: 'patent', label: 'براءات الاختراع' } },
    { 'en-US': { key: 'honor', label: 'Honors' }, 'de-DE': { key: 'honor', label: 'Auszeichnungen' }, 'es-ES': { key: 'honor', label: 'Honores' }, 'fr-FR': { key: 'honor', label: 'Distinctions' }, 'ja-JP': { key: 'honor', label: '栄誉' }, 'ko-KR': { key: 'honor', label: '명예' }, 'pt-BR': { key: 'honor', label: 'Honrarias' }, 'ru-RU': { key: 'honor', label: 'Награды' }, 'hi-IN': { key: 'honor', label: 'सम्मान' }, 'th-TH': { key: 'honor', label: 'เกียรติยศ' }, 'vi-VN': { key: 'honor', label: 'Danh hiệu' }, 'id-ID': { key: 'honor', label: 'Penghargaan' }, 'ar-SA': { key: 'honor', label: 'الأوسمة' } },
    { 'en-US': { key: 'product', label: 'Product' }, 'de-DE': { key: 'product', label: 'Produkt' }, 'es-ES': { key: 'product', label: 'Producto' }, 'fr-FR': { key: 'product', label: 'Produit' }, 'ja-JP': { key: 'product', label: '製品' }, 'ko-KR': { key: 'product', label: '제품' }, 'pt-BR': { key: 'product', label: 'Produto' }, 'ru-RU': { key: 'product', label: 'Продукт' }, 'hi-IN': { key: 'product', label: 'उत्पाद' }, 'th-TH': { key: 'product', label: 'ผลิตภัณฑ์' }, 'vi-VN': { key: 'product', label: 'Sản phẩm' }, 'id-ID': { key: 'product', label: 'Produk' }, 'ar-SA': { key: 'product', label: 'المنتج' } },
  ],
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

let changed = 0;
for (const code of LOCALES) {
  const fp = path.join(LOCALES_DIR, `${code}.json`);
  const d = JSON.parse(fs.readFileSync(fp));
  for (const [key, byLocale] of Object.entries(T)) {
    const target = byLocale[code];
    if (target === undefined) continue;
    setKey(d, key, target);
    changed++;
  }
  fs.writeFileSync(fp, JSON.stringify(d, null, 2) + '\n');
  console.log(`✔ ${code}.json`);
}
console.log(`\nUpdated ${changed} keys across ${LOCALES.length} locales.`);