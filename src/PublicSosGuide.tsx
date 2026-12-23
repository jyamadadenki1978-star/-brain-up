import { safeCopy } from './safeCopy';
import React, { useState } from 'react';
import type { LangCode } from './i18n';

interface PublicSosGuideProps {
  lang: LangCode;
}

const GLOBAL_SOS: Record<LangCode, {
  btn: string;
  hotlineTitle: string;
  hotlines: string[];
  medTitle: string;
  meds: string[];
  aidTitle: string;
  aids: string[];
  memoTitle: string;
  memoBody: string;
  copyBtn: string;
  copiedBtn: string;
}> = {
  ja: {
    btn: '🆘 お金・医療・ひとり親の公的SOS＆窓口シート',
    hotlineTitle: '📞 深夜でも無料・24時間つながるSOS窓口',
    hotlines: [
      '児童相談所 相談専用ダイヤル：189（いちはやく・通話無料）',
      'よりそいホットライン（24時間無料・外国語対応）：0120-279-338',
      '親子のための相談LINE（こども家庭庁）：公式LINE相談',
    ],
    medTitle: '🏥 お金がなくて病院に行けないときの制度',
    meds: [
      '無料低額診療事業：経済的理由で受診できない家庭が無料または低額で診察・薬を受けられる制度（済生会病院・民医連加盟病院など）。',
      '自立支援医療（精神通院）：発達・心の通院と薬代が原則1割負担（所得により月上限2,500円〜）になります。',
    ],
    aidTitle: '💴 知っておきたい公的支援・相談制度の例（※対象・条件は自治体や審査により異なります）申請すべき手当・減免',
    aids: [
      '特別児童扶養手当：療育手帳がなくても医師の診断書で対象になる場合があります。',
      '児童扶養手当（ひとり親）：離婚前（別居・DV避難・調停中）でも対象になるケースがあります。',
      '生活困窮者自立支援窓口：家賃補助（住居確保給付金）・フードバンク・緊急小口資金を無料相談できます。',
    ],
    memoTitle: '🪪 市役所の窓口でそのまま見せる画面',
    memoBody: `【市役所・相談窓口 提示用メモ】
発達の特性（またはその心配）がある子どもを育てています。
経済的・精神的な負担が大きく、以下の制度の対象になるか確認・申請したいです。
① 特別児童扶養手当・障害児福祉手当（診断書での申請可否）
② 自立支援医療（精神通院医療・医療費1割助成）
③ 児童扶養手当・ひとり親医療費助成・保育料/給食費の減免
④ 生活困窮者自立支援窓口（住居確保給付金・緊急小口資金等）
※疲れてうまく話せないため、該当する窓口へ案内をお願いします。`,
    copyBtn: '📋 この窓口メモをコピーする',
    copiedBtn: '✅ コピーしました！',
  },
  en: {
    btn: '🆘 Financial, Medical & 24/7 Public SOS Guide',
    hotlineTitle: '📞 Free 24/7 Emergency & Parent Support Hotlines',
    hotlines: [
      'USA / Canada 211 Helpline: Dial 211 (Free 24/7 local food, rent, and child aid)',
      'USA Childhelp National Hotline: 1-800-422-4453 (24/7 free & confidential)',
      'Japan (Foreign Residents) Yorisoi Hotline: 0120-279-338 (24/7 free multilingual)',
    ],
    medTitle: '🏥 Free or Low-Cost Medical & Therapy Programs',
    meds: [
      'Medicaid / CHIP (USA) & Public Pediatric Clinics: Free or low-cost doctor visits and developmental therapy for low-income families.',
      'Early Intervention (IDEA Part C / School District): Free developmental evaluation and speech/occupational therapy even without insurance.',
    ],
    aidTitle: '💴 Financial Benefits You Must Apply For',
    aids: [
      'SSI (Supplemental Security Income): Monthly cash assistance for low-income families raising a child with developmental disabilities.',
      'WIC / SNAP & Emergency Rent Assistance: Food vouchers and housing support via local social services.',
    ],
    memoTitle: '🪪 Show This Card at Social Services / Clinic',
    memoBody: `[Social Services / Clinic Support Request]
I am raising a child with developmental needs and facing financial hardship.
Please guide me to apply for:
1. Free/low-cost pediatric medical & developmental therapy coverage
2. Disability child allowance / Supplemental Security Income
3. Single-parent, food, and emergency housing/rent assistance`,
    copyBtn: '📋 Copy Support Request Card',
    copiedBtn: '✅ Copied!',
  },
  es: {
    btn: '🆘 Ayuda Económica, Médica y SOS 24 Horas',
    hotlineTitle: '📞 Líneas Gratuitas de Ayuda 24 Horas',
    hotlines: [
      'EE.UU. Línea 211: Marca 211 (Ayuda gratuita 24/7 en español para comida, renta y niños)',
      'España / Latinoamérica: Servicios Sociales Municipales y Teléfono de la Esperanza',
      'Japón (Multilingüe gratuito 24h): Yorisoi Hotline 0120-279-338',
    ],
    medTitle: '🏥 Atención Médica y Terapia Gratuita o de Bajo Costo',
    meds: [
      'Medicaid / CHIP (EE.UU.) y Sanidad Pública: Consultas pediátricas y terapia del desarrollo gratuitas para familias con bajos ingresos.',
      'Atención Temprana (Early Intervention): Evaluación y terapia del habla gratuitas.',
    ],
    aidTitle: '💴 Ayudas Económicas que Debes Solicitar',
    aids: [
      'Prestación por Hijo a Cargo / SSI: Ayuda económica mensual por discapacidad o necesidades del desarrollo.',
      'Ayudas de Emergencia Social, Alimentos (WIC/SNAP) y Alquiler.',
    ],
    memoTitle: '🪪 Muestra Esta Tarjeta en Servicios Sociales',
    memoBody: `[Solicitud de Ayuda Social y Médica]
Crío a un niño/a con necesidades del desarrollo y atravieso dificultades económicas.
Por favor, oriéntenme para solicitar:
1. Cobertura médica y terapia infantil gratuita o de bajo costo
2. Prestación económica por hijo con discapacidad
3. Ayuda para familias monoparentales, alimentos y vivienda`,
    copyBtn: '📋 Copiar Tarjeta para Ventanilla',
    copiedBtn: '✅ ¡Copiado!',
  },
  pt: {
    btn: '🆘 Ajuda Financeira, Médica e SOS 24 Horas',
    hotlineTitle: '📞 Telefones Gratuitos de Apoio 24 Horas',
    hotlines: [
      'Brasil Disque 100 / CRAS: Atendimento gratuito de assistência social e direitos da família',
      'Japão (Atendimento gratuito 24h em Português): Yorisoi Hotline 0120-279-338',
      'EUA Línea 211: Disque 211 (Apoio gratuito para alimentação, aluguel e saúde)',
    ],
    medTitle: '🏥 Saúde e Terapia Gratuita',
    meds: [
      'SUS / CAPS Infantil / APAE (Brasil): Acompanhamento médico, fonoaudiologia e terapia gratuitos.',
      'Tratamento Médico Gratuito ou de Baixo Custo (Japão / EUA): Programas públicos para famílias de baixa renda.',
    ],
    aidTitle: '💴 Benefícios Financeiros (Precisa Solicitar)',
    aids: [
      'BPC / LOAS (Brasil): Benefício mensal de um salário mínimo para crianças com deficiência de famílias de baixa renda.',
      'Bolsa Família / Auxílio Aluguel e Cesta Básica no CRAS.',
    ],
    memoTitle: '🪪 Mostre Esta Tela no CRAS / Prefeitura',
    memoBody: `[Pedido de Apoio Social e Médico]
Cuido de uma criança com necessidades de desenvolvimento e estou em dificuldade financeira.
Por favor, me oriente sobre como solicitar:
1. Atendimento médico e terapia infantil gratuitos
2. Benefício assistencial (BPC/LOAS ou subsídio infantil)
3. Auxílio alimentação, moradia e apoio para mãe/pai solo`,
    copyBtn: '📋 Copiar Cartão de Atendimento',
    copiedBtn: '✅ Copiado!',
  },
  vi: {
    btn: '🆘 Hỗ Trợ Tài Chính, Y Tế Miễn Phí & SOS 24/7',
    hotlineTitle: '📞 Đường Dây Nóng Hỗ Trợ Miễn Phí 24/7',
    hotlines: [
      'Việt Nam Tổng đài Quốc gia Bảo vệ Trẻ em: 111 (Miễn phí 24/7)',
      'Nhật Bản (Hỗ trợ tiếng Việt miễn phí 24/7): Yorisoi Hotline 0120-279-338',
    ],
    medTitle: '🏥 Khám Chữa Bệnh & Can Thiệp Miễn Phí / Chi Phí Thấp',
    meds: [
      'Khám chữa bệnh miễn phí / giảm phí (無料低額診療): Dành cho gia đình khó khăn tài chính.',
      'Bảo hiểm Y tế Trẻ em dưới 6 tuổi & Hỗ trợ phục hồi chức năng tại bệnh viện công.',
    ],
    aidTitle: '💴 Trợ Cấp Xã Hội Cần Đăng Ký Ngay',
    aids: [
      'Trợ cấp nuôi con khuyết tật / chậm phát triển (特別児童扶養手当 / Trợ cấp xã hội hàng tháng).',
      'Trợ cấp mẹ đơn thân, miễn giảm học phí, hỗ trợ tiền nhà và thực phẩm khẩn cấp.',
    ],
    memoTitle: '🪪 Đưa Màn Hình Này Cho Nhân Viên Hành Chính',
    memoBody: `[Phiếu Đề Nghị Hỗ Trợ Xã Hội & Y Tế]
Tôi đang nuôi con có nhu cầu phát triển đặc biệt và gặp khó khăn về kinh tế.
Xin vui lòng hướng dẫn tôi thủ tục đăng ký:
1. Khám chữa bệnh và trị liệu miễn phí / giảm chi phí cho trẻ
2. Trợ cấp hàng tháng cho trẻ cần hỗ trợ phát triển
3. Trợ cấp cha/mẹ đơn thân, tiền thuê nhà và lương thực khẩn cấp`,
    copyBtn: '📋 Sao Chép Phiếu Hỗ Trợ',
    copiedBtn: '✅ Đã sao chép!',
  },
  zh: {
    btn: '🆘 经济困难、免费医疗与24小时公助SOS指南',
    hotlineTitle: '📞 24小时免费心理与生活救助热线',
    hotlines: [
      '中国 12355 青少年与家庭心理咨询热线 / 12345 政务便民服务热线',
      '日本（24小时免费中文热线）：Yorisoi Hotline 0120-279-338',
    ],
    medTitle: '🏥 经济困难时的免费/低价医疗与康复制度',
    meds: [
      '残疾儿童康复救助制度（0-6岁）：提供免费或高额补贴的语言、行为康复训练。',
      '免费低额诊疗事业 / 自立支援医疗：经济困难家庭可申请减免诊疗费及药费。',
    ],
    aidTitle: '💴 必须主动申请的经济补贴与减免',
    aids: [
      '特别儿童扶养津贴 / 困难残疾人生活补贴（凭医生诊断书即可咨询申请）。',
      '低保、单亲家庭补贴、住房补贴及紧急生活救助金。',
    ],
    memoTitle: '🪪 在政府办事窗口直接出示此卡片',
    memoBody: `【政府窗口与医疗求助提示卡】
我正在抚养有发育迟缓/特殊需求的孩子，目前面临经济与精神困难。
请协助指引我办理以下补助申请：
1. 儿童发育康复补贴与免费/减免医疗制度
2. 特殊儿童生活津贴（凭医生诊断证明申请）
3. 单亲家庭补贴、住房补贴及紧急生活救助`,
    copyBtn: '📋 复制窗口求助卡',
    copiedBtn: '✅ 已复制！',
  },
  ko: {
    btn: '🆘 경제적 어려움・무료진료・24시간 공적 SOS 가이드',
    hotlineTitle: '📞 24시간 무료 긴급 상담 전화',
    hotlines: [
      '한국 보건복지상담센터: 129 (긴급복지・아동・한부모 24시간 무료 상담)',
      '일본 거주자 24시간 무료 한국어 상담: Yorisoi Hotline 0120-279-338',
    ],
    medTitle: '🏥 병원비 부담을 덜어주는 무료・감면 의료 제도',
    meds: [
      '발달재활서비스 바우처 & 의료급여 / 무료저액진료: 소득 기준에 따라 언어・행동 치료비와 병원비를 지원받습니다.',
    ],
    aidTitle: '💴 신청해야 받을 수 있는 수당 및 생계 지원',
    aids: [
      '장애아동수당 / 특별아동부양수당 (의사 진단서로 신청 가능 여부 확인).',
      '한부모가족 지원, 긴급복지 생계・주거비 지원 및 푸드뱅크.',
    ],
    memoTitle: '🪪 주민센터・시청 창구에서 그대로 보여주는 화면',
    memoBody: `[복지・의료 지원 상담 요청 메모]
발달 특성이 있는 아이를 키우고 있으며 경제적・정신적으로 큰 어려움을 겪고 있습니다.
아래 제도의 신청 대상이 되는지 안내 부탁드립니다:
1. 아동 발달재활 치료비 바우처 및 의료비 감면 제도
2. 장애아동수당 / 특별아동부양수당
3. 한부모 지원, 긴급 생계비・주거비 지원`,
    copyBtn: '📋 창구 제시용 메모 복사',
    copiedBtn: '✅ 복사되었습니다!',
  },
  tl: {
    btn: '🆘 Tulong Pinansyal, Libreng Gamutan at 24/7 SOS',
    hotlineTitle: '📞 Libreng 24/7 Emergency Hotlines',
    hotlines: [
      'Pilipinas DSWD / Bantay Bata 163: Libreng tulong para sa bata at pamilya',
      'Japan (Libreng Tagalog Hotline 24/7): Yorisoi Hotline 0120-279-338',
    ],
    medTitle: '🏥 Libreng Check-up at Therapy para sa Kapos sa Pera',
    meds: [
      'Free/Low-Cost Medical Care & Public Pediatric Clinics: Libreng konsultasyon at developmental therapy para sa low-income families.',
    ],
    aidTitle: '💴 Mga Tulong Pinansyal na Dapat I-apply',
    aids: [
      'Child Disability Allowance / DSWD 4Ps: Buwanang tulong pinansyal para sa batang may developmental needs.',
      'Solo Parent Assistance, Food Bank, at Emergency Housing Aid.',
    ],
    memoTitle: '🪪 Ipakita Ito sa City Hall / Social Welfare',
    memoBody: `[Kahilingan para sa Tulong Medikal at Pinansyal]
Nag-aalaga ako ng batang may developmental needs at nahihirapan sa gastusin.
Mangyaring gabayan ako kung paano mag-apply para sa:
1. Libreng check-up at therapy ng bata
2. Buwanang allowance para sa batang may special needs
3. Tulong para sa solo parent, pagkain, at tirahan`,
    copyBtn: '📋 Kopyahin ang Memo',
    copiedBtn: '✅ Nakopya na!',
  },
  th: {
    btn: '🆘 คู่มือช่วยเหลือด้านการเงิน รักษาฟรี และ SOS 24 ชม.',
    hotlineTitle: '📞 สายด่วนช่วยเหลือฟรี 24 ชั่วโมง',
    hotlines: [
      'ประเทศไทย ศูนย์ช่วยเหลือสังคม สายด่วน 1300 (โทรฟรี 24 ชม.)',
      'ญี่ปุ่น (สายด่วนภาษาไทยฟรี 24 ชม.): Yorisoi Hotline 0120-279-338',
    ],
    medTitle: '🏥 สิทธิ์รักษาพยาบาลและกระตุ้นพัฒนาการฟรี / ราคาประหยัด',
    meds: [
      'สิทธิ์บัตรทอง / คลินิกพัฒนาการเด็กของรัฐ และโครงการรักษาฟรีสำหรับผู้มีรายได้น้อย',
    ],
    aidTitle: '💴 เงินอุดหนุนที่ต้องไปยื่นเรื่องขอรับสิทธิ์',
    aids: [
      'เบี้ยความพิการ / เงินอุดหนุนเด็กที่มีความต้องการพิเศษ (ใช้ใบรับรองแพทย์ยื่นขอรับสิทธิ์)',
      'เงินสงเคราะห์ครอบครัวเลี้ยงเดี่ยว ค่าเช่าบ้านฉุกเฉิน และธนาคารอาหาร',
    ],
    memoTitle: '🪪 ยื่นหน้าจอนี้ให้เจ้าหน้าที่ที่ว่าการอำเภอ/เขตดูได้ทันที',
    memoBody: `[บันทึกขอรับความช่วยเหลือด้านสวัสดิการและการแพทย์]
ดิฉัน/ผมกำลังดูแลเด็กที่มีความต้องการพิเศษด้านพัฒนาการ และประสบปัญหาด้านการเงิน
กรุณาแนะนำขั้นตอนการยื่นขอรับสิทธิ์ต่อไปนี้:
1. สิทธิ์รักษาพยาบาลและกระตุ้นพัฒนาการเด็กฟรีหรือลดหย่อนค่ารักษา
2. เงินอุดหนุนรายเดือนสำหรับเด็กที่มีความต้องการพิเศษ
3. เงินช่วยเหลือครอบครัวเลี้ยงเดี่ยว ค่าที่อยู่อาศัย และอาหารฉุกเฉิน`,
    copyBtn: '📋 คัดลอกข้อความยื่นเจ้าหน้าที่',
    copiedBtn: '✅ คัดลอกแล้ว!',
  },
};

export const PublicSosGuide: React.FC<PublicSosGuideProps> = ({ lang }) => {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const t = GLOBAL_SOS[lang] || GLOBAL_SOS.ja;

  const handleCopy = () => {
    void safeCopy(t.memoBody);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div style={{ margin: '10px 0', borderRadius: '18px', border: '2px solid #f43f5e', background: '#fff1f2', padding: '12px' }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: '100%', border: 'none', background: 'linear-gradient(135deg, #e11d48, #be123c)', color: '#fff',
          padding: '12px', borderRadius: '14px', fontWeight: 900, fontSize: '0.92rem', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', textAlign: 'left',
        }}
      >
        <span>{t.btn}</span>
        <span>{open ? '▲' : '▼'}</span>
      </button>

      {open && (
        <div style={{ marginTop: '10px', fontSize: '0.84rem', color: '#1e293b', lineHeight: 1.55 }}>
          <div style={{ background: '#ffffff', borderRadius: '12px', padding: '10px', marginBottom: '8px', border: '1px solid #fecdd3' }}>
            <div style={{ fontWeight: 900, color: '#be123c', marginBottom: '4px' }}>{t.hotlineTitle}</div>
            {t.hotlines.map((line, i) => <div key={i}>・{line}</div>)}
          </div>

          <div style={{ background: '#ffffff', borderRadius: '12px', padding: '10px', marginBottom: '8px', border: '1px solid #fecdd3' }}>
            <div style={{ fontWeight: 900, color: '#0369a1', marginBottom: '4px' }}>{t.medTitle}</div>
            {t.meds.map((line, i) => <div key={i}>・{line}</div>)}
          </div>

          <div style={{ background: '#ffffff', borderRadius: '12px', padding: '10px', marginBottom: '8px', border: '1px solid #fecdd3' }}>
            <div style={{ fontWeight: 900, color: '#15803d', marginBottom: '4px' }}>{t.aidTitle}</div>
            {t.aids.map((line, i) => <div key={i}>・{line}</div>)}
          </div>

          <div style={{ background: '#fefce8', border: '2px dashed #eab308', borderRadius: '12px', padding: '10px' }}>
            <div style={{ fontWeight: 900, color: '#854d0e', marginBottom: '4px' }}>{t.memoTitle}</div>
            <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'inherit', fontSize: '0.78rem', background: '#fff', padding: '8px', borderRadius: '8px', margin: '0 0 8px 0' }}>
              {t.memoBody}
            </pre>
            <button onClick={handleCopy} style={{ width: '100%', padding: '8px', borderRadius: '10px', border: 'none', background: '#ca8a04', color: '#fff', fontWeight: 800, cursor: 'pointer' }}>
              {copied ? t.copiedBtn : t.copyBtn}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
