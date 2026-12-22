import React, { useState, useEffect } from 'react';
import { playTone } from './sound';
import { speakText } from './voice';
import { UI_DICT, type LangCode } from './i18n';

type RoutineType = 'morning' | 'bag' | 'night';

interface RoutineItem {
  id: string;
  emoji: string;
  customLabel?: string;
}

const DEFAULT_ROUTINES: Record<RoutineType, RoutineItem[]> = {
  morning: [
    { id: 'm1', emoji: '🚽' },
    { id: 'm2', emoji: '🧼' },
    { id: 'm3', emoji: '👕' },
    { id: 'm4', emoji: '🍚' },
    { id: 'm5', emoji: '🪥' },
  ],
  bag: [
    { id: 'b1', emoji: '🥤' },
    { id: 'b2', emoji: '🧣' },
    { id: 'b3', emoji: '📓' },
    { id: 'b4', emoji: '✏️' },
  ],
  night: [
    { id: 'n1', emoji: '🧸' },
    { id: 'n2', emoji: '🛁' },
    { id: 'n3', emoji: '🪥' },
    { id: 'n4', emoji: '🚽' },
  ],
};

const ICON_CHOICES = ['💊', '🎧', '🍱', '👟', '🧦', '📖', '🌡️', '🎒', '🧸', '🥛', '🧹', '✨'];

interface RoutineBoardProps {
  lang: LangCode;
  muted: boolean;
  onRewardStars: (count: number) => void;
}

export const RoutineBoard: React.FC<RoutineBoardProps> = ({ lang, muted, onRewardStars }) => {
  const [routineType, setRoutineType] = useState<RoutineType>('morning');
  const [editMode, setEditMode] = useState<boolean>(false);
  const [newEmoji, setNewEmoji] = useState<string>('💊');
  const [newLabel, setNewLabel] = useState<string>('');

  const [routines, setRoutines] = useState<Record<RoutineType, RoutineItem[]>>(() => {
    try {
      const saved = localStorage.getItem('rt_custom_v2');
      return saved ? JSON.parse(saved) : DEFAULT_ROUTINES;
    } catch {
      return DEFAULT_ROUTINES;
    }
  });

  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const savedDate = localStorage.getItem('rt_date');
      const today = new Date().toDateString();
      if (savedDate !== today) {
        localStorage.setItem('rt_date', today);
        return [];
      }
      return JSON.parse(localStorage.getItem('rt_checked') || '[]');
    } catch {
      return [];
    }
  });

  const [rewardedTypes, setRewardedTypes] = useState<string[]>([]);

  useEffect(() => {
    localStorage.setItem('rt_custom_v2', JSON.stringify(routines));
  }, [routines]);

  useEffect(() => {
    localStorage.setItem('rt_checked', JSON.stringify(checkedIds));
  }, [checkedIds]);

  const t = UI_DICT[lang];
  const items = routines[routineType];
  const doneCount = items.filter((item) => checkedIds.includes(item.id)).length;
  const isAllDone = items.length > 0 && doneCount === items.length;

  const getItemLabel = (item: RoutineItem) => item.customLabel || t.rtItems[item.id] || item.id;

  const toggleItem = (item: RoutineItem) => {
    if (editMode) return;
    const label = getItemLabel(item);
    const already = checkedIds.includes(item.id);
    if (already) {
      playTone('tap', muted);
      setCheckedIds((prev) => prev.filter((id) => id !== item.id));
    } else {
      playTone('step', muted);
      const next = [...checkedIds, item.id];
      setCheckedIds(next);
      const nextDone = items.filter((it) => next.includes(it.id)).length;
      if (nextDone === items.length && !rewardedTypes.includes(routineType)) {
        playTone('win', muted);
        onRewardStars(2);
        setRewardedTypes((prev) => [...prev, routineType]);
        speakText(label, muted, lang);
      } else {
        speakText(label, muted, lang);
      }
    }
  };

  const addCard = () => {
    if (!newLabel.trim()) return;
    playTone('tap', muted);
    const created: RoutineItem = {
      id: `custom-${Date.now()}`,
      emoji: newEmoji,
      customLabel: newLabel.trim(),
    };
    setRoutines((prev) => ({
      ...prev,
      [routineType]: [...prev[routineType], created],
    }));
    setNewLabel('');
  };

  const moveCard = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= items.length) return;
    playTone('tap', muted);
    const copy = [...items];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    setRoutines((prev) => ({ ...prev, [routineType]: copy }));
  };

  const removeCard = (id: string) => {
    playTone('tap', muted);
    setRoutines((prev) => ({
      ...prev,
      [routineType]: prev[routineType].filter((it) => it.id !== id),
    }));
  };

  return (
    <div className="routine-wrap">
      <div className="routine-tabs">
        <button
          className={routineType === 'morning' ? 'rt-tab active-rt-morning' : 'rt-tab'}
          onClick={() => { playTone('tap', muted); setRoutineType('morning'); }}
        >
          {t.rtTabs[0]}
        </button>
        <button
          className={routineType === 'bag' ? 'rt-tab active-rt-bag' : 'rt-tab'}
          onClick={() => { playTone('tap', muted); setRoutineType('bag'); }}
        >
          {t.rtTabs[1]}
        </button>
        <button
          className={routineType === 'night' ? 'rt-tab active-rt-night' : 'rt-tab'}
          onClick={() => { playTone('tap', muted); setRoutineType('night'); }}
        >
          {t.rtTabs[2]}
        </button>
      </div>

      <div className="quest-header">
        <span className="quest-count">{doneCount} / {items.length}</span>
        <button
          className={editMode ? 'edit-toggle-btn editing' : 'edit-toggle-btn'}
          onClick={() => { playTone('tap', muted); setEditMode(!editMode); }}
        >
          {editMode ? '✔ OK' : '✏️ へんしゅう'}
        </button>
      </div>

      {editMode && (
        <div className="edit-panel pop-in">
          <div className="icon-picker">
            {ICON_CHOICES.map((ic) => (
              <button
                key={ic}
                className={newEmoji === ic ? 'icon-opt selected-icon' : 'icon-opt'}
                onClick={() => setNewEmoji(ic)}
              >
                {ic}
              </button>
            ))}
          </div>
          <div className="input-row">
            <input
              type="text"
              value={newLabel}
              onChange={(e) => setNewLabel(e.target.value)}
              placeholder="..."
              onKeyDown={(e) => e.key === 'Enter' && addCard()}
            />
            <button className="bouncy-btn btn-mint small-btn" onClick={addCard}>
              ＋
            </button>
          </div>
        </div>
      )}

      {!editMode && isAllDone && (
        <div className="clear-banner pop-in">
          🎊 {t.rtDone} ⭐+2 🎊
        </div>
      )}

      <div className="picture-card-grid">
        {items.map((item, idx) => {
          const done = checkedIds.includes(item.id);
          return (
            <div
              key={item.id}
              className={done && !editMode ? 'pic-card pic-done pop-in' : 'pic-card'}
              onClick={() => toggleItem(item)}
            >
              {editMode ? (
                <div className="card-edit-controls">
                  <button onClick={(e) => { e.stopPropagation(); moveCard(idx, -1); }} disabled={idx === 0}>⬅️</button>
                  <button onClick={(e) => { e.stopPropagation(); moveCard(idx, 1); }} disabled={idx === items.length - 1}>➡️</button>
                  <button onClick={(e) => { e.stopPropagation(); removeCard(item.id); }}>🗑️</button>
                </div>
              ) : (
                <span className="pic-badge">{done ? t.rtDone : `#${idx + 1}`}</span>
              )}
              <span className="pic-emoji">{item.emoji}</span>
              <span className="pic-label">{getItemLabel(item)}</span>
            </div>
          );
        })}
      </div>

      {!editMode && (
        <div style={{ textAlign: 'center', marginTop: 12 }}>
          <button
            className="mini-reset-link"
            onClick={() => {
              playTone('tap', muted);
              const idsToRemove = items.map((i) => i.id);
              setCheckedIds((prev) => prev.filter((id) => !idsToRemove.includes(id)));
              setRewardedTypes((prev) => prev.filter((tp) => tp !== routineType));
            }}
          >
            {t.rtReset}
          </button>
        </div>
      )}
    </div>
  );
};
