import { ActionTextRow } from "@/components/content/ActionTextRow";
import { Portuguese } from "@/components/content/Portuguese";
import { Phonetics } from "@/components/content/Phonetics";
import { Audio } from "@/components/ui/Audio";

export function PhoneticText({ text }: { text: string }) {
  return <>{text.split(/(\/[^/\n]+\/)/g).map((part, index) => (
    part.startsWith("/") && part.endsWith("/")
      ? <Phonetics key={index}>{part}</Phonetics>
      : part
  ))}</>;
}

export function VocabularyExample({ english, portuguese }: { english: string; portuguese?: string }) {
  const spokenText = english.replace(/\s*\(\/[^/]+\/\)/g, "");

  return (
    <ActionTextRow action={
      <Audio
        asButton
        src={spokenText}
        fallbackText={spokenText}
        speechLang="en-US"
        ariaLabel={`Listen: ${spokenText}`}
      />
    }>
      <span lang="en"><PhoneticText text={english} /></span>
      {portuguese && <> — <span lang="pt-BR"><Portuguese>{portuguese}</Portuguese></span></>}
    </ActionTextRow>
  );
}
