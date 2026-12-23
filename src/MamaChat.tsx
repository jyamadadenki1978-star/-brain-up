import { safeCopy } from './safeCopy';
import React, { useState, useRef } from 'react';
import { detectTopic, getOfflineCounselorReply, type Topic } from './mamaBrain';
import { REGIONS, type LangCode, type RegionCode } from './i18n';

interface MamaChatProps {
  lang: LangCode;
}

interface ChatMsg {
  id: string;
  sender: 'mama' | 'ai';
  text: string;
}

const WELCOME_MSG: Record<LangCode, string> = {
  ja: 'こんにちは。毎日お子さんと向き合っていて、本当にお疲れさまです。ここは誰にも責められない安心の場所です。気になることを何でもお話しくださいね。',
  en: 'Hello. You are doing an amazing job supporting your child every day. This is a safe, judgment-free space. Share whatever is on your mind.',
  es: 'Hola. Estás haciendo un trabajo increíble apoyando a tu hijo cada día. Este es un espacio seguro sin juicios. Cuéntame lo que te preocupa.',
  pt: 'Olá. Você está fazendo um trabalho incrível apoiando seu filho todos os dias. Este es um espaço seguro e sem julgamentos. Conte o que está sentindo.',
  vi: 'Xin chào. Bạn đang làm rất tốt việc đồng hành cùng con mỗi ngày. Đây là không gian an toàn, không phán xét. Hãy chia sẻ bất cứ điều gì bạn đang lo lắng.',
  zh: '你好。每天陪伴和照顾孩子真的辛苦了。这里是完全安全、没有指责的倾诉空间，有什么烦恼都可以随时告诉我。',
  ko: '안녕하세요. 매일 아이와 함께하며 정말 고생이 많으세요. 이곳은 누구도 탓하지 않는 안전한 공간입니다. 고민을 편하게 이야기해 주세요.',
  tl: 'Kumusta. Napakagaling ng ginagawa mo para sa iyong anak araw-araw. Ligtas na espasyo ito—ibahagi ang anumang nasa isip mo.',
  th: 'สวัสดีค่ะ เหนื่อยหน่อยนะคะที่ดูแลลูกทุกวัน ที่นี่คือพื้นที่ปลอดภัยที่ไม่มีใครตัดสินคุณ เล่าเรื่องที่กังวลใจได้เลยค่ะ',
};

const QUICK_WORRIES: Record<LangCode, { topic: Topic; q: string }[]> = {
  ja: [
    { topic: 'panic', q: 'かんしゃく・パニックが激しい時の対応は？' },
    { topic: 'school', q: '園や学校に行き渋る・集団が苦手' },
    { topic: 'friend', q: '友達とのトラブルやコミュニケーションが心配' },
    { topic: 'anger', q: 'つい怒りすぎて自己嫌悪になってしまう' },
    { topic: 'work_leave', q: '🏢 職場の理解がない・仕事とケアの両立がつらい' },
    { topic: 'paperwork', q: '📋 受給者証や療育の手続き・見学が大変すぎる' },
    { topic: 'isolation', q: '👀 外出先での視線や周囲の無理解・孤立がつらい' },
    { topic: 'sensory_burnout', q: '😴 眠れない・大きな声や音に神経が限界' },
    { topic: 'diagnosis_shock', q: '🩺 検査や診断の話を聞いてショックを受けている' },
    { topic: 'gifted_2e', q: '🌟 知的好奇心が高いのに学校や友達と合わない（ギフテッド・2E）' },
  ],
  en: [
    { topic: 'panic', q: 'How to handle intense meltdowns?' },
    { topic: 'school', q: 'Refusing school or struggling in groups' },
    { topic: 'friend', q: 'Worried about friendships & communication' },
    { topic: 'anger', q: 'I lose my temper and feel guilty afterwards' },
    { topic: 'work_leave', q: '🏢 Workplace lacks understanding & care balance' },
    { topic: 'paperwork', q: '📋 Exhausted by paperwork & waiting lists' },
    { topic: 'isolation', q: '👀 Public stares & feeling isolated alone' },
    { topic: 'sensory_burnout', q: '😴 Sleep deprivation & sensory overload' },
    { topic: 'diagnosis_shock', q: '🩺 Feeling shocked after an evaluation' },
    { topic: 'gifted_2e', q: '🌟 High curiosity but struggling in school (Gifted / 2E)' },
  ],
  es: [
    { topic: 'panic', q: '¿Cómo manejar las crisis o rabietas intensas?' },
    { topic: 'school', q: 'No quiere ir a la escuela o le cuesta el grupo' },
    { topic: 'friend', q: 'Preocupación por amigos y comunicación' },
    { topic: 'anger', q: 'Me enojo demasiado y luego me siento culpable' },
    { topic: 'work_leave', q: '🏢 Falta de comprensión en el trabajo' },
    { topic: 'paperwork', q: '📋 Agotada por trámites y listas de espera' },
    { topic: 'isolation', q: '👀 Miradas en la calle y soledad' },
    { topic: 'sensory_burnout', q: '😴 Falta de sueño y agotamiento sensorial' },
    { topic: 'diagnosis_shock', q: '🩺 Impactada tras una evaluación o diagnóstico' },
  ],
  pt: [
    { topic: 'panic', q: 'Como lidar com crises e birras intensas?' },
    { topic: 'school', q: 'Recusa escolar ou dificuldade em grupo' },
    { topic: 'friend', q: 'Preocupação com amizades e comunicação' },
    { topic: 'anger', q: 'Acabo gritando e me sinto culpada depois' },
    { topic: 'work_leave', q: '🏢 Falta de apoio no trabalho e rotina' },
    { topic: 'paperwork', q: '📋 Cansada da burocracia e filas de espera' },
    { topic: 'isolation', q: '👀 Olhares na rua e sentimento de solidão' },
    { topic: 'sensory_burnout', q: '😴 Falta de sono e sobrecarga sensorial' },
    { topic: 'diagnosis_shock', q: '🩺 Em choque após avaliação ou diagnóstico' },
  ],
  vi: [
    { topic: 'panic', q: 'Làm sao khi con ăn vạ, khủng hoảng cảm xúc?' },
    { topic: 'school', q: 'Con sợ đi học hoặc khó hòa nhập nhóm' },
    { topic: 'friend', q: 'Lo lắng về giao tiếp và bạn bè của con' },
    { topic: 'anger', q: 'Tôi hay nóng giận rồi lại tự trách mình' },
    { topic: 'work_leave', q: '🏢 Nơi làm việc thiếu thấu hiểu, khó cân bằng' },
    { topic: 'paperwork', q: '📋 Mệt mỏi vì thủ tục giấy tờ và chờ đợi' },
    { topic: 'isolation', q: '👀 Ánh nhìn bên ngoài và cảm giác cô độc' },
    { topic: 'sensory_burnout', q: '😴 Thiếu ngủ và kiệt sức vì tiếng ồn' },
    { topic: 'diagnosis_shock', q: '🩺 Bàng hoàng sau khi nghe kết quả đánh giá' },
  ],
  zh: [
    { topic: 'panic', q: '孩子情绪崩溃、发脾气时该怎么办？' },
    { topic: 'school', q: '孩子抗拒上学或不适应集体生活' },
    { topic: 'friend', q: '担心孩子的社交和沟通能力' },
    { topic: 'anger', q: '总是忍不住发火，事后又很自责' },
    { topic: 'work_leave', q: '🏢 单位不理解，工作与照顾孩子难以兼顾' },
    { topic: 'paperwork', q: '📋 申请补贴、康复手续和排队太消耗精力' },
    { topic: 'isolation', q: '👀 外出时旁人的目光和孤独感让人窒息' },
    { topic: 'sensory_burnout', q: '😴 长期缺觉，对哭闹和声音感到神经崩溃' },
    { topic: 'diagnosis_shock', q: '🩺 听到评估或诊断结果后感到震惊难过' },
  ],
  ko: [
    { topic: 'panic', q: '떼쓰기・패닉이 심할 때는 어떻게 대처하나요?' },
    { topic: 'school', q: '유치원・학교 가기를 힘들어하고 집단생활이 어려워요' },
    { topic: 'friend', q: '친구 관계나 의사소통이 걱정돼요' },
    { topic: 'anger', q: '자꾸 화를 내고 나서 자책하게 돼요' },
    { topic: 'work_leave', q: '🏢 직장의 이해 부족・일과 돌봄 병행이 힘들어요' },
    { topic: 'paperwork', q: '📋 바우처・복지 신청 서류와 대기가 너무 지쳐요' },
    { topic: 'isolation', q: '👀 외출 시 주변 시선과 사회적 고립감이 힘들어요' },
    { topic: 'sensory_burnout', q: '😴 수면 부족과 큰 소리에 신경이 한계예요' },
    { topic: 'diagnosis_shock', q: '🩺 검사나 진단 이야기를 듣고 충격을 받았어요' },
  ],
  tl: [
    { topic: 'panic', q: 'Paano pakalmahin ang matinding tantrum o meltdown?' },
    { topic: 'school', q: 'Ayaw pumasok sa eskwela o hirap sa grupo' },
    { topic: 'friend', q: 'Nag-aalala sa pakikipagkaibigan at komunikasyon' },
    { topic: 'anger', q: 'Nagalit ako nang sobra at nakokonsensya ako' },
    { topic: 'work_leave', q: '🏢 Walang pang-unawa sa trabaho at hirap magbalanse' },
    { topic: 'paperwork', q: '📋 Nakakapagod ang mga papeles at paghihintay' },
    { topic: 'isolation', q: '👀 Mapanghusgang tingin sa labas at pag-iisa' },
    { topic: 'sensory_burnout', q: '😴 Kulang sa tulog at pagod sa ingay' },
    { topic: 'diagnosis_shock', q: '🩺 Nabigla matapos ang evaluation o diagnosis' },
  ],
  th: [
    { topic: 'panic', q: 'รับมืออย่างไรเมื่อลูกร้องไห้อาละวาดหนัก?' },
    { topic: 'school', q: 'ลูกไม่อยากไปโรงเรียนหรือเข้ากลุ่มเพื่อนยาก' },
    { topic: 'friend', q: 'กังวลเรื่องการสื่อสารและการเข้าสังคมของลูก' },
    { topic: 'anger', q: 'เผลอดุลูกแรงเกินไปแล้วรู้สึกผิดมาก' },
    { topic: 'work_leave', q: '🏢 ที่ทำงานไม่เข้าใจ ประคองงานกับลูกไม่ไหว' },
    { topic: 'paperwork', q: '📋 เหนื่อยกับเอกสารสิทธิ์และการรอคิวฝึกพัฒนาการ' },
    { topic: 'isolation', q: '👀 สายตาคนรอบข้างเวลาพาลูกออกนอกบ้านและความโดดเดี่ยว' },
    { topic: 'sensory_burnout', q: '😴 นอนไม่พอและประสาทล้าจากเสียงดังต่อเนื่อง' },
    { topic: 'diagnosis_shock', q: '🩺 รู้สึกตกใจและทำใจไม่ได้หลังฟังผลประเมิน' },
  ],
};

const EMPATHY_CARDS: Record<LangCode, { id: string; text: string; baseCount: number }[]> = {
  ja: [
    { id: 'e1', text: '今日も朝ごはんを食べさせただけで100点満点！', baseCount: 128 },
    { id: 'e2', text: '周りの目より、目の前のわが子の笑顔が一番大事。', baseCount: 94 },
    { id: 'e3', text: '怒りすぎた夜も、寝顔を見て「大好き」と思えたら大丈夫。', baseCount: 156 },
  ],
  en: [
    { id: 'e1', text: 'Getting through today already makes you a 10/10 parent!', baseCount: 128 },
    { id: 'e2', text: 'Your child’s smile matters more than strangers’ stares.', baseCount: 94 },
    { id: 'e3', text: 'Even after a hard day, your love is their safest home.', baseCount: 156 },
  ],
  es: [
    { id: 'e1', text: '¡Haber superado el día de hoy ya te hace una mamá 10/10!', baseCount: 128 },
    { id: 'e2', text: 'La sonrisa de tu hijo importa más que las miradas ajenas.', baseCount: 94 },
    { id: 'e3', text: 'Incluso tras un día difícil, tu amor es su hogar más seguro.', baseCount: 156 },
  ],
  pt: [
    { id: 'e1', text: 'Ter vencido o dia de hoje já faz de você uma mãe nota 10!', baseCount: 128 },
    { id: 'e2', text: 'O sorriso do seu filho importa mais que os olhares alheios.', baseCount: 94 },
    { id: 'e3', text: 'Mesmo após um dia difícil, seu amor é o porto seguro dele.', baseCount: 156 },
  ],
  vi: [
    { id: 'e1', text: 'Hôm nay bạn đã cố gắng hết sức rồi, bạn là người mẹ tuyệt vời!', baseCount: 128 },
    { id: 'e2', text: 'Nụ cười của con quan trọng hơn mọi ánh nhìn xung quanh.', baseCount: 94 },
    { id: 'e3', text: 'Dù có lúc mệt mỏi, tình yêu của bạn vẫn là nơi bình yên nhất của con.', baseCount: 156 },
  ],
  zh: [
    { id: 'e1', text: '今天能顺利度过就已经是100分的满分父母了！', baseCount: 128 },
    { id: 'e2', text: '比起旁人的眼光，眼前孩子的笑容才是最重要的。', baseCount: 94 },
    { id: 'e3', text: '就算白天发过脾气，晚上抱着睡着的宝贝说声爱你就好。', baseCount: 156 },
  ],
  ko: [
    { id: 'e1', text: '오늘 아침밥 먹인 것만으로도 이미 100점 만점이에요!', baseCount: 128 },
    { id: 'e2', text: '남들의 시선보다 눈앞의 우리 아이 웃음이 가장 소중해요.', baseCount: 94 },
    { id: 'e3', text: '화낸 날 밤에도 자는 얼굴을 보며 사랑한다고 말해주면 괜찮아요.', baseCount: 156 },
  ],
  tl: [
    { id: 'e1', text: 'Ang makaraos sa araw na ito ay 10/10 na para sa isang magulang!', baseCount: 128 },
    { id: 'e2', text: 'Mas mahalaga ang ngiti ng anak mo kaysa tingin ng ibang tao.', baseCount: 94 },
    { id: 'e3', text: 'Kahit pagod ka, ang pagmamahal mo ang pinakaligtas niyang tahanan.', baseCount: 156 },
  ],
  th: [
    { id: 'e1', text: 'แค่พาลูกผ่านวันนี้ไปได้ คุณก็เป็นคุณพ่อคุณแม่ 100 คะแนนเต็มแล้ว!', baseCount: 128 },
    { id: 'e2', text: 'รอยยิ้มของลูกสำคัญกว่าสายตาของคนรอบข้างเสมอ', baseCount: 94 },
    { id: 'e3', text: 'แม้บางวันจะเผลอดุไป แต่ความรักของคุณคือบ้านที่ปลอดภัยที่สุดของลูก', baseCount: 156 },
  ],
};

const LOCAL_UI: Record<LangCode, {
  cityLabel: string;
  cityPlaceholder: string;
  publicBtn: string;
  mapBtn: string;
  groupBtn: string;
  cardTitle: string;
  cardDesc: string;
  copyBtn: string;
  copiedMsg: string;
  sendLabel: string;
  inputPlaceholder: string;
}> = {
  ja: {
    cityLabel: '🏙️ 都道府県・州・都市名（例: 岐阜県, California, São Paulo）',
    cityPlaceholder: '例: 岐阜県 / California / Madrid...',
    publicBtn: '🏛️ 公的発達相談窓口を検索',
    mapBtn: '🏥 近くの小児発達クリニック(地図)',
    groupBtn: '🤝 地域の親の会・支援団体',
    cardTitle: '📋 窓口で見せる「相談メモ」（母国語＋英語併記）',
    cardDesc: '海外や言葉が不安な窓口でも、この画面を見せるだけで伝わります。',
    copyBtn: '📋 メモをコピー',
    copiedMsg: 'コピーしました！',
    sendLabel: '相談する',
    inputPlaceholder: '悩みや今の気持ちを書いてください...',
  },
  en: {
    cityLabel: '🏙️ State / Prefecture / City (e.g. California, Gifu, London)',
    cityPlaceholder: 'e.g. California, Tokyo, São Paulo...',
    publicBtn: '🏛️ Search Public Support Center',
    mapBtn: '🏥 Nearby Pediatric Clinic (Map)',
    groupBtn: '🤝 Local Parent Support Groups',
    cardTitle: '📋 Consultation Card for Local Staff',
    cardDesc: 'Show this screen at a local clinic or school if you feel nervous.',
    copyBtn: '📋 Copy Note',
    copiedMsg: 'Copied!',
    sendLabel: 'Send',
    inputPlaceholder: 'Type your worry or question here...',
  },
  es: {
    cityLabel: '🏙️ Estado / Provincia / Ciudad (ej. Madrid, California, Gifu)',
    cityPlaceholder: 'ej. Madrid, California, Ciudad de México...',
    publicBtn: '🏛️ Buscar Centro Público de Apoyo',
    mapBtn: '🏥 Clínica Pediátrica Cercana (Mapa)',
    groupBtn: '🤝 Grupos Locales de Familias',
    cardTitle: '📋 Tarjeta de Consulta (Español + Inglés)',
    cardDesc: 'Muestra esta pantalla en el centro de salud o escuela.',
    copyBtn: '📋 Copiar Nota',
    copiedMsg: '¡Copiado!',
    sendLabel: 'Enviar',
    inputPlaceholder: 'Escribe tu consulta aquí...',
  },
  pt: {
    cityLabel: '🏙️ Estado / Província / Cidade (ex. São Paulo, Gifu, Lisboa)',
    cityPlaceholder: 'ex. São Paulo, Lisboa, Gifu...',
    publicBtn: '🏛️ Buscar Centro Público de Apoio',
    mapBtn: '🏥 Clínica Infantil Próxima (Mapa)',
    groupBtn: '🤝 Grupos Locais de Pais',
    cardTitle: '📋 Cartão de Consulta (Português + Inglês)',
    cardDesc: 'Mostre esta tela no posto de saúde ou escola.',
    copyBtn: '📋 Copiar Nota',
    copiedMsg: 'Copiado!',
    sendLabel: 'Enviar',
    inputPlaceholder: 'Escreva sua dúvida aqui...',
  },
  vi: {
    cityLabel: '🏙️ Tỉnh / Bang / Thành phố (VD: Hà Nội, Gifu, California)',
    cityPlaceholder: 'VD: Hà Nội, TP.HCM, Tokyo...',
    publicBtn: '🏛️ Tìm Trung tâm Hỗ trợ Công lập',
    mapBtn: '🏥 Phòng khám Nhi gần đây (Bản đồ)',
    groupBtn: '🤝 Hội phụ huynh tại địa phương',
    cardTitle: '📋 Phiếu trao đổi tại cơ sở hỗ trợ (Việt + Anh)',
    cardDesc: 'Đưa màn hình này cho nhân viên y tế hoặc giáo viên nếu bạn ngại giao tiếp.',
    copyBtn: '📋 Sao chép',
    copiedMsg: 'Đã sao chép!',
    sendLabel: 'Gửi',
    inputPlaceholder: 'Nhập điều bạn đang lo lắng...',
  },
  zh: {
    cityLabel: '🏙️ 省 / 州 / 城市名称（例：上海、岐阜县、California）',
    cityPlaceholder: '例：上海 / 东京 / California...',
    publicBtn: '🏛️ 搜索当地官方发育支持机构',
    mapBtn: '🏥 附近儿童发育门诊（地图）',
    groupBtn: '🤝 当地家长互助组织',
    cardTitle: '📋 窗口沟通卡片（中文 + 英文对照）',
    cardDesc: '在海外或语言不通的机构咨询时，直接出示此画面即可。',
    copyBtn: '📋 复制卡片内容',
    copiedMsg: '已复制！',
    sendLabel: '发送',
    inputPlaceholder: '请输入您的烦恼或想咨询的问题...',
  },
  ko: {
    cityLabel: '🏙️ 시/도・주・도시 이름 (예: 서울, 기후현, California)',
    cityPlaceholder: '예: 서울 / 岐阜県 / California...',
    publicBtn: '🏛️ 공공 발달지원센터 검색',
    mapBtn: '🏥 가까운 소아발달클리닉 (지도)',
    groupBtn: '🤝 지역 부모 모임・지원단체',
    cardTitle: '📋 창구 제시용 상담 메모 (한국어+영어)',
    cardDesc: '해외나 말이 통하지 않는 기관에서 이 화면을 보여주세요.',
    copyBtn: '📋 메모 복사',
    copiedMsg: '복사되었습니다!',
    sendLabel: '상담하기',
    inputPlaceholder: '고민이나 지금 마음을 적어주세요...',
  },
  tl: {
    cityLabel: '🏙️ Probinsya / Estado / Lungsod (hal. Manila, Gifu, California)',
    cityPlaceholder: 'hal. Manila, Gifu, California...',
    publicBtn: '🏛️ Maghanap ng Public Support Center',
    mapBtn: '🏥 Malapit na Pediatric Clinic (Mapa)',
    groupBtn: '🤝 Lokal na Grupo ng mga Magulang',
    cardTitle: '📋 Consultation Card (Tagalog + English)',
    cardDesc: 'Ipakita ang screen na ito sa clinic o eskwelahan.',
    copyBtn: '📋 Kopyahin',
    copiedMsg: 'Nakopya na!',
    sendLabel: 'Ipadala',
    inputPlaceholder: 'Isulat ang iyong tanong o nararamdaman...',
  },
  th: {
    cityLabel: '🏙️ จังหวัด / รัฐ / เมือง (เช่น กรุงเทพ, กิฟุ, California)',
    cityPlaceholder: 'เช่น กรุงเทพ / 岐阜県 / California...',
    publicBtn: '🏛️ ค้นหาศูนย์ช่วยเหลือเด็กภาครัฐ',
    mapBtn: '🏥 คลินิกพัฒนาการเด็กใกล้ฉัน (แผนที่)',
    groupBtn: '🤝 กลุ่มผู้ปกครองในพื้นที่',
    cardTitle: '📋 บัตรสื่อสารสำหรับยื่นที่โรงพยาบาล/โรงเรียน',
    cardDesc: 'ยื่นหน้าจอนี้ให้เจ้าหน้าที่ดูได้ทันทีหากกังวลเรื่องภาษา',
    copyBtn: '📋 คัดลอกข้อความ',
    copiedMsg: 'คัดลอกแล้ว!',
    sendLabel: 'ส่งข้อความ',
    inputPlaceholder: 'พิมพ์เรื่องที่กังวลใจได้ที่นี่...',
  },
};

export const MamaChat: React.FC<MamaChatProps> = ({ lang }) => {
  const [region, setRegion] = useState<RegionCode>(() => (localStorage.getItem('br_region') as RegionCode) || 'JP');
  const [localCity, setLocalCity] = useState<string>(() => localStorage.getItem('br_local_city') || '');
  const [showCard, setShowCard] = useState(false);
  const [copied, setCopied] = useState(false);
  const [aiPromptCopied, setAiPromptCopied] = useState(false);

  const [messages, setMessages] = useState<ChatMsg[]>([
    { id: 'init', sender: 'ai', text: WELCOME_MSG[lang] },
  ]);
  React.useEffect(() => {
    setMessages((prev) =>
      prev.map((m) => (m.id === 'init' ? { ...m, text: WELCOME_MSG[lang] } : m))
    );
  }, [lang]);
  const [inputText, setInputText] = useState('');
  const lastTopicRef = useRef<Topic>('general');
  const chatScrollRef = useRef<HTMLDivElement | null>(null);
  const topicTurnRef = useRef<Record<string, number>>({});

  const [likedIds, setLikedIds] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem('mama_liked_ids') || '[]'); } catch { return []; }
  });

  const t = LOCAL_UI[lang] || LOCAL_UI.en;

  const handleRegionChange = (r: RegionCode) => {
    setRegion(r);
    localStorage.setItem('br_region', r);
  };

  const handleCityChange = (val: string) => {
    setLocalCity(val);
    localStorage.setItem('br_local_city', val);
  };

  const buildSearchUrl = (kind: 'public' | 'map' | 'group') => {
    const area = localCity.trim() || REGIONS.find((r) => r.code === region)?.label.en || '';
    if (kind === 'map') {
      const q = encodeURIComponent(`${area} pediatric developmental clinic child support`);
      return 'https://www.google.com/search?q=' + q;
    }
    if (kind === 'public') {
      const kw = region === 'JP'
        ? `${area} 発達障害者支援センター 児童発達支援 相談窓口`
        : `${area} child development support center autism ADHD public services`;
      return 'https://www.google.com/search?q=' + encodeURIComponent(kw);
    }
    const kwGroup = region === 'JP'
      ? `${area} 発達障害 親の会 ペアレントトレーニング`
      : `${area} autism ADHD parent support group community`;
    return 'https://www.google.com/search?q=' + encodeURIComponent(kwGroup);
  };

  const memoText = `[Child Support Consultation Note / 相談メモ]
Area / 地域: ${localCity || region}
- My child has neurodevelopmental traits (attention / sensory / communication differences).
- We are looking for public developmental consultation, speech/occupational therapy, or school accommodations.
- Please speak slowly or use simple words/written notes if possible.`;

  const copyMemo = () => {
    void safeCopy(memoText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const copyAiPrompt = () => {
    const lastUserMsg = [...messages].reverse().find((m) => m.sender === 'mama')?.text || '';
    const worry = inputText.trim() || lastUserMsg || (lang === 'ja' ? '子どもの発達特性や日々の関わり方について悩んでいます' : 'I need practical parenting support for my neurodivergent child');
    const area = localCity.trim() || region;
    const promptText = lang === 'ja'
      ? `あなたは発達特性（ASD/ADHD/DCD等）のある子どもと保護者に寄り添う経験豊富な児童精神科医・相談支援専門員です。親御さんを絶対に責めず、温かい言葉で以下の相談に答えてください。\n\n【居住地域】${area}\n【今の悩み】${worry}\n\n以下の4点を分かりやすく教えてください：\n1. まず親御さんの気持ちへの共感と安心メッセージ\n2. 脳や発達の仕組みから見た理由（なぜ起きるのか）\n3. 明日から無理なく試せる3つの現実的な解決策・公的制度の活用法\n4. 園・学校・職場・家族にそのまま送れる丁寧な連絡文テンプレート`
      : `You are a compassionate developmental pediatrician and family care specialist supporting parents of neurodivergent children (ASD/ADHD/DCD). Never blame the parent. Respond warmly to:\n\n[Area] ${area}\n[Worry] ${worry}\n\nPlease provide:\n1. Warm validation and reassurance\n2. Brain/developmental explanation\n3. 3 practical steps & local public support ideas\n4. A polite message template to share with school, workplace, or family.`;
    void safeCopy(promptText);
    setAiPromptCopied(true);
    setTimeout(() => setAiPromptCopied(false), 3500);
  };

  const sendMessage = (question: string, presetTopic?: Topic) => {
    if (!question.trim()) return;
    const topic = presetTopic || detectTopic(question, lastTopicRef.current);
    const turnCount = topicTurnRef.current[topic] || 0;
    const baseReply = getOfflineCounselorReply(question.trim(), topic, turnCount, lang, region);
    const cityNote = localCity.trim()
      ? (lang === 'ja'
          ? `\n\n📍 [${localCity.trim()}] の窓口を探す場合は、上の「公的発達相談窓口を検索」ボタンから直接アクセスできます。`
          : `\n\n📍 [${localCity.trim()}] — Tap "${t.publicBtn}" above to search local support centers.`)
      : '';

    lastTopicRef.current = topic;
    topicTurnRef.current[topic] = turnCount + 1;

    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'mama', text: question.trim() },
      { id: `a-${Date.now() + 1}`, sender: 'ai', text: baseReply + cityNote },
    ]);
    setInputText('');
    setTimeout(() => {
      const box = chatScrollRef.current;
      if (!box) return;
      const children = box.children;
      // 後ろから2番目（新しく追加された質問の題名吹き出し）を先頭に合わせてスクロール
      const questionEl = (children.length >= 2 ? children[children.length - 2] : box.lastElementChild) as HTMLElement | null;
      if (questionEl) {
        box.scrollTo({ top: Math.max(0, questionEl.offsetTop - box.offsetTop - 8), behavior: 'smooth' });
      }
    }, 120);
  };

  const toggleEmpathy = (id: string) => {
    const next = likedIds.includes(id) ? likedIds.filter((x) => x !== id) : [...likedIds, id];
    setLikedIds(next);
    localStorage.setItem('mama_liked_ids', JSON.stringify(next));
  };

  return (
    <div className="mama-chat-wrap">
      <div className="region-box">
        <span className="region-title">📍 Region / 居住地域:</span>
        <div className="region-grid">
          {REGIONS.map((r) => (
            <button
              key={r.code}
              className={region === r.code ? 'region-btn active-region' : 'region-btn'}
              onClick={() => handleRegionChange(r.code)}
            >
              {r.label[lang]}
            </button>
          ))}
        </div>

        <div style={{ marginTop: 10 }}>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 4 }}>
            {t.cityLabel}
          </label>
          <input
            type="text"
            value={localCity}
            onChange={(e) => handleCityChange(e.target.value)}
            placeholder={t.cityPlaceholder}
            style={{
              width: '100%',
              padding: '8px 10px',
              borderRadius: 10,
              border: '1px solid #cbd5e1',
              fontSize: 14,
              boxSizing: 'border-box',
            }}
          />
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
            <a
              href={buildSearchUrl('public')}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: '6px 10px',
                borderRadius: 999,
                background: '#0ea5e9',
                color: '#fff',
                fontSize: 12,
                fontWeight: 700,
                textDecoration: 'none',
              }}
            >
              {t.publicBtn}
            </a>
            <a
              href={buildSearchUrl('map')}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: '6px 10px',
                borderRadius: 999,
                background: '#10b981',
                color: '#fff',
                fontSize: 12,
                fontWeight: 700,
                textDecoration: 'none',
              }}
            >
              {t.mapBtn}
            </a>
            <a
              href={buildSearchUrl('group')}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: '6px 10px',
                borderRadius: 999,
                background: '#8b5cf6',
                color: '#fff',
                fontSize: 12,
                fontWeight: 700,
                textDecoration: 'none',
              }}
            >
              {t.groupBtn}
            </a>
            {region === 'JP' && (
              <a
                href={['https://www.google.com/search?q=', encodeURIComponent('よりそいホットライン 外国語 相談 0120-279-338')].join('')}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  padding: '6px 10px',
                  borderRadius: 999,
                  background: '#e11d48',
                  color: '#fff',
                  fontSize: 12,
                  fontWeight: 700,
                  textDecoration: 'none',
                }}
              >
                📞 日本在住外国人・多言語無料相談(0120-279-338)
              </a>
            )}
            <button
              type="button"
              onClick={() => setShowCard((v) => !v)}
              style={{
                padding: '6px 10px',
                borderRadius: 999,
                background: '#f59e0b',
                color: '#fff',
                border: 'none',
                fontSize: 12,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {t.cardTitle}
            </button>
          </div>

          {showCard && (
            <div
              style={{
                marginTop: 8,
                padding: 10,
                borderRadius: 12,
                background: '#fffbeb',
                border: '1px solid #fcd34d',
                fontSize: 12,
              }}
            >
              <p style={{ margin: '0 0 6px', fontWeight: 700, color: '#92400e' }}>{t.cardDesc}</p>
              <pre
                style={{
                  whiteSpace: 'pre-wrap',
                  background: '#fff',
                  padding: 8,
                  borderRadius: 8,
                  border: '1px solid #fde68a',
                  margin: '0 0 6px',
                  fontFamily: 'inherit',
                }}
              >
                {memoText}
              </pre>
              <button
                type="button"
                onClick={copyMemo}
                style={{
                  padding: '5px 12px',
                  borderRadius: 8,
                  border: 'none',
                  background: '#d97706',
                  color: '#fff',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                {copied ? t.copiedMsg : t.copyBtn}
              </button>
            </div>
          )}
        </div>
      </div>

      <div ref={chatScrollRef} className="chat-window">
        {messages.map((m) => (
          <div key={m.id} className={m.sender === 'mama' ? 'chat-bubble mama-bubble' : 'chat-bubble ai-bubble'}>
            <div style={{ whiteSpace: 'pre-wrap' }}>{m.text}</div>
          </div>
        ))}
      </div>

      <div className="quick-worries">
        {QUICK_WORRIES[lang].map((w, idx) => (
          <button
            key={idx}
            type="button"
            className="worry-chip"
            onClick={() => sendMessage(w.q, w.topic)}
          >
            {w.q}
          </button>
        ))}
      </div>

      <form
        className="chat-input-row"
        style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 10 }}
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(inputText);
        }}
      >
        <textarea
          rows={3}
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={t.inputPlaceholder}
          style={{
            width: '100%',
            padding: '10px 12px',
            borderRadius: 14,
            border: '2px solid #f472b6',
            fontSize: 15,
            lineHeight: 1.5,
            fontFamily: 'inherit',
            resize: 'vertical',
            boxSizing: 'border-box',
            background: '#ffffff',
          }}
        />
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'flex-end', gap: 8, alignItems: 'center' }}>
          <button
            type="button"
            onClick={copyAiPrompt}
            style={{
              padding: '9px 14px',
              borderRadius: 999,
              border: '1.5px solid #8b5cf6',
              background: '#f5f3ff',
              color: '#5b21b6',
              fontWeight: 800,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {aiPromptCopied
              ? (lang === 'ja' ? '✅ コピー完了！Gemini等のAIに貼って使えます' : '✅ Copied! Paste into Gemini/AI')
              : (lang === 'ja' ? '✨ 無料AIに詳しく聞く用メモをコピー' : '✨ Copy Prompt for Free AI')}
          </button>
          <button
            type="submit"
            style={{
              padding: '10px 22px',
              borderRadius: 999,
              border: 'none',
              background: '#ec4899',
              color: '#ffffff',
              fontWeight: 800,
              fontSize: 15,
              cursor: 'pointer',
              boxShadow: '0 3px 8px rgba(236, 72, 153, 0.25)',
            }}
          >
            💬 {t.sendLabel}
          </button>
        </div>
      </form>

      <div className="empathy-board">
        {EMPATHY_CARDS[lang].map((card) => {
          const liked = likedIds.includes(card.id);
          return (
            <div key={card.id} className="empathy-card">
              <span>{card.text}</span>
              <button type="button" onClick={() => toggleEmpathy(card.id)}>
                {liked ? '❤️' : '🤍'} {card.baseCount + (liked ? 1 : 0)}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
