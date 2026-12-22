import { en, type Messages } from "@/content/i18n/en";
import { es } from "@/content/i18n/es";
import { pt } from "@/content/i18n/pt";
import type { Translation } from "@/content/i18n/types";
import { PROJECTS } from "@/content/projects";
import { EXPERIENCES, HOME_SECTIONS, NAV_LINKS, PROFILE, PROFILE_LINKS, SITE } from "@/content/site";
import { TECH_STACK, TECH_STACK_CATEGORIES } from "@/content/tech-stack";
import type { Locale } from "@/lib/i18n";

const TRANSLATIONS: Partial<Record<Locale, Translation>> = { pt, es };

/** All site content in one language. Anything untranslated stays in English. */
export function getContent(lang: Locale) {
  const translation = TRANSLATIONS[lang];
  const ui: Messages = translation?.ui ?? en;
  const term = (value: string) => translation?.terms[value] ?? value;
  const period = (value: string) => value.replace("present", ui.present);

  return {
    lang,
    ui,
    site: { ...SITE, ...translation?.site },
    profile: { ...PROFILE, ...translation?.profile },
    profileLinks: PROFILE_LINKS.map(link => ({ ...link, title: link.icon === "email" ? ui.profileLinks.email : link.title })),
    navLinks: NAV_LINKS.map(link => ({ href: link.href, label: link.href === "/" ? ui.nav.home : ui.nav.projects })),
    sections: HOME_SECTIONS.map(section => ({ ...section, ...ui.sections[section.id] })),
    experiences: EXPERIENCES.map((experience, i) => {
      const translated = translation?.experiences[i];
      return {
        company: translated?.company ?? experience.company,
        isCurrent: experience.positions.some(position => position.year.includes("present")),
        positions: experience.positions.map((position, j) => ({
          ...position,
          ...translated?.positions[j],
          year: period(position.year),
          skills: position.skills.map(term),
        })),
      };
    }),
    projects: PROJECTS.map(project => ({
      ...project,
      ...translation?.projects[project.id],
      period: period(project.period),
      technologies: project.technologies.map(term),
    })),
    techStack: TECH_STACK.map(item => ({ ...item, title: term(item.title) })),
    techCategories: TECH_STACK_CATEGORIES.map(id => ({ id, label: translation?.categories[id] ?? id })),
  };
}
