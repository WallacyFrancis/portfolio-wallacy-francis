import { Search } from "@/components/search";
import { NavbarShell } from "@/components/navbar-shell";
import { getSearchEntries } from "@/lib/search";

export function Navbar({ className }: { className?: string }) {
  return (
    <NavbarShell className={className}>
      <Search entries={getSearchEntries()} />
    </NavbarShell>
  );
}
