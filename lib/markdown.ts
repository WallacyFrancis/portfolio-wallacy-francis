import MarkdownIt from "markdown-it";

const md = new MarkdownIt();

/** Short markdown (bio, experience, lists) with an optional paragraph class. */
export function markdownToHtml(markdown: string, className = ""): string {
  md.renderer.rules.paragraph_open = () => `<p class="${className}">`;
  return md.render(markdown);
}
