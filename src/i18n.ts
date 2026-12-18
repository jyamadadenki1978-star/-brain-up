export type LangCode = 'ja' | 'en' | 'es' | 'pt' | 'vi' | 'zh';
export type RegionCode = 'JP' | 'NA' | 'EU' | 'LATAM' | 'SEA' | 'CN' | 'GLOBAL';

export const LANGUAGES: { code: LangCode; label: string; bcp47: string }[] = [
  { code: 'ja', label: '🇯🇵 日本語', bcp47: 'ja-JP' },
  { code: 'en', label: '🇺🇸 English', bcp47: 'en-US' },
  { code: 'es', label: '🇪🇸 Español', bcp47: 'es-ES' },
  { code: 'pt', label: '🇧🇷 Português', bcp47: 'pt-BR' },
  { code: 'vi', label: '🇻🇳 Tiếng Việt', bcp47: 'vi-VN' },
  { code: 'zh', label: '🇨🇳 中文', bcp47: 'zh-CN' },
];

export const REGIONS: { code: RegionCode; label: Record<LangCode, string> }[] = [
  { code: 'JP', label: { ja: '🇯🇵 日本', en: '🇯🇵 Japan', es: '🇯🇵 Japón', pt: '🇯🇵 Japão', vi: '🇯🇵 Nhật Bản', zh: '🇯🇵 日本' } },
  { code: 'NA', label: { ja: '🇺🇸 北米(米/加)', en: '🇺🇸 US / Canada', es: '🇺🇸 EE.UU. / Canadá', pt: '🇺🇸 EUA / Canadá', vi: '🇺🇸 Mỹ / Canada', zh: '🇺🇸 美国/加拿大' } },
  { code: 'LATAM', label: { ja: '🇧🇷 中南米', en: '🇧🇷 Latin America', es: '🇧🇷 Latinoamérica', pt: '🇧🇷 América Latina', vi: '🇧🇷 Mỹ Latinh', zh: '🇧🇷 拉丁美洲' } },
  { code: 'EU', label: { ja: '🇪🇺 欧州/英国', en: '🇪🇺 Europe / UK', es: '🇪🇺 Europa / Reino Unido', pt: '🇪🇺 Europa / Reino Unido', vi: '🇪🇺 Châu Âu / Anh', zh: '🇪🇺 欧洲/英国' } },
  { code: 'SEA', label: { ja: '🇻🇳 東南アジア', en: '🇻🇳 SE Asia', es: '🇻🇳 Sudeste Asiático', pt: '🇻🇳 Sudeste Asiático', vi: '🇻🇳 Đông Nam Á', zh: '🇻🇳 东南亚' } },
  { code: 'CN', label: { ja: '🇨🇳 中国/華語圏', en: '🇨🇳 China', es: '🇨🇳 China', pt: '🇨🇳 China', vi: '🇨🇳 Trung Quốc', zh: '🇨🇳 中国' } },
  { code: 'GLOBAL', label: { ja: '🌍 その他/国際', en: '🌍 Other / Global', es: '🌍 Otros / Global', pt: '🌍 Outros / Global', vi: '🌍 Quốc gia khác', zh: '🌍 其他国家/国际' } },
];

export const UI_DICT: Record<LangCode, {
  tabs: [string, string, string, string];
  welcome: string;
  modes: [string, string, string, string, string, string];
  subRoutine: string;
  storyTab: string;
  subQuest: string;
  rtTabs: [string, string, string];
  rtItems: Record<string, string>;
  rtDone: string;
  rtReset: string;
  startBtn: string;
  nextBtn: string;
  pauseBtn: string;
  resetBtn: string;
  timerVisual: string;
  timerBreathe: string;
  breathGuide: [string, string, string, string];
  moods: [string, string, string, string];
  gachaTab: string;
  mamaTab: string;
}> = {
  ja: {
    tabs: ['🎮 脳トレ', '🌅 ルーティン', '⏳ タイマー', '💐 ガチャ・ママ'],
    welcome: 'いっしょに楽しく脳トレしよう！',
    modes: ['🔢 数字きおく', '🟦 場所きおく', '🚦 ストップ＆ゴー', '🃏 カード仕分け', '🧩 推理・おかたづけ', '🚀 注意・きもち(医学)'],
    subRoutine: '🌅 絵カード',
    storyTab: '📚 読み聞かせ',
    subQuest: '🪄 2分クエスト',
    rtTabs: ['🌅 あさ', '🎒 もちもの', '🌙 ねるまえ'],
    rtItems: {
      m1: 'トイレ', m2: 'かお・てあらい', m3: 'おきがえ', m4: 'あさごはん', m5: 'はみがき',
      b1: 'すいとう', b2: 'ハンカチ', b3: 'れんらくちょう', b4: 'しゅくだい',
      n1: 'おかたづけ', n2: 'おふろ', n3: 'はみがき', n4: 'トイレ',
    },
    rtDone: '⭐できた！',
    rtReset: '↺ リセット',
    startBtn: '▶ スタート',
    nextBtn: 'つぎへ ▶',
    pauseBtn: '⏸ 一時停止',
    resetBtn: '↺ リセット',
    timerVisual: '⏳ 見えるタイマー',
    timerBreathe: '🫧 深呼吸＆風船',
    breathGuide: ['スタートを押してね', '🌬️ ゆっくり吸って…', '✨ ふわっと止めて…', '🍃 ゆっくり吐ききる…'],
    moods: ['イライラ', 'かなしい', 'つかれた', 'パンパン'],
    gachaTab: '🥚 ガチャ・きろく',
    mamaTab: '💐 ママAIサポート',
  },
  en: {
    tabs: ['🎮 Games', '🌅 Routine', '⏳ Timer', '💐 Gacha & Mom'],
    welcome: 'Let’s train our brain and have fun!',
    modes: ['🔢 Digits', '🟦 Grid Memory', '🚦 Stop & Go', '🃏 Card Sort', '🧩 Logic & Tidy', '🚀 Focus & Emotion'],
    subRoutine: '🌅 Cards',
    storyTab: '📚 Stories',
    subQuest: '🪄 2-Min Quest',
    rtTabs: ['🌅 Morning', '🎒 School Bag', '🌙 Bedtime'],
    rtItems: {
      m1: 'Toilet', m2: 'Wash Face', m3: 'Get Dressed', m4: 'Breakfast', m5: 'Brush Teeth',
      b1: 'Water Bottle', b2: 'Tissue/Towel', b3: 'Notebook', b4: 'Homework',
      n1: 'Tidy Up', n2: 'Bath / Shower', n3: 'Brush Teeth', n4: 'Toilet',
    },
    rtDone: '⭐Done!',
    rtReset: '↺ Reset',
    startBtn: '▶ START',
    nextBtn: 'NEXT ▶',
    pauseBtn: '⏸ PAUSE',
    resetBtn: '↺ RESET',
    timerVisual: '⏳ Visual Timer',
    timerBreathe: '🫧 Breathe & Calm',
    breathGuide: ['Press Start', '🌬️ Breathe In...', '✨ Hold Gently...', '🍃 Breathe Out...'],
    moods: ['Angry', 'Sad', 'Tired', 'Overwhelmed'],
    gachaTab: '🥚 Gacha & Stats',
    mamaTab: '💐 Mom AI Support',
  },
  es: {
    tabs: ['🎮 Juegos', '🌅 Rutina', '⏳ Timer', '💐 Premios y Mamá'],
    welcome: '¡Entrenemos nuestro cerebro jugando!',
    modes: ['🔢 Números', '🟦 Memoria Visual', '🚦 Para y Sigue', '🃏 Clasificar', '🧩 Lógica y Orden', '🚀 Atención y Emoción'],
    subRoutine: '🌅 Tarjetas',
    storyTab: '📚 Cuentos',
    subQuest: '🪄 Misión 2-Min',
    rtTabs: ['🌅 Mañana', '🎒 Mochila', '🌙 Dormir'],
    rtItems: {
      m1: 'Baño', m2: 'Lavar Cara', m3: 'Vestirse', m4: 'Desayuno', m5: 'Lavar Dientes',
      b1: 'Botella Agua', b2: 'Pañuelo', b3: 'Cuaderno', b4: 'Tarea',
      n1: 'Ordenar', n2: 'Ducha / Baño', n3: 'Lavar Dientes', n4: 'Baño',
    },
    rtDone: '⭐¡Listo!',
    rtReset: '↺ Reiniciar',
    startBtn: '▶ EMPEZAR',
    nextBtn: 'SIGUIENTE ▶',
    pauseBtn: '⏸ PAUSA',
    resetBtn: '↺ REINICIAR',
    timerVisual: '⏳ Reloj Visual',
    timerBreathe: '🫧 Respirar',
    breathGuide: ['Pulsa Empezar', '🌬️ Inspira...', '✨ Mantén...', '🍃 Expira lento...'],
    moods: ['Enojado', 'Triste', 'Cansado', 'Agobiado'],
    gachaTab: '🥚 Premios y Logros',
    mamaTab: '💐 Apoyo AI Mamá',
  },
  pt: {
    tabs: ['🎮 Jogos', '🌅 Rotina', '⏳ Timer', '💐 Prêmios e Mãe'],
    welcome: 'Vamos treinar o cérebro brincando!',
    modes: ['🔢 Números', '🟦 Memória Visual', '🚦 Pare e Siga', '🃏 Cartas', '🧩 Lógica e Arrumar', '🚀 Atenção e Emoção'],
    subRoutine: '🌅 Cartões',
    storyTab: '📚 Histórias',
    subQuest: '🪄 Missão 2-Min',
    rtTabs: ['🌅 Manhã', '🎒 Mochila', '🌙 Dormir'],
    rtItems: {
      m1: 'Banheiro', m2: 'Lavar Rosto', m3: 'Trocar Roupa', m4: 'Café da Manhã', m5: 'Escovar Dentes',
      b1: 'Garrafinha', b2: 'Lenço / Toalha', b3: 'Caderno', b4: 'Lição de Casa',
      n1: 'Arrumar', n2: 'Banho', n3: 'Escovar Dentes', n4: 'Banheiro',
    },
    rtDone: '⭐Feito!',
    rtReset: '↺ Reiniciar',
    startBtn: '▶ COMEÇAR',
    nextBtn: 'PRÓXIMO ▶',
    pauseBtn: '⏸ PAUSAR',
    resetBtn: '↺ ZERAR',
    timerVisual: '⏳ Timer Visual',
    timerBreathe: '🫧 Respirar',
    breathGuide: ['Aperte Começar', '🌬️ Inspire...', '✨ Segure...', '🍃 Solte o ar...'],
    moods: ['Bravo', 'Triste', 'Cansado', 'Sobrecarregado'],
    gachaTab: '🥚 Prêmios e Gráfico',
    mamaTab: '💐 Apoio AI Mamãe',
  },
  vi: {
    tabs: ['🎮 Luyện não', '🌅 Thói quen', '⏳ Đồng hồ', '💐 Quà & Mẹ'],
    welcome: 'Cùng nhau luyện não thật vui nhé!',
    modes: ['🔢 Nhớ số', '🟦 Nhớ vị trí', '🚦 Dừng & Đi', '🃏 Chia thẻ', '🧩 Suy luận & Dọn', '🚀 Chú ý & Cảm xúc'],
    subRoutine: '🌅 Thẻ hình',
    storyTab: '📚 Truyện tranh',
    subQuest: '🪄 Nhiệm vụ 2p',
    rtTabs: ['🌅 Buổi sáng', '🎒 Cặp sách', '🌙 Đi ngủ'],
    rtItems: {
      m1: 'Đi vệ sinh', m2: 'Rửa mặt', m3: 'Thay quần áo', m4: 'Ăn sáng', m5: 'Đánh răng',
      b1: 'Bình nước', b2: 'Khăn giấy', b3: 'Sổ liên lạc', b4: 'Bài tập',
      n1: 'Dọn đồ chơi', n2: 'Tắm rửa', n3: 'Đánh răng', n4: 'Đi vệ sinh',
    },
    rtDone: '⭐Xong rồi!',
    rtReset: '↺ Làm lại',
    startBtn: '▶ BẮT ĐẦU',
    nextBtn: 'TIẾP THEO ▶',
    pauseBtn: '⏸ TẠM DỪNG',
    resetBtn: '↺ ĐẶT LẠI',
    timerVisual: '⏳ Đồng hồ màu',
    timerBreathe: '🫧 Hít thở sâu',
    breathGuide: ['Bấm Bắt đầu', '🌬️ Hít vào...', '✨ Giữ nhẹ...', '🍃 Thở ra chậm...'],
    moods: ['Tức giận', 'Buồn bã', 'Mệt mỏi', 'Quá tải'],
    gachaTab: '🥚 Quà & Biểu đồ',
    mamaTab: '💐 Tư vấn AI Mẹ',
  },
  zh: {
    tabs: ['🎮 脑力训练', '🌅 每日习惯', '⏳ 计时器', '💐 扭蛋与妈妈'],
    welcome: '一起开心地做脑力训练吧！',
    modes: ['🔢 记数字', '🟦 记位置', '🚦 红绿灯', '🃏 卡片分类', '🧩 推理与整理', '🚀 注意力与情绪'],
    subRoutine: '🌅 图卡习惯',
    storyTab: '📚 社交绘本',
    subQuest: '🪄 2分钟任务',
    rtTabs: ['🌅 早上准备', '🎒 书包物品', '🌙 睡前准备'],
    rtItems: {
      m1: '上厕所', m2: '洗脸洗手', m3: '换衣服', m4: '吃早饭', m5: '刷牙',
      b1: '水壶', b2: '手帕纸巾', b3: '联系本', b4: '作业文具',
      n1: '整理玩具', n2: '洗澡', n3: '刷牙', n4: '上厕所',
    },
    rtDone: '⭐完成啦！',
    rtReset: '↺ 重置',
    startBtn: '▶ 开始',
    nextBtn: '下一个 ▶',
    pauseBtn: '⏸ 暂停',
    resetBtn: '↺ 重置',
    timerVisual: '⏳ 可视计时器',
    timerBreathe: '🫧 深呼吸放松',
    breathGuide: ['点击开始', '🌬️ 慢慢吸气…', '✨ 轻轻屏住…', '🍃 慢慢呼气…'],
    moods: ['生气烦躁', '难过委屈', '好累呀', '脑子乱乱的'],
    gachaTab: '🥚 扭蛋与成长',
    mamaTab: '💐 妈妈AI支持',
  },
};
