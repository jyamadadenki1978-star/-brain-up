import React, { useState } from 'react';
import { playTone } from './sound';
import { speakText } from './voice';

export interface BuddyCharacter {
  id: string;
  emoji: string;
  name: string;
}

export const ALL_BUDDIES: BuddyCharacter[] = [
  { id: 'owl', emoji: '🦉', name: 'フクロウはかせ' },
  { id: 'dog', emoji: '🐶', name: 'わんこ隊長' },
  { id: 'cat', emoji: '🐱', name: 'ねこニンジャ' },
  { id: 'dino', emoji: '🦖', name: 'きょうりゅう' },
  { id: 'unicorn', emoji: '🦄', name: 'ユニコーン' },
  { id: 'dragon', emoji: '🐉', name: 'ドラゴン' },
  { id: 'robot', emoji: '🤖', name: 'メカロボット' },
  { id: 'alien', emoji: '👾', name: 'うちゅうじん' },
];

export const ALL_HATS = ['', '👑', '🎀', '🎩', '🎓', '🌸'];

interface BuddyGachaProps {
  stars: number;
  unlockedIds: string[];
  selectedBuddyId: string;
  selectedHat: string;
  muted: boolean;
  onSpendStars: (cost: number) => void;
  onUnlockBuddy: (id: string) => void;
  onSelectBuddy: (id: string) => void;
  onSelectHat: (hat: string) => void;
}

export const BuddyGacha: React.FC<BuddyGachaProps> = ({
  stars,
  unlockedIds,
  selectedBuddyId,
  selectedHat,
  muted,
  onSpendStars,
  onUnlockBuddy,
  onSelectBuddy,
  onSelectHat,
}) => {
  const [gachaMsg, setGachaMsg] = useState<string | null>(null);
  const [rolling, setRolling] = useState(false);

  const lockedList = ALL_BUDDIES.filter((b) => !unlockedIds.includes(b.id));

  const spinGacha = () => {
    if (stars < 5 || rolling) return;
    playTone('tap', muted);
    onSpendStars(5);
    setRolling(true);
    setGachaMsg('🥚 たまごが ゆれているよ…！');

    setTimeout(() => {
      setRolling(false);
      if (lockedList.length > 0) {
        const picked = lockedList[Math.floor(Math.random() * lockedList.length)];
        onUnlockBuddy(picked.id);
        onSelectBuddy(picked.id);
        playTone('win', muted);
        const msg = `🎉 新しいなかま「${picked.emoji} ${picked.name}」が うまれたよ！`;
        setGachaMsg(msg);
        speakText(`${picked.name}がうまれたよ！`, muted);
      } else {
        playTone('win', muted);
        const msg = '👑 ぜんぶのなかまが そろっているよ！スーパーマスター！';
        setGachaMsg(msg);
        speakText('ぜんぶのなかまがそろっているよ！', muted);
      }
    }, 900);
  };

  return (
    <div className="gacha-box">
      <div className="gacha-header">
        <span>🥚 なかまガチャ（1回 ⭐5コ）</span>
        <span>
          {unlockedIds.length} / {ALL_BUDDIES.length} たい
        </span>
      </div>

      <button
        className={stars >= 5 ? 'bouncy-btn btn-sunny full-btn' : 'bouncy-btn btn-gray full-btn'}
        disabled={stars < 5 || rolling}
        onClick={spinGacha}
      >
        {rolling
          ? '🥚 ワクワク…'
          : lockedList.length === 0
          ? '👑 コンプリート達成！'
          : stars >= 5
          ? '🎰 ⭐5コで ガチャをまわす！'
          : `⭐あと ${5 - stars}コ でガチャが回せるよ`}
      </button>

      {gachaMsg && <div className="clear-banner pop-in" style={{ marginTop: 10 }}>{gachaMsg}</div>}

      <p className="gacha-sub">👇 タッチして 相棒をえらぼう</p>
      <div className="buddy-grid">
        {ALL_BUDDIES.map((b) => {
          const unlocked = unlockedIds.includes(b.id);
          const isSelected = selectedBuddyId === b.id;
          return (
            <button
              key={b.id}
              className={
                !unlocked
                  ? 'buddy-card locked'
                  : isSelected
                  ? 'buddy-card selected'
                  : 'buddy-card'
              }
              disabled={!unlocked}
              onClick={() => {
                playTone('tap', muted);
                onSelectBuddy(b.id);
                speakText(`${b.name}だよ！よろしくね！`, muted);
              }}
            >
              <span className="buddy-card-emoji">{unlocked ? b.emoji : '❓'}</span>
              <span className="buddy-card-name">{unlocked ? b.name : 'ひみつ'}</span>
            </button>
          );
        })}
      </div>

      <p className="gacha-sub">🎩 おしゃれアイテム（きせかえ）</p>
      <div className="hat-row">
        {ALL_HATS.map((hat, idx) => (
          <button
            key={idx}
            className={selectedHat === hat ? 'hat-btn active-hat' : 'hat-btn'}
            onClick={() => {
              playTone('tap', muted);
              onSelectHat(hat);
            }}
          >
            {hat || 'なし'}
          </button>
        ))}
      </div>
    </div>
  );
};
