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
  | 'panic'
  | 'support'
  | 'general';

export function detectTopic(text: string, lastTopic: Topic): Topic {
  const t = text.toLowerCase();
  if (/支援|相談|窓口|病院|療育|センター|受給者証|support|help|clinic|hospital|apoyo|ayuda|apoio|ajuda|hỗ trợ|bệnh viện|帮助|医院|咨询/.test(t)) return 'support';
  if (/弟|妹|兄|姉|きょうだい|いじめ|叩く|たた|蹴る|喧嘩|けんか|sibling|brother|sister|hit|hermano|irmão|em|打/.test(t)) return 'sibling';
  if (/学校|園|行きたくない|登校|不登校|先生|school|escuela|escola|trường|学校|上学/.test(t)) return 'school';
  if (/朝|起きない|支度|遅刻|着替え|morning|wake|mañana|manhã|sáng|早上/.test(t)) return 'morning';
  if (/怒鳴|自己嫌悪|イライラ|叱|怒り|限界|つらい|しんどい|angry|yell|stress|enojo|raiva|nóng|发火|生气/.test(t)) return 'anger';
  if (/宿題|勉強|プリント|集中|homework|study|tarea|lição|bài tập|作业/.test(t)) return 'homework';
  if (/寝ない|睡眠|夜ふかし|起きる|sleep|bed|dormir|ngủ|睡觉/.test(t)) return 'sleep';
  if (/食べない|偏食|食事|ごはん|eat|food|comer|ăn|吃饭/.test(t)) return 'eat';
  if (/友達|ともだち|トラブル|他害|集団|friend|amigo|bạn|朋友/.test(t)) return 'friend';
  if (/パニック|癇癪|かんしゃく|泣き止まない|暴れる|panic|tantrum|meltdown|berrinche|crise|hoảng loạn|崩溃/.test(t)) return 'panic';
  return lastTopic;
}

const REGION_SUPPORT_INFO: Record<RegionCode, string> = {
  JP:
    '📍 [Japan / 日本]\n' +
    '• Municipal Health Center (市区町村 保健センター / 子育て支援課) - Free consultation\n' +
    '• Child Development Support Center (児童発達支援センター)\n' +
    '• Yorisoi Multilingual Hotline: 0120-279-338 (Free / JA, EN, ES, PT, VI, ZH)',
  NA:
    '📍 [US & Canada / 北米]\n' +
    '• US: Local School District Early Intervention / Special Education (IDEA) & CDC "Learn the Signs. Act Early."\n' +
    '• US Crisis & Family Support: Contact local emergency services or 211 (Free 24/7 local resources)\n' +
    '• Canada: Provincial Child Development Services & Kids Help Phone (1-800-668-6868)',
  LATAM:
    '📍 [Latin America / 中南米]\n' +
    '• Brazil (SUS - Free): CAPSij (Centro de Atenção Psicossocial Infantojuvenil), APAE, CRAS\n' +
    '• Mexico / Spanish-speaking: DIF (Desarrollo Integral de la Familia), CRIT Teletón, Centros de Salud Pública',
  EU:
    '📍 [Europe & UK / 欧州・英国]\n' +
    '• UK: NHS GP / Health Visitor, Local Council SENDIASS (Free Special Educational Needs advice)\n' +
    '• EU: Public Pediatrician (Kinderarzt / Pédiatre / Pediatra) & Early Intervention Centers (Frühförderung / CAMSP / Atención Temprana)',
  SEA:
    '📍 [Southeast Asia / 東南アジア]\n' +
    '• Vietnam: Bệnh viện Nhi Trung ương (Hà Nội), Bệnh viện Nhi Đồng 1 & 2 (TP.HCM), Vietnam Autism Network (VAN)\n' +
    '• Philippines / Thailand / Others: Public Pediatric Developmental Clinics & National Autism Societies',
  CN:
    '📍 [China / 中国・華語圏]\n' +
    '• Public Maternal & Child Health Hospital (公立 妇幼保健院 儿童保健科)\n' +
    '• Children’s Hospital Developmental Behavioral Pediatrics (公立儿童医院 发育行为儿科)\n' +
    '• China Disabled Persons’ Federation (中国残联) - Free child rehabilitation subsidy window',
  GLOBAL:
    '📍 [Global / 国際・その他]\n' +
    '• Local Pediatrician (小児科) or Public Community Health Center (地域保健所)\n' +
    '• School Counselor / Special Education Coordinator\n' +
    '• WHO Caregiver Skills Training (CST) free family program',
};

const REPLIES: Record<Topic, Record<LangCode, string[]>> = {
  support: {
    ja: ['公的支援につながることは、お母さんとお子さんを守る大切な一歩です🏛️ 診断がまだなくても無料で相談できます。'],
    en: ['Connecting with public support is a vital step to protect both you and your child 🏛️ Free consultations are available even without a formal diagnosis.'],
    es: ['Conectar con el apoyo público es un paso muy importante para protegerte a ti y a tu hijo 🏛️ Hay consultas gratuitas incluso sin diagnóstico.'],
    pt: ['Buscar apoio na rede pública é um passo fundamental para proteger você e seu filho 🏛️ O atendimento é gratuito mesmo sem diagnóstico.'],
    vi: ['Kết nối với cơ quan hỗ trợ công lập là bước quan trọng bảo vệ mẹ và bé 🏛️ Mẹ được tư vấn miễn phí ngay cả khi chưa có chẩn đoán.'],
    zh: ['寻求公办机构的支持是保护妈妈和孩子的重要一步🏛️ 即使还没有正式诊断，也可以免费咨询。'],
    ko: ['寻求公办机构的支持是保护妈妈和孩子的重要一步🏛️ 即使还没有正式诊断，也可以免费咨询。'],
    tl: ['寻求公办机构的支持是保护妈妈和孩子的重要一步🏛️ 即使还没有正式诊断，也可以免费咨询。'],
    th: ['寻求公办机构的支持是保护妈妈和孩子的重要一步🏛️ 即使还没有正式诊断，也可以免费咨询。'],
  },
  sibling: {
    ja: [
      '下の子への攻撃は心が痛みますよね😢 まずは無言で間に割って入り、物理的に部屋や遊び場を分けることから始めましょう。',
      '現実的に止める3ステップ🛡️\n① 興奮中は説教せず無言で引き離す\n② 「お兄ちゃん（お姉ちゃん）だから」は封印し、「手は出さない約束」と短く伝える\n③ 1日5分だけ上の子と1対1の特別タイムを作る。',
    ],
    en: [
      'Seeing sibling aggression is heartbreaking 😢 Start by calmly stepping between them without lecturing and separating their spaces.',
      '3 Practical Steps 🛡️\n① Separate them quietly during a meltdown (words escalate anger)\n② Avoid "You are the older one"; state the simple rule: "Hands are not for hitting"\n③ Give the older child 5 minutes of 1-on-1 special time daily.',
    ],
    es: [
      'Ver agresiones entre hermanos duele mucho 😢 Primero sepáralos físicamente en silencio sin dar sermones.',
      '3 pasos prácticos 🛡️\n① Sepáralos con calma durante la crisis\n② Evita decir "Eres el mayor"; di corto: "No se pega"\n③ Dedica 5 minutos diarios exclusivos solo al hijo mayor.',
    ],
    pt: [
      'Ver agressões entre irmãos desgasta muito 😢 Primeiro separe-os fisicamente em silêncio, sem dar sermão na hora.',
      '3 passos práticos 🛡️\n① Separe os ambientes com calma durante a crise\n② Evite "Você é o mais velho"; diga curto: "Não pode bater"\n③ Reserve 5 minutos por dia de atenção exclusiva só para o mais velho.',
    ],
    vi: [
      'Khi bé lớn đánh em nhỏ, mẹ chắc hẳn rất đau lòng 😢 Trước tiên mẹ hãy nhẹ nhàng tách hai bé sang hai không gian khác nhau nhé.',
      '3 bước ngăn chặn thực tế 🛡️\n① Không mắng dài dòng lúc bé đang nóng giận, hãy tách hai bé ra\n② Tránh nói "Con là anh/chị", chỉ nhắc ngắn gọn: "Không được đánh em"\n③ Dành 5 phút mỗi ngày chơi riêng với bé lớn.',
    ],
    zh: [
      '看到老大欺负老二，妈妈一定非常心痛😢 请先保持冷静，默默走到中间将两个孩子物理隔开。',
      '现实中有效制止的3个步骤🛡️\n① 情绪激动时不要讲大道理，直接带到不同房间分开\n② 不说“你是哥哥/姐姐”，只简短重申规则：“不能动手打人”\n③ 每天抽出5分钟只陪伴老大一人的专属时间。',
    ],
    ko: [
      '看到老大欺负老二，妈妈一定非常心痛😢 请先保持冷静，默默走到中间将两个孩子物理隔开。',
      '现实中有效制止的3个步骤🛡️\n① 情绪激动时不要讲大道理，直接带到不同房间分开\n② 不说“你是哥哥/姐姐”，只简短重申规则：“不能动手打人”\n③ 每天抽出5分钟只陪伴老大一人的专属时间。',
    ],
    tl: [
      '看到老大欺负老二，妈妈一定非常心痛😢 请先保持冷静，默默走到中间将两个孩子物理隔开。',
      '现实中有效制止的3个步骤🛡️\n① 情绪激动时不要讲大道理，直接带到不同房间分开\n② 不说“你是哥哥/姐姐”，只简短重申规则：“不能动手打人”\n③ 每天抽出5分钟只陪伴老大一人的专属时间。',
    ],
    th: [
      '看到老大欺负老二，妈妈一定非常心痛😢 请先保持冷静，默默走到中间将两个孩子物理隔开。',
      '现实中有效制止的3个步骤🛡️\n① 情绪激动时不要讲大道理，直接带到不同房间分开\n② 不说“你是哥哥/姐姐”，只简短重申规则：“不能动手打人”\n③ 每天抽出5分钟只陪伴老大一人的专属时间。',
    ],
  },
  panic: {
    ja: ['パニック中は言葉が入りません😭 ①説得を止める、②危険な物だけ遠ざけて静かに見守る、③落ち着いてから冷たいお茶を差し出す、の3つだけで十分です。'],
    en: ['During a meltdown, the brain cannot process words 😭 ① Stop lecturing, ② Remove dangerous items and stay calm nearby, ③ Offer cool water once calm.'],
    es: ['Durante una crisis el cerebro no procesa palabras 😭 ① Deja de explicar, ② Aleja objetos peligrosos y acompaña en silencio, ③ Ofrece agua fresca al calmarse.'],
    pt: ['Durante uma crise o cérebro não processa palavras 😭 ① Pare de explicar, ② Afaste objetos perigosos e observe em silêncio, ③ Ofereça água fresca quando acalmar.'],
    vi: ['Khi bé hoảng loạn, não bộ không tiếp nhận lời nói 😭 ① Ngừng giải thích, ② Cất đồ nguy hiểm và giữ bình tĩnh, ③ Đưa nước mát khi bé dịu lại.'],
    zh: ['情绪崩溃时大脑无法听进道理😭 ①停止说教，②移开危险物品并安静陪伴，③等孩子平静后再递上一杯水即可。'],
    ko: ['情绪崩溃时大脑无法听进道理😭 ①停止说教，②移开危险物品并安静陪伴，③等孩子平静后再递上一杯水即可。'],
    tl: ['情绪崩溃时大脑无法听进道理😭 ①停止说教，②移开危险物品并安静陪伴，③等孩子平静后再递上一杯水即可。'],
    th: ['情绪崩溃时大脑无法听进道理😭 ①停止说教，②移开危险物品并安静陪伴，③等孩子平静后再递上一杯水即可。'],
  },
  anger: {
    ja: ['毎日ギリギリで踏ん張っているからこそ感情が溢れるのです💐 怒鳴りそうになったら「ママちょっとトイレ！」と宣言して6秒だけ離れて深呼吸してくださいね。'],
    en: ['You are carrying so much every day 💐 When you feel ready to yell, say "Mommy needs 6 seconds" and step into another room to breathe.'],
    es: ['Llevas mucha carga cada día 💐 Cuando sientas que vas a gritar, di "Mamá vuelve en 6 segundos" y sal a respirar un momento.'],
    pt: ['Você carrega muito todos os dias 💐 Quando sentir que vai gritar, diga "Mamãe já volta" e saia por 6 segundos para respirar.'],
    vi: ['Mẹ đã cố gắng quá sức mỗi ngày rồi 💐 Khi sắp nổi nóng, mẹ hãy nói "Mẹ đi vệ sinh một chút" và rời đi 6 giây để hít thở nhé.'],
    zh: ['妈妈每天都在全力以赴💐 快要发火时，请说“妈妈去趟洗手间”，离开现场6秒钟深呼吸一下吧。'],
    ko: ['妈妈每天都在全力以赴💐 快要发火时，请说“妈妈去趟洗手间”，离开现场6秒钟深呼吸一下吧。'],
    tl: ['妈妈每天都在全力以赴💐 快要发火时，请说“妈妈去趟洗手间”，离开现场6秒钟深呼吸一下吧。'],
    th: ['妈妈每天都在全力以赴💐 快要发火时，请说“妈妈去趟洗手间”，离开现场6秒钟深呼吸一下吧。'],
  },
  school: {
    ja: ['行き渋りはまず「教えてくれてありがとう」と受け止め、「保健室までママと行く」「1時間目だけ顔を出す」など小さな選択肢を出すのが効果的です🏫'],
    en: ['Validate their feelings first ("Thank you for telling me"), then offer tiny steps like walking to the school nurse’s office together 🏫'],
    es: ['Valida su emoción primero ("Gracias por decírmelo") y ofrece pasos pequeños como ir juntos hasta la enfermería 🏫'],
    pt: ['Valide o sentimento primeiro ("Obrigado por me contar") e ofereça passos pequenos, como ir só até a secretaria juntos 🏫'],
    vi: ['Mẹ hãy công nhận cảm xúc của con trước, sau đó đưa ra lựa chọn nhỏ như "Mẹ đưa con đến phòng y tế trường nhé" 🏫'],
    zh: ['请先接纳孩子不想去的情绪，再给出小台阶选择，比如“妈妈陪你走到医务室看看”🏫'],
    ko: ['请先接纳孩子不想去的情绪，再给出小台阶选择，比如“妈妈陪你走到医务室看看”🏫'],
    tl: ['请先接纳孩子不想去的情绪，再给出小台阶选择，比如“妈妈陪你走到医务室看看”🏫'],
    th: ['请先接纳孩子不想去的情绪，再给出小台阶选择，比如“妈妈陪你走到医务室看看”🏫'],
  },
  morning: {
    ja: ['朝の支度は「時計の針が6になるまでに靴下履けるかな？」とゲーム化するか、「🌅 ルーティン」タブの絵カードを1つずつ押してもらうと動けます⏰'],
    en: ['Turn morning prep into a beat-the-clock game or tap the visual cards one by one in the Routine tab ⏰'],
    es: ['Convierte la mañana en un juego con reloj o usa las tarjetas visuales de la pestaña Rutina ⏰'],
    pt: ['Transforme a manhã em brincadeira com relógio ou use os cartões visuais na aba Rotina ⏰'],
    vi: ['Buổi sáng mẹ hãy biến việc chuẩn bị thành trò chơi hoặc cho bé bấm từng thẻ hình trong mục Thói quen ⏰'],
    zh: ['早上准备时把催促变成计时小游戏，或者让孩子在每日习惯页面一张张点击图卡吧⏰'],
    ko: ['早上准备时把催促变成计时小游戏，或者让孩子在每日习惯页面一张张点击图卡吧⏰'],
    tl: ['早上准备时把催促变成计时小游戏，或者让孩子在每日习惯页面一张张点击图卡吧⏰'],
    th: ['早上准备时把催促变成计时小游戏，或者让孩子在每日习惯页面一张张点击图卡吧⏰'],
  },
  homework: {
    ja: ['宿題は「名前を書くだけ」「最初の1問だけ」とハードルを下げ、5分タイマーが鳴ったら途中でも終わりにしてOKにしましょう✏️'],
    en: ['Lower the bar to "just write your name" or "just 1 question" with a 5-minute timer ✏️'],
    es: ['Baja la meta a "solo escribe tu nombre" o "solo 1 pregunta" con un temporizador de 5 minutos ✏️'],
    pt: ['Reduza a meta para "só escrever o nome" ou "fazer 1 questão" com timer de 5 minutos ✏️'],
    vi: ['Mẹ hãy hạ mục tiêu xuống "chỉ viết tên" hoặc "làm 1 câu đầu" với đồng hồ 5 phút nhé ✏️'],
    zh: ['把作业目标降到“只写名字”或“先做第一题”，配合5分钟计时器吧✏️'],
    ko: ['把作业目标降到“只写名字”或“先做第一题”，配合5分钟计时器吧✏️'],
    tl: ['把作业目标降到“只写名字”或“先做第一题”，配合5分钟计时器吧✏️'],
    th: ['把作业目标降到“只写名字”或“先做第一题”，配合5分钟计时器吧✏️'],
  },
  sleep: {
    ja: ['寝る1時間前から照明を少し暗くし、毎日同じ順番（お風呂→歯磨き→トイレ→絵本1冊）で脳に寝る合図を送ると入眠しやすくなります🌙'],
    en: ['Dim the lights 1 hour before bed and keep the exact same bedtime sequence every night 🌙'],
    es: ['Baja las luces 1 hora antes de dormir y mantén exactamente la misma rutina cada noche 🌙'],
    pt: ['Diminua as luzes 1 hora antes de dormir e mantenha a mesma sequência todas as noites 🌙'],
    vi: ['Giảm ánh sáng trước khi ngủ 1 tiếng và giữ đúng trình tự quen thuộc mỗi tối nhé 🌙'],
    zh: ['睡前1小时调暗灯光，每天保持固定的睡前顺序，有助于孩子放松入睡🌙'],
    ko: ['睡前1小时调暗灯光，每天保持固定的睡前顺序，有助于孩子放松入睡🌙'],
    tl: ['睡前1小时调暗灯光，每天保持固定的睡前顺序，有助于孩子放松入睡🌙'],
    th: ['睡前1小时调暗灯光，每天保持固定的睡前顺序，有助于孩子放松入睡🌙'],
  },
  eat: {
    ja: ['偏食は「感覚の特性」です🍚 豆粒サイズだけお皿に乗せて「見るだけでもOK」にし、食べられるものが3種類あれば合格としましょう。'],
    en: ['Picky eating is sensory sensitivity 🍚 Put a tiny pea-sized piece on the plate just to look at—no pressure to eat.'],
    es: ['La selectividad alimentaria es sensorial 🍚 Pon un trocito mínimo en el plato solo para mirarlo, sin presionar.'],
    pt: ['A seletividade alimentar é sensorial 🍚 Coloque uma porção mínima no prato apenas para ele se acostumar visualmente.'],
    vi: ['Kén ăn là do nhạy cảm giác quan 🍚 Mẹ chỉ cần để một miếng rất nhỏ trên đĩa để bé làm quen bằng mắt nhé.'],
    zh: ['挑食是感官敏感的特性🍚 只需在盘子里放一小口，哪怕孩子只是看一看也值得表扬。'],
    ko: ['挑食是感官敏感的特性🍚 只需在盘子里放一小口，哪怕孩子只是看一看也值得表扬。'],
    tl: ['挑食是感官敏感的特性🍚 只需在盘子里放一小口，哪怕孩子只是看一看也值得表扬。'],
    th: ['挑食是感官敏感的特性🍚 只需在盘子里放一小口，哪怕孩子只是看一看也值得表扬。'],
  },
  friend: {
    ja: ['お友達トラブルは「何があってどう感じたか」を短く聞き取り、次に使う言葉（「やめて」「かして」）を1つだけ練習するのが近道です🤝'],
    en: ['Listen briefly to how they felt, then practice one simple phrase to use next time, like "Stop please" or "My turn next?" 🤝'],
    es: ['Escucha cómo se sintió y practica una frase corta para la próxima vez, como "Para por favor" 🤝'],
    pt: ['Ouça o que ele sentiu e ensine uma frase curta para a próxima vez, como "Para, por favor" 🤝'],
    vi: ['Lắng nghe cảm xúc của con trước, sau đó dạy con 1 câu ngắn gọn để dùng lần sau nhé 🤝'],
    zh: ['先倾听孩子的感受，再教给孩子一句下次可以直接使用的简短表达🤝'],
    ko: ['先倾听孩子的感受，再教给孩子一句下次可以直接使用的简短表达🤝'],
    tl: ['先倾听孩子的感受，再教给孩子一句下次可以直接使用的简短表达🤝'],
    th: ['先倾听孩子的感受，再教给孩子一句下次可以直接使用的简短表达🤝'],
  },
  general: {
    ja: ['毎日1人でたくさんのことを抱えて、本当にお疲れさまです💐 言葉にしづらいモヤモヤも、ここでは全部吐き出して大丈夫ですよ。'],
    en: ['You are doing an amazing job carrying so much 💐 Feel free to share any worry here without judgment.'],
    es: ['Estás haciendo un gran trabajo cargando tanto cada día 💐 Desahógate aquí con total confianza.'],
    pt: ['Você está fazendo um trabalho incrível carregando tanta coisa 💐 Pode desabafar aqui sem medo.'],
    vi: ['Mẹ đã vất vả nhiều rồi khi gánh vác mọi thứ 💐 Hãy chia sẻ bất cứ điều gì mẹ lo lắng ở đây nhé.'],
    zh: ['妈妈一个人承担了这么多，真的辛苦了💐 在这里可以毫无顾虑地倾诉任何烦恼。'],
    ko: ['妈妈一个人承担了这么多，真的辛苦了💐 在这里可以毫无顾虑地倾诉任何烦恼。'],
    tl: ['妈妈一个人承担了这么多，真的辛苦了💐 在这里可以毫无顾虑地倾诉任何烦恼。'],
    th: ['妈妈一个人承担了这么多，真的辛苦了💐 在这里可以毫无顾虑地倾诉任何烦恼。'],
  },
};

export function getOfflineCounselorReply(
  input: string,
  topic: Topic,
  turnCountInTopic: number,
  lang: LangCode = 'ja',
  region: RegionCode = 'JP'
): string {
  const stages = REPLIES[topic]?.[lang] || REPLIES.general[lang];
  const asksHow = /どう|止め|とめ|方法|対処|具体的|解決|無理|だめ|ダメ|できない|奥の手|次|how|como|làm sao|怎么/.test(input.toLowerCase());
  let idx = turnCountInTopic;
  if (asksHow && idx === 0 && stages.length > 1) idx = 1;
  if (idx >= stages.length) idx = stages.length - 1;

  const baseReply = stages[idx];
  const needsSupport =
    topic === 'support' || idx >= 1 || /限界|助けて|病院|相談|help|ajuda|giúp|帮助|support|apoyo|apoio/.test(input.toLowerCase());

  return needsSupport ? `${baseReply}\n\n${REGION_SUPPORT_INFO[region]}` : baseReply;
}
