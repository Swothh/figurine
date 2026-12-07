import wordRaw from "../../../assets/logo/wordmark.svg?raw";

// The logo files are the source; on the site the navy follows the text colour.
const themed = (svg: string, prefix: string) =>
  svg
    .replace(/#2b3446/g, "currentColor")
    .replace(/id="([^"]+)"/g, `id="${prefix}-$1"`)
    .replace(/url\(#([^)]+)\)/g, `url(#${prefix}-$1)`);

export const wordmark = (prefix: string) => themed(wordRaw, prefix);
