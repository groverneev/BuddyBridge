import Link from "@/components/HoverLink";
import BridgeMark from "@/components/BridgeMark";

const groups = [
  {
    title: "Get help",
    links: [
      { href: "/helpers", label: "Find a helper" },
      { href: "/walk-with-buddy", label: "Walk with Buddy" },
    ],
  },
  {
    title: "Volunteer",
    links: [
      { href: "/volunteer/signup", label: "Become a volunteer" },
      { href: "/conduct", label: "Code of conduct" },
    ],
  },
  {
    title: "BuddyBridge",
    links: [
      { href: "/our-story", label: "Our story" },
      { href: "/pilot", label: "Our pilot" },
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-raised/60">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1.4fr_repeat(3,1fr)] md:px-8">
        <div>
          <Link href="/" className="flex items-center gap-2 text-ink">
            <BridgeMark className="size-7 text-accent" />
            <span className="text-[21px] font-semibold tracking-[-0.01em]">
              BuddyBridge
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-base text-ink-2">
            Connecting generations, one helping hand at a time. Always free.
          </p>
        </div>

        {groups.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <p className="mb-4 text-base font-medium text-ink">{group.title}</p>
            <ul className="space-y-3">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-base text-ink-2 transition-colors hover:text-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-6 py-6 text-sm text-ink-3 md:px-8">
          &copy; {new Date().getFullYear()} BuddyBridge · buddybridge.us
        </p>
      </div>
    </footer>
  );
}
