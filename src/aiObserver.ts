export interface ThemeItem {
  id: string;
  emoji: string;
  rewardEmojis: string[];
  accent: string;
  labels: Record<string, string>;
}

export const FAVORITE_THEMES: ThemeItem[] = [
  { id: 'auto', emoji: '✨', rewardEmojis: ['🌟', '🎉', '🏆', '🌈'], accent: '#6366f1', labels: { ja: 'おまかせ', en: 'Auto', es: 'Auto', pt: 'Auto', vi: 'Tự động', zh: '自动', ko: '자동', tl: 'Auto', th: 'อัตโนมัติ' } },
  { id: 'car', emoji: '🚗', rewardEmojis: ['🏎️', '🚓', '🚑', '🚒'], accent: '#ef4444', labels: { ja: 'くるま', en: 'Cars', es: 'Autos', pt: 'Carros', vi: 'Xe hơi', zh: '汽车', ko: '자동차', tl: 'Kotse', th: 'รถยนต์' } },
  { id: 'train', emoji: '🚄', rewardEmojis: ['🚆', '🚃', '🚇', '🚉'], accent: '#0ea5e9', labels: { ja: 'でんしゃ', en: 'Trains', es: 'Trenes', pt: 'Trens', vi: 'Tàu hỏa', zh: '火车', ko: '기차', tl: 'Tren', th: 'รถไฟ' } },
  { id: 'dino', emoji: '🦖', rewardEmojis: ['🦕', '🥚', '🌋', '🦴'], accent: '#16a34a', labels: { ja: 'きょうりゅう', en: 'Dinos', es: 'Dinos', pt: 'Dinos', vi: 'Khủng long', zh: '恐龙', ko: '공룡', tl: 'Dinosaur', th: 'ไดโนเสาร์' } },
  { id: 'animal', emoji: '🐶', rewardEmojis: ['🐱', '🐰', '🦁', '🐼'], accent: '#f59e0b', labels: { ja: 'どうぶつ', en: 'Animals', es: 'Animales', pt: 'Animais', vi: 'Động vật', zh: '动物', ko: '동물', tl: 'Hayop', th: 'สัตว์' } },
  { id: 'bug', emoji: '🪲', rewardEmojis: ['🦋', '🐞', '🐝', '🦗'], accent: '#65a30d', labels: { ja: 'むし', en: 'Bugs', es: 'Insectos', pt: 'Insetos', vi: 'Côn trùng', zh: '昆虫', ko: '곤충', tl: 'Insekto', th: 'แมลง' } },
  { id: 'heavy', emoji: '🚜', rewardEmojis: ['🏗️', '🚚', '🚛', '🚧'], accent: '#d97706', labels: { ja: 'じゅうき', en: 'Trucks', es: 'Grúas', pt: 'Máquinas', vi: 'Xe công trình', zh: '工程车', ko: '중장비', tl: 'Trak', th: 'รถตัก' } },
  { id: 'sea', emoji: '🐬', rewardEmojis: ['🐳', '🦈', '🐙', '🐠'], accent: '#0284c7', labels: { ja: 'うみのいきもの', en: 'Ocean', es: 'Océano', pt: 'Oceano', vi: 'Biển', zh: '海洋', ko: '바다동물', tl: 'Dagat', th: 'สัตว์ทะเล' } },
  { id: 'robot', emoji: '🤖', rewardEmojis: ['🚀', '🛸', '⚙️', '⚡'], accent: '#4f46e5', labels: { ja: 'ロボット', en: 'Robots', es: 'Robots', pt: 'Robôs', vi: 'Robot', zh: '机器人', ko: '로봇', tl: 'Robot', th: 'หุ่นยนต์' } },
  { id: 'music', emoji: '🎵', rewardEmojis: ['🎹', '🥁', '🎸', '🎤'], accent: '#ec4899', labels: { ja: 'おんがく', en: 'Music', es: 'Música', pt: 'Música', vi: 'Âm nhạc', zh: '音乐', ko: '음악', tl: 'Musika', th: 'ดนตรี' } },
  { id: 'number', emoji: '🔢', rewardEmojis: ['⏰', '💯', '🎲', '🧮'], accent: '#0d9488', labels: { ja: 'すうじ・とけい', en: 'Numbers', es: 'Números', pt: 'Números', vi: 'Số đếm', zh: '数字时钟', ko: '숫자시계', tl: 'Numero', th: 'ตัวเลข' } },
  { id: 'jewel', emoji: '💎', rewardEmojis: ['👑', '💍', '✨', '🔮'], accent: '#8b5cf6', labels: { ja: 'ほうせき', en: 'Gems', es: 'Joyas', pt: 'Joias', vi: 'Đá quý', zh: '宝石', ko: '보석', tl: 'Hiyas', th: 'อัญมณี' } },
  { id: 'sweets', emoji: '🍰', rewardEmojis: ['🍓', '🍦', '🍩', '🍮'], accent: '#f43f5e', labels: { ja: 'スイーツ', en: 'Sweets', es: 'Dulces', pt: 'Doces', vi: 'Bánh ngọt', zh: '甜点', ko: '디저트', tl: 'Matamis', th: 'ขนมหวาน' } },
  { id: 'space', emoji: '🚀', rewardEmojis: ['🪐', '🌙', '⭐', '☄️'], accent: '#312e81', labels: { ja: 'うちゅう', en: 'Space', es: 'Espacio', pt: 'Espaço', vi: 'Vũ trụ', zh: '宇宙', ko: '우주', tl: 'Kalawakan', th: 'อวกาศ' } },
  { id: 'hero', emoji: '🦸', rewardEmojis: ['👸', '🦄', '🛡️', '⚔️'], accent: '#db2777', labels: { ja: 'ひめ・ヒーロー', en: 'Heroes', es: 'Héroes', pt: 'Heróis', vi: 'Anh hùng', zh: '英雄公主', ko: '히어로', tl: 'Bayani', th: 'ฮีโร่' } },
  { id: 'photo', emoji: '📷', rewardEmojis: ['💖', '🌟', '🎈', '🎁'], accent: '#059669', labels: { ja: 'おきにいり写真', en: 'My Photo', es: 'Mi Foto', pt: 'Minha Foto', vi: 'Ảnh của bé', zh: '我的照片', ko: '내 사진', tl: 'Larawan', th: 'รูปโปรด' } },
];

export interface BehaviorLog {
  ts: number;
  reactionMs: number;
  isRapidTap: boolean;
  isCorrect: boolean;
  mode: string;
}

export interface AiInsight {
  fatigueLevel: 'low' | 'medium' | 'high';
  impulsivityAlert: boolean;
  boredomRisk: boolean;
  parentAdvice: string;
  doctorSummary: string;
  surpriseReady: boolean;
}

const LOG_KEY = 'hk_ai_logs_v1';

export function recordBehavior(reactionMs: number, isCorrect: boolean, mode: string) {
  try {
    const raw = localStorage.getItem(LOG_KEY);
    const logs: BehaviorLog[] = raw ? JSON.parse(raw) : [];
    const now = Date.now();
    const last = logs[logs.length - 1];
    const isRapidTap = reactionMs < 320 || (last ? now - last.ts < 350 : false);
    logs.push({ ts: now, reactionMs, isCorrect, isRapidTap, mode });
    localStorage.setItem(LOG_KEY, JSON.stringify(logs.slice(-120)));
  } catch {}
}

export function analyzeBehavior(lang: string = 'ja'): AiInsight {
  let logs: BehaviorLog[] = [];
  try {
    logs = JSON.parse(localStorage.getItem(LOG_KEY) || '[]');
  } catch {}

  const recent = logs.slice(-15);
  const rapidCount = recent.filter((l) => l.isRapidTap).length;
  const errorCount = recent.filter((l) => !l.isCorrect).length;
  const avgReaction = recent.length > 0 ? Math.round(recent.reduce((a, b) => a + b.reactionMs, 0) / recent.length) : 1200;

  const impulsivityAlert = rapidCount >= 4;
  const fatigueLevel: 'low' | 'medium' | 'high' =
    errorCount >= 5 || (impulsivityAlert && errorCount >= 3) ? 'high' : errorCount >= 3 || rapidCount >= 3 ? 'medium' : 'low';
  const boredomRisk = recent.length >= 10 && avgReaction > 3200;
  const surpriseReady = recent.length > 0 && recent.length % 5 === 0;

  let parentAdvice = '今日は脳のペースが安定しています。小さな「できた！」を1つ褒めてあげましょう。';
  if (fatigueLevel === 'high') {
    parentAdvice = '⚠️ 今日は脳が疲れやすく、衝動的に手が出やすいサインが出ています。30点合格で切り上げて休みましょう。';
  } else if (impulsivityAlert) {
    parentAdvice = '⚡ 連打・早押しのサインがあります。イライラ爆発道場や3秒深呼吸で一度クールダウンがおすすめです。';
  } else if (boredomRisk) {
    parentAdvice = '💡 少し飽き始めているサインです。大好きテーマを変えるか、今日はここで終了して大成功にしましょう。';
  }

  if (lang !== 'ja') {
    if (fatigueLevel === 'high') parentAdvice = '⚠️ Signs of brain fatigue & impulsivity detected. Stop at 30% effort and rest today.';
    else if (impulsivityAlert) parentAdvice = '⚡ Rapid tapping detected. Try the Cool-Down Dojo or 3-second breathing.';
    else parentAdvice = 'Brain rhythm is steady today. Praise one small effort!';
  }

  const doctorSummary = `【AI行動・認知ログ解析（直近${recent.length}試行）】平均反応時間: ${avgReaction}ms / 早押し・連打傾向: ${rapidCount}回 / 誤答数: ${errorCount}回 / 連続取り組み時間・休憩目安: ${fatigueLevel === 'high' ? '連続操作あり（休憩の目安）' : fatigueLevel === 'medium' ? '中' : '低（安定）'}`;

  return { fatigueLevel, impulsivityAlert, boredomRisk, parentAdvice, doctorSummary, surpriseReady };
}
