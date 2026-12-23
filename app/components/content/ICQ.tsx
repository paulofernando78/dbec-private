import { Text } from "./Text";
import { Surface } from "@/components/ui/Surface";

import type { RichContent } from "@/helpers/content";

import { ClipboardList } from "lucide-react";

export type ICQ = {
  as?: "p" | "span";
  parts: RichContent;
};

type ICQProps = {
  value?: ICQ[];
};

export const ICQ = ({ value = [] }: ICQProps) => {
  return (
    <Surface className="bg-amber-100! border">
      <div className="flex gap-2">
        <ClipboardList className="text-gray-400" />
        <span className="block mb-4 relative top-0.5">
          <b>INSTRUCTIONS</b>
        </span>
      </div>
      {value.map((note, index) => (
        <Text key={index} as={note.as} value={note.parts} />
      ))}
    </Surface>
  );
};
