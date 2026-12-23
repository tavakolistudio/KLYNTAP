import type { Metadata } from "next";
import { Brand } from "@/components/site";

export const metadata: Metadata = {
  title: "Yönetim",
  robots: { index: false, follow: false },
};

export default function Admin() {
  return (
    <main className="wrap" style={{ padding: "30px 0" }}>
      <Brand />
      <section className="section">
        <p className="eyebrow">ADMIN / OPERATIONS</p>
        <h1 style={{ fontSize: 52 }}>Platform yönetimi.</h1>
        <div className="uses">
          {["Siparişler", "Müşteriler", "Kartlar", "Ürünler", "Analizler", "Ayarlar"].map((item) => (
            <div className="use" key={item}>
              <h3>{item}</h3>
              <p>YÖNETİM MODÜLÜ →</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
