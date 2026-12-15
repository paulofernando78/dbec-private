import { RichTextArea } from "@/components/ui/RichTextArea";
import { DateTimeCard } from "@/components/content/DateTimeCard";
import type { NoteAuthor } from "@/utils/note-authors";

type DashboardNotesProps = {
  value: string;
  readOnly?: boolean;
  onChange: (value: string) => void;
  onSave: () => void;
  showDateTime?: boolean;
  author?: NoteAuthor;
  participants?: NoteAuthor[];
};

export const DashboardNotes = ({
  value,
  readOnly = false,
  onChange,
  onSave,
  showDateTime = false,
  author,
  participants,
}: DashboardNotesProps) => {
  return (
    <div className="flex h-[min(44rem,calc(100dvh-12rem))] min-h-[32rem] w-full min-w-0 flex-col rounded-xl bg-(--background) p-4">
      <RichTextArea
        value={value}
        readOnly={readOnly}
        author={author}
        participants={participants}
        onChange={onChange}
        onBlur={onSave}
        className="min-h-0 max-h-none flex-1"
      />
      {showDateTime && (
        <DateTimeCard className="mt-3 rounded-xl bg-(--background) p-3" />
      )}
    </div>
  );
};
