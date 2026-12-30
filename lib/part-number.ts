/**
 * Recognises which vehicle maker's numbering style an OEM part number follows, from its length and pattern only.
 * It never says what the part is, whether the number is current, or what it fits: a specialist checks that.
 *
 * Formats follow the makers' published numbering conventions. Several makers share the same 5-5 pattern, so a
 * number can match more than one. Pure module (no "@/" imports) so the unit tests can load it directly.
 */
export interface PartNumberFormat {
  id: string;
  maker: string;
  /** Pattern with placeholder characters: 0 = digit, A = letter, X = either. */
  pattern: string;
  note: string;
}

export const PART_NUMBER_FORMATS: PartNumberFormat[] = [
  { id: "gm", maker: "GM (Chevrolet, GMC, Cadillac, Buick)", pattern: "00000000", note: "Eight digits with no letters. Older GM parts often have seven." },
  { id: "ford", maker: "Ford and Lincoln", pattern: "XXXX-XXXXX-A", note: "Three groups: a four-character prefix, a base number for the type of part, and a letter suffix for the revision." },
  { id: "mopar", maker: "Mopar (Chrysler, Dodge, Jeep, Ram)", pattern: "00000000AA", note: "Seven or eight digits, then two letters that change when the part is revised." },
  { id: "toyota", maker: "Toyota and Lexus", pattern: "00000-XXXXX", note: "Two groups of five. The first group identifies the type of part. Painted and trim parts can add two more characters for color." },
  { id: "honda", maker: "Honda and Acura", pattern: "00000-XXX-XXX", note: "Groups of five, three and three. The middle group usually relates to the model or engine the part was designed for." },
  { id: "nissan", maker: "Nissan and Infiniti", pattern: "XXXXX-XXXXX", note: "Two groups of five, often with letters in the second group." },
  { id: "hyundai", maker: "Hyundai and Kia", pattern: "00000-XXXXX", note: "Two groups of five. Color-matched trim can add extra characters at the end." },
  { id: "subaru", maker: "Subaru", pattern: "00000AA000", note: "Five digits, two letters, then three more characters, usually written without dashes." },
  { id: "mazda", maker: "Mazda", pattern: "XXXX-00-000", note: "Groups of four, two and three, sometimes followed by a letter for the revision." },
  { id: "vag", maker: "Volkswagen and Audi", pattern: "XXX 000 000 A", note: "Nine characters in three groups of three, usually followed by one or two revision letters." },
  { id: "bmw", maker: "BMW and MINI", pattern: "00 00 0 000 000", note: "Eleven digits. The last seven identify the part, and those seven are often all that is printed on it." },
  { id: "mercedes", maker: "Mercedes-Benz", pattern: "A 000 000 00 00", note: "A letter, usually A, followed by ten digits." },
  { id: "porsche", maker: "Porsche", pattern: "000 000 000 00", note: "Eleven characters in four groups on many models. Newer models also use Volkswagen Group style numbers." },
];

const BY_ID = new Map(PART_NUMBER_FORMATS.map((f) => [f.id, f]));

export type PartNumberResult =
  | { kind: "empty" }
  | { kind: "vin" }
  | { kind: "unknown"; clean: string }
  | { kind: "match"; clean: string; formats: PartNumberFormat[] };

/** Trims a typed number to letters, digits, dashes and single spaces, in capitals, at most 24 characters. */
export function tidyPartNumber(input: string): string {
  return input.toUpperCase().replace(/[^A-Z0-9\- ]/g, " ").replace(/\s+/g, " ").trim().slice(0, 24);
}

export function identifyPartNumber(input: string): PartNumberResult {
  const clean = tidyPartNumber(input);
  if (!clean) return { kind: "empty" };
  const s = clean.replace(/[- ]/g, "");
  if (/^[A-HJ-NPR-Z0-9]{17}$/.test(s) && /\d/.test(s) && /[A-Z]/.test(s)) return { kind: "vin" };

  const groups = clean.split("-").map((g) => g.replace(/ /g, "").length).join("-");
  const ids: string[] = [];
  const dashed = clean.includes("-");

  if (dashed && /^4-[4-7]-[1-3]$/.test(groups)) ids.push("ford");
  else if (dashed && /^5-3-3/.test(groups)) ids.push("honda");
  else if (dashed && /^4-2-3/.test(groups)) ids.push("mazda");
  else if (dashed && /^5-5(-2)?$/.test(groups)) {
    if (/^\d{5}/.test(s)) ids.push("toyota", "hyundai");
    ids.push("nissan");
  } else if (/^A\d{10}$/.test(s)) ids.push("mercedes");
  else if (/^9\d{10}$/.test(s)) ids.push("porsche", "bmw");
  else if (/^\d{11}$/.test(s)) ids.push("bmw");
  else if (/^\d{7,8}[A-Z]{2}$/.test(s)) ids.push("mopar");
  else if (/^\d{8}$/.test(s)) ids.push("gm");
  else if (/^\d{7}$/.test(s)) ids.push("gm", "bmw");
  else if (/^\d{5}[A-Z]{2}\d{2}[A-Z0-9]$/.test(s)) ids.push("subaru");
  else if (/^[A-Z][A-Z0-9]{2}Z\d[A-Z0-9]{3,6}[A-Z]{1,2}$/.test(s)) ids.push("ford");
  else if (/^\d[A-Z0-9]\w\d{6}[A-Z]{0,2}$/.test(s)) ids.push("vag");
  else if (/^\d{5}[A-Z0-9]{3}[A-Z0-9]{3}$/.test(s) && /[A-Z]/.test(s)) ids.push("honda");
  else if (/^\d{5}[A-Z0-9]{5}$/.test(s)) ids.push("toyota", "hyundai", "nissan");

  if (!ids.length) return { kind: "unknown", clean };
  return { kind: "match", clean, formats: ids.map((id) => BY_ID.get(id)!) };
}
