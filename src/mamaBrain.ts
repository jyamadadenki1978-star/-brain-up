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
  | 'panic'
  | 'support'
  | 'general';

export function detectTopic(text: string, lastTopic: Topic): Topic {
  const s = text.toLowerCase();
  if (/暴力|殴|蹴|怖くて逆らえない|DV|虐待|手を上げられ|怒鳴られ続け/.test(s)) return 'dv_safety';
  if (/消えたい|死にたい|限界|もう無理|生きていけない|育てられない|ネグレクト/.test(s)) return 'parent_limit';
  if (/将来|この先|一生|大人になったら|先が見えない|どうなるのか|進学|就職/.test(s)) return 'future_anxiety';
  if (/お金|経済|費用|払えない|生活苦|ひとり親|仕事ができない|収入/.test(s)) return 'economy';
  if (/旦那|夫|妻|義母|義父|祖父母|両親|理解してくれない|甘やかし|家族と合わない/.test(s)) return 'family_gap';
  if (/診断|告知|受け入れられない|障害と言われた|ショック|グレーゾーン|検査/.test(s)) return 'diagnosis_shock';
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
  dv_safety: {
    ja: ['怖くて逆らえないお気持ちは当然のことです。あなたのせいでは決してありません🌷\\n\\n【今一番大切なこと】\\n1. 今すぐ大きな決断をしようとしなくて大丈夫です。まずは今日、あなたとお子さんが少しでも安全に息をつける場所と時間だけを守ってください。\\n2. 恐怖が強いときは、無理に相手を説得したり逆らったりせず、安全を最優先にしてください。\\n3. もし誰かに話を聞いてほしくなったり、安全な場所を知りたくなったりした時は、上の地域ボタンからいつでもご自身のペースで見ることができます。主導権はいつでもあなたにあります。'],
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
    ja: ['限界まで一人で抱えて、ここまで本当によく耐えてこられましたね🌷\\n\\n【今日は何もしなくて大丈夫です】\\n1. 心が限界のときは、しつけも家事も全部お休み（0点でも合格）にして、まずあなた自身の体を横にして休ませてください。\\n2. お子さんが安全な部屋にいられれば、今日はテレビや動画に頼り切ってもまったく問題ありません。\\n3. 少しだけ息がつけるようになったら、上の『相談する』の隣にある地域ボタンから、一時預かりや無料相談の選択肢を眺めるだけでも大丈夫です。'],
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
    ja: ['「この先どうなるんだろう」「このまま一生続くの？」と底なしの不安になりますよね🌱 でも、今の困りごとがそのまま一生続くわけではありません。\\n\\n【3つの時間軸の見通し】\\n1. 今（0〜数ヶ月）：今は『脳の土台を作っている最中』です。できないことではなく、昨日より1つボタンを押せた・少し落ち着けたという小さな変化だけで十分です。\\n2. 少し先（1〜3年後）：視覚支援やタイマーなど『自分に合う道具と環境』が整うと、驚くほど落ち着く時期が必ず来ます。今の練習はその道具を使う練習です。\\n3. もっと先（大人に向けて）：大人になるほど『苦手な環境を避けて、得意な場所を選ぶ自由』が広がります。未来の選択肢は今の想像よりずっと広いですよ。'],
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
    ja: ['お金や生活の不安が重なると、先のことを考える余裕まで奪われてしまいますよね🌷\\n\\n【無理なく使える選択肢】\\n1. 発達相談や保健センターの窓口は、診断がなくても『無料』で利用できます。\\n2. 児童発達支援などの公的サービスも、自治体ごとに幼児期の無償化や所得に応じた上限額の軽減制度があります。\\n3. 焦って高額な教材や民間の教室を探す必要はありません。まずは上の地域ボタンから、お住まいの自治体の無料窓口を自分のペースで覗いてみてください。'],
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
    ja: ['一番身近なご家族に理解されず、「甘やかしすぎ」と責められるのは本当に孤独でつらいですよね🌷\\n\\n【一人で戦わないための工夫】\\n1. ご家族を自分の言葉だけで無理に説得しようとしなくて大丈夫です（身近な人ほど感情的になりやすいためです）。\\n2. 先生や保健師・医師など『第三者の言葉』を借りて、「専門の先生から、今はこういう声かけが脳の発達に良いと言われたの」と伝えると受け入れられやすくなります。\\n3. まずはあなた一人でもお子さんの一番の味方でいられれば、それだけでお子さんの心はしっかり守られています。'],
    en: ['Not being understood by close family feels very lonely. You do not have to convince them alone—borrowing words from a teacher or specialist often helps.'],
    es: ['Not being understood by close family feels very lonely. You do not have to convince them alone—borrowing words from a teacher or specialist often helps.'],
    pt: ['Not being understood by close family feels very lonely. You do not have to convince them alone—borrowing words from a teacher or specialist often helps.'],
    vi: ['Not being understood by close family feels very lonely. You do not have to convince them alone—borrowing words from a teacher or specialist often helps.'],
    zh: ['Not being understood by close family feels very lonely. You do not have to convince them alone—borrowing words from a teacher or specialist often helps.'],
    ko: ['Not being understood by close family feels very lonely. You do not have to convince them alone—borrowing words from a teacher or specialist often helps.'],
    tl: ['Not being understood by close family feels very lonely. You do not have to convince them alone—borrowing words from a teacher or specialist often helps.'],
    th: ['Not being understood by close family feels very lonely. You do not have to convince them alone—borrowing words from a teacher or specialist often helps.'],
  },
  diagnosis_shock: {
    ja: ['検査や診断の話を聞いてショックを受けたり、戸惑ったりするのは親としてとても自然なことです🌷\\n\\n【今すぐ答えを出さなくて大丈夫です】\\n1. 診断名は『お子さんにレッテルを貼るもの』ではなく、『お子さんが生きやすくなるための取扱説明書や支援を受けやすくするパスポート』にすぎません。\\n2. 今すぐすべてを受け入れようと頑張らなくて大丈夫です。気持ちの整理には時間がかかって当たり前です。\\n3. 落ち着いたら、今日できる小さな遊びや声かけを1つだけ試してみるだけで十分ですよ。'],
    en: ['Feeling shocked or uncertain after an evaluation is completely natural. A label is just a tool to unlock helpful support—take all the time you need.'],
    es: ['Feeling shocked or uncertain after an evaluation is completely natural. A label is just a tool to unlock helpful support—take all the time you need.'],
    pt: ['Feeling shocked or uncertain after an evaluation is completely natural. A label is just a tool to unlock helpful support—take all the time you need.'],
    vi: ['Feeling shocked or uncertain after an evaluation is completely natural. A label is just a tool to unlock helpful support—take all the time you need.'],
    zh: ['Feeling shocked or uncertain after an evaluation is completely natural. A label is just a tool to unlock helpful support—take all the time you need.'],
    ko: ['Feeling shocked or uncertain after an evaluation is completely natural. A label is just a tool to unlock helpful support—take all the time you need.'],
    tl: ['Feeling shocked or uncertain after an evaluation is completely natural. A label is just a tool to unlock helpful support—take all the time you need.'],
    th: ['Feeling shocked or uncertain after an evaluation is completely natural. A label is just a tool to unlock helpful support—take all the time you need.'],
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
      '園や学校への行き渋り、毎朝本当に胃が痛くなりますよね🌱\n\n【① なぜ集団や登園がしんどいのか（脳の仕組み）】\n集団生活は、話し声・チャイム・照明・予定変更など情報量が膨大です。感覚や共感性が高いお子さんにとっては「毎日フルマラソンを走っている」のと同じくらい脳が疲労し、朝の腹痛や固まりとしてSOSが出ます。\n\n【② 今日からできる具体的な3つの一手】\n1. 前の晩に「見通し」を共有する：朝バタバタする前（前夜）に、明日の時間割・持ち物・誰が迎えに行くかを一緒に確認して不安を減らします。\n2. スモールゴール（0時間授業作戦）：先生と事前に相談し、「門まで行って先生にタッチしたら帰ってOK」「保健室や別室で10分過ごせたら花丸」とハードルを極限まで下げます。\n3. 帰宅後30分の「質問禁止タイム」：帰ってきたら「今日どうだった？」「何したの？」と聞くのを30分お休みし、好きな遊びやゴロゴロする時間で脳を回復させます。\n\n【③ 逆効果になりやすいNG対応】\n・「みんな行ってるよ」「休むとクセになるよ」と正論で追い詰めること（安心の安全基地がなくなり、かえって長期化しやすくなります）。',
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
  const stories = MAMA_STORIES[topic]?.[lang] || MAMA_STORIES[topic]?.ja || MAMA_STORIES.general?.[lang] || MAMA_STORIES.general?.ja || [];
  const story = stories.length > 0 ? '\n\n' + stories[turnCount % stories.length] : '';
  if (topic === 'support' || topic === 'hitting' || turnCount === 1) {
    return `${main}${story}\n\n${REGION_SUPPORT_INFO[region]}`;
  }
  return `${main}${story}`;
}
