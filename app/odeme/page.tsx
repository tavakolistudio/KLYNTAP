import type { Metadata } from "next";
import { Navigation, Footer } from "@/components/site";

export const metadata: Metadata = {
  title: "Sipariş bilgileri",
  alternates: { canonical: "/odeme" },
  robots: { index: false, follow: false },
};

const fields = [
  { label: "Ad", name: "firstName", type: "text", autoComplete: "given-name", placeholder: "Adınız", required: true },
  { label: "Soyad", name: "lastName", type: "text", autoComplete: "family-name", placeholder: "Soyadınız", required: true },
  { label: "Telefon", name: "phone", type: "tel", autoComplete: "tel", placeholder: "05xx xxx xx xx", required: true },
  { label: "E-posta", name: "email", type: "email", autoComplete: "email", placeholder: "E-posta adresiniz", required: true },
  { label: "Adres", name: "address", type: "text", autoComplete: "street-address", placeholder: "Teslimat adresi", required: true },
  { label: "İl", name: "city", type: "text", autoComplete: "address-level1", placeholder: "İl", required: true },
  { label: "İlçe", name: "district", type: "text", autoComplete: "address-level2", placeholder: "İlçe", required: true },
  { label: "Posta Kodu", name: "postalCode", type: "text", autoComplete: "postal-code", placeholder: "Posta kodu", required: true },
  { label: "Fatura Bilgileri", name: "invoice", type: "text", autoComplete: "off", placeholder: "İsteğe bağlı fatura notu", required: true },
  { label: "Sipariş Notları", name: "notes", type: "text", autoComplete: "off", placeholder: "İsteğe bağlı", required: false },
] as const;

export default function Checkout() {
  return (
    <>
      <Navigation />
      <main className="wrap section" style={{ borderTop: 0 }}>
        <p className="eyebrow">ÖDEME / GÜVENLİ SİPARİŞ</p>
        <h1 style={{ fontSize: 52 }}>Sipariş bilgileri.</h1>
        <p className="preview-note">Önizleme aşamasındadır; sipariş oluşturma ve ödeme henüz aktif değildir.</p>
        <div className="feature-grid">
          <form className="controls">
            {fields.map((field) => (
              <label key={field.name}>
                {field.label.toUpperCase()}
                <input
                  name={field.name}
                  type={field.type}
                  autoComplete={field.autoComplete}
                  placeholder={field.placeholder}
                  required={field.required}
                />
              </label>
            ))}
            <button className="button" type="button" disabled aria-disabled="true" style={{ marginTop: 22 }}>
              Siparişi Oluştur
            </button>
          </form>
          <aside className="analytics-demo">
            <p className="eyebrow">SİPARİŞ ÖZETİ</p>
            <h3>KLYNTAP Review</h3>
            <p>Google Review yönlendirmesi, QR yedek ve özel kart yapılandırması.</p>
            <hr style={{ border: 0, borderTop: "1px solid var(--rule)", margin: "25px 0" }} />
            <span className="mono">TOPLAM / YAPILANDIRMAYA GÖRE</span>
            <p style={{ fontSize: 12 }}>Ödeme sağlayıcısı, sipariş oluşturma katmanına eklendiğinde iyzico veya PayTR adaptörü üzerinden bağlanır.</p>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}
