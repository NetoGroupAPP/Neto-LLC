import Link from "next/link";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import { Brand } from "@/components/ui/Brand";
import { navigation } from "@/data/company";
import { ventures } from "@/data/ventures";
export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-top">
        <div className="footer-intro">
          <Link href="/" aria-label="Neto LLC home">
            <Brand />
          </Link>
          <p>
            Neto LLC brings together Neto Tech, Neto Digital and the Neto Group
            App.
          </p>
        </div>
        <div>
          <p className="eyebrow">EXPLORE</p>
          <nav aria-label="Footer navigation">
            {navigation.map((n) => (
              <Link key={n.id} href={`/#${n.id}`}>
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
        <div>
          <p className="eyebrow">BUSINESSES &amp; PRODUCTS</p>
          <nav aria-label="Our ventures">
            {ventures.map((v) => (
              <a
                href={v.url}
                key={v.id}
                target="_blank"
                rel="noopener noreferrer"
              >
                {v.name}
                <ArrowUpRight size={13} />
              </a>
            ))}
          </nav>
        </div>
        <a className="back-top" href="#main" aria-label="Back to top">
          <ArrowUp size={20} />
        </a>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Neto LLC. All rights reserved.</span>
        <nav className="footer-legal" aria-label="Website information">
          <Link href="/privacy">Privacy</Link>
          <Link href="/legal">Website information</Link>
        </nav>
      </div>
    </footer>
  );
}
