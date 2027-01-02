import React from 'react';

interface BossBattleProps {
  bossHp: number;
  maxHp: number;
  defeatedCount: number;
}

const BOSS_LIST = [
  { emoji: '👾', name: 'モヤモヤちゃん' },
  { emoji: '🦖', name: 'イライラくん' },
  { emoji: '👻', name: 'わすれんぼちゃん' },
  { emoji: '🛸', name: 'パニックくん' },
];

export const BossBattle: React.FC<BossBattleProps> = ({ bossHp, maxHp, defeatedCount }) => {
  const boss = BOSS_LIST[defeatedCount % BOSS_LIST.length];
  const percent = Math.max(0, Math.round((bossHp / maxHp) * 100));

  return (
    <div className="boss-bar-card">
      <div className="boss-top">
        <span className="boss-name">
          {boss.emoji} {boss.name}（スヤスヤ {defeatedCount}たい）
        </span>
        <span className="boss-hp-text">
          あと {bossHp}かい せいかいで スヤスヤねむるよ💤
        </span>
      </div>
      <div style={{ fontSize: '0.78rem', color: '#636e72', marginBottom: '4px', fontWeight: 'bold' }}>
        🫧 {maxHp}回せいかいで 1たい スヤスヤねむるよ💤（モヤモヤのこり {bossHp} / {maxHp}）
      </div>
      <div className="boss-hp-bg">
        <div className="boss-hp-fill" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
};
