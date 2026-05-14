import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/copy";

/**
 * Footer — three columns (product / community / legal) plus wolf head +
 * copyright row.
 */
const COLUMNS = [
  {
    heading: "Product",
    links: [
      { label: "GitHub", href: SITE.github, external: true },
      { label: "PyPI", href: SITE.pypi, external: true },
      { label: "Changelog", href: SITE.changelog, external: true },
      { label: "Roadmap", href: SITE.roadmap, external: true },
    ],
  },
  {
    heading: "Community",
    links: [
      {
        label: "GitHub Discussions",
        href: `${SITE.github}/discussions`,
        external: true,
      },
      { label: "Twitter / X", href: "https://twitter.com/primalaiagents", external: true },
      { label: "Email", href: `mailto:${SITE.email}`, external: false },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "License (Apache 2.0)", href: `${SITE.github}/blob/main/LICENSE`, external: true },
      { label: "Privacy", href: "/privacy", external: false },
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface/30 px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {COLUMNS.map((col) => (
            <div key={col.heading}>
              <h4 className="mb-4 font-sans text-sm font-semibold text-fg">
                {col.heading}
              </h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      className="text-sm text-muted transition-colors hover:text-fg"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-3 border-t border-border pt-6 sm:flex-row sm:justify-between">
          <div className="flex items-center gap-2">
            <Image
              src="/wolf-head.png"
              alt=""
              width={24}
              height={24}
              className="opacity-70"
            />
            <span className="text-xs text-muted">
              © 2026 PRIMAL · built by Kunal Chetri
            </span>
          </div>
          <code className="font-mono text-xs text-muted">
            {SITE.installCmd}
          </code>
        </div>
      </div>
    </footer>
  );
}
