import React, { useState } from 'react';
import { playTone } from './sound';
import { speakText } from './voice';
import type { LangCode } from './i18n';

interface StoryPage {
  emoji: string;
  text: Record<LangCode, string>;
}

interface Story {
  id: string;
  title: Record<LangCode, string>;
  pages: StoryPage[];
}

const STORIES: Story[] = [
  {
    id: 'anger',
    title: {
      ja: '🌋 イライラ怪獣が きたときは？',
      en: '🌋 When the Anger Monster Visits',
      es: '🌋 Cuando llega el Monstruo del Enojo',
      pt: '🌋 Quando o Monstro da Raiva chega',
      vi: '🌋 Khi quái vật tức giận xuất hiện',
      zh: '🌋 生气怪兽来的时候怎么办？',
    },
    pages: [
      {
        emoji: '😠',
        text: {
          ja: 'おもいどおりに いかなくて、むねの なかが ドキドキ アツくなる ときが あるよ。',
          en: 'Sometimes things do not go our way, and our chest feels hot and fast.',
          es: 'A veces las cosas no salen como queremos y el pecho se siente caliente.',
          pt: 'Às vezes as coisas não saem como queremos e o coração bate rápido.',
          vi: 'Có những lúc mọi thứ không như ý, trong ngực thấy nóng bừng và đập nhanh.',
          zh: '有时候事情不如意，心里会觉得热热的、跳得很快。',
        },
      },
      {
        emoji: '🛑',
        text: {
          ja: 'そんなときは 手を ぎゅっと ポケットに 入れて、1・2・3 と 数えよう。',
          en: 'When that happens, put your hands in your pockets and count 1, 2, 3.',
          es: 'Entonces, pon tus manos en los bolsillos y cuenta 1, 2, 3.',
          pt: 'Nessa hora, coloque as mãos no bolso e conte 1, 2, 3.',
          vi: 'Lúc đó, hãy cho tay vào túi áo và đếm 1, 2, 3 nhé.',
          zh: '这时候，把手放进口袋里，数一、二、三。',
        },
      },
      {
        emoji: '🫧',
        text: {
          ja: 'ふーっと 長く 息を はくと、イライラ怪獣は 小さくなって バイバイするよ！',
          en: 'Blow a long slow breath, and the Anger Monster shrinks and waves bye-bye!',
          es: 'Sopla despacio y el Monstruo del Enojo se hará pequeñito y se irá.',
          pt: 'Sopre bem devagar, e o Monstro da Raiva vai diminuir e ir embora!',
          vi: 'Thở ra thật dài, quái vật tức giận sẽ nhỏ lại và bay đi mất!',
          zh: '深深地呼出一口气，生气怪兽就会变小飞走啦！',
        },
      },
    ],
  },
  {
    id: 'turn',
    title: {
      ja: '🛝 おともだちと じゅんばんこ',
      en: '🛝 Taking Turns with Friends',
      es: '🛝 Turnarse con los amigos',
      pt: '🛝 Esperar a vez com os amigos',
      vi: '🛝 Chờ đến lượt cùng bạn',
      zh: '🛝 和好朋友轮流玩',
    },
    pages: [
      {
        emoji: '👀',
        text: {
          ja: 'たのしそうな おもちゃや ブランコ。すぐに つかいたい 気持ちに なるね。',
          en: 'A fun toy or swing! We really want to use it right now.',
          es: '¡Un juguete divertido! Queremos usarlo ahora mismo.',
          pt: 'Um brinquedo legal! Dá vontade de usar agora mesmo.',
          vi: 'Đồ chơi thật vui! Mình muốn chơi ngay lập tức nhỉ.',
          zh: '好玩的玩具和秋千，真想马上就玩呀。',
        },
      },
      {
        emoji: '🗣️',
        text: {
          ja: 'とったり たたいたり しないで、「つぎ かしてね」と やさしく 言ってみよう。',
          en: 'Do not grab or hit. Say kindly, "Can I have a turn next?"',
          es: 'No arrebates ni pegues. Di con calma: "¿Me prestas después?"',
          pt: 'Não puxe nem bata. Diga com carinho: "Posso ir depois?"',
          vi: 'Đừng giật hay đánh bạn, hãy nói nhẹ nhàng: "Cho mình chơi tiếp theo nhé".',
          zh: '不要抢也不要打人，温柔地说一句“下一个借我玩好吗”。',
        },
      },
      {
        emoji: '🌟',
        text: {
          ja: 'じゅんばんを 待てたら、おともだちも ニコニコ！キミは かっこいい ヒーローだ！',
          en: 'When we wait our turn, everyone smiles! You are a true hero!',
          es: 'Cuando esperamos nuestro turno, ¡todos sonríen! ¡Eres un héroe!',
          pt: 'Esperando a vez, todos ficam felizes! Você é um verdadeiro herói!',
          vi: 'Chờ đến lượt xong, bạn bè cũng vui cười! Con thật là người hùng!',
          zh: '能耐心等轮流，好朋友也会笑眯眯！你真是个小英雄！',
        },
      },
    ],
  },
];

interface StoryBookProps {
  lang: LangCode;
  muted: boolean;
  onFinishStory: () => void;
}

export const StoryBook: React.FC<StoryBookProps> = ({ lang, muted, onFinishStory }) => {
  const [storyIdx, setStoryIdx] = useState<number>(0);
  const [pageIdx, setPageIdx] = useState<number>(0);

  const story = STORIES[storyIdx];
  const page = story.pages[pageIdx];
  const isLast = pageIdx === story.pages.length - 1;

  return (
    <div className="story-wrap">
      <div className="story-selector">
        {STORIES.map((st, idx) => (
          <button
            key={st.id}
            className={storyIdx === idx ? 'story-tab active-story' : 'story-tab'}
            onClick={() => {
              playTone('tap', muted);
              setStoryIdx(idx);
              setPageIdx(0);
            }}
          >
            {st.title[lang]}
          </button>
        ))}
      </div>

      <div className="story-card pop-in">
        <div className="story-page-badge">
          📖 {pageIdx + 1} / {story.pages.length}
        </div>
        <div className="story-emoji">{page.emoji}</div>
        <p className="story-text">{page.text[lang]}</p>

        <div className="story-actions">
          <button className="bouncy-btn btn-calm small-btn" onClick={() => speakText(page.text[lang], muted, lang)}>
            🔊 Read
          </button>
          <button
            className="bouncy-btn btn-pink small-btn"
            onClick={() => {
              playTone('tap', muted);
              if (!isLast) {
                const next = pageIdx + 1;
                setPageIdx(next);
                speakText(story.pages[next].text[lang], muted, lang);
              } else {
                playTone('win', muted);
                onFinishStory();
                setPageIdx(0);
              }
            }}
          >
            {isLast ? '⭐ Finish (+1)' : 'Next ▶'}
          </button>
        </div>
      </div>
    </div>
  );
};
