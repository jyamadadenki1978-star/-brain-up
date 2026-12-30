import { showToast } from './toast';
import { safeCopy } from './safeCopy';
import { useState } from 'react';
import { playTone } from './sound';
import { speakText } from './voice';

export interface UniversalSettings {
  noTextMode: boolean;
  bgTint: 'default' | 'ivory' | 'mint' | 'lavender';
  sfxOff: boolean;
  region: 'jp' | 'global';
}

interface Props {
  lang: string;
  settings: UniversalSettings;
  onChangeSettings: (next: UniversalSettings) => void;
}

const FAMILY_CARDS = [
  {
    id: 'single',
    emoji: '👨‍👧‍👦👩‍👦',
    titleJa: 'ひとり親（シングルマザー・ファザー）の限界時',
    shortJa: '「1人で全部抱えなくていい」児童扶養手当・ひとり親医療費助成・一時預かり（レスパイト）を使えます。',
    windowCardJa: '【窓口提示用】ひとり親家庭で育児と生活の負担が限界に近いです。児童扶養手当・医療費助成・ショートステイ（一時預かり）の利用手続きを案内してください。',
  },
  {
    id: 'partner',
    emoji: '🧱💔',
    titleJa: '夫婦で話せない・無理解・モラハラ/DVの線引き',
    shortJa: '理解しない相手を説得しようとすると親が壊れます。「心の中でシャッターを下ろす」境界線を引きましょう。',
    windowCardJa: '【窓口提示用】家庭内での理解不足や精神的・身体的負担が強く、安全な相談先や一時避難（シェルター・母子生活支援施設）の情報を求めています。',
  },
  {
    id: 'aggression',
    emoji: '🛡️👦',
    titleJa: '他害・問題児扱いに悩む親へ（当事者からの伝言）',
    shortJa: '手が出るのは「悪い子」だからではなく、脳のブレーキが未発達なだけ。親が自分を責める必要はありません。',
    windowCardJa: '【窓口・園・学校提示用】衝動性や感覚の過敏さから手が出てしまう特性があります。叱責ではなく「環境調整」と「クールダウン場所の確保」の連携をお願いします。',
  },
  {
    id: 'shelter',
    emoji: '🏠🍚',
    titleJa: 'お金・ごはん・休む場所がない時の最終避難所',
    shortJa: 'フードバンク・子ども食堂・生活困窮者自立支援・緊急一時保護は、誰でも無料で頼れる命綱です。',
    windowCardJa: '【窓口提示用】生活費や食料、育児の休息（レスパイト）に困窮しています。フードバンク、子ども食堂、緊急支援制度につないでください。',
  },
];

export function SafetyAndUniversalHub({ lang, settings, onChangeSettings }: Props) {
  const [unlocked, setUnlocked] = useState<boolean>(false);
  const [gateInput, setGateInput] = useState<string>('');
  const [openCardId, setOpenCardId] = useState<string | null>(null);
  const [backupText, setBackupText] = useState<string>('');
  const [showLegal, setShowLegal] = useState<boolean>(false);

  const exportBackup = () => {
    const data: Record<string, string> = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && (k.startsWith('wm_') || k.startsWith('br_') || k.startsWith('hk_') || k.startsWith('hugkids_') || k.startsWith('rt_'))) {
        data[k] = localStorage.getItem(k) || '';
      }
    }
    setBackupText(JSON.stringify(data));
    playTone('win', settings.sfxOff);
  };

  const importBackup = () => {
    try {
      const parsed = JSON.parse(backupText);
      Object.entries(parsed).forEach(([k, v]) => {
        if (typeof v === 'string') localStorage.setItem(k, v);
      });
      playTone('win', settings.sfxOff);
      showToast('データを復元しました！画面を再読み込みします。');
      window.location.reload();
    } catch {
      showToast('バックアップ文字列が正しくありません。');
    }
  };

  return (
    <div style={{ background: '#f8fafc', border: '2px solid #cbd5e1', borderRadius: 20, padding: 14, marginTop: 14 }}>
      <div style={{ fontWeight: 900, fontSize: 16, color: '#0f172a', marginBottom: 10 }}>
        ♿ {lang === 'ja' ? 'みんなにやさしい配慮設定 ＆ 安心セーフティーネット' : 'Universal Care & Safety Net'}
      </div>

      {/* 1. ASD・ADHD・LD完全配慮（子どもも親もすぐ押せる） */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 10 }}>
        <button
          onClick={() => onChangeSettings({ ...settings, noTextMode: !settings.noTextMode })}
          style={{ padding: 10, borderRadius: 12, border: '2px solid #94a3b8', background: settings.noTextMode ? '#2563eb' : '#fff', color: settings.noTextMode ? '#fff' : '#1e293b', fontWeight: 800, fontSize: 13, cursor: 'pointer' }}
        >
          🖼️ {settings.noTextMode ? '完全絵文字モード: ON' : '文字なし(絵と声だけ)'}
        </button>
        <button
          onClick={() => onChangeSettings({ ...settings, sfxOff: !settings.sfxOff })}
          style={{ padding: 10, borderRadius: 12, border: '2px solid #94a3b8', background: settings.sfxOff ? '#0d9488' : '#fff', color: settings.sfxOff ? '#fff' : '#1e293b', fontWeight: 800, fontSize: 13, cursor: 'pointer' }}
        >
          🔇 {settings.sfxOff ? '聴覚過敏(効果音OFF): ON' : '聴覚過敏配慮(効果音)'}
        </button>
      </div>

      {/* 目に優しい背景色切替 */}
      <div style={{ display: 'flex', gap: 6, alignItems: 'center', marginBottom: 12, flexWrap: 'wrap' }}>
        <span style={{ fontSize: 12, fontWeight: 800, color: '#475569' }}>👁️ まぶしさ防止背景:</span>
        {[
          { id: 'default', label: '標準', bg: '#ffffff' },
          { id: 'ivory', label: 'アイボリー', bg: '#fefce8' },
          { id: 'mint', label: 'ミント', bg: '#f0fdf4' },
          { id: 'lavender', label: 'ラベンダー', bg: '#faf5ff' },
        ].map((b) => (
          <button
            key={b.id}
            onClick={() => onChangeSettings({ ...settings, bgTint: b.id as UniversalSettings['bgTint'] })}
            style={{
              padding: '6px 10px', borderRadius: 10, fontSize: 12, fontWeight: 800, cursor: 'pointer',
              background: b.bg, border: settings.bgTint === b.id ? '2px solid #2563eb' : '1px solid #cbd5e1'
            }}
          >
            {b.label}
          </button>
        ))}
      </div>

      {/* 1タップ口コミ共有（シンプル版・QRなし） */}
      <div style={{ background: '#eff6ff', border: '2px solid #93c5fd', borderRadius: 14, padding: 12, marginBottom: 12, textAlign: 'center' }}>
        <div style={{ fontWeight: 900, fontSize: 14, color: '#1e40af', marginBottom: 6 }}>
          💌 同じ悩みのママ・パパにそっと教える
        </div>
        <button
          onClick={() => {
            const url = (typeof window !== 'undefined' ? window.location.href : '');
            const text = '【完全無料・広告なし・9言語対応】子どものイライラ爆発クールダウン＆ことば・子育て支援アプリ「HugKids（ハグキッズ）」すごく助かるよ！';
            if (navigator.share) {
              navigator.share({ title: 'HugKids', text, url }).catch(() => {});
            } else {
              void safeCopy(text + '\n' + url);
              showToast('紹介文とURLをコピーしました！LINEやSNSにそのまま貼り付けられます。');
            }
          }}
          style={{ padding: '10px 18px', borderRadius: 12, border: 'none', background: '#2563eb', color: '#fff', fontWeight: 900, fontSize: 13, cursor: 'pointer' }}
        >
          📲 1タップでLINE・SNSに教える
        </button>
      </div>

      {/* 2. 親専用ロック（ペアレンタルゲート） */}
      {!unlocked ? (
        <div style={{ background: '#fff1f2', border: '2px solid #fda4af', borderRadius: 14, padding: 12, textAlign: 'center' }}>
          <div style={{ fontWeight: 900, fontSize: 14, color: '#be123c', marginBottom: 6 }}>
            🔒 ここから先は「おとな専用（家庭支援・緊急SOS・データ管理）」です
          </div>
          <div style={{ fontSize: 12, color: '#881337', marginBottom: 8 }}>
            お子さまの誤操作を防ぐため、<strong>「3 ＋ 4 ＝」</strong> の答えを入力してください
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8 }}>
            <input
              type="number"
              value={gateInput}
              onChange={(e) => setGateInput(e.target.value)}
              placeholder="答え"
              style={{ width: 80, padding: 8, borderRadius: 10, border: '1px solid #fb7185', textAlign: 'center', fontWeight: 800 }}
            />
            <button
              onClick={() => {
                if (gateInput.trim() === '7') setUnlocked(true);
                else showToast('「3 + 4」の答え（7）を入れてください');
              }}
              style={{ padding: '8px 16px', borderRadius: 10, border: 'none', background: '#e11d48', color: '#fff', fontWeight: 800, cursor: 'pointer' }}
            >
              おとな画面を開く
            </button>
          </div>
        </div>
      ) : (
        <div style={{ background: '#fff', border: '2px solid #93c5fd', borderRadius: 16, padding: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <span style={{ fontWeight: 900, color: '#1d4ed8', fontSize: 14 }}>🔓 おとな専用セーフティーネット</span>
            <button onClick={() => setUnlocked(false)} style={{ fontSize: 12, padding: '4px 10px', borderRadius: 8, border: '1px solid #cbd5e1', background: '#f1f5f9', cursor: 'pointer' }}>
              ロックする
            </button>
          </div>

          {/* 今いる国ワンタップ切替 */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
            <button
              onClick={() => onChangeSettings({ ...settings, region: 'jp' })}
              style={{ flex: 1, padding: 10, borderRadius: 12, border: 'none', fontWeight: 900, background: settings.region === 'jp' ? '#1d4ed8' : '#e2e8f0', color: settings.region === 'jp' ? '#fff' : '#334155', cursor: 'pointer' }}
            >
              🇯🇵 日本在住モード
            </button>
            <button
              onClick={() => onChangeSettings({ ...settings, region: 'global' })}
              style={{ flex: 1, padding: 10, borderRadius: 12, border: 'none', fontWeight: 900, background: settings.region === 'global' ? '#1d4ed8' : '#e2e8f0', color: settings.region === 'global' ? '#fff' : '#334155', cursor: 'pointer' }}
            >
              🌍 海外在住モード
            </button>
          </div>

          {/* 緊急SOS連絡先（オフライン内蔵） */}
          <div style={{ background: '#fef2f2', borderRadius: 12, padding: 10, marginBottom: 12, fontSize: 13 }}>
            <div style={{ fontWeight: 900, color: '#b91c1c', marginBottom: 4 }}>🆘 24時間無料・緊急SOS窓口（オフライン内蔵）</div>
            {settings.region === 'jp' ? (
              <ul style={{ margin: 0, paddingLeft: 18, color: '#7f1d1d', lineHeight: 1.7 }}>
                <li><strong>189（いちはやく）</strong>：児童相談所虐待対応ダイヤル（24時間無料・匿名可）</li>
                <li><strong>0120-279-338</strong>：よりそいホットライン（24時間無料・DV/生活困窮/外国語対応）</li>
                <li><strong>#8008（はれれば）</strong>：DV相談ナビ（最寄りの相談機関へ自動接続）</li>
                <li><strong>#8000</strong>：子ども医療電話相談（夜間の急病・ケガ）</li>
              </ul>
            ) : (
              <ul style={{ margin: 0, paddingLeft: 18, color: '#7f1d1d', lineHeight: 1.7 }}>
                <li><strong>211 (US/Canada)</strong>：Essential Community Services, Food, Housing & Child Care</li>
                <li><strong>suicide and crisis hotline (US/Canada Crisis Lifeline) / 111 (UK & Vietnam Child Helpline) / 188 (Brazil) / 1366 (Korea)</strong>：24/7 Free Crisis & Family Support</li>
                <li><strong>112 (EU/Global/Korea) / emergency services (US/Canada) / 999 (UK) / 110 & 119 (Japan/China) / 000 (Australia)</strong>：Emergency Police / Ambulance</li>
                <li><strong>Child Helpline International</strong>：Local free child & family protection lines</li>
              </ul>
            )}
          </div>

          {/* 家庭環境まるごと救済カード（1画面ユニバーサル設計） */}
          <div style={{ fontWeight: 900, fontSize: 14, color: '#0f172a', marginBottom: 6 }}>
            🤝 状況別レスキュー＆「窓口で見せるだけカード」
          </div>
          {FAMILY_CARDS.map((card) => (
            <div key={card.id} style={{ border: '1px solid #cbd5e1', borderRadius: 12, padding: 10, marginBottom: 8, background: '#f8fafc' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontWeight: 900, fontSize: 14 }}>{card.emoji} {card.titleJa}</div>
                <button
                  onClick={() => speakText(card.shortJa, settings.sfxOff, 'ja')}
                  style={{ padding: '4px 8px', borderRadius: 8, border: 'none', background: '#dbeafe', color: '#1e40af', fontWeight: 800, fontSize: 12, cursor: 'pointer' }}
                >
                  🔊 音声
                </button>
              </div>
              <div style={{ fontSize: 13, color: '#334155', marginTop: 4 }}>{card.shortJa}</div>
              <button
                onClick={() => setOpenCardId(openCardId === card.id ? null : card.id)}
                style={{ marginTop: 6, padding: '6px 10px', borderRadius: 8, border: '1px solid #94a3b8', background: '#fff', fontSize: 12, fontWeight: 800, cursor: 'pointer' }}
              >
                {openCardId === card.id ? '▲ 窓口カードを閉じる' : '🪪 窓口で見せるだけカードを表示'}
              </button>
              {openCardId === card.id && (
                <div style={{ marginTop: 8, padding: 10, borderRadius: 10, background: '#fef9c3', border: '2px solid #eab308', fontWeight: 800, fontSize: 13, color: '#713f12' }}>
                  {card.windowCardJa}
                </div>
              )}
            </div>
          ))}

          {/* 開発者の想い・応援（寄付）案内（規約準拠・おとなロック内） */}
          <div style={{ marginTop: 12, background: '#fdf2f8', border: '2px solid #f9a8d4', borderRadius: 12, padding: 10, textAlign: 'center' }}>
            <div style={{ fontWeight: 900, fontSize: 13, color: '#9d174d', marginBottom: 4 }}>
              🌱 開発者の想い ＆ 安心の運営方針（完全無料・広告なし・外部送信ゼロ）
            </div>
            <div style={{ fontSize: 12, color: '#831843', marginBottom: 8 }}>
              当事者経験をもとに、完全無料・広告なし・個人データの外部送信ゼロ（端末内保存のみ）で運営しています。
            </div>
            <a
              href={typeof window !== 'undefined' ? window.location.href : ''}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: 'inline-block', padding: '8px 16px', borderRadius: 10, background: '#db2777', color: '#fff', fontWeight: 900, fontSize: 12, textDecoration: 'none' }}
            >
              🌐 公式ページ・運営方針を見る
            </a>
          </div>

          {/* データバックアップ（書き出し・復元） */}
          <div style={{ marginTop: 12, borderTop: '1px solid #e2e8f0', paddingTop: 10 }}>
            <div style={{ fontWeight: 900, fontSize: 13, color: '#334155', marginBottom: 6 }}>💾 学習データのバックアップ（機種変更・引き継ぎ用）</div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 6 }}>
              <button onClick={exportBackup} style={{ flex: 1, padding: 8, borderRadius: 10, border: 'none', background: '#0284c7', color: '#fff', fontWeight: 800, fontSize: 12, cursor: 'pointer' }}>
                📤 データを書き出す
              </button>
              <button onClick={importBackup} style={{ flex: 1, padding: 8, borderRadius: 10, border: 'none', background: '#059669', color: '#fff', fontWeight: 800, fontSize: 12, cursor: 'pointer' }}>
                📥 貼り付けて復元する
              </button>
            </div>
            <textarea
              value={backupText}
              onChange={(e) => setBackupText(e.target.value)}
              placeholder="ここにバックアップ文字列が表示されます（復元時はここに貼り付け）"
              rows={2}
              style={{ width: '100%', fontSize: 11, borderRadius: 8, border: '1px solid #cbd5e1', padding: 6 }}
            />
          </div>

          {/* 科学的根拠と医療免責事項 */}
          <div style={{ marginTop: 10 }}>
            <button
              onClick={() => setShowLegal(!showLegal)}
              style={{ width: '100%', padding: 8, borderRadius: 10, border: '1px solid #cbd5e1', background: '#f1f5f9', fontSize: 12, fontWeight: 800, cursor: 'pointer' }}
            >
              📖 科学的根拠・医療免責事項・プライバシー方針 {showLegal ? '▲' : '▼'}
            </button>
            {showLegal && (
              <div style={{ marginTop: 6, padding: 10, background: '#f8fafc', borderRadius: 10, fontSize: 11, color: '#475569', lineHeight: 1.6 }}>
                <strong>【科学的根拠】</strong> 本アプリは応用行動分析（ABA）・実行機能トレーニング・エビングハウスの忘却曲線・認知行動療法（アンガーマネジメント・6秒ルール・呼吸法）の知見に基づき設計されています。<br />
                <strong>【医療免責事項】</strong> 本アプリは療育・家庭支援を目的とした教育ツールであり、医師による診断・治療の代替ではありません。発達の遅れや強い他害・自傷がある場合は、小児科・児童精神科・発達支援センター等の専門機関へご相談ください。<br />
                <strong>【プライバシー】</strong> お子さまの学習・行動ログはすべてお使いの端末内（localStorage）にのみ保存され、外部サーバーへ送信されることはありません。
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
