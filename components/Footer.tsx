import Link from "next/link";
import { Block, ClassicLayout, Heading, Section } from "@/components/ui";
import { footerLinks, site } from "@/lib/site";

const social = [
  { label: "Facebook", href: site.social.facebook },
  { label: "Instagram", href: site.social.instagram },
  { label: "LinkedIn", href: site.social.linkedin },
];

/*
  Squarespace footer: classic 12-column layout
  (3 cols email + legal | 1 empty | 4 cols brand | 1 empty | 3 cols social).
*/
export function Footer() {
  return (
    <Section as="footer" height="small" inset>
      <ClassicLayout>
        <Block span={3} flush="y">
          <div data-reveal="slide">
            <p className="m-0 text-large">
              <a href={`mailto:${site.email}`} className="link-muted">
                {site.email}
              </a>
            </p>
            <p className="mb-0 mt-4">
              {footerLinks.map((link, i) => (
                <span key={link.href}>
                  {i > 0 && <br />}
                  <Link href={link.href} className="link-muted">
                    {link.label}
                  </Link>
                </span>
              ))}
            </p>
          </div>
        </Block>

        <Block span={4} start={5} flush="y">
          <div data-reveal="slide">
            <Heading level={3} className="text-center">
              {site.name}
            </Heading>
          </div>
        </Block>

        <Block span={3} start={10} flush="y">
          <div data-reveal="slide">
            <p className="m-0 text-center">
              {social.map((s, i) => (
                <span key={s.href}>
                  {i > 0 && <br />}
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-muted"
                  >
                    {s.label}
                  </a>
                </span>
              ))}
            </p>
          </div>
        </Block>
      </ClassicLayout>
    </Section>
  );
}
