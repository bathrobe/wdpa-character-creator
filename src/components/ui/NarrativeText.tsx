import { parseInkTags } from "../../utils/parseInkTags";

interface NarrativeTextProps {
  paragraphs: string[];
  newBatchStartIndex?: number;
}

export function NarrativeText({ paragraphs, newBatchStartIndex = 0 }: NarrativeTextProps) {
  return (
    <div className="space-y-3">
      {paragraphs.map((rawText, index) => {
        const { text, color } = parseInkTags(rawText);
        const isOld = index < newBatchStartIndex;

        return (
          <p
            key={index}
            className="text-base leading-7 text-neutral-900"
            style={{
              color,
              opacity: isOld ? 0.55 : 1,
            }}
          >
            {text}
          </p>
        );
      })}
    </div>
  );
}
