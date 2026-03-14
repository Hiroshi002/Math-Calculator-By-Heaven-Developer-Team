export type Lang = 'th' | 'en' | 'jp' | 'ch';

export interface Translation {
  th: string;
  en: string;
  jp: string;
  ch: string;
}

export interface CalcVar {
  id: string;
  label: Translation;
  u?: string;
  placeholder?: Translation;
  def?: number;
}

export type MathSubject = 'geometry' | 'algebra' | 'statistics' | 'calculus' | 'logic' | 'physics' | 'numbers';

export interface CalculatorData {
  id: string;
  level: 'elementary' | 'middleSchool' | 'highSchool' | 'university';
  cat: Translation;        // Category Display Name
  subject: MathSubject;    // Internal Subject for Color Mapping
  icon: string;           // FontAwesome icon class
  title: Translation;      // Multi-lang title
  fStr: string;           // formula string
  vars: CalcVar[];
  unit: string;
  fn: (v: Record<string, number>) => number | { [key: string]: number };
  chk?: string[];         // vars that must not be zero
  multiResult?: string[]; // keys if fn returns object
  resultLabels?: { [key: string]: Translation }; // labels for multi-result
}

export interface LevelSection {
  id: string;
  title: Translation;
  icon: string;
  color: string;
}

export const uiTranslations = {
  searchPlace: {
    th: 'ค้นหาสูตร หรือ หมวดหมู่...',
    en: 'Search formulas or categories...',
    jp: '数式やカテゴリを検索...',
    ch: '搜索公式或类别...'
  },
  allLevels: {
    th: 'ทุกระดับ',
    en: 'All Levels',
    jp: 'すべてのレベル',
    ch: '所有级别'
  },
  explore: {
    th: 'ออกสำรวจ',
    en: 'EXPLORE',
    jp: '探索',
    ch: '探索'
  },
  eduLevel: {
    th: 'ระดับการศึกษา',
    en: 'EDUCATION LEVEL',
    jp: '教育レベル',
    ch: '教育阶段'
  },
  calculate: {
    th: 'คำนวณ',
    en: 'Calculate',
    jp: '計算する',
    ch: '计算'
  },
  history: {
    th: 'ประวัติ',
    en: 'HISTORY',
    jp: '履歴',
    ch: '历史'
  },
  noHistory: {
    th: 'ไม่พบประวัติ',
    en: 'No History Found',
    jp: '履歴が見つかりません',
    ch: '未找到历史记录'
  },
  info: {
    th: 'ข้อมูลและแนะนำ',
    en: 'INFO & GUIDE',
    jp: '情報とガイド',
    ch: '信息与指南'
  },
  sciNote: {
    th: 'รองรับการกรอกตัวเลขแบบวิทยาศาสตร์:',
    en: 'Supports scientific notation:',
    jp: '科学的表記法をサポート:',
    ch: '支持科学计数法:'
  },
  autoConvert: {
    th: 'ระบบจะแปลงและคำนวณให้อัตโนมัติ',
    en: 'System will convert and calculate automatically',
    jp: 'システムが自動的に変換して計算します',
    ch: '系统将自动转换并计算'
  },
  showFormula: {
    th: 'แสดงสูตร',
    en: 'SHOW FORMULAS',
    jp: '数式を表示',
    ch: '显示公式'
  },
  hideFormula: {
    th: 'ซ่อนสูตร',
    en: 'HIDE FORMULAS',
    jp: '数式を隠す',
    ch: '隐藏公式'
  },
  reset: {
    th: 'รีเซ็ต',
    en: 'RESET',
    jp: 'リセット',
    ch: '重置'
  },
  clearAll: {
    th: 'ล้างทั้งหมด',
    en: 'CLEAR ALL',
    jp: 'すべてクリア',
    ch: '全部清除'
  },
  clearConfirm: {
    th: 'คุณแน่ใจหรือไม่ว่าต้องการล้างประวัติทั้งหมด?',
    en: 'Are you sure you want to clear all history?',
    jp: '履歴をすべて消去してもよろしいですか？',
    ch: '您确定要清除所有历史记录吗？'
  },
  close: {
    th: 'ปิด',
    en: 'CLOSE',
    jp: '閉じる',
    ch: '关闭'
  },
  appName: {
    th: 'เครื่องคิดเลข',
    en: 'Math Calculator',
    jp: '数学電卓',
    ch: '数学计算器'
  },
  appDesc: {
    th: 'เร่งความเร็วการทำงานทางคณิตศาสตร์ของคุณด้วยชุดเครื่องคิดเลขพรีเมียมที่รองรับทุกระดับการศึกษา',
    en: 'Accelerate your math workflows with our premium suite of localized calculators for all education levels.',
    jp: 'すべての教育レベルに対応したプレミアムなローカライズ電卓スイートで、数学のワークフローを加速させます。',
    ch: '使用我们适用于所有教育阶段的优质本地化计算器套件，加速您的数学工作流程。'
  }
};

export const levels: LevelSection[] = [
  { id: 'elementary',   title: { th: 'ประถมศึกษา', en: 'Elementary', jp: '小学校', ch: '小学' }, icon: 'fa-book-open', color: '#4ADE80' },
  { id: 'middleSchool', title: { th: 'มัธยมต้น', en: 'Middle School', jp: '中学校', ch: '初中' }, icon: 'fa-building-columns', color: '#FACC15' },
  { id: 'highSchool',   title: { th: 'มัธยมปลาย', en: 'High School', jp: '高校', ch: '高中' }, icon: 'fa-user-graduate', color: '#FB923C' },
  { id: 'university',   title: { th: 'มหาวิทยาลัย', en: 'University', jp: '大学', ch: '大学' }, icon: 'fa-atom', color: '#F87171' },
];

export const data: CalculatorData[] = [
  {
    id: 'geo_sq', level: 'elementary', cat: { th: 'เรขาคณิต', en: 'Geometry', jp: '幾何学', ch: '几何' }, subject: 'geometry', icon: 'fa-vector-square',
    title: { th: 'พื้นที่สี่เหลี่ยมจัตุรัส', en: 'Square Area', jp: '正方形の面積', ch: '正方形面积' },
    fStr: 'A = s²',
    vars: [{ id: 's', label: { th: 'ด้าน (s)', en: 'Side (s)', jp: '辺 (s)', ch: '边长 (s)' }, u: 'units' }],
    unit: 'sq. units',
    fn: v => v.s ** 2,
  },
  {
    id: 'geo_rect', level: 'elementary', cat: { th: 'เรขาคณิต', en: 'Geometry', jp: '幾何学', ch: '几何' }, subject: 'geometry', icon: 'fa-square',
    title: { th: 'พื้นที่สี่เหลี่ยมผืนผ้า', en: 'Rectangle Area', jp: '長方形の面積', ch: '长方形面积' },
    fStr: 'A = L × W',
    vars: [
      { id: 'l', label: { th: 'ยาว (L)', en: 'Length (L)', jp: '縦 (L)', ch: '长度 (L)' }, u: 'units' },
      { id: 'w', label: { th: 'กว้าง (W)', en: 'Width (W)', jp: '横 (W)', ch: '宽度 (W)' }, u: 'units' },
    ],
    unit: 'sq. units',
    fn: v => v.l * v.w,
  },
  {
    id: 'geo_tri', level: 'elementary', cat: { th: 'เรขาคณิต', en: 'Geometry', jp: '幾何学', ch: '几何' }, subject: 'geometry', icon: 'fa-play',
    title: { th: 'พื้นที่สามเหลี่ยม', en: 'Triangle Area', jp: '三角形の面積', ch: '三角形面积' },
    fStr: 'A = ½ × b × h',
    vars: [
      { id: 'b', label: { th: 'ฐาน (b)', en: 'Base (b)', jp: '底辺 (b)', ch: '底边 (b)' }, u: 'units' },
      { id: 'h', label: { th: 'สูง (h)', en: 'Height (h)', jp: '高さ (h)', ch: '高度 (h)' }, u: 'units' },
    ],
    unit: 'sq. units',
    fn: v => 0.5 * v.b * v.h,
  },
  {
    id: 'geo_circle', level: 'elementary', cat: { th: 'เรขาคณิต', en: 'Geometry', jp: '幾何学', ch: '几何' }, subject: 'geometry', icon: 'fa-circle',
    title: { th: 'พื้นที่วงกลม', en: 'Circle Area', jp: '円の面積', ch: '圆面积' },
    fStr: 'A = πr²',
    vars: [{ id: 'r', label: { th: 'รัศมี (r)', en: 'Radius (r)', jp: '半径 (r)', ch: '半径 (r)' }, u: 'units' }],
    unit: 'sq. units',
    fn: v => Math.PI * v.r ** 2,
  },
  {
    id: 'pct_of', level: 'elementary', cat: { th: 'ร้อยละ', en: 'Percentage', jp: 'パーセンテージ', ch: '百分比' }, subject: 'numbers', icon: 'fa-percent',
    title: { th: 'หาค่าเปอร์เซ็นต์ (%)', en: 'Percentage of', jp: 'パーセンテージ計算', ch: '计算百分比' },
    fStr: 'Result = (P ÷ 100) × Value',
    vars: [
      { id: 'p', label: { th: 'ร้อยละ (P)', en: 'Percentage (P)', jp: '割合 (P)', ch: '百分比 (P)' }, u: '%' },
      { id: 'val', label: { th: 'ค่าทั้งหมด', en: 'Value', jp: '値', ch: '数值' }, u: '' },
    ],
    unit: '',
    fn: v => (v.p / 100) * v.val,
  },
  {
    id: 'pyth_c', level: 'middleSchool', cat: { th: 'เรขาคณิต', en: 'Geometry', jp: '幾何学', ch: '几何' }, subject: 'geometry', icon: 'fa-mountain',
    title: { th: 'พีทาโกรัส (หา c)', en: 'Pythagoras (Find c)', jp: 'ピタゴラス (cを求める)', ch: '勾股定理 (求c)' },
    fStr: 'c = √(a² + b²)',
    vars: [
      { id: 'a', label: { th: 'ด้าน a', en: 'Side a', jp: '辺 a', ch: '直角边 a' }, u: 'units' },
      { id: 'b', label: { th: 'ด้าน b', en: 'Side b', jp: '辺 b', ch: '直角边 b' }, u: 'units' },
    ],
    unit: 'units',
    fn: v => Math.sqrt(v.a ** 2 + v.b ** 2),
  },
  {
    id: 'linear_eq', level: 'middleSchool', cat: { th: 'พีชคณิต', en: 'Algebra', jp: '代数学', ch: '代数' }, subject: 'algebra', icon: 'fa-equals',
    title: { th: 'สมการเชิงเส้น', en: 'Linear Equation', jp: '一次方程式', ch: '线性方程' },
    fStr: 'ax + b = 0  => x = -b/a',
    vars: [
      { id: 'a', label: { th: 'สัมประสิทธิ์ a', en: 'Coefficient a', jp: '係数 a', ch: '系数 a' }, u: '' },
      { id: 'b', label: { th: 'ค่าคงที่ b', en: 'Constant b', jp: '定数 b', ch: '常数 b' }, u: '' },
    ],
    unit: '',
    chk: ['a'],
    fn: v => -v.b / v.a,
  },
  {
    id: 'trig_sin', level: 'highSchool', cat: { th: 'ตรีโกณมิติ', en: 'Trigonometry', jp: '三角関数', ch: '三角学' }, subject: 'geometry', icon: 'fa-wave-square',
    title: { th: 'sin, cos, tan (องศา)', en: 'sin, cos, tan (Deg)', jp: '三角関数 (度)', ch: '三角函数 (度)' },
    fStr: 'sin θ, cos θ, tan θ',
    vars: [{ id: 'deg', label: { th: 'มุม (องศา)', en: 'Angle (Deg)', jp: '角度 (度)', ch: '角度 (度)' }, u: '°' }],
    unit: '',
    multiResult: ['sin', 'cos', 'tan'],
    resultLabels: { 
      sin: { th: 'sin θ', en: 'sin θ', jp: 'sin θ', ch: 'sin θ' },
      cos: { th: 'cos θ', en: 'cos θ', jp: 'cos θ', ch: 'cos θ' },
      tan: { th: 'tan θ', en: 'tan θ', jp: 'tan θ', ch: 'tan θ' }
    },
    fn: v => {
      const r = v.deg * (Math.PI / 180);
      return { sin: Math.sin(r), cos: Math.cos(r), tan: Math.tan(r) };
    },
  },
  {
    id: 'deriv_power', level: 'highSchool', cat: { th: 'แคลคูลัส', en: 'Calculus', jp: '微積分', ch: '微积分' }, subject: 'calculus', icon: 'fa-italic',
    title: { th: 'อนุพันธ์ (Power Rule)', en: 'Derivative (Power)', jp: '微分 (べき乗)', ch: '导数 (幂规则)' },
    fStr: "d/dx [cxⁿ] = cnxⁿ⁻¹",
    vars: [
      { id: 'c', label: { th: 'สัมประสิทธิ์ c', en: 'Coeff c', jp: '係数 c', ch: '系数 c' }, u: '' },
      { id: 'n', label: { th: 'เลขชี้กำลัง n', en: 'Power n', jp: '指数 n', ch: '指数 n' }, u: '' },
      { id: 'x', label: { th: 'แทนค่า x', en: 'At x', jp: 'xの値', ch: 'x的值' }, u: '' },
    ],
    unit: '',
    fn: v => v.c * v.n * Math.pow(v.x, v.n - 1),
  },
  {
    id: 'dot_product', level: 'university', cat: { th: 'พีชคณิตเชิงเส้น', en: 'Linear Algebra', jp: '線形代数', ch: '线性代数' }, subject: 'algebra', icon: 'fa-arrows-to-dot',
    title: { th: 'Dot Product 3D', en: 'Dot Product 3D', jp: '内積 3D', ch: '点积 3D' },
    fStr: 'A·B = a₁b₁ + a₂b₂ + a₃b₃',
    vars: [
      { id: 'a1', label: { th: 'A1', en: 'A1', jp: 'A1', ch: 'A1' } }, { id: 'a2', label: { th: 'A2', en: 'A2', jp: 'A2', ch: 'A2' } }, { id: 'a3', label: { th: 'A3', en: 'A3', jp: 'A3', ch: 'A3' } },
      { id: 'b1', label: { th: 'B1', en: 'B1', jp: 'B1', ch: 'B1' } }, { id: 'b2', label: { th: 'B2', en: 'B2', jp: 'B2', ch: 'B2' } }, { id: 'b3', label: { th: 'B3', en: 'B3', jp: 'B3', ch: 'B3' } },
    ],
    unit: '',
    fn: v => v.a1 * v.b1 + v.a2 * v.b2 + v.a3 * v.b3,
  }
];
