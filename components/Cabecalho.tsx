
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { fazerLogout } from "@/app/vagas/actions";

const links = [
  { href: "/", label: "Home" },
  { href: "/vagas", label: "Vagas" },
  { href: "/empresas", label: "Empresas" },
  { href: "/sobre", label: "Sobre" },
  { href: "/termos", label: "Termos" },
  { href: "/privacidade", label: "Privacidade" },
];

export default function Cabecalho() {
  const pathname = usePathname();

  if (pathname === "/login") {
    return null;
  }

  return (
    <header className="header-container">
      <style>{`
        .nav-bar .nav-logout-form {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: auto;
          margin: 0;
          padding: 0 !important;
          border: 0 !important;
          border-radius: 0 !important;
          background: transparent !important;
          box-shadow: none !important;
          backdrop-filter: none !important;
        }

        .nav-bar .nav-logout-form button {
          appearance: none;
          font: inherit;
          cursor: pointer;
        }
      `}</style>

      <nav className="nav-bar">
        {links.map((link) => {
          const isActive =
            link.href === "/"
              ? pathname === "/"
              : pathname === link.href ||
                pathname.startsWith(link.href + "/");

          return (
            <Link
              key={link.href}
              href={link.href}
              className={`nav-link ${isActive ? "active" : ""}`}
            >
              {link.label}
            </Link>
          );
        })}

        <form action={fazerLogout} className="nav-logout-form">
          <button type="submit" className="nav-link">
            Sair
          </button>
        </form>
      </nav>
    </header>
  );
}
