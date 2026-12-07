import { useEffect, useState } from "react";
import logo from "@/assets/logo-nogi-vverh.png";
import { BookingButton } from "@/components/site/BookingButton";

const nav = [
  { href: "#about", label: "О студии" },
  { href: "#programs", label: "Направления" },
  { href: "#team", label: "Инструкторы" },
  { href: "#schedule", label: "Расписание" },
  { href: "#memberships", label: "Абонементы" },
  { href: "#contacts", label: "Контакты" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const isHome = typeof window !== "undefined" && window.location.pathname === "/";
  const prefix = isHome ? "" : "/";
  const logoHref = isHome ? "#top" : "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        scrolled ? "bg-sand/92 backdrop-blur-md border-b border-border/60 py-3" : "py-6"
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12 flex items-center justify-between gap-3 sm:gap-6">
        <a href={logoHref} className="flex items-center gap-3 shrink-0">
          <img
            src={logo}
            alt="НОГИ ВВЕРХ"
            className={`h-8 sm:h-10 lg:h-12 w-auto transition-all ${
              scrolled ? "[filter:brightness(0)_saturate(100%)_invert(28%)_sepia(18%)_saturate(900%)_hue-rotate(45deg)]" : "[filter:brightness(0)_invert(1)]"
            }`}
          />
        </a>

        <nav className="hidden lg:flex items-center gap-9">
          {nav.map((n) => (
            <a
              key={n.href}
              href={`${prefix}${n.href}`}
              className={`text-[13px] tracking-wide transition-colors ${
                scrolled ? "text-foreground/85 hover:text-olive" : "text-sand/90 hover:text-sand"
              }`}
            >
              {n.label}
            </a>
          ))}
        </nav>


        <BookingButton className="btn-primary !py-2.5 !px-4 sm:!px-5 text-[12px] sm:text-[13px] whitespace-nowrap">
          Расписание и запись
        </BookingButton>
      </div>
    </header>
  );
}
