/**
 * A room description is plain text staff edit in /admin. Blank lines separate paragraphs; lines that start with
 * "- " are decor details. The room page shows the first paragraph as the district story, the second as how the room
 * is dressed, and the "- " lines as a list. Anything else (a third paragraph) joins the "dressed" text, so nothing
 * staff write is ever dropped.
 */
export interface RoomDescription {
  story: string | null;
  dressed: string[];
  details: string[];
}

const PLACEHOLDER = "[[TODO";

export function parseRoomDescription(text: string): RoomDescription {
  const paragraphs: string[] = [];
  const details: string[] = [];
  for (const block of text.replace(/\r\n?/g, "\n").split(/\n\s*\n/)) {
    for (const line of block.split("\n")) {
      const item = /^\s*[-•*]\s+(.+)$/.exec(line);
      if (item?.[1]) details.push(item[1].trim());
    }
    const prose = block
      .split("\n")
      .filter((line) => !/^\s*[-•*]\s+/.test(line))
      .join(" ")
      .replace(/\s+/g, " ")
      .trim();
    if (prose && !prose.includes(PLACEHOLDER)) paragraphs.push(prose);
  }
  const [story = null, ...dressed] = paragraphs;
  return { story, dressed, details };
}
