import { MAMA_STORIES } from './mamaStories';
import type { LangCode, RegionCode } from './i18n';

export type Topic =
  | 'sibling'
  | 'school'
  | 'morning'
  | 'anger'
  | 'homework'
  | 'sleep'
  | 'eat'
  | 'friend'
  | 'hitting'
  | 'panic'
  | 'support'
  | 'general';

export function detectTopic(text: string, lastTopic: Topic): Topic {
  const s = text.toLowerCase();
  if (/叩|たた|手が出|噛|かむ|押す|トラブル|相手の親|謝|肩身|けんか|喧嘩|hit|bite|push|hurt/.test(s)) return 'hitting';
  if (/支援|相談|窓口|病院|療育|センター|support|center|clinic|ayuda|apoyo|hỗ trợ|支持|지원|tulong|ช่วยเหลือ/.test(s)) return 'support';
  if (/パニック|かんしゃく|泣|叫|暴|tantrum|meltdown|cry|crisis|rabia|birra|khủng hoảng|崩溃|떼쓰|패닉|iyak|อาละวาด|ร้องไห้/.test(s)) return 'panic';
  if (/学校|園|登校|集団|先生|school|class|teacher|escuela|escola|trường|学校|학교|eskwela|โรงเรียน/.test(s)) return 'school';
  if (/友達|友だち|コミュニケーション|言葉|話|friend|speech|talk|amigo|fala|bạn|朋友|친구|kaibigan|เพื่อน/.test(s)) return 'friend';
  if (/怒|イライラ|叱|責|罪悪感|angry|temper|guilt|enojo|culpa|giận|自责|화|자책|galit|โกรธ/.test(s)) return 'anger';
  if (/兄弟|姉妹|妹|弟|兄|姉|sibling|brother|sister|hermano|irmão|anh em|兄弟|동생|kapatid|พี่น้อง/.test(s)) return 'sibling';
  if (/朝|支度|起き|時間|morning|wake|mañana|manhã|sáng|早上|아침|umaga|เช้า/.test(s)) return 'morning';
  if (/宿題|勉強|集中|homework|study|tarea|lição|bài tập|作业|숙제|takdang|การบ้าน/.test(s)) return 'homework';
  if (/寝|睡眠|夜|sleep|bed|dormir|ngủ|睡觉|잠|tulog|นอน/.test(s)) return 'sleep';
  if (/食べ|食事|偏食|eat|food|meal|comer|ăn|吃饭|밥|kain|กิน/.test(s)) return 'eat';
  return lastTopic || 'general';
}

const REGION_SUPPORT_INFO: Record<RegionCode, string> = {
  JP:
    '📍 [Japan / 日本]\n' +
    '• 市区町村 保健センター / 子育て支援課 (Municipal Health Center - Free)\n' +
    '• 児童発達支援センター (Child Development Support Center)\n' +
    '• よりそいホットライン / Yorisoi Multilingual Hotline: 0120-279-338 (無料・多言語対応)',
  NA:
    '📍 [US & Canada / 北米]\n' +
    '• US: Local School District Early Intervention / Special Education (IDEA) & CDC\n' +
    '• US Family Support: 211 (Free 24/7 local resources)\n' +
    '• Canada: Provincial Child Development Services & Kids Help Phone (1-800-668-6868)',
  LATAM:
    '📍 [Latin America / 中南米]\n' +
    '• Brazil (SUS - Free): CAPSij, APAE, CRAS\n' +
    '• Spanish-speaking: DIF, CRIT Teletón, Centros de Salud Pública',
  EU:
    '📍 [Europe & UK / 欧州・英国]\n' +
    '• UK: NHS GP / Health Visitor, Local Council SENDIASS\n' +
    '• EU: Public Pediatrician & Early Intervention Centers (Frühförderung / CAMSP / Atención Temprana)',
  SEA:
    '📍 [Southeast Asia / 東南アジア]\n' +
    '• Philippines: Public Pediatric Developmental Clinics & Autism Society Philippines\n' +
    '• Thailand: Rajanukul Institute & Public Child Development Clinics\n' +
    '• Vietnam: Bệnh viện Nhi Trung ương / Nhi Đồng 1 & 2',
  CN:
    '📍 [China / 中国・華語圏]\n' +
    '• 公立 妇幼保健院 儿童保健科 / 儿童医院 发育行为儿科\n' +
    '• 中国残联 儿童康复救助窗口 (Free child rehabilitation subsidy)',
  GLOBAL:
    '📍 [Global / 国際・その他]\n' +
    '• Local Pediatrician or Public Community Health Center\n' +
    '• WHO Caregiver Skills Training (CST) free family program',
};

const REPLIES: Record<Topic, Record<LangCode, string[]>> = {
  support: {
    ja: ['公的支援につながることは、お母さんとお子さんを守る大切な一歩です🏛️ 診断がまだなくても無料で相談できます。'],
    en: ['Connecting with public support is a vital step to protect both you and your child 🏛️ Free consultations are available even without a diagnosis.'],
    es: ['Conectar con el apoyo público es un paso muy importante 🏛️ Hay consultas gratuitas incluso sin diagnóstico.'],
    pt: ['Buscar apoio na rede pública é um passo fundamental 🏛️ O atendimento é gratuito mesmo sem diagnóstico.'],
    vi: ['Kết nối với cơ quan hỗ trợ công lập là bước quan trọng bảo vệ mẹ và bé 🏛️ Mẹ được tư vấn miễn phí ngay cả khi chưa có chẩn đoán.'],
    zh: ['寻求公办机构的支持是保护妈妈和孩子的重要一步🏛️ 即使还没有正式诊断，也可以免费咨询。'],
    ko: ['공공 지원 기관과 연결되는 것은 엄마와 아이를 지키는 소중한 첫걸음입니다 🏛️ 진단이 아직 없어도 무료로 상담할 수 있어요.'],
    tl: ['Ang paglapit sa public support ay mahalagang hakbang para sa iyo at sa anak mo 🏛️ Libre ang konsultasyon kahit wala pang diagnosis.'],
    th: ['การติดต่อศูนย์ช่วยเหลือภาครัฐเป็นก้าวสำคัญที่ช่วยปกป้องทั้งคุณแม่และลูกค่ะ 🏛️ ปรึกษาได้ฟรีแม้ยังไม่มีใบวินิจฉัย'],
  },
  panic: {
    ja: [
      'パニックやかんしゃくの嵐の中、本当によく耐えていますね🫂 嵐が過ぎるまでは「説得」はお休みして、安全な場所で「そばにいるよ」と静かに見守るだけで100点です。',
      '落ち着いてきたら、言葉で叱る代わりに「びっくりしたね」「いやだったね」と気持ちを短く代弁してあげると、少しずつ切り替えやすくなります。',
    ],
    en: [
      'You are doing so well weathering this storm 🫂 While a meltdown is peaking, pause explanations—just keep them safe and stay calmly nearby.',
      'Once calm returns, name their feeling simply ("That was frustrating") instead of lecturing. That helps their brain recover.',
    ],
    es: [
      'Estás resistiendo una tormenta muy difícil 🫂 Durante la crisis, evita dar sermones; solo mantén un espacio seguro y quédate cerca con calma.',
      'Cuando pase la tormenta, ponle nombre corto a su emoción ("Te sentiste frustrado") en lugar de regañar.',
    ],
    pt: [
      'Você está enfrentando uma tempestade difícil com muita força 🫂 Durante a crise, evite explicações longas; apenas garanta segurança e fique por perto.',
      'Depois que acalmar, nomeie o sentimento de forma simples ("Você ficou frustrado") em vez de dar bronca.',
    ],
    vi: [
      'Mẹ đã rất kiên cường khi đối mặt với cơn khủng hoảng của con 🫂 Lúc con đang bùng nổ, hãy tạm dừng giải thích và chỉ giữ an toàn bên cạnh con.',
      'Khi con dịu lại, hãy gọi tên cảm xúc ngắn gọn ("Con đang khó chịu đúng không") thay vì mắng con nhé.',
    ],
    zh: [
      '面对孩子的情绪风暴，你已经做得非常棒了🫂 情绪爆发时先暂停讲道理，只要保证安全、安静陪伴在旁边就是满分。',
      '等孩子平静下来后，用简短的话帮他说出感受（“刚才吓到了吧”），比责备更有帮助。',
    ],
    ko: [
      '아이의 감정 폭풍 속에서 정말 잘 버텨내고 계세요 🫂 패닉이 한창일 때는 훈육을 잠시 멈추고, 안전한 곳에서 조용히 곁을 지켜주는 것만으로 100점입니다.',
      '진정된 뒤에는 길게 혼내기보다 「속상했구나」「놀랐구나」라고 마음을 짧게 읽어주면 회복이 빨라집니다.',
    ],
    tl: [
      'Napakatatag mo sa gitna ng matinding iyak o meltdown ng anak mo 🫂 Habang galit pa siya, huwag muna magpaliwanag—siguraduhin lang na ligtas siya at manatili sa tabi niya.',
      'Kapag kalmado na, sabihin nang maikli ang nararamdaman niya ("Nahirapan ka ba?") sa halip na pagalitan.',
    ],
    th: [
      'คุณแม่เก่งมากที่อดทนผ่านพายุอารมณ์ของลูกมาได้ 🫂 ช่วงที่ลูกร้องไห้หนัก ให้พักการสั่งสอนไว้ก่อน แค่ดูแลความปลอดภัยและอยู่ข้างๆ อย่างสงบก็ยอดเยี่ยมแล้วค่ะ',
      'เมื่อลูกเริ่มสงบลง ลองพูดสั้นๆ แทนความรู้สึก เช่น "ตกใจใช่ไหมลูก" แทนการดุ จะช่วยให้ลูกปรับอารมณ์ได้เร็วขึ้นค่ะ',
    ],
  },
  school: {
    ja: [
      '行き渋りや集団での疲れは、お子さんが外で一生懸命がんばっている証拠でもあります🌱 朝は「玄関まで行けたら花丸」のようにハードルを下げて大丈夫です。',
      '先生には「見通しがあると安心するタイプです」と短いメモで伝えておくと、園や学校でも配慮してもらいやすくなります。',
    ],
    en: [
      'School refusal often means your child is working extra hard to cope in a busy group 🌱 Lower the morning goal to tiny steps—even getting dressed is a win.',
      'Sharing a short note with teachers about needing clear visual schedules can make school much easier.',
    ],
    es: [
      'Que le cueste ir a la escuela suele significar que hace un esfuerzo enorme en grupo 🌱 Baja la meta de la mañana a pasos muy pequeños.',
      'Comparte con el maestro una nota corta explicando que necesita anticipación visual.',
    ],
    pt: [
      'A recusa escolar muitas vezes mostra o quanto ele se esforça no grupo 🌱 Reduza a meta da manhã para pequenos passos.',
      'Envie um bilhete curto à escola explicando que ele se sente mais seguro com rotina visual.',
    ],
    vi: [
      'Việc con ngại đi học cho thấy con đã phải cố gắng rất nhiều ở môi trường tập thể 🌱 Mẹ hãy chia nhỏ mục tiêu buổi sáng thành từng bước thật nhẹ nhàng nhé.',
      'Mẹ có thể nhắn ngắn gọn cho giáo viên biết con cần được báo trước lịch trình bằng hình ảnh.',
    ],
    zh: [
      '抗拒上学往往说明孩子在集体环境中已经非常努力了🌱 早上可以把目标放低，哪怕只做到穿好衣服也是进步。',
      '可以给老师写一张简短的纸条，说明孩子有明确的预告和视觉提示会更安心。',
    ],
    ko: [
      '등원이나 등교를 힘들어하는 것은 아이가 밖에서 그만큼 애쓰고 있다는 신호이기도 해요 🌱 아침 목표를 「현관까지만 가보자」처럼 아주 작게 낮춰도 괜찮아요.',
      '선생님께 「미리 순서를 알려주면 안심하는 아이입니다」라고 짧은 메모를 전달하면 학교에서도 도움을 받기 쉬워집니다.',
    ],
    tl: [
      'Ang pag-ayaw sa eskwela ay madalas senyales na sobrang napapagod siya sa pakikibagay sa grupo 🌱 Gawing maliliit ang goal sa umaga—kahit pagbibihis lang ay panalo na.',
      'Magbigay ng maikling sulat sa guro na mas panatag siya kapag may malinaw na visual schedule.',
    ],
    th: [
      'การที่ลูกไม่อยากไปโรงเรียน มักแปลว่าลูกต้องใช้พลังอย่างมากในการปรับตัวเข้ากับกลุ่มเพื่อนค่ะ 🌱 ตอนเช้าลองลดเป้าหมายให้เล็กลง แค่แต่งตัวเสร็จก็เก่งมากแล้วค่ะ',
      'ลองเขียนโน้ตสั้นๆ บอกคุณครูว่าลูกจะสบายใจขึ้นหากรู้ตารางล่วงหน้าด้วยภาพ จะช่วยให้คุณครูดูแลได้ง่ายขึ้นค่ะ',
    ],
  },
  friend: {
    ja: [
      'お友達との関わりや言葉の表現は、お子さんのペースで必ず育っていきます🌈 まずは家庭の中で「楽しかったね」「貸してって言えたね」と小さな成功を積み重ねましょう。',
      'アプリの「😊 きもち読み取り」ゲームで表情のサインを遊びながら練習するのも効果的です。',
    ],
    en: [
      'Social and communication skills grow at each child’s own pace 🌈 Celebrate small wins at home first.',
      'Playing the Emotion Reading game together is a gentle way to practice social cues.',
    ],
    es: [
      'La comunicación y las amistades crecen al ritmo de cada niño 🌈 Celebra cada pequeño avance en casa.',
      'Jugar juntos a leer emociones ayuda mucho de forma divertida.',
    ],
    pt: [
      'A comunicação e a socialização crescem no ritmo de cada criança 🌈 Comemore cada pequena conquista em casa.',
      'Brincar juntos no jogo de ler emoções ajuda bastante.',
    ],
    vi: [
      'Kỹ năng giao tiếp và kết bạn sẽ phát triển theo nhịp riêng của con 🌈 Mẹ hãy khen ngợi những bước tiến nhỏ mỗi ngày nhé.',
      'Chơi trò đoán cảm xúc cùng con cũng giúp con hiểu nét mặt người khác dễ hơn.',
    ],
    zh: [
      '社交和语言能力都会按照孩子自己的节奏慢慢成长🌈 先在家里多肯定每一次小小的表达。',
      '一起玩应用里的“情绪识别”小游戏，也能在轻松中练习读懂表情。',
    ],
    ko: [
      '친구 관계와 의사소통은 아이만의 속도로 반드시 자라납니다 🌈 집에서 「재밌었네」「빌려달라고 말했네」처럼 작은 성공부터 칭찬해 주세요.',
      '앱의 「😊 감정 읽기」 게임으로 표정 신호를 놀이처럼 연습하는 것도 큰 도움이 됩니다.',
    ],
    tl: [
      'Lalago ang komunikasyon at pakikipagkaibigan sa sariling bilis ng anak mo 🌈 Ipagdiwang ang maliliit na tagumpay sa bahay.',
      'Makatutulong din ang paglalaro ng Emotion Reading game nang magkasama.',
    ],
    th: [
      'ทักษะการสื่อสารและการเข้ากับเพื่อนจะค่อยๆ เติบโตตามจังหวะของลูกเองค่ะ 🌈 เริ่มจากชมเชยความสำเร็จเล็กๆ ในบ้านก่อนนะคะ',
      'การเล่นเกม "อ่านสีหน้าและอารมณ์" ด้วยกันก็ช่วยฝึกการสังเกตอารมณ์คนอื่นได้อย่างสนุกสนานค่ะ',
    ],
  },
  anger: {
    ja: [
      '毎日それだけ真剣にお子さんを守っているからこそ、感情があふれてしまうのです💖 怒りすぎた自分をどうか責めないでください。',
      '「さっきは大きな声を出してごめんね、大好きだよ」と後から一言伝えられれば、親子の絆はまったく壊れません。',
    ],
    en: [
      'You only feel this frustrated because you care so deeply 💖 Please don’t beat yourself up for losing your temper.',
      'Saying "I’m sorry I yelled earlier, I love you" afterwards repairs everything and models kindness.',
    ],
    es: [
      'Te sientes así porque te importa muchísimo tu hijo 💖 No te castigues por haber perdido la paciencia.',
      'Decir después "Perdón por gritar, te quiero mucho" repara el vínculo por completo.',
    ],
    pt: [
      'Você só se sente assim porque ama e se importa demais 💖 Não se culpe por ter perdido a paciência.',
      'Dizer depois "Desculpa por ter gritado, eu te amo" restaura todo o vínculo.',
    ],
    vi: [
      'Mẹ nóng giận cũng chỉ vì quá lo lắng và yêu thương con thôi 💖 Xin mẹ đừng tự trách mình nhé.',
      'Sau đó chỉ cần nói "Mẹ xin lỗi vì lúc nãy to tiếng, mẹ yêu con" là tình cảm mẹ con lại ấm áp ngay.',
    ],
    zh: [
      '正是因为你全心全意爱着孩子，才会在疲惫时忍不住发火💖 请千万不要苛责自己。',
      '事后只要抱抱孩子说一句“刚才妈妈声音太大了对不起，妈妈爱你”，亲子关系就会立刻修复。',
    ],
    ko: [
      '매일 그만큼 진심으로 아이를 지키고 돌보기 때문에 감정이 넘칠 때도 있는 거예요 💖 화낸 자신을 절대 자책하지 마세요.',
      '나중에 「아까 큰소리 내서 미안해, 사랑해」라고 한마디만 전해주면 부모와 아이의 유대는 절대 무너지지 않습니다.',
    ],
    tl: [
      'Nangyayari lang iyan dahil sobra kang nagmamahal at nag-aalala sa anak mo 💖 Huwag mong sisihin ang sarili mo.',
      'Ang pagsabi ng "Pasensya na kung napasigaw ako kanina, mahal kita" ay sapat na upang ayusin ang lahat.',
    ],
    th: [
      'ที่เผลอหงุดหงิดไปก็เพราะคุณแม่ทุ่มเทและเป็นห่วงลูกมากที่สุดค่ะ 💖 อย่าโทษตัวเองเลยนะคะ',
      'หลังจากใจเย็นลง แค่กอดลูกแล้วบอกว่า "ขอโทษที่เมื่อกี้เสียงดังนะ แม่รักหนูนะ" ความสัมพันธ์ก็กลับมาอบอุ่นเหมือนเดิมแล้วค่ะ',
    ],
  },
  sibling: {
    ja: ['きょうだいそれぞれ特性が違うと大変ですよね🌷 1日5分だけでも「あなただけの時間」を作ると心が安定しやすくなります。'],
    en: ['Raising siblings with different needs takes huge energy 🌷 Even 5 minutes of 1-on-1 time each day helps.',
    ],
    es: ['Criar hermanos con distintas necesidades requiere mucha energía 🌷 Incluso 5 minutos a solas con cada uno ayuda mucho.'],
    pt: ['Cuidar de irmãos com necessidades diferentes exige muita energia 🌷 Mesmo 5 minutos exclusivos por dia já fazem diferença.'],
    vi: ['Nuôi dạy các con với tính cách khác nhau thật sự vất vả 🌷 Chỉ cần 5 phút riêng tư mỗi ngày cho từng bé cũng giúp con an tâm hơn.'],
    zh: ['照顾性格需求不同的兄弟姐妹非常辛苦🌷 每天哪怕抽出5分钟一对一陪伴，孩子也会安心很多。'],
    ko: ['형제자매마다 특성이 다르면 돌보기가 배로 힘들죠 🌷 하루 5분만이라도 「너만의 시간」을 만들어주면 마음이 한결 편안해집니다.'],
    tl: ['Mahirap mag-alaga ng magkakapatid na magkaiba ang pangangailangan 🌷 Kahit 5 minutong solo time bawat araw ay malaking tulong na.'],
    th: ['การดูแลพี่น้องที่นิสัยต่างกันเหนื่อยมากเลยนะคะ 🌷 แค่แบ่งเวลาส่วนตัวให้ลูกคนละ 5 นาทีต่อวัน ก็ช่วยให้ใจเขาสงบขึ้นได้มากค่ะ'],
  },
  morning: {
    ja: ['朝のバタバタは「口で急かす」代わりに、アプリの絵カードルーティンを一緒に指差し確認するとスムーズになります🌅'],
    en: ['Instead of rushing verbally in the morning, try tapping the visual routine cards together 🌅'],
    es: ['En lugar de apurar con palabras por la mañana, usen juntos las tarjetas visuales de rutina 🌅'],
    pt: ['Em vez de apressar falando de manhã, usem juntos os cartões visuais de rotina 🌅'],
    vi: ['Thay vì giục giã bằng lời vào buổi sáng, mẹ hãy cùng con bấm vào thẻ hình lịch trình nhé 🌅'],
    zh: ['早上与其用语言催促，不如和孩子一起指着应用里的图卡一项项打卡，会顺畅很多🌅'],
    ko: ['아침에 말로 재촉하는 대신, 앱의 그림카드 일과표를 함께 손가락으로 짚으며 확인해 보세요 🌅'],
    tl: ['Sa halip na magmadali sa salita sa umaga, gamitin nang magkasama ang visual routine cards 🌅'],
    th: ['ตอนเช้าแทนที่จะเร่งด้วยคำพูด ลองชวนลูกใช้นิ้วจิ้มดูบัตรภาพกิจวัตรในแอปไปด้วยกันจะราบรื่นขึ้นเยอะเลยค่ะ 🌅'],
  },
  homework: {
    ja: ['宿題は「2分だけタイマーをかけて1問だけやる」と始めると、脳のエンジンがかかりやすくなります✏️'],
    en: ['Start homework with a tiny goal: set the visual timer for just 2 minutes and do 1 problem ✏️'],
    es: ['Empieza la tarea con una meta pequeña: pon el temporizador visual 2 minutos para hacer 1 ejercicio ✏️'],
    pt: ['Comece a lição com uma meta curta: coloque o timer visual por 2 minutos para fazer 1 questão ✏️'],
    vi: ['Hãy bắt đầu bài tập bằng mục tiêu nhỏ: bật đồng hồ 2 phút và làm 1 câu thôi nhé ✏️'],
    zh: ['写作业可以从“先开2分钟计时器只做1道题”开始，大脑更容易进入状态✏️'],
    ko: ['숙제는 「2분만 타이머를 켜고 딱 1문제만 풀자」라고 시작하면 두뇌 엔진이 훨씬 쉽게 켜집니다 ✏️'],
    tl: ['Simulan ang takdang-aralin sa maliit na goal: mag-timer ng 2 minuto para sa 1 tanong lang ✏️'],
    th: ['การบ้านลองเริ่มจากเป้าหมายเล็กๆ เช่น ตั้งนาฬิกาภาพ 2 นาทีแล้วทำแค่ 1 ข้อ สมองจะเริ่มทำงานได้ง่ายขึ้นค่ะ ✏️'],
  },
  sleep: {
    ja: ['寝る前は「お風呂→歯みがき→おやすみ」の順番を毎日同じにして、深呼吸タイマーでゆっくりクールダウンしましょう🌙'],
    en: ['Keep the bedtime order identical every night and use the breathing balloon timer to wind down 🌙'],
    es: ['Mantén el mismo orden cada noche y usa el globo de respiración para relajarse antes de dormir 🌙'],
    pt: ['Mantenha a mesma ordem todas as noites e use o balão de respiração para relaxar 🌙'],
    vi: ['Hãy giữ đúng thứ tự trước khi ngủ mỗi tối và dùng bóng thở thư giãn cùng con nhé 🌙'],
    zh: ['睡前保持每天相同的顺序，再用深呼吸气球计时器慢慢放松下来吧🌙'],
    ko: ['자기 전에는 「목욕→양치→잘 자요」 순서를 매일 똑같이 유지하고, 심호흡 풍선으로 천천히 진정해 보세요 🌙'],
    tl: ['Panatilihing pareho ang pagkakasunod-sunod bago matulog at gamitin ang breathing balloon timer 🌙'],
    th: ['ก่อนนอนให้เรียงลำดับเดิมทุกคืน แล้วใช้ตัวจับเวลาเป่าลูกโป่งหายใจลึกๆ เพื่อผ่อนคลายก่อนนอนนะคะ 🌙'],
  },
  eat: {
    ja: ['偏食は感覚の敏感さから来ることが多いので、無理に食べさせず「一口見られたね・匂いを嗅げたね」で十分花丸です🍽️'],
    en: ['Picky eating often comes from sensory sensitivity. Even smelling or looking at a new food is great progress 🍽️'],
    es: ['La selectividad alimentaria suele venir de sensibilidad sensorial. Incluso oler o mirar un alimento nuevo es un avance 🍽️'],
    pt: ['A seletividade alimentar muitas vezes vem da sensibilidade sensorial. Só cheirar ou olhar já é um ótimo passo 🍽️'],
    vi: ['Kén ăn thường do nhạy cảm giác quan, mẹ đừng ép con mà hãy khen ngợi dù con chỉ nhìn hay ngửi thử món mới 🍽️'],
    zh: ['挑食很多时候源于感官敏感，不要强迫进食，能看一看、闻一闻就已经很棒了🍽️'],
    ko: ['편식은 감각 예민함에서 오는 경우가 많으니 억지로 먹이지 마시고 「한 번 쳐다봤네・냄새 맡았네」만으로도 충분히 칭찬해 주세요 🍽️'],
    tl: ['Ang pagiging pihikan sa pagkain ay madalas dahil sa sensory sensitivity. Kahit pag-amoy o pagtingin sa bagong pagkain ay magandang simula na 🍽️'],
    th: ['การเลือกกินมักเกิดจากประสาทสัมผัสที่ไวต่อสิ่งเร้า อย่าบังคับนะคะ แค่ลูกยอมมองหรือดมอาหารใหม่ๆ ก็เก่งมากแล้วค่ะ 🍽️'],
  },
  hitting: {
    ja: [
      'お友達に手が出てしまい、相手の親御さんにも謝って肩身が狭い思いをしておられるのですね…毎日本当に神経をすり減らして頑張っておられますね🌷\n\n【現実的な4つの解決ステップ】\n① 園の先生に「事前配置」をお願いする：手が出るのは『言葉で伝えられないSOS』です。連絡帳や面談で「おもちゃの取り合いや集団の切り替えの場面だけ、先生の目線を1人分近くに置いてもらえませんか」と具体的に相談するのが最も効果的です。\n② 相手の親御さんとは「先生を間に挟む」：親同士だけで直接やり取りすると消耗してしまいます。まず担任の先生に事実確認と謝罪の橋渡しをお願いし、園と連携して見守っている姿勢を伝えてもらいましょう。\n③ おうちでの練習：叱り続けるよりも、機嫌が良い時にこのアプリの「🎮 脳トレ → 🛡️ おともだち練習」や「💥 イライラ爆発道場」で『手が出る前に離れる・先生を呼ぶ』行動をクイズ形式で練習してみてください。\n④ 地域の療育・発達相談の活用：専門の作業療法士や心理士に「園での環境調整のコツ」を聞くだけでも、先生への伝え方がグッと楽になりますよ。',
      '手が出てしまう時期は「まだ言葉や我慢のブレーキ（前頭前野）が発達途中なだけ」で、親御さんの育て方のせいでは決してありません🌱 まずは先生に「どんな場面（順番待ち・音・疲れ）で手が出やすいか」を一緒に観察してもらい、環境を少し変えるだけでトラブルは大きく減らせます。',
    ],
    en: [
      'It is exhausting and heartbreaking when your child hits others and you have to apologize to angry parents 🌷 Hitting is usually a sign of overwhelm when words are not fast enough yet. Ask the teacher to stay close during transitions, let the school mediate with the other parents, and practice calm alternatives using the Social Quiz when your child is relaxed.',
    ],
    es: ['Es agotador cuando tu hijo golpea y debes disculparte con otros padres 🌷 Pide a la maestra apoyo cercano en momentos de cambio y deja que la escuela medie con las familias.'],
    pt: ['É exaustivo quando seu filho bate e você precisa pedir desculpas aos outros pais 🌷 Peça à professora apoio próximo nas transições e deixe a escola mediar com as famílias.'],
    vi: ['Thật mệt mỏi khi con đánh bạn và cha mẹ phải xin lỗi phụ huynh khác 🌷 Hãy nhờ giáo viên quan sát gần hơn lúc chuyển hoạt động và để nhà trường làm cầu nối trao đổi.'],
    zh: ['孩子动手打人、家长还要向对方父母道歉，真的让人身心俱疲🌷 请请老师在活动切换时多加留意，并请园方出面与对方家长沟通协调。'],
    ko: ['아이가 친구를 때려 상대 부모님께 사과해야 하는 상황은 정말 지치고 마음이 무겁죠 🌷 선생님께 전환 시간의 밀착 지도를 부탁드리고, 원에서 중재해 주도록 요청해 보세요.'],
    tl: ['Nakakapagod kapag nananakit ang anak at kailangang humingi ng paumanhin sa ibang magulang 🌷 Hilingin sa guro na bantayan nang malapitan sa oras ng transition at hayaang ang paaralan ang mamagitan.'],
    th: ['เหนื่อยใจมากนะคะเวลาลูกเผลอตีเพื่อนแล้วต้องคอยขอโทษผู้ปกครองอีกฝ่าย 🌷 ลองขอให้คุณครูช่วยดูแลใกล้ชิดช่วงเปลี่ยนกิจกรรม และให้ทางโรงเรียนช่วยเป็นตัวกลางสื่อสารนะคะ'],
  },
  general: {
    ja: [
      'お話ししてくださってありがとうございます🌷 毎日お子さんのことを一番に考えているあなたは本当に素敵です。まずはご自身の心と体を休めてくださいね。',
      '具体的な地域や都道府県を入力すると、上のボタンから近くの公的相談窓口や小児科クリニックもすぐに探せますよ。',
    ],
    en: [
      'Thank you for sharing 🌷 You are doing a wonderful job caring for your child. Please take care of your own heart and rest too.',
      'You can enter your city or state above anytime to search nearby public support centers and pediatric clinics.',
    ],
    es: [
      'Gracias por compartir 🌷 Estás haciendo una labor maravillosa por tu hijo. Cuida también tu propio descanso.',
      'Puedes escribir tu ciudad o estado arriba para buscar centros públicos y clínicas cercanas.',
    ],
    pt: [
      'Obrigada por compartilhar 🌷 Você está fazendo um trabalho maravilhoso pelo seu filho. Cuide também do seu descanso.',
      'Você pode digitar sua cidade ou estado acima para buscar centros públicos e clínicas próximas.',
    ],
    vi: [
      'Cảm ơn mẹ đã chia sẻ 🌷 Mẹ đang làm rất tốt việc đồng hành cùng con. Hãy nhớ chăm sóc và nghỉ ngơi cho chính mình nhé.',
      'Mẹ có thể nhập tên tỉnh/thành phố ở phía trên để tìm trung tâm hỗ trợ và phòng khám nhi gần nhất.',
    ],
    zh: [
      '谢谢你愿意倾诉🌷 你每天全心全意陪伴孩子真的很了不起，也请一定要照顾好自己的身心休息。',
      '在上方输入所在的省市名称，就可以直接搜索当地的官方支持机构和儿童发育门诊。',
    ],
    ko: [
      '이야기해 주셔서 감사해요 🌷 매일 아이를 가장 먼저 생각하는 부모님은 정말 멋진 분입니다. 먼저 부모님 자신의 마음과 몸도 꼭 쉬어가세요.',
      '위쪽에 거주하는 시/도・도시 이름을 입력하면 가까운 공공 발달지원센터와 소아클리닉도 바로 찾을 수 있습니다.',
    ],
    tl: [
      'Salamat sa pagbabahagi 🌷 Napakagaling ng pag-aalaga mo sa iyong anak. Alagaan at ipahinga mo rin ang sarili mo.',
      'Maaari mong ilagay ang iyong lungsod o probinsya sa itaas para mahanap ang malapit na support center at clinic.',
    ],
    th: [
      'ขอบคุณที่เล่าให้ฟังนะคะ 🌷 คุณพ่อคุณแม่ที่ใส่ใจลูกขนาดนี้ยอดเยี่ยมมากจริงๆ อย่าลืมพักผ่อนและดูแลใจตัวเองด้วยนะคะ',
      'สามารถพิมพ์ชื่อจังหวัดหรือเมืองด้านบน เพื่อค้นหาศูนย์ช่วยเหลือภาครัฐและคลินิกเด็กใกล้บ้านได้ทันทีเลยค่ะ',
    ],
  },
};
export function getOfflineCounselorReply(
  _question: string,
  topic: Topic,
  turnCount: number,
  lang: LangCode = 'ja',
  region: RegionCode = 'JP'
): string {
  const list = REPLIES[topic]?.[lang] || REPLIES.general[lang] || REPLIES.general.en;
  const main = list[turnCount % list.length];
  const stories = MAMA_STORIES[topic]?.[lang] || MAMA_STORIES[topic]?.ja || MAMA_STORIES.general?.[lang] || MAMA_STORIES.general?.ja || [];
  const story = stories.length > 0 ? '\n\n' + stories[turnCount % stories.length] : '';
  if (topic === 'support' || topic === 'hitting' || turnCount === 1) {
    return `${main}${story}\n\n${REGION_SUPPORT_INFO[region]}`;
  }
  return `${main}${story}`;
}
