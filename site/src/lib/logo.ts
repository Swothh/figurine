import markRaw from "../../../assets/logo/mark-transparent.svg?raw";
import wordRaw from "../../../assets/logo/wordmark.svg?raw";

// The logo files are the source; on the site the navy follows the text colour so both themes work.
const themed = (svg: string, prefix: string) =>
  svg
    .replace(/#2b3446/g, "currentColor")
    .replace(/id="([^"]+)"/g, `id="${prefix}-$1"`)
    .replace(/url\(#([^)]+)\)/g, `url(#${prefix}-$1)`);

export const mark = (prefix: string) => themed(markRaw, prefix);
export const wordmark = (prefix: string) => themed(wordRaw, prefix);
