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
  | 'no_time'
  | 'dv_safety'
  | 'parent_limit'
  | 'future_anxiety'
  | 'economy'
  | 'family_gap'
  | 'diagnosis_shock'
  | 'paperwork'
  | 'isolation'
  | 'sensory_burnout'
  | 'work_leave'
  | 'gifted_2e'
  | 'panic'
  | 'support'
  | 'general';

export function detectTopic(text: string, _lastTopic: Topic): Topic {
  const s = text.toLowerCase();
  if (/心中|消えたい|死にたい|限界|もう無理|生きていけない|育てられない|産んでよかった|後悔|ネグレクト/.test(s)) return 'parent_limit';
  if (/暴力|殴|蹴|怖くて逆らえない|dv|虐待|手を上げられ|怒鳴られ続け|強く当た/.test(s)) return 'dv_safety';
  if (/将来|この先|一生|大人になったら|先が見えない|どうなるのか|進学|就職/.test(s)) return 'future_anxiety';
  if (/お金|経済|費用|払えない|生活苦|ひとり親|仕事ができない|収入/.test(s)) return 'economy';
  if (/旦那|夫|妻|義母|義父|祖父母|両親|理解してくれない|甘やかし|家族と合わない/.test(s)) return 'family_gap';
  if (/診断|告知|受け入れられない|障害と言われた|ショック|グレーゾーン|検査/.test(s)) return 'diagnosis_shock';
  if (/手続き|申請|受給者証|書類|見学|待機|役所|制度がわから/.test(s)) return 'paperwork';
  if (/視線|冷たい目|外出|スーパー|買い物|世間体|孤立|孤独|誰にも言えない|理解され/.test(s)) return 'isolation';
  if (/眠れない|睡眠不足|夜泣き|夜驚|うるさい|叫び声|耳が痛い|音がつらい|頭が割れ|バーンアウト/.test(s)) return 'sensory_burnout';
  if (/退職|辞め|仕事と両立|働けない|遅刻|早退|呼び出し|欠勤|職場|上司|会社.*理解|理解.*会社|理解.*職場/.test(s)) return 'work_leave';
  if (/ギフテッド|2e|浮きこぼれ|退屈|知的好奇心|過度激動|oe|大人び|頭が良|賢すぎ|レベルが合わない|物足り/.test(s)) return 'gifted_2e';
  if (/時間がない|じかんがない|しつけ|余裕がない|よゆうがない|忙しい|いそがしい|ワンオペ|手一杯|仕事|家事|無理|no time|busy|overwhelmed/.test(s)) return 'no_time';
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
  return 'general';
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
  dv_safety: {
    ja: ['怖くて逆らえないお気持ちは当然のことです。あなたのせいでは決してありません🌷\n\n【今一番大切なこと】\n1. 今すぐ大きな決断をしようとしなくて大丈夫です。まずは今日、あなたとお子さんが少しでも安全に息をつける場所と時間だけを守ってください。\n2. 恐怖が強いときは、無理に相手を説得したり逆らったりせず、安全を最優先にしてください。\n3. もし誰かに話を聞いてほしくなったり、安全な場所を知りたくなったりした時は、上の地域ボタンからいつでもご自身のペースで見ることができます。主導権はいつでもあなたにあります。'],
    en: ['Feeling afraid and unable to push back is completely understandable. It is not your fault. Focus only on keeping yourself and your child safe today—you do not have to make big decisions right now.'],
    es: ['Feeling afraid and unable to push back is completely understandable. It is not your fault. Focus only on keeping yourself and your child safe today—you do not have to make big decisions right now.'],
    pt: ['Feeling afraid and unable to push back is completely understandable. It is not your fault. Focus only on keeping yourself and your child safe today—you do not have to make big decisions right now.'],
    vi: ['Feeling afraid and unable to push back is completely understandable. It is not your fault. Focus only on keeping yourself and your child safe today—you do not have to make big decisions right now.'],
    zh: ['Feeling afraid and unable to push back is completely understandable. It is not your fault. Focus only on keeping yourself and your child safe today—you do not have to make big decisions right now.'],
    ko: ['Feeling afraid and unable to push back is completely understandable. It is not your fault. Focus only on keeping yourself and your child safe today—you do not have to make big decisions right now.'],
    tl: ['Feeling afraid and unable to push back is completely understandable. It is not your fault. Focus only on keeping yourself and your child safe today—you do not have to make big decisions right now.'],
    th: ['Feeling afraid and unable to push back is completely understandable. It is not your fault. Focus only on keeping yourself and your child safe today—you do not have to make big decisions right now.'],
  },
  parent_limit: {
    ja: ['限界まで一人で抱えて、ここまで本当によく耐えてこられましたね🌷\n\n【今日は何もしなくて大丈夫です】\n1. 心が限界のときは、しつけも家事も全部お休み（0点でも合格）にして、まずあなた自身の体を横にして休ませてください。\n2. お子さんが安全な部屋にいられれば、今日はテレビや動画に頼り切ってもまったく問題ありません。\n3. 少しだけ息がつけるようになったら、上の『相談する』の隣にある地域ボタンから、一時預かりや無料相談の選択肢を眺めるだけでも大丈夫です。'],
    en: ['You have carried too much alone. Rest today—skip chores and routines, keep your child in a safe space, and take care of yourself first.'],
    es: ['You have carried too much alone. Rest today—skip chores and routines, keep your child in a safe space, and take care of yourself first.'],
    pt: ['You have carried too much alone. Rest today—skip chores and routines, keep your child in a safe space, and take care of yourself first.'],
    vi: ['You have carried too much alone. Rest today—skip chores and routines, keep your child in a safe space, and take care of yourself first.'],
    zh: ['You have carried too much alone. Rest today—skip chores and routines, keep your child in a safe space, and take care of yourself first.'],
    ko: ['You have carried too much alone. Rest today—skip chores and routines, keep your child in a safe space, and take care of yourself first.'],
    tl: ['You have carried too much alone. Rest today—skip chores and routines, keep your child in a safe space, and take care of yourself first.'],
    th: ['You have carried too much alone. Rest today—skip chores and routines, keep your child in a safe space, and take care of yourself first.'],
  },
  future_anxiety: {
    ja: ['「この先どうなるんだろう」「このまま一生続くの？」と底なしの不安になりますよね🌱 でも、今の困りごとがそのまま一生続くわけではありません。\n\n【3つの時間軸の見通し】\n1. 今（0〜数ヶ月）：今は『脳の土台を作っている最中』です。できないことではなく、昨日より1つボタンを押せた・少し落ち着けたという小さな変化だけで十分です。\n2. 少し先（1〜3年後）：視覚支援やタイマーなど『自分に合う道具と環境』が整うと、驚くほど落ち着く時期が必ず来ます。今の練習はその道具を使う練習です。\n3. もっと先（大人に向けて）：大人になるほど『苦手な環境を避けて、得意な場所を選ぶ自由』が広がります。未来の選択肢は今の想像よりずっと広いですよ。'],
    en: ['Current struggles will not last forever. Now is for building small foundations; in 1-3 years, tools and supportive environments bring stability; in adulthood, freedom to choose strengths grows.'],
    es: ['Current struggles will not last forever. Now is for building small foundations; in 1-3 years, tools and supportive environments bring stability; in adulthood, freedom to choose strengths grows.'],
    pt: ['Current struggles will not last forever. Now is for building small foundations; in 1-3 years, tools and supportive environments bring stability; in adulthood, freedom to choose strengths grows.'],
    vi: ['Current struggles will not last forever. Now is for building small foundations; in 1-3 years, tools and supportive environments bring stability; in adulthood, freedom to choose strengths grows.'],
    zh: ['Current struggles will not last forever. Now is for building small foundations; in 1-3 years, tools and supportive environments bring stability; in adulthood, freedom to choose strengths grows.'],
    ko: ['Current struggles will not last forever. Now is for building small foundations; in 1-3 years, tools and supportive environments bring stability; in adulthood, freedom to choose strengths grows.'],
    tl: ['Current struggles will not last forever. Now is for building small foundations; in 1-3 years, tools and supportive environments bring stability; in adulthood, freedom to choose strengths grows.'],
    th: ['Current struggles will not last forever. Now is for building small foundations; in 1-3 years, tools and supportive environments bring stability; in adulthood, freedom to choose strengths grows.'],
  },
  economy: {
    ja: ['お金や生活の不安が重なると、先のことを考える余裕まで奪われてしまいますよね🌷\n\n【無理なく使える選択肢】\n1. 発達相談や保健センターの窓口は、診断がなくても『無料』で利用できます。\n2. 児童発達支援などの公的サービスも、自治体ごとに幼児期の無償化や所得に応じた上限額の軽減制度があります。\n3. 焦って高額な教材や民間の教室を探す必要はありません。まずは上の地域ボタンから、お住まいの自治体の無料窓口を自分のペースで覗いてみてください。'],
    en: ['Financial stress makes everything harder. Public health centers offer free consultations without a diagnosis, and many regions provide subsidized child support services.'],
    es: ['Financial stress makes everything harder. Public health centers offer free consultations without a diagnosis, and many regions provide subsidized child support services.'],
    pt: ['Financial stress makes everything harder. Public health centers offer free consultations without a diagnosis, and many regions provide subsidized child support services.'],
    vi: ['Financial stress makes everything harder. Public health centers offer free consultations without a diagnosis, and many regions provide subsidized child support services.'],
    zh: ['Financial stress makes everything harder. Public health centers offer free consultations without a diagnosis, and many regions provide subsidized child support services.'],
    ko: ['Financial stress makes everything harder. Public health centers offer free consultations without a diagnosis, and many regions provide subsidized child support services.'],
    tl: ['Financial stress makes everything harder. Public health centers offer free consultations without a diagnosis, and many regions provide subsidized child support services.'],
    th: ['Financial stress makes everything harder. Public health centers offer free consultations without a diagnosis, and many regions provide subsidized child support services.'],
  },
  family_gap: {
    ja: ['一番身近なご家族に理解されず、「甘やかしすぎ」と責められるのは本当に孤独でつらいですよね🌷\n\n【一人で戦わないための工夫】\n1. ご家族を自分の言葉だけで無理に説得しようとしなくて大丈夫です（身近な人ほど感情的になりやすいためです）。\n2. 先生や保健師・医師など『第三者の言葉』を借りて、「専門の先生から、今はこういう声かけが脳の発達に良いと言われたの」と伝えると受け入れられやすくなります。\n3. まずはあなた一人でもお子さんの一番の味方でいられれば、それだけでお子さんの心はしっかり守られています。\n\n📝【そのまま送れる家族への共有メモ例】\n「今日、専門の先生（保健師さん）から『この子の脳は刺激を受け取りやすくて疲れやすいから、今は強く叱るより短い言葉で褒める方が伸びる時期』とアドバイスをもらったよ。いつも見守ってくれてありがとう。家でもこのやり方を試してみるね！」'],
    en: ['Not being understood by close family feels very lonely. You do not have to convince them alone—borrowing words from a teacher or specialist often helps.'],
    es: ['Not being understood by close family feels very lonely. You do not have to convince them alone—borrowing words from a teacher or specialist often helps.'],
    pt: ['Not being understood by close family feels very lonely. You do not have to convince them alone—borrowing words from a teacher or specialist often helps.'],
    vi: ['Not being understood by close family feels very lonely. You do not have to convince them alone—borrowing words from a teacher or specialist often helps.'],
    zh: ['Not being understood by close family feels very lonely. You do not have to convince them alone—borrowing words from a teacher or specialist often helps.'],
    ko: ['Not being understood by close family feels very lonely. You do not have to convince them alone—borrowing words from a teacher or specialist often helps.'],
    tl: ['Not being understood by close family feels very lonely. You do not have to convince them alone—borrowing words from a teacher or specialist often helps.'],
    th: ['Not being understood by close family feels very lonely. You do not have to convince them alone—borrowing words from a teacher or specialist often helps.'],
  },
  paperwork: {
    ja: ['受給者証の申請や療育の見学、複雑な書類手続きを親御さん一人で抱え込むと、それだけで心がすり減ってしまいますよね🌷\n\n【手続き疲れを減らす3つの工夫】\n1. 全部自分で調べなくて大丈夫：自治体の障害福祉課や保健センターで「相談支援専門員（ケアマネジャー）につないでほしい」と伝えると、計画書づくりや事業所探しを一緒に代行してもらえます。\n2. 今日は1つだけ：書類は一度に全部埋めようとせず、「今日は名前だけ書く」「今日は電話を1本かけるだけ」で合格にしましょう。\n3. 窓口では上の『相談メモ』を見せるだけで、一から説明するエネルギーを節約できます。'],
    en: ['Complex paperwork and waiting lists can exhaust any parent. You do not have to navigate them alone—ask your local municipal office for a care coordinator / case manager to help arrange services step by step.'],
    es: ['Los trámites y listas de espera agotan a cualquiera. No tienes que hacerlo solo: pide un trabajador social o coordinador de apoyo en tu municipio.'],
    pt: ['Burocracia e filas de espera esgotam qualquer pai ou mãe. Peça apoio a um assistente social ou coordenador no centro de saúde local.'],
    vi: ['Thủ tục giấy tờ phức tạp rất dễ làm cha mẹ kiệt sức. Bạn không cần tự làm một mình—hãy nhờ nhân viên công tác xã hội tại địa phương hỗ trợ từng bước nhé.'],
    zh: ['繁琐的申请手续和排队等待非常消耗精力。你不需要独自承担——可以向当地社区或残联申请“个案管理师/支持专员”协助代办和规划。'],
    ko: ['복잡한 서류 신청과 대기는 누구든 지치게 만듭니다. 혼자 다 하려 하지 마시고 주민센터나 복지관의 사례관리 담당자에게 도움을 요청해 보세요.'],
    tl: ['Nakakapagod ang mga papeles at paghihintay. Hindi mo kailangang gawin ito nang mag-isa—humingi ng tulong sa social worker o local support center.'],
    th: ['เอกสารและขั้นตอนที่ซับซ้อนทำให้คุณพ่อคุณแม่เหนื่อยล้าได้ง่าย ไม่ต้องทำคนเดียวทั้งหมดนะคะ ลองขอคำแนะนำจากนักสังคมสงเคราะห์หรือศูนย์ใกล้บ้านดูค่ะ'],
  },
  isolation: {
    ja: ['外出先での冷たい視線や、「しつけが甘い」という無理解な言葉にさらされると、外に出ることさえ怖くなり、一人で孤立してしまいますよね🌷\n\n【孤立と周囲の視線から心を守る3つの視点】\n1. ネットや宅配を堂々と頼る：スーパーでの買い物がしんどい時期は、ネットスーパーや生協などの宅配に切り替えて、親子のエネルギーを守って大丈夫です。\n2. 「分からない人には説明しなくていい」：特性を知らない人の視線をすべて受け止める必要はありません。目の前のあなたとお子さんの安心が一番です。\n3. 同じ経験をした仲間とつながる：地域の「親の会」やペアレントメンターは、説明しなくても「わかるよ」と笑い合える安心の場所になります。'],
    en: ['Facing judgmental stares in public can make you feel deeply isolated. Use delivery services to reduce stressful errands, protect your peace, and connect with local parent support groups who truly understand.'],
    es: ['Las miradas de juicio en la calle aislan mucho. Usa entregas a domicilio para reducir el estrés y conéctate con grupos de familias que realmente te comprendan.'],
    pt: ['Olhares de julgamento na rua isolam muito. Use entregas em casa para poupar energia e conecte-se com grupos de pais que entendem sua realidade.'],
    vi: ['Ánh nhìn phán xét nơi công cộng dễ khiến bạn cảm thấy cô độc. Hãy tận dụng giao hàng tận nhà để giảm áp lực và kết nối với hội phụ huynh cùng cảnh ngộ nhé.'],
    zh: ['外出时旁人不理解的目光很容易让人陷入孤独。买菜购物疲惫时，请放心使用网购配送来节省精力，也可以联系当地的家长互助会寻找理解你的同伴。'],
    ko: ['외출할 때 주변의 따가운 시선을 받으면 혼자 고립되는 느낌이 들죠. 장보기가 힘들 땐 배달 서비스를 적극 활용하시고, 같은 경험이 있는 부모 모임과 연결되어 보세요.'],
    tl: ['Nakakalungkot ang mapanghusgang tingin sa labas. Gumamit ng delivery para mabawasan ang stress at makipag-ugnayan sa mga parent support group.'],
    th: ['สายตาที่ไม่เข้าใจจากคนรอบข้างอาจทำให้คุณรู้สึกโดดเดี่ยว ลองใช้บริการส่งของถึงบ้านเพื่อลดความเหนื่อย และพูดคุยกับกลุ่มผู้ปกครองที่เข้าใจหัวอกเดียวกันนะคะ'],
  },
  sensory_burnout: {
    ja: ['毎日の睡眠不足や、お子さんの大きな声・予測できない動きが続くと、親御さん自身の神経が限界（バーンアウト）になってしまうのは当然のことです🌷\n\n【親自身の神経と眠りを守る3つの対策】\n1. 耳栓やノイズキャンセリングを使う：親が耳栓やイヤホンで音量を少し下げても愛情不足にはなりません。自分自身の聴覚と神経を守る立派な工夫です。\n2. 「限界になる前」にレスパイト（一時休息）を使う：日中一時支援やファミリーサポートを「親が一人で寝る・休むため」に定期予約して大丈夫です。\n3. 今すぐ27秒リセットを：上の「3秒吸って・6秒吐く」タイマーで、まずあなたの交感神経に「今は安全だよ」と教えてあげてください。'],
    en: ['Chronic sleep loss and constant loud sounds can push any parent into sensory burnout. Using earplugs to lower volume is self-care—not lack of love—and scheduling regular respite care helps prevent exhaustion.'],
    es: ['La falta de sueño y los ruidos constantes agotan el sistema nervioso. Usar tapones para bajar el volumen es autocuidado, y pedir respiro familiar evita el agotamiento.'],
    pt: ['A falta de sono e barulhos constantes esgotam qualquer pai ou mãe. Usar protetores auriculares é autocuidado, e buscar apoio temporário evita a exaustão.'],
    vi: ['Thiếu ngủ kéo dài và tiếng ồn liên tục dễ khiến cha mẹ kiệt sức thần kinh. Dùng nút bịt tai để giảm âm lượng là cách tự bảo vệ mình, và hãy nhờ người trông giúp định kỳ để nghỉ ngơi nhé.'],
    zh: ['长期睡眠不足和持续的哭闹声会让父母的神经陷入极度透支。戴上耳塞降低音量并不是不爱孩子，而是保护自己；请提前预约临时托育或家人轮换，给自己留出睡眠时间。'],
    ko: ['만성적인 수면 부족과 큰 소리가 계속되면 부모님의 신경도 한계에 다다릅니다. 귀마개로 소리를 조금 줄이는 것은 사랑 부족이 아니라 나를 지키는 지혜이며, 일시돌봄 서비스를 꼭 활용해 보세요.'],
    tl: ['Ang kulang sa tulog at malalakas na tunog ay nakakapagod sa isip. Ang paggamit ng earplugs ay pag-aalaga sa sarili, at mahalagang magkaroon ng regular na pahinga (respite).'],
    th: ['การนอนไม่พอและเสียงดังต่อเนื่องทำให้ระบบประสาทของคุณพ่อคุณแม่ล้าได้ง่าย การใส่ที่อุดหูเพื่อลดเสียงไม่ใช่การไม่รักลูก แต่คือการดูแลตัวเอง และควรหาคนช่วยดูแลเป็นระยะเพื่อให้คุณได้พักผ่อนค่ะ'],
  },
  work_leave: {
    ja: ['職場の理解が得られず、呼び出しや通院のたびに頭を下げ続けて「もう辞めるしかない…」と追い詰められてしまう親御さんは本当に多いです🌷\n\n【上司個人の「理解」に頼らず自分を守る3つの現実策】\n1. 感情ではなく「書面」で事務的に伝える：口頭でつらさを訴えると「甘え」と誤解されやすいため、医師の意見書・診断書や受給者証のコピーなど第三者の根拠を添え、「向こう3ヶ月・月2回の半休」のように期間と時間を区切って相談しましょう。\n2. 直属の上司と戦わず「人事部・労務・産業医」へ直接相談する：現場の上司が理解を示さない場合は、法律違反を避けるために事務的に動いてくれる人事・労務窓口へ直接「両立支援制度を使いたい」と伝えるのが鉄則です。\n3. 法律で守られた制度をフル活用する：いきなり退職せず、通算93日まで分割取得できる「介護休業（給付金制度あり）」や1時間単位で取れる「介護休暇（年5日〜）」、放課後等デイサービスの送迎支援を組み合わせて、あなたのキャリアと収入を守りましょう。'],
    en: ['Juggling work calls, clinic visits, and school struggles is exhausting. Before resigning immediately, check family care leave, flexible hours, and after-school support programs to protect your income and connection.'],
    es: ['Equilibrar el trabajo y las citas del niño es agotador. Antes de renunciar, consulta permisos familiares, horarios flexibles y centros de apoyo vespertino.'],
    pt: ['Conciliar trabalho e consultas do filho é exaustivo. Antes de pedir demissão, verifique licenças familiares, horários flexíveis e apoio no contraturno.'],
    vi: ['Vừa đi làm vừa lo đưa đón, khám bệnh cho con rất áp lực. Trước khi quyết định nghỉ việc, hãy tìm hiểu chế độ nghỉ chăm sóc gia đình, làm việc linh hoạt và dịch vụ hỗ trợ sau giờ học nhé.'],
    zh: ['兼顾工作与孩子的就医、学校突发状况非常煎熬。在决定辞职前，不妨先了解家庭照护假、弹性工时以及课后托管支持，尽量保住经济来源与社会连接。'],
    ko: ['직장 일과 아이의 병원・학교 호출을 병행하는 건 정말 힘듭니다. 바로 퇴사를 결정하기 전에 가족돌봄휴가・단축근무 제도와 방과후 돌봄 지원을 먼저 확인해 보세요.'],
    tl: ['Mahirap pagsabayin ang trabaho at pag-aalaga sa anak. Bago mag-resign agad, alamin ang family care leave, flexible hours, at after-school support.'],
    th: ['การต้องทำงานควบคู่ไปกับการดูแลลูกและไปโรงพยาบาลเป็นเรื่องที่หนักมาก ก่อนตัดสินใจลาออก ลองตรวจสอบสิทธิ์ลางานดูแลครอบครัว เวลาทำงานยืดหยุ่น และบริการดูแลหลังเลิกเรียนดูก่อนนะคะ'],
  },
  diagnosis_shock: {
    ja: ['検査や診断の話を聞いてショックを受けたり、涙が出たりするのは親としてとても自然なことです🌷 あなたの愛情不足や育て方のせいでは決してありません。\n\n【心が追いつかない時の3つの現実策】\n1. 今すぐ「受け入れよう」と頑張らなくて大丈夫：最初はショックを受けて当たり前です。1ヶ月は将来の結論を出さず、泣きたい日は泣いて心を休ませてください。\n2. 気持ちと「サポートの権利」を切り離す：心がまだ整理できていなくても、受給者証や療育・医療費助成などの手続きだけは『親が一人で抱え込まずプロの助けを安く借りるためのチケット』として事務的に先に受け取っておくと、あとで圧倒的に楽になります。\n3. 周囲への打ち明けは「味方だけ」に絞る：無理に親戚やママ友に話して傷つく必要はありません。園や学校には診断名ではなく『大きな音が苦手なのでイヤーマフを使わせてください』のように具体的な配慮だけ伝えれば十分協力してもらえます。'],
    en: ['Feeling shocked or grief after an evaluation is completely natural—it is never your fault. You do not have to accept everything today; separate your emotions from practical support and claim services early while sharing only with trusted allies.'],
    es: ['Sentir impacto o tristeza tras una evaluación es completamente natural y nunca es tu culpa. No tienes que aceptarlo todo hoy: tramita los apoyos prácticos por separado y comparte solo con personas de confianza.'],
    pt: ['Sentir choque ou tristeza após uma avaliação é totalmente natural e nunca é culpa sua. Não precisa aceitar tudo hoje: garanta os direitos de apoio prático e compartilhe apenas com pessoas de confiança.'],
    vi: ['Cảm thấy sốc hay buồn bã sau buổi đánh giá là điều hoàn toàn tự nhiên và không phải lỗi của bạn. Hãy tách cảm xúc khỏi quyền lợi hỗ trợ thực tế để nhận trợ giúp sớm và chỉ chia sẻ với người thực sự tin cậy.'],
    zh: ['听到评估或诊断结果后感到震惊和难过是非常自然的反应，绝不是你的错。不必强迫自己今天就完全接受，先把情绪与实际的康复补贴、托育支持分开办理，只向真正信任的人倾诉即可。'],
    ko: ['검사나 진단 이야기를 듣고 충격을 받거나 눈물이 나는 건 부모로서 너무나 자연스러운 반응이며 절대 부모님 탓이 아닙니다. 지금 당장 다 받아들이려 애쓰지 마시고, 마음의 정리와 별개로 바우처·지원 제도는 먼저 챙겨두세요.'],
    tl: ['Natural lang na mabigla o malungkot pagkatapos ng evaluation—hindi mo ito kasalanan. Hindi mo kailangang tanggapin ang lahat ngayon; kunin muna ang mga praktikal na suporta at magbahagi lang sa mga pinagkakatiwalaan.'],
    th: ['การรู้สึกตกใจหรือเสียใจหลังฟังผลประเมินเป็นเรื่องธรรมชาติมากและไม่ใช่ความผิดของคุณ ไม่ต้องฝืนยอมรับทั้งหมดในวันนี้ แยกความรู้สึกออกจากสิทธิ์การช่วยเหลือที่ควรได้รับไว้ก่อน และเล่าให้เฉพาะคนที่ไว้ใจฟังก็พอค่ะ'],
  },
  no_time: {
    ja: [
      '毎日のお仕事や家事で分刻みのスケジュールの中、「ちゃんとしつけなきゃ」と追い詰められてしまうのですね…時間がなくて当たり前です🌷\n\n【① なぜ「しつける時間」が取れなくて大丈夫なのか】\n発達特性のあるお子さんには、忙しい時に30分かけて説教するよりも、「毎日の生活の中でたった10秒だけ視覚やタイマーに任せる」方が、脳の実行機能に10倍定着しやすいことがわかっています。\n\n【② 忙しい親御さんのための「時短・自動化」3つの一手】\n1. 親の口（説教）を「アプリのタイマーと絵カード」に外注する：親が何度も言い聞かせる代わりに、このアプリの「⏳ タイマー（2分）」や「📋 やることリスト」を子どもに渡して、機械に合図を出させます（親のエネルギー消費ゼロ）。\n2. しつけの優先順位を「命と安全の2つだけ」に絞る：「道路に飛び出さない」「人を叩かない」の2つ以外は、今は目をつぶって後回し（30点合格）にして大丈夫です。\n3. 1日1回「寝る前の30秒ハグ」だけ残す：日中まったくしつけや関わりができなくても、布団に入ってから30秒だけ背中をトントンして「大好きだよ」と伝えるだけで、子どもの心の栄養は満タンになります。\n\n【③ 逆効果になりやすいNG対応】\n・時間がない焦りから「早くしなさい！なんでできないの！」とイライラしながら叱ること（親も子も消耗し、結局さらに時間がかかります）。',
    ],
    en: ['When you have zero time, outsource reminders to visual timers and routine cards, narrow rules down to safety only, and keep just 30 seconds of warm connection at bedtime.'],
    es: ['Cuando no tienes tiempo, delega los recordatorios al temporizador visual, limita las reglas solo a la seguridad y guarda 30 segundos de abrazo al dormir.'],
    pt: ['Quando não há tempo, delegue os lembretes ao timer visual, limite as regras à segurança e reserve 30 segundos de carinho ao dormir.'],
    vi: ['Khi không có thời gian, hãy để đồng hồ đếm ngược nhắc nhở thay bạn, chỉ giữ quy tắc an toàn và dành 30 giây ôm con trước khi ngủ.'],
    zh: ['没时间管教时，把提醒交给可视化计时器，规则只保留“安全底线”，睡前只需30秒温暖拥抱即可。'],
    ko: ['시간이 없을 땐 시각 타이머에 알림을 맡기고, 규칙은 안전 2가지만 남긴 뒤 잠들기 전 30초 포옹만 챙겨주세요.'],
    tl: ['Kapag walang oras, ipaubaya ang paalala sa visual timer, itira lang ang safety rules, at maglaan ng 30 segundong yakap bago matulog.'],
    th: ['เมื่อไม่มีเวลา ให้ตัวจับเวลาช่วยเตือนแทนคุณ เน้นแค่กฎความปลอดภัย และกอดลูก 30 วินาทีก่อนนอนก็เพียงพอแล้วค่ะ'],
  },
  hitting: {
    ja: [
      'お友達に手が出てしまい、相手の親御さんにも謝って肩身が狭い思いをしておられるのですね…毎日本当に神経をすり減らして頑張っておられますね🌷\n\n【① なぜ手が出てしまうのか（脳の仕組み）】\n幼児〜低学年は、言葉で気持ちを整理する力やブレーキ役（前頭前野）がまだ発達途中です。「嫌だ！」「貸して！」という言葉が口から出るより0.5秒早く手が動いてしまう反射であり、性格や育て方のせいではありません。\n\n【② 現実的な3つの解決ステップ】\n1. 園の先生に「事前配置」をお願いする：連絡帳や面談で「おもちゃの取り合いや切り替えの場面だけ、先生の目線を1人分近くに置いてもらえませんか」と具体的に相談するのが最も効果的です。\n2. 相手の親御さんとは「先生を間に挟む」：親同士だけで直接やり取りすると消耗します。まず担任の先生に事実確認と謝罪の橋渡しをお願いし、園と連携している姿勢を伝えてもらいましょう。\n3. 落ち着いている時の代替行動練習：このアプリの「🎮 脳トレ → 🛡️ おともだち練習」や「💥 イライラ爆発道場」で、『手が出る前にその場を離れる・先生を呼ぶ』パターンをクイズ感覚で練習しましょう。\n\n【③ 逆効果になりやすいNG対応】\n・「なんで叩いたの！謝りなさい！」と興奮している最中に長々と説教すること（脳がパニック状態で言葉が入らず、かえって他害が増えます）。',
      '手が出るトラブルを減らす一番の近道は「叱ること」ではなく「環境を1ミリ変えること」です🌱 先生に『どんな時間帯（お腹が空く前・騒がしい時・順番待ち）に手が出やすいか』を一緒に記録してもらうと、先回りして防げるようになりますよ。',
    ],
    en: ['Hitting happens when emotional impulse moves faster than developing language skills. Ask teachers for close supervision during transitions, let the school mediate with parents, and practice calm alternatives when relaxed.'],
    es: ['Golpear ocurre cuando el impulso actúa antes que el lenguaje. Pide apoyo cercano a la maestra en transiciones y deja que la escuela medie.'],
    pt: ['Bater acontece quando o impulso age antes da fala. Peça apoio próximo à professora nas transições e deixe a escola mediar.'],
    vi: ['Đánh bạn xảy ra khi xung động nhanh hơn ngôn ngữ. Hãy nhờ giáo viên hỗ trợ sát sao lúc chuyển hoạt động.'],
    zh: ['动手往往是因为情绪冲动快于语言表达。请老师在活动切换时多加留意，并由园方协助沟通。'],
    ko: ['친구에게 손이 나가는 것은 언어보다 충동이 먼저 반응하기 때문입니다. 전환 시간에 선생님의 밀착 지도를 요청해 보세요.'],
    tl: ['Nangyayari ang pananakit kapag mas mabilis ang bugso ng damdamin kaysa sa salita. Humingi ng gabay sa guro sa oras ng transition.'],
    th: ['การเผลอตีเกิดจากแรงกระตุ้นทางอารมณ์ที่เร็วกว่าคำพูด ลองขอให้คุณครูช่วยดูแลใกล้ชิดช่วงเปลี่ยนกิจกรรมนะคะ'],
  },
  gifted_2e: {
    ja: ['知的好奇心や理解力がとても高い一方で、集団のペースや感情のコントロールにギャップがあり、「どこに相談しても贅沢な悩みと言われそうで孤独…」と感じておられるのですね🌷 それは『ギフテッド／2E（高い知性と発達特性の併存）』のお子さんによく見られる大切なサインです。\n\n【脳の仕組みと3つの現実的なサポート策】\n1. 「過度激動（OE）」を知っておく：知性が高いお子さんは、感情・想像力・感覚のアンテナも人一倍敏感で、退屈や不公平さに対して強いストレス反応が出やすい特徴があります。\n2. 家では「好きな探究」の天井を外す：学校の枠に合わせ続けると心が枯れてしまうため、家では宇宙・科学・プログラミング・図鑑など、お子さんが夢中になれる深いテーマを思いきり探究させてあげてください（アプリの『ことば博士 Lv.6』もぜひ活用してください）。\n3. 先生には「できる子」ではなく「退屈と感覚の配慮」を伝える：授業が退屈で荒れてしまう時は、先生に発展課題や読書・自由帳などの逃げ道を作ってもらうと落ち着きやすくなります。\n\n📝【そのまま使える先生への相談文例】\n「いつもありがとうございます。家庭では宇宙や科学などの深い調べ学習に強い関心を示す一方で、待ち時間や反復練習になると集中が切れやすい様子があります。もし課題を早く終えた際、静かに図鑑を読んだり自由帳に考えをまとめたりする時間を認めていただけると、本人も安心して授業に参加できそうです。ご相談させてください。」'],
    en: ['High curiosity paired with emotional intensity or school boredom is common in gifted / 2E children. Give them deep intellectual challenges at home and ask teachers for enrichment or quiet reading options when work finishes early.'],
    es: ['Una gran curiosidad junto con intensidad emocional o aburrimiento escolar es común en niños superdotados / 2E. Ofrécele retos profundos en casa y pide actividades de ampliación en la escuela.'],
    pt: ['Alta curiosidade junto com intensidade emocional ou tédio escolar é comum em crianças superdotadas / 2E. Ofereça desafios profundos em casa e peça atividades extras na escola.'],
    vi: ['Trí tò mò cao đi kèm nhạy cảm cảm xúc hoặc chán nản ở trường rất thường gặp ở trẻ năng khiếu / 2E. Hãy cho con khám phá chủ đề sâu ở nhà và trao đổi với giáo viên về bài tập mở rộng nhé.'],
    zh: ['高求知欲伴随情绪敏感或课堂无聊是资优/双重特殊（2E）孩子的常见特征。在家中为孩子提供深度探索的素材，并与老师沟通在提前完成作业时允许阅读或拓展思考。'],
    ko: ['높은 지적 호기심과 함께 정서적 예민함이나 수업 지루함을 겪는 것은 영재/2E 아이들에게 흔한 모습입니다. 집에서는 깊은 탐구 주제를 열어주고, 학교에는 심화 활동이나 독서 시간을 요청해 보세요.'],
    tl: ['Ang mataas na kuryosidad na may kasamang matinding emosyon o pagkabagot sa klase ay karaniwan sa gifted / 2E na bata. Bigyan siya ng malalim na paksa sa bahay at humingi ng enrichment sa guro.'],
    th: ['ความอยากรู้อยากเห็นสูงควบคู่กับความอ่อนไหวทางอารมณ์หรือความเบื่อหน่ายในห้องเรียนพบได้บ่อยในเด็กกลุ่ม Gifted / 2E ลองเปิดโอกาสให้ลูกค้นคว้าเรื่องที่สนใจอย่างลึกซึ้งที่บ้าน และขอครูให้มีกิจกรรมเสริมเวลาทำงานเสร็จเร็วค่ะ'],
  },
  panic: {
    ja: [
      'かんしゃくやパニックの嵐の中、本当によく耐えておられますね🌊\n\n【① なぜパニックが起きるのか（脳の仕組み）】\nパニック中の脳は、警報装置（扁桃体）が暴走して「火事だ！逃げろ！」と叫んでいる状態です。この状態では耳や言葉を理解する回路が一時的にシャットダウンしているため、どんな正論も届きません。\n\n【② 嵐を鎮める具体的な3つの一手】\n1. まず「安全確保」と「刺激カット」：危険な物を遠ざけ、テレビを消し、部屋の照明を少し落として感覚の刺激を減らします。\n2. 声かけは「短く・低く・1フレーズだけ」：「大丈夫、そばにいるよ」とだけ伝え、あとは静かに見守ります（アドレナリンのピークが下がるまで約20〜40秒〜数分かかります）。\n3. 落ち着いたあとのクールダウン：泣き止んだら、このアプリの「💥 イライラ爆発＆クールダウン（25回連打＋3秒吸って6秒吐く呼吸）」を一緒にやって自律神経を整えましょう。\n\n【③ 逆効果になりやすいNG対応】\n・泣き叫んでいる最中に「いい加減にしなさい！」「理由を言いなさい！」と大きな声で問い詰めること（火に油を注ぎ、パニック時間が倍増します）。',
      'パニックは「わざと困らせている」のではなく「脳のブレーカーが落ちた状態」です🌱 嵐が完全に過ぎ去ってから、温かいお茶を一口飲ませてあげるだけで十分100点満点ですよ。',
    ],
    en: ['During a meltdown, the brain alarm center shuts down verbal processing. Reduce noise/light, stay nearby calmly with one short phrase, and wait until the storm passes before talking.'],
    es: ['Durante una crisis, el cerebro bloquea las palabras. Reduce estímulos, acompaña en calma con una frase corta y espera a que pase.'],
    pt: ['Durante uma crise, o cérebro bloqueia palavras. Reduza estímulos, fique por perto com calma e espere a tempestade passar.'],
    vi: ['Khi khủng hoảng, não bộ tạm ngắt tiếp nhận lời nói. Hãy giảm tiếng ồn và ở bên cạnh bình tĩnh chờ cơn bão qua.'],
    zh: ['情绪崩溃时大脑会暂时关闭语言理解。请减少声光刺激，安静陪伴并等情绪风暴过去后再沟通。'],
    ko: ['패닉 상태에서는 뇌가 말귀를 닫아버립니다. 소음과 빛을 줄이고 짧은 한마디만 건넨 뒤 진정될 때까지 곁을 지켜주세요.'],
    tl: ['Sa oras ng meltdown, nagsasara ang pag-unawa sa salita. Bawasan ang ingay at manatili sa tabi nang kalmado.'],
    th: ['ช่วงที่ลูกอาละวาด สมองส่วนรับฟังคำพูดจะปิดชั่วคราว ลดเสียงและแสง แล้วอยู่ข้างๆ อย่างสงบจนกว่าจะคลี่คลายนะคะ'],
  },
  school: {
    ja: [
      '園や学校への行き渋り、毎朝本当に胃が痛くなりますよね🌱\n\n【① なぜ集団や登園がしんどいのか（脳の仕組み）】\n集団生活は、話し声・チャイム・照明・予定変更など情報量が膨大です。感覚や共感性が高いお子さんにとっては「毎日フルマラソンを走っている」のと同じくらい脳が疲労し、朝の腹痛や固まりとしてSOSが出ます。\n\n【② 今日からできる具体的な3つの一手】\n1. 前の晩に「見通し」を共有する：朝バタバタする前（前夜）に、明日の時間割・持ち物・誰が迎えに行くかを一緒に確認して不安を減らします。\n2. スモールゴール（0時間授業作戦）：先生と事前に相談し、「門まで行って先生にタッチしたら帰ってOK」「保健室や別室で10分過ごせたら花丸」とハードルを極限まで下げます。\n3. 帰宅後30分の「質問禁止タイム」：帰ってきたら「今日どうだった？」「何したの？」と聞くのを30分お休みし、好きな遊びやゴロゴロする時間で脳を回復させます。\n\n【③ 逆効果になりやすいNG対応】\n・「みんな行ってるよ」「休むとクセになるよ」と正論で追い詰めること（安心の安全基地がなくなり、かえって長期化しやすくなります）。\n\n📝【そのまま使える連絡帳・先生への相談文例】\n「いつも温かく見守っていただきありがとうございます。最近、朝の登園（登校）前に緊張が強くなる様子があり、まずは『門まで行って先生にご挨拶できたら花丸』という小さな目標から始めたいと考えております。もし難しそうな時は無理せず一度連れ帰るか、別室で少し落ち着く時間をいただけると大変助かります。ご相談させてください。」',
      '行き渋りがあるときは「行かせること」よりも「親子の信頼関係（安心基地）を守ること」が一番の近道です🌷 まずは「門まで行けたら大成功」の小さな階段から一緒に登ってみましょう。',
    ],
    en: ['Group settings overwhelm sensitive brains with noise and sudden changes. Preview tomorrow schedule the night before, agree on tiny goals with teachers (like touching the gate), and avoid questioning right after school.'],
    es: ['El entorno escolar satura cerebros sensibles. Anticipa el horario la noche anterior y acuerda metas pequeñas con la maestra.'],
    pt: ['O ambiente escolar sobrecarrega cérebros sensíveis. Antecipe a rotina na noite anterior e combine pequenas metas com a professora.'],
    vi: ['Môi trường tập thể dễ làm quá tải giác quan. Hãy xem trước lịch trình từ tối hôm trước và đặt mục tiêu nhỏ cùng giáo viên.'],
    zh: ['集体环境容易让敏感的大脑超负荷。请在前一晚提前预览明天安排，并与老师约定“走到校门就算成功”的小目标。'],
    ko: ['집단생활은 예민한 뇌에 큰 피로를 줍니다. 전날 밤에 내일 일정을 미리 확인하고 선생님과 작은 목표를 정해보세요.'],
    tl: ['Nakakapagod ang grupo sa sensitibong isip. Ihanda ang schedule kinagabihan at magtakda ng maliliit na goal kasama ang guro.'],
    th: ['สภาพแวดล้อมกลุ่มทำให้สมองล้าได้ง่าย ลองทบทวนตารางพรุ่งนี้ตั้งแต่ตอนเย็น และตั้งเป้าหมายเล็กๆ ร่วมกับคุณครูนะคะ'],
  },
  friend: {
    ja: [
      'お友達との関わりやコミュニケーション、親として一番心配になりますよね🤝\n\n【① なぜお友達トラブルが起きやすいのか（脳の仕組み）】\n「相手がどう思っているか想像する力（心の理論）」や「負けた悔しさを切り替える力」は、脳の発達ペースによって2〜3年の個人差があります。悪気があるのではなく、ルールや気持ちの翻訳が追いついていないだけです。\n\n【② 社会性を育てる具体的な3つの一手】\n1. 遊びの前に「終わりのルール」を1つだけ決める：「タイマーが鳴ったら交代しようね」「負けても『もう1回！』って言おうね」と事前に言葉を渡しておきます。\n2. 親が「通訳」になる：「貸してって言いたかったんだね」「悔しかったんだね」と、子どもの気持ちを短い言葉に翻訳して代弁してあげます。\n3. ゲーム感覚での事前練習：このアプリの「🎮 脳トレ → 🛡️ おともだち練習」で、負けた時や予定が変わった時の切り替えパターンを楽しく練習しましょう。\n\n【③ 逆効果になりやすいNG対応】\n・お友達の前で「なんでそんな意地悪するの！」と人格を否定して叱ること（自尊心が傷つき、さらに防衛的になってしまいます）。',
      '最初から上手に遊べなくて当たり前です🌱 まずは「10分だけ同じ空間で遊べたら大成功」と短時間から成功体験を積ませてあげましょう。',
    ],
    en: ['Social rules and losing gracefully develop at different speeds. Pre-teach one simple phrase before play, act as an emotional translator, and practice scenarios in the Social Quiz.'],
    es: ['Las habilidades sociales maduran a distinto ritmo. Ensaya una frase corta antes de jugar y traduce sus emociones con calma.'],
    pt: ['Habilidades sociais amadurecem em ritmos diferentes. Ensaie uma frase curta antes de brincar e traduza as emoções dele.'],
    vi: ['Kỹ năng xã hội phát triển theo nhịp độ riêng. Hãy dạy trước một câu ngắn trước khi chơi và làm người phiên dịch cảm xúc cho con.'],
    zh: ['社交与输赢情绪管理因人而异。玩耍前先约定一句简单规则，做孩子的情绪翻译官，并用社交小测验提前练习。'],
    ko: ['사회성과 감정 조절은 발달 속도가 다릅니다. 놀이 전 짧은 규칙 한 가지를 미리 정하고 아이의 마음을 통역해 주세요.'],
    tl: ['Iba-iba ang bilis ng pag-unlad sa pakikipagkapwa. Magturo ng isang maikling linya bago maglaro at maging tagasalin ng damdamin niya.'],
    th: ['ทักษะสังคมพัฒนาช้าเร็วต่างกัน ลองตกลงกติกาสั้นๆ 1 ข้อก่อนเล่น และช่วยแปลความรู้สึกของลูกเป็นคำพูดนะคะ'],
  },
  anger: {
    ja: [
      'つい怒りすぎてしまって、夜にお子さんの寝顔を見ながら自己嫌悪になってしまうのですね…それだけ真剣にお子さんを愛している証拠です💐\n\n【① なぜ親も怒りが止まらなくなるのか（生理学の仕組み）】\n親の脳も、睡眠不足やストレスが重なると扁桃体からアドレナリンが急噴出し、理性を保つ前頭前野が6秒間フリーズします。怒りすぎてしまうのはあなたの性格が悪いのではなく、脳の疲労限界サインです。\n\n【② 怒りの連鎖を止める具体的な3つの一手】\n1. 最初の「6秒」だけその場を離れる：怒鳴りそうになったら「ちょっとトイレ！」「お茶飲む！」と言って物理的に1歩離れ、最初の6秒をやり過ごします。\n2. このアプリの「16秒ブレーキ」を押す：「💝 おとな相談」の上にある『🛑 今すぐ16秒ブレーキを開始』を押して、6秒待機＋10秒の深い呼吸をやってみてください。\n3. 仲直りは「短く・明るく」：落ち着いたあと「さっきは大きな声出してごめんね。大好きだよ」とハグするだけで、子どもの心の傷は完全に修復されます（愛着の修復）。\n\n【③ 逆効果になりやすいNG対応】\n・「私はダメな母親（父親）だ」と自分を責め続けること（親の自己嫌悪はストレスホルモンを増やし、翌日さらに怒りやすくなる悪循環を生みます）。',
      '心理学では「30%うまくいけば立派な養育（ほどよい親）」と言われています🌷 怒りすぎた日があっても、最後に「大好きだよ」と伝えられたらそれで100点満点です！',
    ],
    en: ['Losing your temper is a sign of exhaustion, not bad parenting. Step away for 6 seconds, use the 16s Parent Brake, and repair warmly afterwards with a quick hug.'],
    es: ['Perder la paciencia es señal de agotamiento. Aléjate 6 segundos, usa el freno de 16s y repara luego con un abrazo.'],
    pt: ['Perder a paciência é sinal de exaustão. Afaste-se por 6 segundos, use o freio de 16s e repare depois com um abraço.'],
    vi: ['Nóng giận là dấu hiệu cha mẹ đang quá tải. Hãy bước ra ngoài 6 giây, dùng phanh 16 giây và ôm con làm hòa sau đó.'],
    zh: ['发火是身心疲惫的信号，不是你不爱孩子。请先离开现场6秒，使用16秒冷静刹车，事后用一个拥抱修复关系即可。'],
    ko: ['화를 내는 것은 부모가 지쳤다는 신호일 뿐입니다. 6초만 자리를 피하고 16초 브레이크를 쓴 뒤 따뜻하게 안아주세요.'],
    tl: ['Ang pagkawala ng pasensya ay senyales ng pagod. Lumayo nang 6 na segundo, gamitin ang 16s brake, at yakapin siya pagkatapos.'],
    th: ['การเผลอดุเป็นสัญญาณว่าคุณพ่อคุณแม่เหนื่อยล้า ลองเดินเลี่ยงออกมา 6 วินาที ใช้เบรก 16 วินาที แล้วกอดคืนดีกันนะคะ'],
  },
  sibling: {
    ja: [
      '兄弟・姉妹の関わりや上の子・下の子への接し方、毎日バランスを取るのが本当に大変ですよね🌱\n\n【① なぜ兄弟トラブルが起きやすいのか】\n子どもにとって親の愛情は「生存に関わる一番大切な資源」です。下の子に手がかかると、上の子は「自分の居場所が奪われた」と感じてわざと困らせる行動（試し行動）をとることがあります。\n\n【② 具体的な3つの一手】\n1. 1日5分だけの「ひとりじめタイム」：タイマーを5分だけセットし、下の子を別の部屋や家族に任せて「今はあなただけの時間だよ」と1対1で遊びます。\n2. 「お兄ちゃん（お姉ちゃん）なんだから」を封印する：年齢ではなく「〇〇くん（ちゃん）が手伝ってくれて助かったよ」と個人として認めます。\n3. 取り合いは「タイマー交代」：親が裁くのではなく、このアプリの「⏳ タイマー（2分）」を使って機械に交代を知らせてもらうと納得しやすくなります。\n\n【③ 逆効果になりやすいNG対応】\n・兄弟の前で「〇〇ちゃんはできるのに、なんであなたはできないの！」と比較すること（強い劣等感と兄弟への敵意を生みます）。',
      '1日たった5分でも「自分だけを見てくれた時間」があると、子どもの心は驚くほど安定します🌷',
    ],
    en: ['Give each child 5 minutes of undivided 1-on-1 attention daily, avoid comparing siblings, and let the visual timer decide turn-taking.'],
    es: ['Dedica 5 minutos exclusivos al día a cada hijo, evita comparaciones y usa el temporizador visual para turnos.'],
    pt: ['Dedique 5 minutos exclusivos por dia a cada filho, evite comparações e use o timer visual para turnos.'],
    vi: ['Hãy dành 5 phút riêng tư mỗi ngày cho từng bé, tránh so sánh và dùng đồng hồ đếm ngược để chia lượt chơi.'],
    zh: ['每天给每个孩子5分钟一对一专属陪伴，避免兄弟姐妹间对比，用可视化计时器来决定轮流时间。'],
    ko: ['하루 5분이라도 각 아이와 1대1 시간을 갖고, 형제간 비교를 피하며, 시각 타이머로 순서를 정해보세요.'],
    tl: ['Maglaan ng 5 minutong 1-on-1 sa bawat anak araw-araw, iwasan ang pagkumpara, at gamitin ang timer sa pagpapalitan.'],
    th: ['แบ่งเวลา 1 ต่อ 1 วันละ 5 นาทีให้ลูกแต่ละคน หลีกเลี่ยงการเปรียบเทียบ และใช้ตัวจับเวลาช่วยแบ่งรอบเล่นนะคะ'],
  },
  morning: {
    ja: [
      '朝の支度、時間が迫る中で「早くしなさい！」と叫びたくなりますよね🌅\n\n【① なぜ朝スムーズに動けないのか（脳の仕組み）】\n発達特性のあるお子さんは、頭の中で「次に何をすべきか」を順番に組み立てる力（実行機能）がゆっくりなため、言葉で「早く支度して！」と言われると情報量が多すぎてフリーズしてしまいます。\n\n【② 朝がスムーズになる具体的な3つの一手】\n1. 言葉ではなく「絵カード」を見せる：このアプリの「📋 やること → 🌅 まいにちの じゅんび（あさ）」を開き、子ども自身にタップしてチェック（✅）をつけさせます。\n2. 指示は「1回に1つだけ」：「着替えて顔洗って歯磨きして」ではなく、「まずズボンをはこう！」と1つずつ区切ります。\n3. 2分チャレンジでゲーム化：「このタイマーが鳴るまでに靴下はけるかな？よーいドン！」と遊びに変えると脳のドーパミンが出て動きやすくなります。\n\n【③ 逆効果になりやすいNG対応】\n・遠くのキッチンから「早くしなさい！遅れるよ！」と何度も怒鳴り続けること（耳からの指示は脳に届かず、焦りだけが増えます）。',
      '朝の支度は「3つできたら花丸！」くらいにハードルを下げて大丈夫です☀️ まずは1つできたらハイタッチしましょう！',
    ],
    en: ['Break morning tasks into one visual step at a time using the Routine cards instead of shouting multiple instructions from afar.'],
    es: ['Divide la rutina matutina en un paso visual a la vez usando las tarjetas en lugar de dar varias órdenes seguidas.'],
    pt: ['Divida a rotina da manhã em um passo visual de cada vez usando os cartões em vez de dar várias ordens.'],
    vi: ['Hãy chia việc buổi sáng thành từng bước trực quan bằng thẻ hình thay vì nhắc nhiều việc cùng lúc.'],
    zh: ['用可视化日程卡把早晨任务拆成“一次只做一件事”，避免远距离连续催促。'],
    ko: ['아침 준비는 그림카드를 활용해 한 번에 한 가지씩 시각적으로 안내하는 것이 가장 효과적입니다.'],
    tl: ['Hatiin ang gawain sa umaga sa paisa-isang visual step gamit ang routine cards sa halip na magmadali sa salita.'],
    th: ['แบ่งกิจวัตรตอนเช้าเป็นทีละขั้นตอนด้วยบัตรภาพ แทนการสั่งหลายอย่างพร้อมกันนะคะ'],
  },
  homework: {
    ja: [
      '宿題や机に向かう時間、親子ともに一番バトルになりやすい時間ですよね✏️\n\n【① なぜ宿題を始められないのか（脳の仕組み）】\n「プリント全部やる」というゴールが大きすぎると、脳が圧倒されて強い拒否反応を起こします。最初の1問を始めるまでが一番エネルギーを使うため、ハードルを極限まで下げるのがコツです。\n\n【② 宿題が動き出す具体的な3つの一手】\n1. 「名前だけ書いたら終わりにしていいよ」作戦：まず鉛筆を持って名前を書くことだけをゴールにします（作業興奮により、書き始めると意外と1問目も進みます）。\n2. 「2分だけタイマー」：このアプリの「⏱️ 2ふんチャレンジ」を使い、「2分だけ集中して、鳴ったら休憩！」と短時間で区切ります。\n3. 机の上を真っ白にする：視界におもちゃやマンガが入ると脳がそちらに注意を奪われるため、机の上には「今やるプリント1枚と鉛筆だけ」を置きます。\n\n【③ 逆効果になりやすいNG対応】\n・疲れて泣いているのに「終わるまで寝かせないよ！」と何時間も机に縛り付けること（勉強そのものがトラウマになってしまいます）。',
      'どうしても無理な日は、連絡帳に「今日は疲労が強いため1問だけ取り組みました」と書いて先生に任せて大丈夫です🌷',
    ],
    en: ['Lower the starting barrier: set a 2-minute timer, clear distractions off the desk, and celebrate just writing their name or doing 1 problem.'],
    es: ['Baja la barrera inicial: pon un temporizador de 2 minutos, despeja la mesa y celebra hacer solo 1 ejercicio.'],
    pt: ['Diminua a barreira inicial: use um timer de 2 minutos, limpe a mesa e comemore fazer apenas 1 questão.'],
    vi: ['Hãy hạ thấp rào cản bắt đầu: bật đồng hồ 2 phút, dọn sạch bàn học và khen ngợi khi con làm được 1 câu.'],
    zh: ['降低启动门槛：先定2分钟计时器，清空桌面杂物，只要写出名字或完成1道题就给予肯定。'],
    ko: ['시작 장벽을 낮춰주세요. 2분 타이머를 맞추고 책상을 비운 뒤 이름 쓰기나 1문제만 풀어도 크게 칭찬해 주세요.'],
    tl: ['Ibaba ang hadlang sa pagsisimula: mag-set ng 2-minute timer, linisin ang mesa, at ipagdiwang kahit 1 tanong lang.'],
    th: ['ลดความยากตอนเริ่มต้น: ตั้งเวลา 2 นาที เคลียร์โต๊ะให้โล่ง และชมเชยแม้ทำได้เพียง 1 ข้อนะคะ'],
  },
  sleep: {
    ja: [
      '夜の寝かしつけ、なかなか寝てくれないと親も休めず本当につらいですよね🌙\n\n【① なぜ夜になっても脳が眠れないのか（生理学の仕組み）】\n発達特性のあるお子さんは、日中に受けた刺激を夜になっても脳が処理し続けていたり、睡眠ホルモン（メラトニン）の分泌リズムがゆっくりだったりします。また、スマホやテレビの強い光はメラトニンを止めてしまいます。\n\n【② 眠りに入りやすくなる具体的な3つの一手】\n1. 寝る30分前に「光と音」をダウン：テレビやスマホを消し、部屋の照明を暖色や豆電球にして脳に「もう夜だよ」と合図を送ります。\n2. 「3秒吸って・6秒吐く」の布団呼吸：布団に入ったら、このアプリの呼吸リズム（3秒吸って・6秒吐く）を親子で3回だけ一緒にやると、副交感神経が働いて体がポカポカしてきます。\n3. 寝る前のルーティン固定：「トイレ → はみがき → 絵本1冊 → 電気を消す」の順番を毎日同じにすることで、脳が自然と入眠モードに入ります。\n\n【③ 逆効果になりやすいNG対応】\n・布団の中で「早く寝なさい！目をつぶりなさい！」と叱ること（交感神経が刺激されて目が冴えてしまいます）。',
      '眠れなくても「目をつぶって横になっているだけで体の疲れは80%取れるよ」と伝えてあげると、お子さんも安心して眠りにつきやすくなります🌷',
    ],
    en: ['Dim lights 30 minutes before bed, keep a consistent bedtime routine, and do three slow 3s-inhale / 6s-exhale breaths together under the blanket.'],
    es: ['Baja las luces 30 minutos antes de dormir, mantén una rutina fija y hagan 3 respiraciones lentas juntos.'],
    pt: ['Diminua as luzes 30 minutos antes de dormir, mantenha uma rotina fixa e façam 3 respirações lentas juntos.'],
    vi: ['Giảm ánh sáng trước khi ngủ 30 phút, giữ thói quen cố định và cùng hít thở chậm 3 nhịp trên giường.'],
    zh: ['睡前30分钟调暗灯光，保持固定睡前流程，并在被窝里一起做3次“吸气3秒、呼气6秒”的慢呼吸。'],
    ko: ['잠들기 30분 전 조명을 낮추고 일정한 수면 루틴을 유지하며 이불 속에서 3초 들이마시고 6초 내쉬는 호흡을 함께 해보세요.'],
    tl: ['Hinaan ang ilaw 30 minuto bago matulog, panatilihin ang routine, at huminga nang mabagal nang 3 beses nang magkasama.'],
    th: ['หรี่ไฟก่อนนอน 30 นาที รักษากิจวัตรก่อนนอนให้สม่ำเสมอ และฝึกหายใจช้าๆ 3 รอบด้วยกันบนที่นอนนะคะ'],
  },
  eat: {
    ja: [
      '食事や偏食、毎日栄養を考えて作っているからこそ食べないと悲しくなりますよね🍚\n\n【① なぜ特定の食べ物を受け付けないのか（感覚の仕組み）】\nお子さんの偏食は「わがまま」ではなく、口の中の触覚・味覚・嗅覚が人一倍敏感なため、特定の食感（ネバネバ・シャキシャキ）や匂いが「危険な異物」のように感じられていることが多いです。\n\n【② 食事のストレスを減らす具体的な3つの一手】\n1. 「一口だけ・舐めるだけ」で100点満点：無理に飲み込ませず、「お皿に乗せられたら合格」「ペロッと舐めたら大冒険！」とスモールステップにします。\n2. 食べられる「安心メニュー」を1品必ず置く：食卓に1つでも確実に食べられる物（白ごはん・パン・好きな果物など）があると、安心して新しい物にも挑戦しやすくなります。\n3. 食事時間を「20〜25分」で切り上げる：ダラダラ食べさせず、時間が来たら「ごちそうさま！」と笑顔で切り上げる方が次の食事への意欲が育ちます。\n\n【③ 逆効果になりやすいNG対応】\n・「これを食べないとデザートなし！」「全部食べるまで席を立たせない！」と強制すること（食事そのものが恐怖体験になり、偏食がさらに強まります）。',
      '1日単位ではなく「1週間単位で何かしら栄養が取れていれば大丈夫！」と肩の力を抜いてくださいね🌷',
    ],
    en: ['Picky eating is often sensory sensitivity, not stubbornness. Keep one safe food on the plate, celebrate tiny tastes without pressure, and end meals calmly after 20-25 minutes.'],
    es: ['La selectividad alimentaria suele ser sensibilidad sensorial. Incluye siempre un alimento seguro y evita presionar.'],
    pt: ['A seletividade alimentar costuma ser sensibilidade sensorial. Inclua sempre um alimento seguro e evite pressionar.'],
    vi: ['Kén ăn thường do nhạy cảm giác quan. Hãy luôn có 1 món quen thuộc trên bàn và không ép buộc trẻ.'],
    zh: ['挑食多半源于感官敏感而非任性。餐桌上保留一道孩子安心的食物，不强迫进食，20-25分钟愉快结束即可。'],
    ko: ['편식은 고집이 아니라 감각 예민함 때문인 경우가 많습니다. 안심하고 먹을 수 있는 메뉴 1가지를 곁들이고 강요하지 마세요.'],
    tl: ['Ang pagiging mapili sa pagkain ay madalas dahil sa sensory sensitivity. Maglagay ng isang safe food at huwag pilitin.'],
    th: ['การเลือกกินมักเกิดจากความไวต่อประสาทสัมผัส ลองมีเมนูที่ลูกกินได้แน่ๆ 1 อย่างบนโต๊ะและไม่บังคับฝืนใจนะคะ'],
  },
  support: {
    ja: [
      '一人で抱え込まずに相談先を探そうとされたこと、本当に素晴らしい一歩です🏥\n\n【相談窓口をスムーズに活用する3つのコツ】\n1. まず一番身近な無料窓口へ：お住まいの市区町村の「保健センター」または「子育て支援課・児童発達支援センター」は、診断がなくても無料で相談でき、地域の療育やペアレントトレーニングを案内してくれます。\n2. このアプリの「相談メモ」を見せる：上の黄色いボタン『📋 窓口で見せる「相談メモ」』を押すと、お子さんの特性や希望が整理されたメモが出るので、窓口でそのまま見せるだけで説明の負担が減ります。\n3. 成長レポートを活用する：「家庭での取り組みメモをコピー」で出力した記録を小児科や相談員さんに見せると、家庭での様子が正確に伝わります。',
    ],
    en: ['Reaching out for support is a huge step. Use the blue/green buttons above to find your local public child development center or pediatric clinic, and show the yellow Consultation Card to save energy explaining.'],
    es: ['Buscar apoyo es un gran paso. Usa los botones de arriba para encontrar centros públicos y muestra la tarjeta de consulta.'],
    pt: ['Buscar apoio é um grande passo. Use os botões acima para encontrar centros públicos e mostre o cartão de consulta.'],
    vi: ['Tìm kiếm sự hỗ trợ là một bước tiến lớn. Hãy dùng các nút phía trên để tìm trung tâm hỗ trợ gần nhất.'],
    zh: ['主动寻求支持是非常棒的一步。点击上方按钮即可搜索当地官方儿童发育支持中心，并直接出示黄色咨询卡。'],
    ko: ['도움을 찾으려는 것 자체가 큰 걸음입니다. 위 버튼을 눌러 가까운 공공 발달지원센터를 찾고 상담 메모 카드를 보여주세요.'],
    tl: ['Malaking hakbang ang paghingi ng tulong. Gamitin ang mga button sa itaas para mahanap ang support center at ipakita ang consultation card.'],
    th: ['การขอความช่วยเหลือคือก้าวที่ยอดเยี่ยมมาก กดปุ่มด้านบนเพื่อค้นหาศูนย์ช่วยเหลือใกล้บ้านและยื่นบัตรสื่อสารได้เลยค่ะ'],
  },
  general: {
    ja: [
      'お話ししてくださってありがとうございます🌷 毎日お子さんのことを一番に考えているあなたは本当に素敵です。\n\nもしよろしければ、今一番気になっている場面（例：「幼稚園でお友達を叩いてしまう」「朝の支度が進まない」「かんしゃくが激しい」「つい怒りすぎてしまう」など）を一言書いて送ってみてください。脳や発達の仕組みに合わせた【①理由 ②今日からできる3つの具体策 ③避けたいNG対応】をすぐにお伝えしますね。',
      '上の地域欄に都道府県や市区町村名（例：岐阜県・岐阜市など）を入れていただくと、近くの公的発達相談窓口や小児科クリニックもすぐに検索できますよ。',
    ],
    en: ['Thank you for sharing 🌷 Tell me a specific moment (such as hitting at preschool, morning routines, meltdowns, or feeling overwhelmed), and I will share brain-based reasons, 3 practical steps, and what to avoid.'],
    es: ['Gracias por compartir 🌷 Cuéntame una situación concreta y te daré 3 pasos prácticos basados en el desarrollo.'],
    pt: ['Obrigada por compartilhar 🌷 Conte uma situação específica e darei 3 passos práticos baseados no desenvolvimento.'],
    vi: ['Cảm ơn bạn đã chia sẻ 🌷 Hãy kể một tình huống cụ thể để nhận 3 bước giải pháp thực tế nhé.'],
    zh: ['谢谢你愿意倾诉🌷 欢迎输入具体困扰场景（如幼儿园打人、晨间拖延、情绪崩溃等），我将为你提供原因分析与3个具体对策。'],
    ko: ['이야기해 주셔서 감사해요 🌷 구체적인 상황(친구와 다툼, 아침 준비, 떼쓰기 등)을 적어주시면 뇌 발달 원리와 3가지 실천 방법을 알려드릴게요.'],
    tl: ['Salamat sa pagbabahagi 🌷 Magkwento ng partikular na sitwasyon para mabigyan kita ng 3 praktikal na hakbang.'],
    th: ['ขอบคุณที่เล่าให้ฟังนะคะ 🌷 ลองพิมพ์สถานการณ์ที่กังวลใจได้เลย แล้วจะแนะนำสาเหตุและ 3 วิธีรับมือที่ใช้ได้จริงให้นะคะ'],
  },
};

export function getOfflineCounselorReply(
  question: string,
  topic: Topic,
  turnCount: number,
  lang: LangCode = 'ja',
  region: RegionCode = 'JP'
): string {
  if (topic === 'general' && lang === 'ja' && question.trim().length > 0) {
    const qShort = question.trim().slice(0, 60) + (question.trim().length > 60 ? '…' : '');
    return `「${qShort}」についてお悩みなのですね。答えがすぐに見つからないと、この先どうなるのか不安になりますよね🌷\n\n【気持ちと状況を整理する3つの視点】\n1. 今の受け止め：すべてを今日すぐ解決しようとしなくて大丈夫です。まずは「いつ・どんな場面で困りやすいか」を1行メモするだけでも十分前進です。\n2. 少し先の見通し：お子さんの脳の発達や、周りの環境・道具（タイマーや視覚支援）が整うことで、今の困りごとは少しずつ形を変えて軽くなっていきます。\n3. 頼れる選択肢：もし誰かの知恵を借りたくなったら、上の『窓口で見せる相談メモ』や地域ボタンから、いつでもご自身のペースで相談先を探せます。`;
  }
  const list = REPLIES[topic]?.[lang] || REPLIES.general[lang] || REPLIES.general.en;
  const main = list[turnCount % list.length];
  const stories = MAMA_STORIES[topic]?.[lang] || (lang === "ja" ? MAMA_STORIES.general?.ja : MAMA_STORIES.general?.[lang]) || [];
  const story = stories.length > 0 ? '\n\n' + stories[turnCount % stories.length] : '';
  if (topic === 'support' || topic === 'hitting' || topic === 'parent_limit' || topic === 'dv_safety' || topic === 'paperwork' || topic === 'work_leave' || turnCount === 1) {
    return `${main}${story}\n\n${REGION_SUPPORT_INFO[region]}`;
  }
  return `${main}${story}`;
}
