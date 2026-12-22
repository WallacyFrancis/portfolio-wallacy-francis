import { Search } from "@/components/search";
import { NavbarShell } from "@/components/navbar-shell";
import { getSearchEntries } from "@/lib/search";
import { getPageContent } from "@/lib/content";

export async function Navbar({ className }: { className?: string }) {
  const content = await getPageContent();
  return (
    <NavbarShell className={className}>
      <Search entries={getSearchEntries(content)} />
    </NavbarShell>
  );
}
