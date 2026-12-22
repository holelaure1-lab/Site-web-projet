import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const links = [
  ["Accueil", "#accueil"],
  ["À propos", "#apropos"],
  ["Expertises", "#expertises"],
  ["Notre approche", "#approche"],
  ["Nos valeurs", "#valeurs"],
  ["Contact", "#contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <a className="brand" href="#accueil" aria-label="TESHNET, accueil">
          <img src="/teshnet-logo.png" alt="Logo TESHNET.Inc" />
        </a>

        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Ouvrir le menu">
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>

        <nav className={open ? "navigation is-open" : "navigation"} aria-label="Navigation principale">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="nav-contact" href="#contact" onClick={() => setOpen(false)}>
            Nous contacter <ArrowUpRight size={15} />
          </a>
        </nav>
      </div>
    </header>
  );
}