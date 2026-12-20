import { Image } from "@/components/ui/Image";
import { Audio } from "@/components/ui/Audio";
import { Surface } from "@/components/ui/Surface";
import {
  dictionaryTtsFolder,
  ttsAudioName,
  ttsAudioUrl,
} from "@/utils/tts-audio-url";

const emojis = [
  {
    img: "/media/images/emojis/good.gif",
    alt: '"thumb" up emoji',
    words: [
      {
        audio: "/assets/audio/dictionary/g/good.mp3",
        word: "good",
      },
      {
        audio: "/assets/audio/dictionary/w/well.mp3",
        word: "well",
      },
    ],
  },
  {
    img: "/media/images/emojis/happy.gif",
    alt: '"happy" emoji',
    words: [
      {
        audio: "/assets/audio/dictionary/h/happy.mp3",
        word: "happy",
      },
      {
        audio: "/assets/audio/dictionary/g/glad.mp3",
        word: "glad",
      },
    ],
  },
  {
    img: "/media/images/emojis/sad.gif",
    alt: '"sad" emoji',
    words: [
      {
        audio: "/assets/audio/dictionary/s/sad.mp3",
        word: "sad",
      },
      {
        audio: "/assets/audio/dictionary/u/unhappy.mp3",
        word: "unhappy",
      },
    ],
  },
  {
    img: "/media/images/emojis/angry.gif",
    alt: '"angry" emoji',
    words: [
      {
        audio: "/assets/audio/dictionary/a/angry.mp3",
        word: "angry (with)",
      },
      {
        audio: "/assets/audio/dictionary/m/mad.mp3",
        word: "mad (at)",
      },
    ],
  },
  {
    img: "/media/images/emojis/annoyed.gif",
    alt: '"annoyed" emoji',
    words: [
      {
        audio: "/assets/audio/dictionary/a/annoyed.mp3",
        word: "annoyed",
      },
      {
        audio: "/assets/audio/dictionary/i/irritated.mp3",
        word: "irritated",
      },
    ],
  },
  {
    img: "/media/images/emojis/calm.gif",
    alt: '"calm" emoji',
    words: [
      {
        audio: "/assets/audio/dictionary/c/calm.mp3",
        word: "calm",
      },
      {
        audio: "/assets/audio/dictionary/r/relaxed.mp3",
        word: "relaxed",
      },
    ],
  },
  {
    img: "/media/images/emojis/crazy.gif",
    alt: '"crazy" emoji',
    words: [
      {
        audio: "/assets/audio/dictionary/c/crazy.mp3",
        word: "crazy",
      },
      {
        audio: "/assets/audio/dictionary/w/wacky.mp3",
        word: "wacky",
      },
    ],
  },
  {
    img: "/media/images/emojis/tired.gif",
    alt: '"tired" emoji',
    words: [
      {
        audio: "/assets/audio/dictionary/t/tired.mp3",
        word: "tired",
      },
      {
        audio: "/assets/audio/dictionary/e/exhausted.mp3",
        word: "exhausted",
      },
    ],
  },
  {
    img: "/media/images/emojis/anxious.gif",
    alt: '"anxious" emoji',
    words: [
      {
        audio: "/assets/audio/dictionary/a/anxious.mp3",
        word: "anxious",
      },
      {
        audio: "/assets/audio/dictionary/n/nervous.mp3",
        word: "nervous",
      },
    ],
  },
  {
    img: "/media/images/emojis/bored.gif",
    alt: '"bored" emoji',
    words: [
      {
        audio: "/assets/audio/dictionary/b/bored.mp3",
        word: "bored",
      },
      {
        audio: "/assets/audio/dictionary/f/fed-up.mp3",
        word: "fed up (with)",
      },
    ],
  },
  {
    img: "/media/images/emojis/hot.gif",
    alt: '"hot" emoji',
    words: [
      {
        audio: "/assets/audio/dictionary/h/hot.mp3",
        word: "hot",
      },
      {
        audio: "/assets/audio/dictionary/o/overheating.mp3",
        word: "overheating",
      },
    ],
  },
  {
    img: "/media/images/emojis/in-love.gif",
    alt: '"in love" emoji',
    words: [
      {
        audio: "/assets/audio/dictionary/i/in-love.mp3",
        word: "in love",
      },
      {
        audio: "/assets/audio/dictionary/r/romantic.mp3",
        word: "romantic",
      },
    ],
  },
  {
    img: "/media/images/emojis/loved.gif",
    alt: '"loved" emoji',
    words: [
      {
        audio: "/assets/audio/dictionary/l/loved.mp3",
        word: "loved",
      },
      {
        audio: "/assets/audio/dictionary/a/appreciated.mp3",
        word: "appreciated",
      },
    ],
  },
  {
    img: "/media/images/emojis/heartbroken.gif",
    alt: '"heartbroken" emoji',
    words: [
      {
        audio: "/assets/audio/dictionary/h/heartbroken.mp3",
        word: "heartbroken",
      },
      {
        audio: "/assets/audio/dictionary/d/devastated.mp3",
        word: "devastated",
      },
    ],
  },
  {
    img: "/media/images/emojis/silly.gif",
    alt: '"silly" emoji',
    words: [
      {
        audio: "/assets/audio/dictionary/s/silly.mp3",
        word: "silly",
      },
      {
        audio: "/assets/audio/dictionary/g/goofy.mp3",
        word: "goofy",
      },
    ],
  },
  {
    img: "/media/images/emojis/scared.gif",
    alt: '"scared" emoji',
    words: [
      {
        audio: "/assets/audio/dictionary/s/scared.mp3",
        word: "scared (of)",
      },
      {
        audio: "/assets/audio/dictionary/a/afraid.mp3",
        word: "afraid (of)",
      },
    ],
  },
  {
    img: "/media/images/emojis/thoughtful.gif",
    alt: '"thoughtful" emoji',
    words: [
      {
        audio: "/assets/audio/dictionary/t/thoughtful.mp3",
        word: "thoughtful",
      },
      {
        audio: "/assets/audio/dictionary/r/reflective.mp3",
        word: "reflective",
      },
    ],
  },
  {
    img: "/media/images/emojis/frustrated.gif",
    alt: '"frustrated" emoji',
    words: [
      {
        audio: "/assets/audio/dictionary/f/frustrated.mp3",
        word: "frustrated",
      },
      {
        audio: "/assets/audio/dictionary/b/bothered.mp3",
        word: "bothered",
      },
    ],
  },
  {
    img: "/media/images/emojis/disappointed.gif",
    alt: '"disappointed" emoji',
    words: [
      {
        audio: "/assets/audio/dictionary/d/disappointed.mp3",
        word: "disappointed",
      },
      {
        audio: "/assets/audio/dictionary/b/betrayed.mp3",
        word: "betrayed",
      },
    ],
  },
  {
    img: "/media/images/emojis/embarrassed.gif",
    alt: '"embarrassed" emoji',
    words: [
      {
        audio: "/assets/audio/dictionary/e/embarrassed.mp3",
        word: "embarrassed",
      },
      {
        audio: "/assets/audio/dictionary/a/ashamed.mp3",
        word: "ashamed",
      },
    ],
  },
  {
    img: "/media/images/emojis/sleepy.gif",
    alt: '"sleepy" emoji',
    words: [
      {
        audio: "/assets/audio/dictionary/s/sleepy.mp3",
        word: "sleepy",
      },
      {
        audio: "/assets/audio/dictionary/t/tired.mp3",
        word: "tired",
      },
    ],
  },
  {
    img: "/media/images/emojis/peaceful.gif",
    alt: '"peaceful" emoji',
    words: [
      {
        audio: "/assets/audio/dictionary/p/peaceful.mp3",
        word: "peaceful",
      },
      {
        audio: "/assets/audio/dictionary/s/serene.mp3",
        word: "serene",
      },
    ],
  },
  {
    img: "/media/images/emojis/thankful.gif",
    alt: '"thankful" emoji',
    words: [
      {
        audio: "/assets/audio/dictionary/t/thankful.mp3",
        word: "thankful",
      },
      {
        audio: "/assets/audio/dictionary/g/grateful.mp3",
        word: "grateful",
      },
    ],
  },
  {
    img: "/media/images/emojis/sick.gif",
    alt: '"sick" emoji',
    words: [
      {
        audio: "/assets/audio/dictionary/s/sick.mp3",
        word: "sick",
      },
      {
        audio: "/assets/audio/dictionary/i/ill.mp3",
        word: "ill",
      },
    ],
  },
];

const getWordSizeClass = (word: string) => {
  const length = word.trim().length;

  if (length >= 10) return "text-[0.65rem]";
  if (length >= 9) return "text-xs";

  return "text-sm";
};

const getSpeechText = (word: string) =>
  word.replace(/\s*\([^)]*\)/g, "").trim();

const getAudioSource = (word: string) => {
  const speechText = getSpeechText(word);

  // Emoji words are dictionary words: use the same Gemini voice and the same
  // audio/dictionary/<letter>/<name> cache as the dictionary.
  return ttsAudioUrl(speechText, {
    folder: dictionaryTtsFolder(speechText),
    name: ttsAudioName(speechText),
    kind: "word",
  });
};

export default function Emojis() {
  return (
    <div>
      <div className="my-8 text-center">
        <h3 className="mb-4 text-2xl font-bold">How are you feeling today?</h3>
      </div>
      <div className="grid grid-cols-[repeat(auto-fill,9rem)] gap-2 justify-center">
        {emojis.map((emoji, emojiIndex) => (
          <div key={emojiIndex}>
            <Surface className="p-2!">
              <div className="flex flex-col gap-4  p-2">
                <Image src={emoji.img} alt={emoji.alt} width={60} height={60} />
                {emoji.words &&
                  emoji.words.map((word, wordIndex) => (
                    <Audio
                      key={wordIndex}
                      src={getAudioSource(word.word)}
                      fallbackText={getSpeechText(word.word)}
                      showIcon={false}
                      wrapperClassName="h-12! min-h-12! w-full! overflow-hidden text-center text-sm uppercase"
                    >
                      <span
                        className={`block w-full max-w-full whitespace-nowrap text-center leading-none ${getWordSizeClass(word.word)}`}
                      >
                        {word.word}
                      </span>
                    </Audio>
                  ))}
              </div>
            </Surface>
          </div>
        ))}
      </div>
    </div>
  );
}
