import type { ReactNode } from "react";
import type { ContentToken, ContentValue, RichContent } from "@/helpers/content";

import { Audio } from "@/components/ui/Audio";
import { Mark } from "@/components/content/Mark";
import { AttentionMark } from "@/components/content/AttentionMark";
import { AnswerMark } from "@/components/content/AnswerMark";
import { BoldMark } from "@/components/content/BoldMark";
import { Underline } from "@/components/content/Underline";
import { PartOfSpeech } from "@/components/content/PartOfSpeech";
import { Stressed } from "@/components/content/Stressed";
import { Portuguese } from "@/components/content/Portuguese";
import { PortugueseBold } from "@/components/content/PortugueseBold";
import { Phonetics } from "@/components/content/Phonetics";
import { CircleCheck, CircleX, Dot, Spotlight, ArrowRight } from "lucide-react";

import styles from "./InlineRichContent.module.css";

type InlineRichContentProps = {
  value: RichContent | string;
};

export const InlineRichContent = ({ value }: InlineRichContentProps) => {
  const contentArray = Array.isArray(value) ? value : value ? [value] : [];

  const FlagIcon = ({
    src,
    alt,
    className,
  }: {
    src: string;
    alt: string;
    className?: string;
  }) => (
    <img src={src} alt={alt} className={`${styles.flagIcon} ${className}`} />
  );

  const iconMap = {
    us: () => (
      <FlagIcon src="/media/images/flags/us.png" alt="US Flag icon" />
    ),
    uk: () => (
      <FlagIcon src="/media/images/flags/uk.png" alt="UK Flag icon" />
    ),
    correct: () => (
      <CircleCheck
        size={19}
        color="green"
        className={`
          ${styles.iconPosition}
          ${styles.extraIconPosition}`}
      />
    ),
    incorrect: () => (
      <CircleX
        size={19}
        color="red"
        className={`${styles.iconPosition} ${styles.extraIconPosition}`}
      />
    ),
    spotlight: () => (
      <Spotlight
        size={19}
        className={styles.iconPosition}
        color="var(--icon-color)"
      />
    ),
    bullet: () => (
      <Dot size={19} strokeWidth={4} className={styles.iconPosition} />
    ),
    arrow: () => (
      <ArrowRight size={18} strokeWidth={4} className={`text-gray-400 ${styles.iconPosition}`} />
    ),
  };

  type IconName = keyof typeof iconMap;

  const isIconName = (name: string): name is IconName => {
    return name in iconMap;
  };

  const renderIcons = (part: ContentToken) => {
    const icons: ReactNode[] = [];

    if (Array.isArray(part.icons)) {
      part.icons.forEach((name) => {
        if (!isIconName(name)) return;

        const Icon = iconMap[name];
        icons.push(<Icon key={`icon-${name}`} />);
      });
    }

    return icons;
  };

  const hasRichTokens = contentArray.some((part) => typeof part === "object");
  const hasInteractiveTokens = contentArray.some(
    (part) => typeof part === "object" && Boolean(part?.audio),
  );
  const useSrOnlySummary = hasRichTokens && !hasInteractiveTokens;

  const tokenPlainText = (part: ContentValue): string => {
    if (typeof part === "string") return part;
    if (part.lineBreak) return " ";
    if (part.parts) return part.parts.map(tokenPlainText).join("");
    return part.part ?? "";
  };

  const plainText = useSrOnlySummary
    ? contentArray.map(tokenPlainText).join("")
    : "";

  const tokenContent = (
    part: ContentToken,
    key: string | number,
  ): ReactNode => {
    if (part.lineBreak) {
      return <span key={key} className="block" aria-hidden="true" />;
    }

    switch (part.type) {
      case "bold":
        return <b>{part.part}</b>;
      case "strong":
        return <strong>{part.part}</strong>;
      case "italic":
        return <em>{part.part}</em>;
      case "mark":
        return <Mark>{part.part}</Mark>;
      case "attentionMark":
        return <AttentionMark>{part.part}</AttentionMark>;
      case "answerMark":
        return (
          <AnswerMark number={part.number}>
            {part.parts
              ? part.parts.map((nested, nestedIndex) =>
                  typeof nested === "string"
                    ? nested
                    : tokenContent(nested, `${key}-${nestedIndex}`),
                )
              : part.part}
          </AnswerMark>
        );
      case "bold-mark":
        return <BoldMark>{part.part}</BoldMark>;
      case "underline":
        return <Underline>{part.part}</Underline>;
      case "partOfSpeech":
        return <PartOfSpeech>{part.part}</PartOfSpeech>;
      case "stressed":
        return <Stressed>{part.part}</Stressed>;
      case "phonetics":
        return <Phonetics>{part.part}</Phonetics>;
      case "portuguese":
        return <Portuguese>{part.part}</Portuguese>;
      case "bold-portuguese":
      case "portuguese-bold":
        return <PortugueseBold>{part.part}</PortugueseBold>;
      default:
        return part.part;
    }
  };

  const renderedContent = contentArray.map((part, i) => {
    if (typeof part === "string") return part;

    if (part.lineBreak) {
      return <span key={i} className="block" aria-hidden="true" />;
    }

    return (
      <span key={i} className={styles.inlineItem}>
        {renderIcons(part)}
        {part.audio && (
          <span className="inline-audio">
            <Audio
              src={part.audio}
              fallbackText={part.part}
              asButton
            />
          </span>
        )}
        {tokenContent(part, i)}
      </span>
    );
  });

  if (useSrOnlySummary) {
    return (
      <>
        <span className="sr-only">{plainText}</span>
        <span aria-hidden="true">{renderedContent}</span>
      </>
    );
  }

  return <>{renderedContent}</>;
};
