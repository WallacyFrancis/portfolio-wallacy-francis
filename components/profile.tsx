import { ArrowUpRight, Briefcase, Check, Copy, FileText, Mail } from "lucide-react";
import { TerminalLine } from "@/components/terminal-line";
import { CopyEmail } from "@/components/copy-email";
import { GithubIcon, LinkedinIcon, VerifiedIcon, XIcon } from "@/components/icons";
import type { PROFILE_LINKS } from "@/content/site";
import { getPageContent } from "@/lib/content";

const ICONS = {
  work: Briefcase,
  resume: FileText,
  github: GithubIcon,
  linkedin: LinkedinIcon,
  x: XIcon,
  email: Mail,
};

type ProfileLink = (typeof PROFILE_LINKS)[number];

function Port({ link }: { link: Omit<ProfileLink, "title"> & { title: string } }) {
  const Icon = ICONS[link.icon];
  return (
    <>
      <Icon className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-brand" />
      <span className="shrink-0 text-sm font-medium">{link.title}</span>
      <span className="min-w-0 flex-1 truncate font-mono text-xs text-muted-foreground">{link.detail}</span>
      {"copy" in link ? (
        <span className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-brand">
          <Copy className="size-4 group-data-[copied=true]:hidden" />
          <Check className="hidden size-4 group-data-[copied=true]:block" />
        </span>
      ) : (
        <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-[translate,color] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand motion-reduce:transition-none" />
      )}
    </>
  );
}

export async function Profile() {
  const { profile, profileLinks } = await getPageContent();
  return (
    <div className="px-4 pt-10">
      <div className="rounded-lg border !border-solid !border-[hsl(var(--wire)/0.55)] bg-card">
        <div className="flex items-center gap-4 p-4" data-profile>
          <div className="shrink-0" data-profile-avatar>
            <img
              src={profile.avatar}
              alt={`${profile.displayName}'s avatar`}
              width={112}
              height={112}
              className="size-20 rounded-lg object-cover sm:size-28"
            />
          </div>
          <div className="min-w-0">
            <h1 className="text-2xl font-black sm:text-3xl">
              <span data-profile-name className="inline-flex">
                {profile.displayName}
              </span>
            </h1>
            <div data-profile-fade>
              <p className="mt-1 text-base">{profile.role}</p>
              <p className="mt-2 font-mono text-xs text-muted-foreground">{profile.slogan}</p>
            </div>
          </div>
        </div>

        <ul className="divide-y border-t">
          {profileLinks.map(link => (
            <li key={link.icon}>
              {"copy" in link ? (
                <CopyEmail email={link.copy}>
                  <Port link={link} />
                </CopyEmail>
              ) : (
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener"
                  className="group flex items-center gap-3 px-4 py-2.5 transition-colors hover:bg-muted/40 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand motion-reduce:transition-none"
                >
                  <Port link={link} />
                </a>
              )}
            </li>
          ))}
        </ul>

        <TerminalLine />
      </div>
    </div>
  );
}
