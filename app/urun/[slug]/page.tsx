import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer, Navigation, NfcCard } from "@/components/site";
import { products } from "@/lib/data";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) return { title: "Ürün bulunamadı" };
  return {
    title: product.name,
    description: product.description,
    alternates: { canonical: "/urun/" + product.slug },
    openGraph: { title: product.name, description: product.description, url: "/urun/" + product.slug },
    twitter: { title: product.name, description: product.description },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) return notFound();
  return (
    <>
      <Navigation />
      <main>
        <section className="section" style={{ borderTop: 0 }}>
          <div className="wrap feature-grid">
            <div>
              <p className="eyebrow">{product.label}</p>
              <h1 style={{ fontSize: "clamp(44px,6vw,64px)" }}>{product.name}</h1>
              <p>{product.description}</p>
              <p className="mono">FİYAT / YAPILANDIRMAYA GÖRE</p>
              <div className="controls" style={{ maxWidth: 430 }}>
                <label>
                  HEDEF BAĞLANTI
                  <input type="url" name="targetUrl" placeholder="https://..." autoComplete="url" />
                </label>
                <label>
                  KART RENGİ
                  <input type="text" name="cardColor" defaultValue="Siyah / #151515" />
                </label>
                <label>
                  NOTLAR
                  <input type="text" name="notes" placeholder="İsteğe bağlı" />
                </label>
              </div>
              <p className="preview-note">Önizleme aşamasındadır; sepete ekleme henüz aktif değildir.</p>
              <button className="button" type="button" disabled aria-disabled="true" style={{ marginTop: 16 }}>
                Sepete Ekle
              </button>
            </div>
            <div style={{ padding: "50px", background: "var(--ice)", display: "grid", placeItems: "center", minHeight: 400 }}>
              <NfcCard />
            </div>
          </div>
        </section>
        <section className="section">
          <div className="wrap steps">
            {[
              ["01", "Nasıl Çalışır?"],
              ["02", "Uyumluluk"],
              ["03", "Kargo"],
              ["04", "Sık sorulanlar"],
            ].map((step) => (
              <div className="step" key={step[0]}>
                <div className="step-num">{step[0]}</div>
                <h3>{step[1]}</h3>
                <p>Yapılandırmanız sipariş sonrasında doğrulanır.</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
