import { showToast } from './toast';
import { safeCopy } from './safeCopy';
import { analyzeBehavior } from './aiObserver';
import { VOCAB_250 } from './vocabData';
import { getMasteredCount } from './forgettingCurve';
import React, { useState } from 'react';
import { BuddyGacha } from './BuddyGacha';
import { MamaSupport } from './MamaSupport';
import { UI_DICT, type LangCode } from './i18n';

export type GameMode = 'digits' | 'panels' | 'stopgo' | 'cards';

interface StatsTabProps {
  forcedView?: 'child' | 'mama';
  lang: LangCode;
  digitBest: number;
  panelBest: number;
  sgBestLevel: number;
  cardBest: number;
  playDates: string[];
  totalPlays: number;
  stars: number;
  unlockedIds: string[];
  selectedBuddyId: string;
  selectedHat: string;
  muted: boolean;
  onSpendStars: (cost: number) => void;
  onUnlockBuddy: (id: string) => void;
  onSelectBuddy: (id: string) => void;
  onSelectHat: (hat: string) => void;
  onJumpToGame: (mode: GameMode) => void;
}

const SKILL_META: Record<GameMode, {
  names: Record<LangCode, string>;
  strengthNote: Record<LangCode, string>;
  weaknessAdvice: Record<LangCode, string>;
}> = {
  digits: {
    names: {
      ja: '🔢 数字記憶（聴覚ワーキングメモリ）',
      en: '🔢 Digit Memory (Auditory Working Memory)',
      es: '🔢 Memoria de Dígitos (Memoria Auditiva)',
      pt: '🔢 Memória de Dígitos (Memória Auditiva)',
      vi: '🔢 Ghi nhớ Số (Trí nhớ Thính giác)',
      zh: '🔢 数字记忆（听觉工作记忆）',
      ko: '🔢 숫자 기억 (청각 작업기억)',
      tl: '🔢 Memorya ng Numero (Auditory)',
      th: '🔢 จำตัวเลข (ความจำใช้งานด้านการฟัง)',
    },
    strengthNote: {
      ja: '聞いた順番やルールを頭の中でキープする力が抜群です！短い言葉の指示がとても通りやすい強みがあります。',
      en: 'Great ability to hold spoken sequences in mind! Short verbal instructions work very well.',
      es: '¡Gran capacidad para retener secuencias! Las instrucciones verbales cortas funcionan muy bien.',
      pt: 'Ótima capacidade de reter sequências! Instruções verbais curtas funcionam muito bem.',
      vi: 'Khả năng ghi nhớ trình tự rất tốt! Các hướng dẫn ngắn gọn bằng lời nói rất hiệu quả.',
      zh: '保持听觉顺序的能力非常出色！简短的口头指令非常容易理解。',
      ko: '들은 순서를 머릿속에 기억하는 힘이 뛰어납니다! 짧은 말로 전하는 지시를 잘 이해합니다.',
      tl: 'Magaling magtanda ng pagkakasunod-sunod! Madaling maintindihan ang maiikling tagubilin.',
      th: 'ความสามารถในการจำลำดับที่ได้ยินยอดเยี่ยมมาก! เข้าใจคำสั่งสั้นๆ ได้ดีมาก',
    },
    weaknessAdvice: {
      ja: '数字を声に出してリズムよく復唱しながら覚えると、記憶の容量がグンと伸びます。まずは1日1回チャレンジ！',
      en: 'Repeat numbers out loud in a rhythm to boost memory capacity. Try once today!',
      es: 'Repite los números en voz alta con ritmo para mejorar la memoria. ¡Inténtalo hoy!',
      pt: 'Repita os números em voz alta com ritmo para ampliar a memória. Tente hoje!',
      vi: 'Đọc to các con số theo nhịp điệu để tăng khả năng ghi nhớ. Hãy thử ngay hôm nay!',
      zh: '试着按节奏大声复述数字，记忆容量会明显提升。今天先练一次吧！',
      ko: '숫자를 소리 내어 리듬감 있게 따라 읽으면 기억력이 쑥쑥 자랍니다!',
      tl: 'Ulitin nang malakas ang mga numero nang may ritmo para lumakas ang memorya!',
      th: 'ลองออกเสียงตัวเลขตามจังหวะดังๆ จะช่วยให้จำได้แม่นยำขึ้นมากเลย!',
    },
  },
  panels: {
    names: {
      ja: '🟦 場所記憶（視覚・空間ワーキングメモリ）',
      en: '🟦 Grid Memory (Visual-Spatial Memory)',
      es: '🟦 Memoria Visual-Espacial (Paneles)',
      pt: '🟦 Memória Visual-Espacial (Painéis)',
      vi: '🟦 Ghi nhớ Vị trí (Trí nhớ Không gian)',
      zh: '🟦 位置记忆（视觉空间工作记忆）',
      ko: '🟦 위치 기억 (시공간 작업기억)',
      tl: '🟦 Memorya ng Lugar (Visual-Spatial)',
      th: '🟦 จำตำแหน่ง (ความจำด้านภาพและพื้นที่)',
    },
    strengthNote: {
      ja: '目で見た位置やパターンを写真のように覚えるのが得意！絵カードや図解を使うと実力を100%発揮できます。',
      en: 'Strong visual memory for locations and patterns! Visual schedules and picture cards work wonders.',
      es: '¡Gran memoria visual para ubicaciones! Las tarjetas visuales funcionan de maravilla.',
      pt: 'Forte memória visual para posições! Cartões visuais funcionam perfeitamente.',
      vi: 'Trí nhớ hình ảnh và vị trí rất tốt! Thẻ hình ảnh sẽ giúp con phát huy tối đa.',
      zh: '对位置和图形的视觉记忆很强！使用图卡和视觉提示效果极佳。',
      ko: '눈으로 본 위치와 모양을 사진처럼 잘 기억합니다! 그림카드를 활용하면 최고예요.',
      tl: 'Malakas ang visual memory sa posisyon! Napakabisa ng picture cards para sa kanya.',
      th: 'ความจำด้านภาพและตำแหน่งดีเยี่ยม! การใช้บัตรภาพจะช่วยให้เข้าใจได้ง่ายมาก',
    },
    weaknessAdvice: {
      ja: '光ったパネルを「L字型」「三角」など形や道順として頭の中でつなげて覚えるのがコツです。',
      en: 'Connect lit panels into a shape or path in your mind rather than memorizing one by one.',
      es: 'Une los paneles iluminados formando una figura o camino en tu mente.',
      pt: 'Conecte os painéis acesos formando um desenho ou caminho na mente.',
      vi: 'Hãy nối các ô sáng thành một hình dạng hoặc đường đi trong đầu để dễ nhớ hơn.',
      zh: '试着把亮起的格子在脑海里连成“L形”或路线，比单个记忆更轻松。',
      ko: '반짝인 칸들을 머릿속에서 선이나 모양으로 연결해서 기억해 보세요!',
      tl: 'Pagdugtungin ang mga umilaw na kahon bilang hugis o daan sa isip para mas madali.',
      th: 'ลองเชื่อมช่องที่สว่างเป็นรูปร่างหรือเส้นทางในใจ จะช่วยให้จำง่ายขึ้นเยอะเลย',
    },
  },
  stopgo: {
    names: {
      ja: '🚦 ブレーキ力（衝動抑制・注意制御）',
      en: '🚦 Brake Power (Impulse Control & Focus)',
      es: '🚦 Control de Impulsos (Freno y Atención)',
      pt: '🚦 Controle de Impulsos (Freio e Foco)',
      vi: '🚦 Khả năng Phanh (Kiểm soát Xung động)',
      zh: '🚦 刹车力（冲动抑制与专注控制）',
      ko: '🚦 브레이크 힘 (충동 억제・집중력)',
      tl: '🚦 Kontrol sa Sarili (Impulse Control)',
      th: '🚦 พลังเบรก (การยับยั้งชั่งใจและสมาธิ)',
    },
    strengthNote: {
      ja: '「待つ・止まる」の切り替えと集中力が光っています！ルールがある遊びや目標達成で力を発揮します。',
      en: 'Great self-control and focus! Excels when clear rules and goals are set.',
      es: '¡Excelente autocontrol y enfoque! Destaca cuando hay reglas y metas claras.',
      pt: 'Ótimo autocontrole e foco! Se destaca quando há regras e metas claras.',
      vi: 'Khả năng tự chủ và tập trung rất tốt! Phát huy mạnh khi có quy tắc rõ ràng.',
      zh: '自控力和专注力非常棒！在规则明确的任务中表现突出。',
      ko: '기다리고 멈추는 조절력과 집중력이 빛납니다! 규칙이 명확한 활동에서 큰 힘을 발휘해요.',
      tl: 'Magaling sa pagpigil at pagpokus! Mahusay kapag malinaw ang mga patakaran.',
      th: 'การควบคุมตนเองและสมาธิดีมาก! ทำได้ดีเยี่ยมเมื่อมีกติกาที่ชัดเจน',
    },
    weaknessAdvice: {
      ja: '慌ててタップせず「赤・黄色は手を膝に置く」と決めて遊ぶと、前頭前野のブレーキ力が楽しく鍛えられます。',
      en: 'Keep hands on knees on Red/Yellow signals to train prefrontal impulse control.',
      es: 'Pon las manos en las rodillas en rojo/amarillo para entrenar el autocontrol.',
      pt: 'Coloque as mãos nos joelhos no vermelho/amarelo para treinar o autocontrole.',
      vi: 'Đặt tay lên đầu gối khi gặp đèn đỏ/vàng để rèn luyện khả năng kiềm chế.',
      zh: '遇到红灯/黄灯时把手放在膝盖上不急着点，能有效锻炼前额叶自控力。',
      ko: '빨간불・노란불일 때는 손을 무릎에 두고 기다리면 조절력이 튼튼해집니다.',
      tl: 'Ilagay ang kamay sa tuhod kapag Pula/Dilaw para masanay ang pagpipigil.',
      th: 'เมื่อเจอไฟแดงหรือเหลือง ให้วางมือไว้ที่ตักเพื่อฝึกการยับยั้งชั่งใจ',
    },
  },
  cards: {
    names: {
      ja: '🃏 切り替え力（認知の柔軟性・推論）',
      en: '🃏 Flexibility (Cognitive Shifting)',
      es: '🃏 Flexibilidad Cognitiva (Cambio de Reglas)',
      pt: '🃏 Flexibilidade Cognitiva (Troca de Regras)',
      vi: '🃏 Linh hoạt Nhận thức (Chuyển đổi Quy tắc)',
      zh: '🃏 切换力（认知灵活性与推理）',
      ko: '🃏 전환력 (인지적 유연성・추론)',
      tl: '🃏 Kakayahang Magbago (Flexibility)',
      th: '🃏 ความยืดหยุ่นทางความคิด (การปรับเปลี่ยน)',
    },
    strengthNote: {
      ja: 'ルールが変わっても素早く頭を切り替えられる柔軟性があります！新しい環境や応用問題に強いタイプです。',
      en: 'Flexible thinker who adapts quickly when rules change! Great at problem-solving.',
      es: '¡Pensamiento flexible que se adapta rápido a los cambios de reglas!',
      pt: 'Pensamento flexível que se adapta rápido quando as regras mudam!',
      vi: 'Tư duy linh hoạt, thích nghi nhanh khi quy tắc thay đổi!',
      zh: '规则变化时能迅速切换思维，非常灵活！擅长解决新问题。',
      ko: '규칙이 바뀌어도 빠르게 생각을 전환하는 유연성이 뛰어납니다!',
      tl: 'Mabilis mag-adjust kapag nagbago ang patakaran! Magaling lumutas ng bagong problema.',
      th: 'ปรับเปลี่ยนความคิดได้ไวเมื่อกติกาเปลี่ยน! เก่งในการแก้ปัญหาใหม่ๆ',
    },
    weaknessAdvice: {
      ja: '上のルール表示を毎回声に出して確認してから仕分けると、予定変更への対応力がグッと高まります。',
      en: 'Read the top rule banner out loud before sorting to strengthen cognitive flexibility.',
      es: 'Lee en voz alta la regla superior antes de clasificar para mejorar la flexibilidad.',
      pt: 'Leia em voz alta a regra no topo antes de separar para ganhar flexibilidade.',
      vi: 'Đọc to quy tắc phía trên trước khi phân loại để rèn sự linh hoạt.',
      zh: '每次分类前先大声读出顶部的规则提示，能大幅提升应对变化的能力。',
      ko: '분류하기 전에 위쪽 규칙 표시를 소리 내어 확인하면 변화에 강해집니다.',
      tl: 'Basahin nang malakas ang patakaran sa itaas bago magbukod para masanay sa pagbabago.',
      th: 'ลองอ่านกติกาด้านบนออกเสียงก่อนแยกการ์ด จะช่วยให้รับมือกับการเปลี่ยนแปลงได้ดีขึ้น',
    },
  },
};

const COACH_TEXT: Record<LangCode, {
  title: string;
  empty: string;
  balanceLabel: string;
  balancedGood: string;
  balancedSkewed: string;
  strengthTitle: string;
  weaknessTitle: string;
  menuTitle: string;
  mainBtn: string;
  subBtn: string;
  mamaGuideBtn: string;
}> = {
  ja: {
    title: '🤖 本気のAI脳力バランス分析',
    empty: 'まずはどれか1つゲームを遊ぶと、AIが強み・弱点・最適な練習バランスを分析します！',
    balanceLabel: '脳力バランス度',
    balancedGood: '✨ 4つの力がバランスよく育っています！この調子で毎日少しずつ続けましょう。',
    balancedSkewed: '⚖️ 得意な力と苦手な力の差が大きめです。下の「弱点バランス訓練」を1回混ぜると全体が底上げされます！',
    strengthTitle: '🌟 今の最大の強み',
    weaknessTitle: '🎯 次に伸ばしたい弱点',
    menuTitle: '🎮 飽きずに伸びる！今日のAIおすすめメニュー',
    mainBtn: '① 弱点バランス訓練へ',
    subBtn: '② 得意を伸ばす自信UP訓練へ',
    mamaGuideBtn: '👩‍👧 この分析結果に合った「魔法の声かけ」を見る →',
  },
  en: {
    title: '🤖 Deep AI Brain Balance Analysis',
    empty: 'Play any game once to unlock AI strength, weakness, and balance analysis!',
    balanceLabel: 'Brain Balance Score',
    balancedGood: '✨ All 4 skills are growing evenly! Keep up the great daily routine.',
    balancedSkewed: '⚖️ Big gap between strengths and weak spots. Mix in 1 session of the Focus game below!',
    strengthTitle: '🌟 Top Strength',
    weaknessTitle: '🎯 Priority Focus Area',
    menuTitle: '🎮 Today’s AI Balanced Training Menu',
    mainBtn: '① Train Focus Area',
    subBtn: '② Boost Top Strength',
    mamaGuideBtn: '👩‍👧 See Parenting Tips for This Profile →',
  },
  es: {
    title: '🤖 Análisis Profundo de Equilibrio Cerebral IA',
    empty: '¡Juega una partida para desbloquear el análisis de fortalezas y áreas a mejorar!',
    balanceLabel: 'Equilibrio Cerebral',
    balancedGood: '✨ ¡Las 4 habilidades crecen de forma equilibrada! Sigue así.',
    balancedSkewed: '⚖️ Hay diferencia entre puntos fuertes y débiles. ¡Practica el juego recomendado abajo!',
    strengthTitle: '🌟 Mayor Fortaleza',
    weaknessTitle: '🎯 Área Prioritaria a Reforzar',
    menuTitle: '🎮 Menú Equilibrado de Hoy (Sin Aburrirse)',
    mainBtn: '① Entrenar Área Débil',
    subBtn: '② Reforzar Fortaleza',
    mamaGuideBtn: '👩‍👧 Ver Consejos de Crianza para este Perfil →',
  },
  pt: {
    title: '🤖 Análise Profunda de Equilíbrio Cerebral IA',
    empty: 'Jogue uma vez para liberar a análise de pontos fortes e equilíbrio!',
    balanceLabel: 'Equilíbrio Cerebral',
    balancedGood: '✨ As 4 habilidades estão crescendo em equilíbrio! Continue assim.',
    balancedSkewed: '⚖️ Há diferença entre pontos fortes e fracos. Pratique o treino recomendado abaixo!',
    strengthTitle: '🌟 Maior Ponto Forte',
    weaknessTitle: '🎯 Ponto a Desenvolver',
    menuTitle: '🎮 Menu Equilibrado de Hoje',
    mainBtn: '① Treinar Ponto Fraco',
    subBtn: '② Potencializar Ponto Forte',
    mamaGuideBtn: '👩‍👧 Ver Dicas de Apoio para este Perfil →',
  },
  vi: {
    title: '🤖 Phân tích Cân bằng Não bộ Chuyên sâu AI',
    empty: 'Hãy chơi thử 1 trò chơi để AI phân tích điểm mạnh và điểm cần rèn luyện!',
    balanceLabel: 'Độ cân bằng não bộ',
    balancedGood: '✨ Cả 4 kỹ năng đang phát triển rất đồng đều! Hãy duy trì mỗi ngày nhé.',
    balancedSkewed: '⚖️ Có sự chênh lệch giữa điểm mạnh và điểm yếu. Hãy luyện thêm bài tập ưu tiên bên dưới!',
    strengthTitle: '🌟 Điểm mạnh nổi bật nhất',
    weaknessTitle: '🎯 Điểm yếu cần ưu tiên rèn luyện',
    menuTitle: '🎮 Thực đơn luyện tập cân bằng hôm nay',
    mainBtn: '① Luyện điểm cần cải thiện',
    subBtn: '② Phát huy điểm mạnh',
    mamaGuideBtn: '👩‍👧 Xem gợi ý đồng hành cùng con theo kết quả này →',
  },
  zh: {
    title: '🤖 AI脑力平衡深度分析',
    empty: '先玩任意一款训练游戏，AI就会立即分析孩子的强项、弱点与最佳训练搭配！',
    balanceLabel: '脑力平衡指数',
    balancedGood: '✨ 四项能力发展非常均衡！请继续保持每天轻松练习的节奏。',
    balancedSkewed: '⚖️ 强项与弱项差距较明显。建议搭配练习下方的“弱点平衡训练”，全面提升！',
    strengthTitle: '🌟 当前最大强项',
    weaknessTitle: '🎯 下一步重点提升（弱点）',
    menuTitle: '🎮 趣味不枯燥！今日AI推荐平衡菜单',
    mainBtn: '① 弱点平衡训练',
    subBtn: '② 强项自信提升训练',
    mamaGuideBtn: '👩‍👧 查看针对此分析结果的“家长沟通指南” →',
  },
  ko: {
    title: '🤖 AI 두뇌 밸런스 정밀 분석',
    empty: '먼저 게임을 1번 플레이하면 AI가 강점・약점・맞춤 연습 밸런스를 분석해 드립니다!',
    balanceLabel: '두뇌 밸런스 지수',
    balancedGood: '✨ 4가지 힘이 균형 있게 자라고 있어요! 매일 조금씩 이어가 보세요.',
    balancedSkewed: '⚖️ 잘하는 힘과 약한 힘의 차이가 있습니다. 아래 추천 훈련을 1회 섞어 보세요!',
    strengthTitle: '🌟 현재 가장 큰 강점',
    weaknessTitle: '🎯 다음에 키울 약점',
    menuTitle: '🎮 질리지 않고 성장하는 오늘의 AI 추천 메뉴',
    mainBtn: '① 약점 밸런스 훈련하기',
    subBtn: '② 강점 자신감 UP 훈련하기',
    mamaGuideBtn: '👩‍👧 이 분석 결과에 맞는 「마법의 대화법」 보기 →',
  },
  tl: {
    title: '🤖 Malalim na AI Brain Balance Analysis',
    empty: 'Maglaro nang isang beses para makita ang pagsusuri ng AI sa lakas at dapat sanayin!',
    balanceLabel: 'Brain Balance Score',
    balancedGood: '✨ Pantay na lumalago ang 4 na kakayahan! Ipagpatuloy lang araw-araw.',
    balancedSkewed: '⚖️ May agwat sa lakas at kahinaan. Subukan ang Focus game sa ibaba!',
    strengthTitle: '🌟 Pinakamalakas na Kakayahan',
    weaknessTitle: '🎯 Dapat Pang Sanayin',
    menuTitle: '🎮 AI Balanced Training Menu Ngayong Araw',
    mainBtn: '① Sanayin ang Kahinaan',
    subBtn: '② Palakasin ang Lakas',
    mamaGuideBtn: '👩‍👧 Tingnan ang Payo sa Magulang para Dito →',
  },
  th: {
    title: '🤖 วิเคราะห์สมดุลสมองเชิงลึกด้วย AI',
    empty: 'ลองเล่นเกมใดก็ได้ 1 ครั้ง เพื่อให้ AI วิเคราะห์จุดแข็งและจุดที่ควรเสริม!',
    balanceLabel: 'คะแนนความสมดุลสมอง',
    balancedGood: '✨ ทักษะทั้ง 4 ด้านเติบโตอย่างสมดุล! ทำต่อไปเรื่อยๆ ทุกวันนะ',
    balancedSkewed: '⚖️ จุดแข็งและจุดอ่อนยังต่างกันอยู่ ลองฝึกเกมแนะนำด้านล่างเพื่อปรับสมดุลนะ!',
    strengthTitle: '🌟 จุดแข็งที่สุดในตอนนี้',
    weaknessTitle: '🎯 จุดที่ควรฝึกเสริมต่อไป',
    menuTitle: '🎮 เมนูฝึกสมองสมดุลแนะนำโดย AI วันนี้',
    mainBtn: '① ฝึกเสริมจุดที่ควรพัฒนา',
    subBtn: '② ต่อยอดจุดแข็งเพิ่มความมั่นใจ',
    mamaGuideBtn: '👩‍👧 ดูคำแนะนำวิธีพูดคุยกับลูกตามผลวิเคราะห์นี้ →',
  },
};

export const StatsTab: React.FC<StatsTabProps> = ({ forcedView,
  lang,
  digitBest,
  panelBest,
  sgBestLevel,
  cardBest,
  playDates,
  totalPlays,
  stars,
  unlockedIds,
  selectedBuddyId,
  selectedHat,
  muted,
  onSpendStars,
  onUnlockBuddy,
  onSelectBuddy,
  onSelectHat,
  onJumpToGame,
}) => {
  const [subView, setSubView] = useState<'child' | 'mama'>('child');
  const activeView = forcedView || subView;
  const ct = COACH_TEXT[lang] || COACH_TEXT.en;

  const skillMetrics = [
    {
      id: 'digits' as GameMode,
      label: SKILL_META.digits.names[lang],
      rawText: digitBest > 0 ? `Best ${digitBest}` : '-',
      score: Math.min(100, Math.round((digitBest / 8) * 100)),
      color: '#ec4899',
    },
    {
      id: 'panels' as GameMode,
      label: SKILL_META.panels.names[lang],
      rawText: panelBest > 0 ? `Best ${panelBest}` : '-',
      score: Math.min(100, Math.round((panelBest / 8) * 100)),
      color: '#3b82f6',
    },
    {
      id: 'stopgo' as GameMode,
      label: SKILL_META.stopgo.names[lang],
      rawText: `Lv.${sgBestLevel}`,
      score: Math.min(100, Math.round((sgBestLevel / 8) * 100)),
      color: '#f97316',
    },
    {
      id: 'cards' as GameMode,
      label: SKILL_META.cards.names[lang],
      rawText: cardBest > 0 ? `Best ${cardBest}` : '-',
      score: Math.min(100, Math.round((cardBest / 20) * 100)),
      color: '#8b5cf6',
    },
  ];

  const sortedByBest = [...skillMetrics].sort((a, b) => b.score - a.score);
  const topSkill = sortedByBest[0];
  const focusSkill = sortedByBest[sortedByBest.length - 1];
  const spread = topSkill.score - focusSkill.score;
  const balanceScore = topSkill.score === 0 ? 0 : Math.max(20, 100 - spread);

  const last7Days = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return {
      key,
      dayName: dayLabels[d.getDay()],
      done: playDates.includes(key),
      isToday: i === 6,
    };
  });

    return (
    <section>
      <div style={{ fontSize: 11, color: "#475569", background: "#f8fafc", border: "1px solid #cbd5e1", borderRadius: 8, padding: "6px 10px", marginBottom: 8 }}>※本メモは日々の取り組みの事実記録であり、医学的診断や評価を目的としたものではありません。</div>
      <div className="mode-switch">
      {(() => {
        const totalSt = getMasteredCount(VOCAB_250);
        const byLv = ([1, 2, 3, 4, 5] as const).map((lv) => {
          const pool = VOCAB_250.filter((v) => v.lv === lv);
          return { lv, ...getMasteredCount(pool), total: pool.length };
        });
        const copyReport = () => {
          const lines = [
            '【HugKids 発達・語彙トレーニング成長レポート】',
            '・250語マスター定着数: ' + totalSt.mastered + ' / 250語（学習中: ' + totalSt.learning + '語）',
            ...byLv.map((x) => '  Lv.' + x.lv + ': ' + x.mastered + '/' + x.total + '語 定着'),
            '・累計トレーニング回数: ' + totalPlays + '回',
          ];
          const aiReport = analyzeBehavior(lang).doctorSummary;
          void safeCopy([...lines, '', aiReport].join('\n'));
          showToast('先生に見せる成長レポートをコピーしました！');
        };
        return (
          <div style={{ background: '#ffffff', borderRadius: '18px', padding: '14px', marginBottom: '12px', border: '2px solid #818cf8', boxShadow: '0 3px 10px rgba(0,0,0,0.06)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <strong style={{ fontSize: '0.95rem', color: '#312e81' }}>🏆 忘却曲線 250語マスター進捗</strong>
              <span style={{ fontWeight: 900, color: '#4f46e5', fontSize: '0.95rem' }}>{totalSt.mastered} / 250語</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '4px', marginBottom: '10px', textAlign: 'center', fontSize: '0.72rem' }}>
              {byLv.map((b) => (
                <div key={b.lv} style={{ background: '#eef2ff', borderRadius: '8px', padding: '5px 2px' }}>
                  <div style={{ fontWeight: 800, color: '#4338ca' }}>Lv.{b.lv}</div>
                  <div style={{ fontWeight: 900, color: '#1e1b4b' }}>{b.mastered}/{b.total}</div>
                </div>
              ))}
            </div>
            <button onClick={copyReport} style={{ width: '100%', padding: '8px', borderRadius: '10px', border: 'none', background: '#4f46e5', color: '#fff', fontWeight: 800, fontSize: '0.82rem', cursor: 'pointer' }}>
              📋 家庭での取り組みメモ（非医療・相談用サマリー）をコピー
            </button>
          </div>
        );
      })()}
        {!forcedView && (
          <>
            <button
              className={activeView === 'child' ? 'mode-btn active-mode' : 'mode-btn'}
              onClick={() => setSubView('child')}
            >
              {UI_DICT[lang].gachaTab}
            </button>
            <button
              className={activeView === 'mama' ? 'mode-btn active-mama-sub' : 'mode-btn'}
              onClick={() => setSubView('mama')}
            >
              {UI_DICT[lang].mamaTab}
            </button>
          </>
        )}
      </div>

      {activeView === 'mama' ? (
        <MamaSupport
          lang={lang}
          digitBest={digitBest}
          panelBest={panelBest}
          sgBestLevel={sgBestLevel}
          cardBest={cardBest}
          totalPlays={totalPlays}
        />
      ) : (
        <>
          <BuddyGacha
            stars={stars}
            unlockedIds={unlockedIds}
            selectedBuddyId={selectedBuddyId}
            selectedHat={selectedHat}
            muted={muted}
            onSpendStars={onSpendStars}
            onUnlockBuddy={onUnlockBuddy}
            onSelectBuddy={onSelectBuddy}
            onSelectHat={onSelectHat}
          />

          <div className="week-card" style={{ marginTop: 16 }}>
            <div className="week-header">
              <span>📅 まいにち スタンプ</span>
              <span className="play-count-badge">ごうけい: {totalPlays}かい</span>
            </div>
            <div className="week-days">
              {last7Days.map((d) => (
                <div key={d.key} className={d.isToday ? 'day-col today-col' : 'day-col'}>
                  <span className="day-name">{d.dayName}</span>
                  <span className="day-stamp">{d.done ? '🌟' : '・'}</span>
                </div>
              ))}
            </div>
          </div>

          <h3 className="section-heading">📈 {lang === 'ja' ? 'のうの バランス（とくいな あそび）' : 'Brain Balance'}</h3>
          <div className="skill-list">
            {skillMetrics.map((sk) => (
              <div key={sk.id} className="skill-row">
                <div className="skill-top">
                  <span>{sk.label}</span>
                  <span className="skill-val">{sk.rawText} ({sk.score}%)</span>
                </div>
                <div className="skill-bar-bg">
                  <div
                    className="skill-bar-fill"
                    style={{ width: `${Math.max(6, sk.score)}%`, backgroundColor: sk.color }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="ai-coach-box">
            <div className="ai-badge">{ct.title}</div>
            {topSkill.score === 0 ? (
              <p className="ai-text">{ct.empty}</p>
            ) : (
              <>
                <div style={{
                  padding: '8px 10px',
                  borderRadius: 10,
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  marginBottom: 10,
                  fontSize: 13,
                }}>
                  <strong>⚖️ {ct.balanceLabel}: {balanceScore} / 100</strong>
                  <p style={{ margin: '4px 0 0', color: '#475569' }}>
                    {spread <= 25 ? ct.balancedGood : ct.balancedSkewed}
                  </p>
                </div>

                <div style={{ marginBottom: 10 }}>
                  <p className="ai-text" style={{ marginBottom: 2 }}>
                    <strong>{ct.strengthTitle}:</strong> {topSkill.label} ({topSkill.rawText})
                  </p>
                  <p className="ai-tip" style={{ marginTop: 2 }}>
                    {SKILL_META[topSkill.id].strengthNote[lang]}
                  </p>
                </div>

                <div style={{ marginBottom: 12 }}>
                  <p className="ai-text" style={{ marginBottom: 2 }}>
                    <strong>{ct.weaknessTitle}:</strong> {focusSkill.label} ({focusSkill.rawText})
                  </p>
                  <p className="ai-tip" style={{ marginTop: 2 }}>
                    💡 {SKILL_META[focusSkill.id].weaknessAdvice[lang]}
                  </p>
                </div>

                <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 6 }}>
                  {ct.menuTitle}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <button
                    className="bouncy-btn btn-indigo full-btn"
                    onClick={() => onJumpToGame(focusSkill.id)}
                  >
                    {ct.mainBtn}：{focusSkill.label}
                  </button>
                  {topSkill.id !== focusSkill.id && (
                    <button
                      className="bouncy-btn full-btn"
                      style={{ background: '#10b981', color: '#fff' }}
                      onClick={() => onJumpToGame(topSkill.id)}
                    >
                      {ct.subBtn}：{topSkill.label}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setSubView('mama')}
                    style={{
                      marginTop: 4,
                      padding: '8px',
                      borderRadius: 10,
                      border: '1px dashed #ec4899',
                      background: '#fdf2f8',
                      color: '#be185d',
                      fontWeight: 700,
                      fontSize: 12,
                      cursor: 'pointer',
                    }}
                  >
                    {ct.mamaGuideBtn}
                  </button>
                </div>
              </>
            )}
          </div>
        </>
      )}
    </section>
  );
};