import type { Metadata } from "next";
import { Brand } from "@/components/site";

export const metadata: Metadata = {
  title: "Panel",
  robots: { index: false, follow: false },
};

const links = ["Genel Bakış", "Kartlar", "Profiller", "Analizler", "Siparişler", "Ayarlar"];

export default function Dashboard() {
  return (
    <main className="wrap" style={{ padding: "30px 0" }}>
      <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--rule)", paddingBottom: 20 }}>
        <Brand />
        <span className="mono">TAVAKOLI STUDIO / ACCOUNT</span>
      </div>
      <div className="dashboard" style={{ marginTop: 30 }}>
        <aside className="side">
          {links.map((item) => (
            <span className="side-item" aria-disabled="true" key={item}>
              {item}
              <small>Yakında</small>
            </span>
          ))}
        </aside>
        <div className="dash-main">
          <p className="eyebrow">OVERVIEW</p>
          <h2>Bağlantı altyapınız.</h2>
          <div className="card-row">
            <div>
              <b>Google Review Card</b>
              <p>Card ID: A8F21 · Last Tap: 10:42</p>
            </div>
            <span className="status">● ACTIVE</span>
          </div>
          <div className="stats">
            <div className="stat">
              <span className="mono">TOTAL TAPS</span>
              <b>421</b>
            </div>
            <div className="stat">
              <span className="mono">UNIQUE VISITORS</span>
              <b>286</b>
            </div>
          </div>
          <p className="preview-note">Örnek panel önizlemesi. Kart ekleme henüz aktif değildir.</p>
          <p style={{ marginTop: 16 }}>
            <button className="button" type="button" disabled aria-disabled="true">
              Kart Ekle
            </button>
          </p>
        </div>
      </div>
    </main>
  );
}
