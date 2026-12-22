import { GithubIcon, LinkedinIcon, XIcon } from "@/components/icons";
import { SITE, SOCIAL_LINKS } from "@/content/site";
import { getPageContent } from "@/lib/content";
import { iconButtonClass } from "@/lib/utils";

const ICONS = { github: GithubIcon, linkedin: LinkedinIcon, x: XIcon };

export async function Footer() {
  const { ui } = await getPageContent();
  return (
    <footer className="w-full border-t md:border-b">
      <div className="mx-auto flex max-w-3xl flex-col-reverse items-center justify-between gap-4 px-4 py-3 lg:flex-row">
        <p className="text-sm text-foreground/70">
          {ui.footer.builtBy} <span className="font-medium text-primary">{SITE.name}</span> • {ui.footer.basedOn}{" "}
          <a href="https://github.com/Louai-Zokerburg/louai" className="link-inline font-medium text-primary">
            louai.tech
          </a>
        </p>
        <div className="flex items-center justify-center gap-2">
          {SOCIAL_LINKS.map(link => {
            const Icon = ICONS[link.icon];
            return (
              <a key={link.name} href={link.url} aria-label={link.name} data-tooltip={link.name} data-tooltip-side="top" className={iconButtonClass}>
                <Icon className="size-4" />
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
