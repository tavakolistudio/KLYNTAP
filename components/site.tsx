"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

const navItems = [
  { href: "/#urunler", label: "Ürünler" },
  { href: "/#cozumler", label: "Çözümler" },
  { href: "/#nasil", label: "Nasıl Çalışır?" },
  { href: "/#fiyat", label: "Fiyatlandırma" },
];

const footerGroups = [
  {
    title: "Ürünler",
    links: [
      { href: "/urun/google-review", label: "Google Review" },
      { href: "/urun/instagram", label: "Instagram" },
      { href: "/urun/whatsapp", label: "WhatsApp" },
      { href: "/urun/digital-business-card", label: "Dijital Kart" },
      { href: "/urun/nfc-menu", label: "NFC Menü" },
    ],
  },
  {
    title: "Platform",
    links: [
      { href: "/dashboard", label: "Panel" },
      { href: "/dashboard", label: "Analizler" },
      { href: "/urun/digital-business-card", label: "Dijital Profil" },
    ],
  },
  {
    title: "Şirket",
    links: [
      { href: "/", label: "Hakkımızda" },
      { href: "/#iletisim", label: "İletişim" },
    ],
  },
  {
    title: "Destek",
    links: [
      { href: "/#sss", label: "Sık Sorulan Sorular" },
      { href: "/#sss", label: "Kargo" },
      { href: "/#sss", label: "İade" },
    ],
  },
];

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="KLYNTAP ana sayfa">
      <i className="brand-mark" />
      KLYNTAP
    </Link>
  );
}

export function Navigation() {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const firstLink = menuRef.current?.querySelector<HTMLElement>("a");
    firstLink?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <nav className="nav">
      <div className="nav-inner">
        <Brand />
        <div
          id={menuId}
          ref={menuRef}
          className={"nav-menu" + (open ? " open" : "")}
        >
          <div className="nav-links">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            ))}
          </div>
          <div className="nav-actions">
            <Link className="button alt" href="/dashboard" onClick={closeMenu}>
              Giriş Yap
            </Link>
            <a className="button" href="/#urunler" onClick={closeMenu}>
              Ürünleri İncele
            </a>
          </div>
        </div>
        <button
          ref={toggleRef}
          className="nav-toggle"
          type="button"
          aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="newsletter" id="iletisim">
          <div>
            <p className="eyebrow">KLYNTAP / PHYSICAL → DIGITAL</p>
            <h2>İşletmeniz için NFC çözümlerini keşfedin.</h2>
          </div>
          <div className="email">
            <input aria-label="E-posta adresiniz" placeholder="E-posta adresiniz" />
            <button className="button" type="button">
              Bilgi Al
            </button>
          </div>
        </div>
        <div className="footer-cols">
          <div>
            <Brand />
            <p style={{ marginTop: 18 }}>Fiziksel dünyayı dijital bağlantılara dönüştürün.</p>
          </div>
          {footerGroups.map((group) => (
            <div key={group.title}>
              <h4>{group.title}</h4>
              <ul>
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="copyright">© 2026 KLYNTAP · Gizlilik · KVKK · Mesafeli Satış · Kullanım Şartları</div>
      </div>
    </footer>
  );
}

export function NfcCard({ light = false }: { light?: boolean }) {
  return (
    <div className={"nfc-card " + (light ? "light" : "")}>
      <div>
        <div className="chip" />
        <p className="mono" style={{ fontSize: 10, marginTop: 12, color: "inherit" }}>
          KLYNTAP / NFC CARD
        </p>
      </div>
      <div>
        <b>KLYNTAP</b>
        <div className="card-id">A8F21</div>
      </div>
    </div>
  );
}
