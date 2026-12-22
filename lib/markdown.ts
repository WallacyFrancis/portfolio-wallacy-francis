import MarkdownIt from "markdown-it";

const md = new MarkdownIt();

/** Markdown curto (bio, experiência, listas) com classe opcional nos parágrafos. */
export function markdownToHtml(markdown: string, className = ""): string {
  md.renderer.rules.paragraph_open = () => `<p class="${className}">`;
  return md.render(markdown);
}
