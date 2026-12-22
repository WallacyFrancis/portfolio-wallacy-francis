import { ArrowUpRight, Briefcase, Check, Copy, FileText, Mail } from "lucide-react";
import { Box, BoxContent } from "@/components/ui";
import { CopyEmail } from "@/components/copy-email";
import { GithubIcon, LinkedinIcon, VerifiedIcon, XIcon } from "@/components/icons";
import { PROFILE, PROFILE_LINKS } from "@/content/site";

const ICONS = {
  work: Briefcase,
  resume: FileText,
  github: GithubIcon,
  linkedin: LinkedinIcon,
  x: XIcon,
  email: Mail,
};

function LinkCell({ link }: { link: (typeof PROFILE_LINKS)[number] }) {
  const Icon = ICONS[link.icon];
  return (
    <>
      <span className="flex size-7 shrink-0 items-center justify-center rounded-md border !border-solid bg-background transition-colors group-hover:!border-brand/60 group-hover:text-brand motion-reduce:transition-none [&_svg]:size-3.5">
        <Icon />
      </span>
      <span className="flex min-w-0 flex-1 items-baseline gap-2">
        <span className="shrink-0 text-sm font-medium">
          <span className="link-underline">{link.title}</span>
        </span>
        <span className="truncate font-mono text-xs text-muted-foreground">{link.detail}</span>
      </span>
      {"copy" in link ? (
        <span className="relative size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-brand">
          <Copy className="size-4 group-data-[copied=true]:hidden" />
          <Check className="hidden size-4 group-data-[copied=true]:block" />
        </span>
      ) : (
        <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-[translate,color] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand motion-reduce:transition-none" />
      )}
    </>
  );
}

export function Profile() {
  return (
    <>
      <div className="screen-line-after relative flex items-center p-4 md:border-x" data-profile>
        <div className="shrink-0">
          <div className="relative z-1 mx-0.5 my-1" data-profile-avatar>
            <img
              src={PROFILE.avatar}
              alt={`${PROFILE.displayName}'s avatar`}
              width={112}
              height={112}
              className="size-20 rounded-full object-cover ring-1 ring-border ring-offset-2 ring-offset-background sm:size-28"
            />
          </div>
        </div>
        <div className="flex flex-1 flex-col">
          <div className="flex grow items-end pb-1 pl-4" data-profile-fade>
            <div className="line-clamp-1 font-mono text-xs text-muted-foreground">{PROFILE.slogan}</div>
          </div>
          <div>
            <h1 className="pl-4 text-2xl font-black">
              <span data-profile-name className="inline-flex items-center gap-x-[0.33em]">
                {PROFILE.displayName}
                <VerifiedIcon className="size-[0.667em] shrink-0 text-brand" />
              </span>
            </h1>
            <div className="py-1 pl-4" data-profile-fade>
              <p className="text-sm !font-normal">{PROFILE.role}</p>
            </div>
          </div>
        </div>
      </div>

      <Box>
        <BoxContent className="p-0">
          <ul className="grid sm:grid-cols-2">
            {PROFILE_LINKS.map(link => (
              <li key={link.title} className="border-b last:border-b-0 sm:odd:border-r sm:last:odd:col-span-2 sm:last:odd:border-r-0 sm:[&:nth-last-child(2):nth-child(odd)]:border-b-0">
                {"copy" in link ? (
                  <CopyEmail email={link.copy}>
                    <LinkCell link={link} />
                  </CopyEmail>
                ) : (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener"
                    className="group flex items-center gap-3 px-4 py-2.5 transition-colors hover:bg-muted/40 focus-visible:!rounded-none focus-visible:-outline-offset-2 motion-reduce:transition-none"
                  >
                    <LinkCell link={link} />
                  </a>
                )}
              </li>
            ))}
          </ul>
        </BoxContent>
      </Box>
    </>
  );
}
