import type { Metadata } from "next";
import Link from "next/link";
import { Navigation, Footer } from "@/components/site";

export const metadata: Metadata = {
  title: "Sepet",
  alternates: { canonical: "/sepet" },
  robots: { index: false, follow: false },
};

export default function Cart() {
  return (
    <>
      <Navigation />
      <main className="wrap section" style={{ borderTop: 0 }}>
        <p className="eyebrow">SEPET / SİPARİŞ TASLAĞI</p>
        <h1 style={{ fontSize: 52 }}>Sepetiniz.</h1>
        <p className="preview-note">Örnek önizleme sepeti. Gösterilen ürün gerçek bir sipariş kaydı değildir.</p>
        <div className="card-row">
          <div>
            <b>KLYNTAP Review</b>
            <p>Google Review · Siyah kart · 1 adet</p>
          </div>
          <span className="mono">YAPILANDIRMAYA GÖRE</span>
        </div>
        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 24 }}>
          <Link className="button" href="/odeme">
            Ödemeye Geç
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
