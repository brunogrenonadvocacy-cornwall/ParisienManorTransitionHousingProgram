import React, { useState } from "react"

// ─── Design Tokens ────────────────────────────────────────────────────────────
const T = {
  blue: "#2563EB",
  purple: "#7C3AED",
  turquoise: "#0D9488",
  orange: "#EA580C",
  ink: "#1E1E1E",
  navy: "#2D3748",
  slate: "#4A5568",
  muted: "#718096",
  faint: "#A0AEC0",
  border: "rgba(0,0,0,0.07)",
  borderMed: "rgba(0,0,0,0.12)",
  bg: "#ffffff",
  surface: "#F7F8FA",
  surfaceDeep: "#EDF0F4",
}

// ─── Page Shell ───────────────────────────────────────────────────────────────
function Page({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <div
      id={id}
      style={{
        width: "794px",
        minHeight: "1123px",
        background: "#fff",
        margin: "0 auto 32px",
        position: "relative",
        overflow: "hidden",
        boxShadow: "0 4px 40px rgba(0,0,0,0.10), 0 1px 4px rgba(0,0,0,0.06)",
        borderRadius: "4px",
        flexShrink: 0,
      }}
    >
      {children}
    </div>
  )
}

// ─── Running Footer ────────────────────────────────────────────────────────────
function RunningFooter({ page, total }: { page: number; total: number }) {
  return (
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: "48px",
        padding: "0 56px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderTop: `1px solid ${T.border}`,
      }}
    >
      <span style={{ fontSize: "9px", letterSpacing: "0.12em", color: T.faint, textTransform: "uppercase", fontWeight: 500 }}>
        Gökkuşağı Yazılım — Kurumsal Teklif
      </span>
      <span style={{ fontSize: "9px", color: T.faint, fontWeight: 400 }}>
        {page} / {total}
      </span>
    </div>
  )
}

// ─── Section Tag ───────────────────────────────────────────────────────────────
function SectionTag({ label, color = T.blue }: { label: string; color?: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "20px" }}>
      <div style={{ width: "24px", height: "2px", background: color, borderRadius: "1px" }} />
      <span style={{ fontSize: "10px", letterSpacing: "0.18em", color, textTransform: "uppercase", fontWeight: 700, fontFamily: "Manrope, Inter, sans-serif" }}>
        {label}
      </span>
    </div>
  )
}

// ─── Page Heading ──────────────────────────────────────────────────────────────
function PageHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div style={{ marginBottom: "40px" }}>
      <h2 style={{
        fontSize: "32px",
        fontWeight: 700,
        color: T.ink,
        lineHeight: 1.15,
        letterSpacing: "-0.02em",
        margin: 0,
        fontFamily: "Manrope, Inter, sans-serif",
      }}>
        {title}
      </h2>
      {subtitle && (
        <p style={{ margin: "10px 0 0", fontSize: "13px", color: T.slate, lineHeight: 1.6, maxWidth: "440px" }}>
          {subtitle}
        </p>
      )}
    </div>
  )
}

// ─── Stat Card ─────────────────────────────────────────────────────────────────
function StatCard({ value, label, color = T.blue, icon }: { value: string; label: string; color?: string; icon: string }) {
  return (
    <div style={{
      background: T.bg,
      border: `1px solid ${T.border}`,
      borderRadius: "16px",
      padding: "24px",
      flex: 1,
    }}>
      <div style={{ fontSize: "22px", marginBottom: "8px" }}>{icon}</div>
      <div style={{ fontSize: "28px", fontWeight: 800, color, lineHeight: 1, fontFamily: "Manrope, sans-serif", letterSpacing: "-0.03em" }}>{value}</div>
      <div style={{ fontSize: "11px", color: T.muted, marginTop: "6px", lineHeight: 1.5, fontWeight: 500 }}>{label}</div>
    </div>
  )
}

// ─── Feature Card ──────────────────────────────────────────────────────────────
function FeatureCard({ icon, title, desc, accent = T.blue }: { icon: string; title: string; desc: string; accent?: string }) {
  return (
    <div style={{
      background: T.bg,
      border: `1px solid ${T.border}`,
      borderRadius: "16px",
      padding: "24px",
      transition: "box-shadow 0.2s",
    }}>
      <div style={{
        width: "40px",
        height: "40px",
        borderRadius: "10px",
        background: `${accent}14`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "18px",
        marginBottom: "14px",
      }}>
        {icon}
      </div>
      <div style={{ fontSize: "13px", fontWeight: 700, color: T.ink, marginBottom: "6px", fontFamily: "Manrope, sans-serif" }}>{title}</div>
      <div style={{ fontSize: "11.5px", color: T.slate, lineHeight: 1.65 }}>{desc}</div>
    </div>
  )
}

// ─── Divider ───────────────────────────────────────────────────────────────────
function Divider({ style = {} }: { style?: React.CSSProperties }) {
  return <div style={{ height: "1px", background: T.border, margin: "32px 0", ...style }} />
}

// ─── Accent Pill ───────────────────────────────────────────────────────────────
function Pill({ label, color = T.blue }: { label: string; color?: string }) {
  return (
    <span style={{
      fontSize: "10px",
      fontWeight: 700,
      letterSpacing: "0.08em",
      textTransform: "uppercase",
      color,
      background: `${color}14`,
      padding: "3px 10px",
      borderRadius: "100px",
    }}>
      {label}
    </span>
  )
}

// ═══════════════════════════════════════════════════════════════════════════════
// PAGE 1 — COVER
// ═══════════════════════════════════════════════════════════════════════════════
function CoverPage() {
  return (
    <Page id="cover">
      {/* Geometric background */}
      <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
        {/* Top-right large circle */}
        <div style={{
          position: "absolute", top: "-180px", right: "-180px",
          width: "560px", height: "560px",
          borderRadius: "50%",
          background: "linear-gradient(135deg, rgba(37,99,235,0.06) 0%, rgba(124,58,237,0.05) 100%)",
        }} />
        {/* Bottom-left accent circle */}
        <div style={{
          position: "absolute", bottom: "-120px", left: "-100px",
          width: "380px", height: "380px",
          borderRadius: "50%",
          background: "linear-gradient(135deg, rgba(13,148,136,0.05) 0%, rgba(37,99,235,0.04) 100%)",
        }} />
        {/* Grid lines subtle */}
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.03 }} viewBox="0 0 794 1123">
          {Array.from({ length: 12 }).map((_, i) => (
            <line key={`v${i}`} x1={i * 66} y1="0" x2={i * 66} y2="1123" stroke="#1E1E1E" strokeWidth="1" />
          ))}
          {Array.from({ length: 18 }).map((_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 62} x2="794" y2={i * 62} stroke="#1E1E1E" strokeWidth="1" />
          ))}
        </svg>
      </div>

      {/* Header strip */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0,
        height: "5px",
        background: `linear-gradient(90deg, ${T.blue} 0%, ${T.purple} 35%, ${T.turquoise} 65%, ${T.orange} 100%)`,
      }} />

      {/* Logo / Brand mark top-left */}
      <div style={{ position: "absolute", top: "48px", left: "56px", display: "flex", alignItems: "center", gap: "10px" }}>
        <div style={{
          width: "36px", height: "36px", borderRadius: "9px",
          background: `linear-gradient(135deg, ${T.blue}, ${T.purple})`,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M3 9L9 3L15 9L9 15L3 9Z" fill="white" fillOpacity="0.9" />
            <path d="M9 5L13 9L9 13L5 9L9 5Z" fill="white" fillOpacity="0.5" />
          </svg>
        </div>
        <div>
          <div style={{ fontSize: "13px", fontWeight: 800, color: T.ink, letterSpacing: "-0.01em", fontFamily: "Manrope, sans-serif", lineHeight: 1.1 }}>
            Gökkuşağı Yazılım
          </div>
          <div style={{ fontSize: "9px", color: T.muted, letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 500 }}>
            ERP & Digital Transformation
          </div>
        </div>
      </div>

      {/* Confidential tag top-right */}
      <div style={{ position: "absolute", top: "54px", right: "56px" }}>
        <Pill label="Confidential" color={T.slate} />
      </div>

      {/* Main content */}
      <div style={{ position: "absolute", top: "200px", left: "56px", right: "56px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "28px" }}>
          <div style={{ width: "40px", height: "2px", background: T.blue }} />
          <span style={{ fontSize: "10px", letterSpacing: "0.2em", color: T.blue, textTransform: "uppercase", fontWeight: 700, fontFamily: "Manrope, sans-serif" }}>
            Kurumsal Yazılım Teklifi
          </span>
        </div>

        <h1 style={{
          fontSize: "52px",
          fontWeight: 800,
          color: T.ink,
          lineHeight: 1.05,
          letterSpacing: "-0.035em",
          margin: "0 0 8px",
          fontFamily: "Manrope, sans-serif",
          maxWidth: "580px",
        }}>
          Dijital Dönüşüm<br />
          <span style={{ color: T.blue }}>& ERP Çözümleri</span><br />
          Teklifi
        </h1>

        <p style={{
          fontSize: "15px",
          color: T.slate,
          lineHeight: 1.7,
          margin: "24px 0 0",
          maxWidth: "480px",
          fontWeight: 400,
        }}>
          Kuruluşunuzun dijital geleceğini şekillendirmek için kapsamlı
          kurumsal kaynak planlaması ve teknoloji dönüşüm stratejisi.
        </p>
      </div>

      {/* Bottom info block */}
      <div style={{
        position: "absolute",
        bottom: "80px",
        left: "56px",
        right: "56px",
      }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1px 1fr 1px 1fr",
          gap: "0",
          background: T.surface,
          borderRadius: "16px",
          border: `1px solid ${T.border}`,
          overflow: "hidden",
        }}>
          {[
            { label: "Hazırlayan", value: "Gökkuşağı Yazılım A.Ş." },
            { label: "Tarih", value: "20 Temmuz 2026" },
            { label: "Teklif No", value: "GY-2026-0847" },
          ].map((item, i) => (
            <React.Fragment key={item.label}>
              {i > 0 && <div style={{ background: T.border }} />}
              <div style={{ padding: "24px 28px" }}>
                <div style={{ fontSize: "9px", letterSpacing: "0.12em", color: T.faint, textTransform: "uppercase", fontWeight: 600, marginBottom: "6px" }}>
                  {item.label}
                </div>
                <div style={{ fontSize: "13px", fontWeight: 700, color: T.ink, fontFamily: "Manrope, sans-serif" }}>
                  {item.value}
                </div>
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Decorative large number */}
      <div style={{
        position: "absolute",
        bottom: "200px",
        right: "40px",
        fontSize: "280px",
        fontWeight: 900,
        color: T.ink,
        opacity: 0.025,
        lineHeight: 1,
        fontFamily: "Manrope, sans-serif",
        letterSpacing: "-0.05em",
        userSelect: "none",
      }}>
        01
      </div>
    </Page>
  )
}

// ═══════════════════════════════════════════════════════════════════════════════
// PAGE 2 — TABLE OF CONTENTS + EXECUTIVE SUMMARY
// ═══════════════════════════════════════════════════════════════════════════════
function TableOfContentsPage() {
  const sections = [
    { num: "01", title: "Şirket Profili", sub: "Gökkuşağı Yazılım Hakkında", page: "03" },
    { num: "02", title: "Çözüm Mimarisi", sub: "ERP Modülleri & Platform", page: "04" },
    { num: "03", title: "Dijital Dönüşüm Yol Haritası", sub: "Uygulama Süreci", page: "05" },
    { num: "04", title: "Fiyatlandırma", sub: "Modül & Lisans Paketleri", page: "06" },
    { num: "05", title: "Neden Gökkuşağı?", sub: "Rekabet Avantajları", page: "07" },
    { num: "06", title: "Referanslar & Başarı Hikayeleri", sub: "Müşteri Deneyimleri", page: "08" },
    { num: "07", title: "İletişim & Sonraki Adımlar", sub: "Proje Başlangıç Süreci", page: "09" },
  ]

  return (
    <Page>
      {/* Left accent bar */}
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "5px", background: `linear-gradient(180deg, ${T.blue} 0%, ${T.purple} 50%, ${T.turquoise} 100%)` }} />

      <div style={{ padding: "64px 56px 64px 72px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "64px", minHeight: "1123px" }}>
        {/* Left: TOC */}
        <div>
          <SectionTag label="İçindekiler" />
          <PageHeading title="Teklif Kapsamı" />

          <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
            {sections.map((s, i) => (
              <div key={s.num} style={{
                padding: "18px 0",
                borderBottom: i < sections.length - 1 ? `1px solid ${T.border}` : "none",
                display: "flex",
                alignItems: "flex-start",
                gap: "16px",
                cursor: "default",
              }}>
                <span style={{ fontSize: "10px", fontWeight: 800, color: T.blue, fontFamily: "Manrope, sans-serif", minWidth: "20px", marginTop: "1px" }}>
                  {s.num}
                </span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: "13px", fontWeight: 700, color: T.ink, fontFamily: "Manrope, sans-serif" }}>{s.title}</div>
                  <div style={{ fontSize: "11px", color: T.muted, marginTop: "2px" }}>{s.sub}</div>
                </div>
                <span style={{ fontSize: "11px", color: T.faint, fontWeight: 500, marginTop: "1px" }}>{s.page}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Executive Summary */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <SectionTag label="Yönetici Özeti" color={T.purple} />
          <PageHeading title="Neden Şimdi?" subtitle="Dijital dönüşüm bir seçenek değil, stratejik zorunluluktur." />

          <p style={{ fontSize: "12.5px", color: T.slate, lineHeight: 1.75, margin: "0 0 24px" }}>
            Küresel rekabetin hızlandığı, tedarik zincirlerinin karmaşıklaştığı ve müşteri beklentilerinin
            sürekli evrildiği bu dönemde, kurumsal süreçlerin entegre, akıllı ve ölçeklenebilir bir
            platform üzerinde yönetilmesi kritik bir avantaj kaynağı haline gelmiştir.
          </p>

          {/* Quote block */}
          <div style={{
            background: T.surface,
            borderRadius: "16px",
            padding: "24px",
            marginBottom: "28px",
            borderLeft: `3px solid ${T.purple}`,
          }}>
            <p style={{ fontSize: "13px", fontStyle: "italic", color: T.navy, lineHeight: 1.7, margin: "0 0 12px", fontWeight: 500 }}>
              "Gökkuşağı ERP platformu, operasyonel verimliliğimizi %40 artırırken
              maliyetlerimizi %28 oranında düşürdü. Yatırımın geri dönüşü ilk 14 ayda gerçekleşti."
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div style={{ width: "32px", height: "32px", borderRadius: "50%", background: `linear-gradient(135deg, ${T.purple}, ${T.blue})` }} />
              <div>
                <div style={{ fontSize: "11px", fontWeight: 700, color: T.ink, fontFamily: "Manrope, sans-serif" }}>Mehmet Arslan</div>
                <div style={{ fontSize: "10px", color: T.muted }}>CFO, Türkiye İmalat Grubu</div>
              </div>
            </div>
          </div>

          <p style={{ fontSize: "12.5px", color: T.slate, lineHeight: 1.75, margin: "0 0 24px" }}>
            Bu teklifle, kuruluşunuza özel tasarlanmış bir ERP ekosistemi sunuyoruz. Finans yönetiminden
            tedarik zincirine, üretim planlamasından müşteri ilişkilerine kadar tüm süreçlerinizi
            tek bir entegre platformda birleştiriyoruz.
          </p>

          <div style={{ display: "flex", gap: "12px", marginTop: "auto" }}>
            {[
              { val: "12+", desc: "Yıl Deneyim" },
              { val: "340+", desc: "Kurumsal Müşteri" },
              { val: "99.97%", desc: "Çalışma Süresi" },
            ].map(item => (
              <div key={item.val} style={{
                flex: 1,
                background: T.surface,
                borderRadius: "12px",
                padding: "16px",
                textAlign: "center",
                border: `1px solid ${T.border}`,
              }}>
                <div style={{ fontSize: "22px", fontWeight: 800, color: T.blue, fontFamily: "Manrope, sans-serif", letterSpacing: "-0.03em" }}>{item.val}</div>
                <div style={{ fontSize: "10px", color: T.muted, marginTop: "4px" }}>{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <RunningFooter page={2} total={9} />
    </Page>
  )
}

// ═══════════════════════════════════════════════════════════════════════════════
// PAGE 3 — COMPANY PROFILE
// ═══════════════════════════════════════════════════════════════════════════════
function CompanyProfilePage() {
  return (
    <Page>
      {/* Subtle background pattern top-right */}
      <div style={{ position: "absolute", top: "-60px", right: "-60px", width: "300px", height: "300px", borderRadius: "50%", background: `radial-gradient(circle, ${T.turquoise}0A 0%, transparent 70%)` }} />

      <div style={{ padding: "64px 56px 80px", minHeight: "1023px" }}>
        <SectionTag label="Şirket Profili" color={T.turquoise} />
        <PageHeading
          title="Gökkuşağı Yazılım A.Ş."
          subtitle="2014 yılında kurulan şirketimiz, Türkiye ve bölge genelinde kurumsal dijital dönüşümün öncü sağlayıcısıdır."
        />

        {/* Stats row */}
        <div style={{ display: "flex", gap: "12px", marginBottom: "40px" }}>
          <StatCard value="340+" label="Kurumsal Müşteri" color={T.blue} icon="🏢" />
          <StatCard value="₺2.8B+" label="Toplam İşlem Hacmi" color={T.purple} icon="💰" />
          <StatCard value="12" label="Ülkede Operasyon" color={T.turquoise} icon="🌍" />
          <StatCard value="480" label="Uzman Çalışan" color={T.orange} icon="👥" />
        </div>

        {/* Two-column detail */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px", marginBottom: "40px" }}>
          <div>
            <h3 style={{ fontSize: "16px", fontWeight: 700, color: T.ink, fontFamily: "Manrope, sans-serif", letterSpacing: "-0.01em", marginTop: 0, marginBottom: "12px" }}>
              Misyonumuz
            </h3>
            <p style={{ fontSize: "12.5px", color: T.slate, lineHeight: 1.75, margin: 0 }}>
              İşletmelerin operasyonel potansiyelini en üst düzeye çıkarmak için uçtan uca
              dijital dönüşüm çözümleri sunmak. Her müşterimizin benzersiz ihtiyaçlarını
              anlayarak, sektöre özgü ERP yapılandırmaları geliştiriyoruz.
            </p>

            <Divider style={{ margin: "24px 0" }} />

            <h3 style={{ fontSize: "16px", fontWeight: 700, color: T.ink, fontFamily: "Manrope, sans-serif", letterSpacing: "-0.01em", marginTop: 0, marginBottom: "12px" }}>
              Vizyonumuz
            </h3>
            <p style={{ fontSize: "12.5px", color: T.slate, lineHeight: 1.75, margin: 0 }}>
              2030 yılına kadar Orta Doğu ve Orta Asya'nın en güvenilir kurumsal
              yazılım ekosistemi olmak; yapay zeka, bulut ve IoT entegrasyonuyla
              sektörü yeniden tanımlamak.
            </p>
          </div>

          <div>
            <h3 style={{ fontSize: "16px", fontWeight: 700, color: T.ink, fontFamily: "Manrope, sans-serif", letterSpacing: "-0.01em", marginTop: 0, marginBottom: "16px" }}>
              Temel Yetkinlikler
            </h3>
            {[
              { label: "ERP Uygulama & Danışmanlık", pct: 95 },
              { label: "Bulut Altyapı & DevOps", pct: 88 },
              { label: "Yapay Zeka & Analitik", pct: 82 },
              { label: "Siber Güvenlik", pct: 90 },
              { label: "Sektörel Özelleştirme", pct: 97 },
            ].map(item => (
              <div key={item.label} style={{ marginBottom: "16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                  <span style={{ fontSize: "11.5px", color: T.slate, fontWeight: 500 }}>{item.label}</span>
                  <span style={{ fontSize: "11px", color: T.blue, fontWeight: 700 }}>{item.pct}%</span>
                </div>
                <div style={{ height: "4px", background: T.surfaceDeep, borderRadius: "2px", overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${item.pct}%`, background: `linear-gradient(90deg, ${T.blue}, ${T.purple})`, borderRadius: "2px" }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <Divider />

        {/* Awards / Certifications */}
        <div>
          <h3 style={{ fontSize: "13px", fontWeight: 700, color: T.ink, fontFamily: "Manrope, sans-serif", marginBottom: "16px" }}>
            Sertifikasyonlar & Akreditasyonlar
          </h3>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            {[
              { label: "ISO 27001", sub: "Bilgi Güvenliği" },
              { label: "ISO 9001", sub: "Kalite Yönetimi" },
              { label: "Microsoft Gold", sub: "Partner" },
              { label: "SAP Certified", sub: "Entegrasyon" },
              { label: "AWS Partner", sub: "Advanced Tier" },
              { label: "Azure Expert", sub: "MSP" },
            ].map(cert => (
              <div key={cert.label} style={{
                background: T.surface,
                border: `1px solid ${T.border}`,
                borderRadius: "10px",
                padding: "10px 16px",
                textAlign: "center",
              }}>
                <div style={{ fontSize: "11px", fontWeight: 800, color: T.ink, fontFamily: "Manrope, sans-serif" }}>{cert.label}</div>
                <div style={{ fontSize: "9px", color: T.muted, marginTop: "2px" }}>{cert.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <RunningFooter page={3} total={9} />
    </Page>
  )
}

// ═══════════════════════════════════════════════════════════════════════════════
// PAGE 4 — SOLUTION ARCHITECTURE
// ═══════════════════════════════════════════════════════════════════════════════
function SolutionPage() {
  const modules = [
    { icon: "📊", title: "Finans & Muhasebe", desc: "Genel muhasebe, bütçe yönetimi, nakit akışı analizi ve finansal raporlama.", accent: T.blue },
    { icon: "🏭", title: "Üretim & MES", desc: "Üretim planlaması, kapasite yönetimi, kalite kontrolü ve OEE takibi.", accent: T.purple },
    { icon: "🔗", title: "Tedarik Zinciri", desc: "Satın alma, stok optimizasyonu, tedarikçi yönetimi ve lojistik planlaması.", accent: T.turquoise },
    { icon: "👥", title: "İnsan Kaynakları", desc: "Bordro, performans yönetimi, yetenek gelişimi ve organizasyon planlaması.", accent: T.orange },
    { icon: "🤝", title: "CRM & Satış", desc: "Müşteri yönetimi, satış pipeline, teklif-sipariş döngüsü ve servis yönetimi.", accent: T.blue },
    { icon: "📈", title: "BI & Analitik", desc: "Gerçek zamanlı dashboard, öngörüsel analitik, KPI takibi ve raporlama.", accent: T.purple },
    { icon: "☁️", title: "Bulut Altyapı", desc: "Çoklu bulut mimarisi, otomatik ölçekleme ve %99.99 erişilebilirlik garantisi.", accent: T.turquoise },
    { icon: "🔒", title: "Güvenlik & Uyumluluk", desc: "Çok katmanlı güvenlik, KVKK uyumu, rol tabanlı erişim ve denetim izi.", accent: T.orange },
  ]

  return (
    <Page>
      <div style={{ position: "absolute", top: 0, right: 0, width: "200px", height: "200px", background: `radial-gradient(circle at top right, ${T.blue}08, transparent 70%)` }} />

      <div style={{ padding: "64px 56px 80px" }}>
        <SectionTag label="Çözüm Mimarisi" color={T.blue} />
        <PageHeading
          title="Entegre ERP Platformu"
          subtitle="Modüler ve ölçeklenebilir mimari — ihtiyacınız olan modülleri seçin, büyüdükçe genişletin."
        />

        {/* Platform badge */}
        <div style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          background: `linear-gradient(135deg, ${T.blue}12, ${T.purple}10)`,
          border: `1px solid ${T.blue}25`,
          borderRadius: "12px",
          padding: "10px 20px",
          marginBottom: "32px",
        }}>
          <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: T.turquoise }} />
          <span style={{ fontSize: "11px", fontWeight: 700, color: T.navy, fontFamily: "Manrope, sans-serif" }}>
            GökkuşağıOS™ Platform v7 — Yapay Zeka Destekli Kurumsal ERP Ekosistemi
          </span>
        </div>

        {/* Modules grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: "12px", marginBottom: "36px" }}>
          {modules.map(m => (
            <FeatureCard key={m.title} icon={m.icon} title={m.title} desc={m.desc} accent={m.accent} />
          ))}
        </div>

        {/* Integration strip */}
        <div style={{
          background: T.surface,
          borderRadius: "16px",
          border: `1px solid ${T.border}`,
          padding: "24px 28px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "20px",
        }}>
          <div>
            <div style={{ fontSize: "13px", fontWeight: 700, color: T.ink, fontFamily: "Manrope, sans-serif", marginBottom: "4px" }}>
              Açık Entegrasyon Mimarisi
            </div>
            <div style={{ fontSize: "11.5px", color: T.slate, lineHeight: 1.6 }}>
              REST API, webhook, EDI ve özel konnektörler ile mevcut sistemlerinize sorunsuz entegrasyon.
            </div>
          </div>
          <div style={{ display: "flex", gap: "8px", flexShrink: 0 }}>
            {["SAP", "Oracle", "Salesforce", "Power BI", "Azure AD"].map(brand => (
              <span key={brand} style={{
                fontSize: "9px",
                fontWeight: 700,
                color: T.slate,
                background: T.bg,
                border: `1px solid ${T.borderMed}`,
                borderRadius: "6px",
                padding: "4px 8px",
              }}>{brand}</span>
            ))}
          </div>
        </div>
      </div>

      <RunningFooter page={4} total={9} />
    </Page>
  )
}

// ═══════════════════════════════════════════════════════════════════════════════
// PAGE 5 — DIGITAL TRANSFORMATION ROADMAP
// ═══════════════════════════════════════════════════════════════════════════════
function RoadmapPage() {
  const phases = [
    {
      num: "01",
      title: "Keşif & Analiz",
      duration: "Hafta 1–4",
      color: T.blue,
      items: ["Mevcut süreç analizi", "Gereksinim toplama", "Mimari tasarım", "Paydaş görüşmeleri"],
    },
    {
      num: "02",
      title: "Yapılandırma & Pilot",
      duration: "Hafta 5–16",
      color: T.purple,
      items: ["Temel modül kurulumu", "Veri migrasyonu", "Pilot kullanıcı grubu", "UAT testleri"],
    },
    {
      num: "03",
      title: "Canlı Geçiş",
      duration: "Hafta 17–20",
      color: T.turquoise,
      items: ["Go-live planlaması", "Tam veri migrasyonu", "Kullanıcı eğitimleri", "Destek yoğunlaştırma"],
    },
    {
      num: "04",
      title: "Optimizasyon",
      duration: "Ay 6–12",
      color: T.orange,
      items: ["Performans analizi", "Süreç iyileştirme", "İleri modül aktivasyonu", "KPI raporlama"],
    },
  ]

  return (
    <Page>
      <div style={{ position: "absolute", bottom: "100px", left: "-80px", width: "280px", height: "280px", borderRadius: "50%", background: `radial-gradient(circle, ${T.orange}07, transparent 70%)` }} />

      <div style={{ padding: "64px 56px 80px" }}>
        <SectionTag label="Uygulama Yol Haritası" color={T.orange} />
        <PageHeading
          title="Dijital Dönüşüm Süreci"
          subtitle="Kanıtlanmış 4 aşamalı metodoloji ile risksiz, öngörülebilir ve başarılı geçiş."
        />

        {/* Timeline */}
        <div style={{ position: "relative", marginBottom: "48px" }}>
          {/* Connecting line */}
          <div style={{
            position: "absolute",
            top: "28px",
            left: "28px",
            right: "28px",
            height: "2px",
            background: `linear-gradient(90deg, ${T.blue}, ${T.purple}, ${T.turquoise}, ${T.orange})`,
            zIndex: 0,
          }} />

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: "20px", position: "relative", zIndex: 1 }}>
            {phases.map((phase) => (
              <div key={phase.num}>
                {/* Phase dot */}
                <div style={{
                  width: "56px",
                  height: "56px",
                  borderRadius: "50%",
                  background: `${phase.color}15`,
                  border: `2px solid ${phase.color}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "16px",
                  fontSize: "13px",
                  fontWeight: 800,
                  color: phase.color,
                  fontFamily: "Manrope, sans-serif",
                  backgroundColor: "#fff",
                }}>
                  {phase.num}
                </div>
                <div style={{
                  background: T.surface,
                  borderRadius: "14px",
                  border: `1px solid ${T.border}`,
                  padding: "20px",
                  borderTop: `3px solid ${phase.color}`,
                }}>
                  <div style={{ fontSize: "8px", letterSpacing: "0.12em", color: phase.color, textTransform: "uppercase", fontWeight: 700, marginBottom: "6px" }}>
                    {phase.duration}
                  </div>
                  <div style={{ fontSize: "13px", fontWeight: 700, color: T.ink, fontFamily: "Manrope, sans-serif", marginBottom: "12px", lineHeight: 1.2 }}>
                    {phase.title}
                  </div>
                  <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
                    {phase.items.map(item => (
                      <li key={item} style={{ fontSize: "10.5px", color: T.slate, marginBottom: "6px", display: "flex", gap: "6px", alignItems: "flex-start" }}>
                        <span style={{ color: phase.color, marginTop: "1px", flexShrink: 0 }}>▸</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        <Divider />

        {/* Key metrics grid */}
        <div>
          <h3 style={{ fontSize: "15px", fontWeight: 700, color: T.ink, fontFamily: "Manrope, sans-serif", marginTop: 0, marginBottom: "20px" }}>
            Başarı Metrikleri & Beklenen Sonuçlar
          </h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px" }}>
            {[
              { metric: "↓ 30%", label: "Operasyonel Maliyet", color: T.blue },
              { metric: "↑ 45%", label: "Veri Görünürlüğü", color: T.purple },
              { metric: "↓ 60%", label: "Manuel Süreçler", color: T.turquoise },
              { metric: "↑ 35%", label: "Çalışan Verimliliği", color: T.orange },
            ].map(item => (
              <div key={item.label} style={{
                background: T.bg,
                border: `1px solid ${T.border}`,
                borderRadius: "12px",
                padding: "20px",
                textAlign: "center",
              }}>
                <div style={{ fontSize: "24px", fontWeight: 800, color: item.color, fontFamily: "Manrope, sans-serif", letterSpacing: "-0.03em" }}>
                  {item.metric}
                </div>
                <div style={{ fontSize: "10px", color: T.muted, marginTop: "6px", lineHeight: 1.4 }}>{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Methodology note */}
        <div style={{
          marginTop: "28px",
          padding: "20px 24px",
          background: `${T.blue}08`,
          borderRadius: "12px",
          border: `1px solid ${T.blue}20`,
          display: "flex",
          gap: "14px",
          alignItems: "flex-start",
        }}>
          <div style={{ fontSize: "18px", flexShrink: 0 }}>💡</div>
          <p style={{ fontSize: "11.5px", color: T.navy, lineHeight: 1.7, margin: 0, fontWeight: 500 }}>
            Metodolojimiz PMI standartları ve SAFe Agile çerçevesi üzerine inşa edilmiştir.
            Proje süresince haftalık ilerleme raporları ve aylık yönetim sunumları yapılmaktadır.
          </p>
        </div>
      </div>

      <RunningFooter page={5} total={9} />
    </Page>
  )
}

// ═══════════════════════════════════════════════════════════════════════════════
// PAGE 6 — PRICING TABLE
// ═══════════════════════════════════════════════════════════════════════════════
function PricingPage() {
  const plans = [
    {
      name: "Başlangıç",
      tagline: "KOBİ'ler için ideal",
      price: "₺48.000",
      period: "/ yıl",
      color: T.turquoise,
      highlight: false,
      users: "25 kullanıcı",
      modules: ["Finans & Muhasebe", "Tedarik Zinciri", "CRM Temel", "E-Posta Desteği"],
      note: null,
    },
    {
      name: "Kurumsal",
      tagline: "Büyüyen işletmeler",
      price: "₺144.000",
      period: "/ yıl",
      color: T.blue,
      highlight: true,
      users: "100 kullanıcı",
      modules: ["Tüm Başlangıç Modülleri", "Üretim & MES", "İnsan Kaynakları", "BI & Analitik", "7/24 Telefon Desteği"],
      note: "En Popüler",
    },
    {
      name: "Enterprise+",
      tagline: "Büyük ölçekli kuruluşlar",
      price: "Özel",
      period: "fiyatlandırma",
      color: T.purple,
      highlight: false,
      users: "Sınırsız kullanıcı",
      modules: ["Tüm Kurumsal Modüller", "Yapay Zeka & Tahminleme", "Özel Entegrasyonlar", "Dedicated Destek Ekibi", "SLA Garantisi"],
      note: null,
    },
  ]

  const lineItems = [
    { item: "Lisans Ücreti (Kurumsal, 100 Kullanıcı)", unit: "Yıllık", qty: 1, unit_price: "₺144.000", total: "₺144.000" },
    { item: "Uygulama & Danışmanlık", unit: "Adam-Gün", qty: 80, unit_price: "₺3.500", total: "₺280.000" },
    { item: "Veri Migrasyonu", unit: "Götürü Bedel", qty: 1, unit_price: "₺45.000", total: "₺45.000" },
    { item: "Kullanıcı Eğitimi (5 Gün)", unit: "Grup", qty: 3, unit_price: "₺18.000", total: "₺54.000" },
    { item: "Teknik Altyapı (Azure Bulut)", unit: "Aylık", qty: 12, unit_price: "₺8.200", total: "₺98.400" },
    { item: "Yıllık Bakım & Destek", unit: "Yıllık", qty: 1, unit_price: "₺36.000", total: "₺36.000" },
  ]

  return (
    <Page>
      <div style={{ padding: "64px 56px 80px" }}>
        <SectionTag label="Fiyatlandırma" color={T.blue} />
        <PageHeading title="Şeffaf Fiyatlandırma" subtitle="Gizli ücret yok. Tüm paketlerde kurulum desteği dahil." />

        {/* Plan cards */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px", marginBottom: "48px" }}>
          {plans.map(plan => (
            <div key={plan.name} style={{
              borderRadius: "20px",
              padding: "28px",
              background: plan.highlight ? `linear-gradient(160deg, ${T.blue} 0%, #1D4ED8 100%)` : T.surface,
              border: plan.highlight ? "none" : `1px solid ${T.border}`,
              position: "relative",
              boxShadow: plan.highlight ? "0 20px 60px rgba(37,99,235,0.25)" : "none",
            }}>
              {plan.note && (
                <div style={{
                  position: "absolute",
                  top: "-12px",
                  left: "50%",
                  transform: "translateX(-50%)",
                  background: T.orange,
                  color: "#fff",
                  fontSize: "9px",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  padding: "4px 12px",
                  borderRadius: "100px",
                  textTransform: "uppercase",
                }}>
                  {plan.note}
                </div>
              )}
              <div style={{ marginBottom: "20px" }}>
                <div style={{ fontSize: "11px", fontWeight: 700, color: plan.highlight ? "rgba(255,255,255,0.7)" : T.muted, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "6px" }}>
                  {plan.name}
                </div>
                <div style={{ fontSize: "11px", color: plan.highlight ? "rgba(255,255,255,0.6)" : T.slate }}>{plan.tagline}</div>
              </div>
              <div style={{ marginBottom: "24px" }}>
                <span style={{ fontSize: "28px", fontWeight: 800, color: plan.highlight ? "#fff" : plan.color, fontFamily: "Manrope, sans-serif", letterSpacing: "-0.03em" }}>
                  {plan.price}
                </span>
                <span style={{ fontSize: "11px", color: plan.highlight ? "rgba(255,255,255,0.6)" : T.muted, marginLeft: "4px" }}>{plan.period}</span>
              </div>
              <div style={{ fontSize: "10px", color: plan.highlight ? "rgba(255,255,255,0.7)" : T.muted, marginBottom: "12px" }}>
                {plan.users}
              </div>
              <div style={{ height: "1px", background: plan.highlight ? "rgba(255,255,255,0.15)" : T.border, marginBottom: "16px" }} />
              <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
                {plan.modules.map(mod => (
                  <li key={mod} style={{
                    fontSize: "11px",
                    color: plan.highlight ? "rgba(255,255,255,0.85)" : T.slate,
                    padding: "5px 0",
                    display: "flex",
                    gap: "8px",
                    alignItems: "center",
                  }}>
                    <span style={{ color: plan.highlight ? T.turquoise : plan.color, fontSize: "10px" }}>✓</span>
                    {mod}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Detailed breakdown table */}
        <div>
          <h3 style={{ fontSize: "14px", fontWeight: 700, color: T.ink, fontFamily: "Manrope, sans-serif", marginTop: 0, marginBottom: "16px" }}>
            Detaylı Maliyet Analizi — Kurumsal Paket Örneği
          </h3>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: T.ink }}>
                {["Hizmet Kalemi", "Birim", "Adet", "Birim Fiyat", "Toplam"].map((h, i) => (
                  <th key={h} style={{
                    padding: "12px 14px",
                    fontSize: "9px",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.7)",
                    fontWeight: 700,
                    textAlign: i === 0 ? "left" : "right",
                  }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {lineItems.map((row, i) => (
                <tr key={row.item} style={{ background: i % 2 === 0 ? "#fff" : T.surface }}>
                  <td style={{ padding: "11px 14px", fontSize: "11px", color: T.navy, fontWeight: 500 }}>{row.item}</td>
                  <td style={{ padding: "11px 14px", fontSize: "11px", color: T.muted, textAlign: "right" }}>{row.unit}</td>
                  <td style={{ padding: "11px 14px", fontSize: "11px", color: T.muted, textAlign: "right" }}>{row.qty}</td>
                  <td style={{ padding: "11px 14px", fontSize: "11px", color: T.slate, textAlign: "right" }}>{row.unit_price}</td>
                  <td style={{ padding: "11px 14px", fontSize: "12px", color: T.ink, fontWeight: 700, textAlign: "right", fontFamily: "Manrope, sans-serif" }}>{row.total}</td>
                </tr>
              ))}
              <tr style={{ background: T.ink }}>
                <td colSpan={4} style={{ padding: "14px", fontSize: "11px", fontWeight: 700, color: "rgba(255,255,255,0.8)", letterSpacing: "0.05em" }}>
                  TOPLAM (KDV HARİÇ)
                </td>
                <td style={{ padding: "14px", fontSize: "16px", fontWeight: 800, color: T.turquoise, textAlign: "right", fontFamily: "Manrope, sans-serif", letterSpacing: "-0.02em" }}>
                  ₺657.400
                </td>
              </tr>
            </tbody>
          </table>
          <div style={{ fontSize: "10px", color: T.faint, marginTop: "10px" }}>
            * KDV oranı %20 olarak uygulanır. Fiyatlar belirtilen teklif tarihi itibarıyla geçerlidir.
            Ödeme koşulları müzakereye açıktır.
          </div>
        </div>
      </div>

      <RunningFooter page={6} total={9} />
    </Page>
  )
}

// ═══════════════════════════════════════════════════════════════════════════════
// PAGE 7 — WHY US / DIFFERENTIATORS
// ═══════════════════════════════════════════════════════════════════════════════
function WhyUsPage() {
  const differentiators = [
    {
      icon: "⚡",
      title: "Hız & Çeviklik",
      desc: "Sektör ortalamasının 2.4 katı hızında uygulama. Agile metodoloji ile değişen gereksinimlere anlık adaptasyon.",
      color: T.blue,
    },
    {
      icon: "🧠",
      title: "Yapay Zeka Entegrasyonu",
      desc: "Yerleşik ML modelleri ile talep tahmini, anomali tespiti ve akıllı otomasyon — kutudan çıktığı gibi.",
      color: T.purple,
    },
    {
      icon: "🌐",
      title: "Yerel Uzmanlık",
      desc: "Türk vergi mevzuatı, e-Fatura, e-Arşiv, KVKK ve yerel muhasebe standartlarına tam uyumluluk.",
      color: T.turquoise,
    },
    {
      icon: "🔧",
      title: "Sıfır Şikayet Garantisi",
      desc: "İlk 90 günde çözülemeyen her kritik sorun için prorated geri ödeme taahhüdü.",
      color: T.orange,
    },
  ]

  const comparison = [
    { feature: "Yerel Mevzuat Uyumu", us: true, sap: false, oracle: false },
    { feature: "Türkçe Destek 7/24", us: true, sap: false, oracle: false },
    { feature: "Uygulama < 20 Hafta", us: true, sap: false, oracle: false },
    { feature: "AI/ML Dahil", us: true, sap: true, oracle: false },
    { feature: "Yerli Bulut Seçeneği", us: true, sap: false, oracle: false },
    { feature: "Özelleştirme Ücretsiz", us: true, sap: false, oracle: false },
  ]

  return (
    <Page>
      <div style={{ position: "absolute", top: "-80px", right: "-80px", width: "320px", height: "320px", borderRadius: "50%", background: `radial-gradient(circle, ${T.purple}06, transparent 70%)` }} />

      <div style={{ padding: "64px 56px 80px" }}>
        <SectionTag label="Rekabet Avantajları" color={T.purple} />
        <PageHeading title="Neden Gökkuşağı?" subtitle="12 yıl, 340+ müşteri — kanıtlanmış mükemmellik." />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "44px" }}>
          {differentiators.map(d => (
            <div key={d.title} style={{
              background: T.surface,
              border: `1px solid ${T.border}`,
              borderRadius: "16px",
              padding: "24px",
              display: "flex",
              gap: "16px",
              alignItems: "flex-start",
              borderLeft: `3px solid ${d.color}`,
            }}>
              <div style={{
                width: "44px",
                height: "44px",
                borderRadius: "12px",
                background: `${d.color}12`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "20px",
                flexShrink: 0,
              }}>
                {d.icon}
              </div>
              <div>
                <div style={{ fontSize: "13px", fontWeight: 700, color: T.ink, fontFamily: "Manrope, sans-serif", marginBottom: "6px" }}>{d.title}</div>
                <div style={{ fontSize: "11.5px", color: T.slate, lineHeight: 1.65 }}>{d.desc}</div>
              </div>
            </div>
          ))}
        </div>

        <Divider />

        {/* Comparison table */}
        <div>
          <h3 style={{ fontSize: "14px", fontWeight: 700, color: T.ink, fontFamily: "Manrope, sans-serif", marginTop: 0, marginBottom: "16px" }}>
            Rekabet Karşılaştırması
          </h3>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ textAlign: "left", padding: "10px 14px", fontSize: "10px", letterSpacing: "0.08em", textTransform: "uppercase", color: T.muted, fontWeight: 700, borderBottom: `2px solid ${T.border}` }}>
                  Özellik
                </th>
                {[
                  { name: "Gökkuşağı", highlight: true },
                  { name: "SAP", highlight: false },
                  { name: "Oracle", highlight: false },
                ].map(col => (
                  <th key={col.name} style={{
                    padding: "10px 14px",
                    fontSize: "10px",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    fontWeight: 700,
                    textAlign: "center",
                    color: col.highlight ? T.blue : T.muted,
                    borderBottom: `2px solid ${col.highlight ? T.blue : T.border}`,
                    width: "100px",
                  }}>
                    {col.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparison.map((row, i) => (
                <tr key={row.feature} style={{ background: i % 2 === 0 ? "#fff" : T.surface }}>
                  <td style={{ padding: "11px 14px", fontSize: "12px", color: T.navy, fontWeight: 500 }}>{row.feature}</td>
                  <td style={{ padding: "11px 14px", textAlign: "center" }}>
                    <span style={{ color: row.us ? T.turquoise : T.faint, fontSize: "16px" }}>{row.us ? "✓" : "✕"}</span>
                  </td>
                  <td style={{ padding: "11px 14px", textAlign: "center" }}>
                    <span style={{ color: row.sap ? T.turquoise : T.faint, fontSize: "16px" }}>{row.sap ? "✓" : "✕"}</span>
                  </td>
                  <td style={{ padding: "11px 14px", textAlign: "center" }}>
                    <span style={{ color: row.oracle ? T.turquoise : T.faint, fontSize: "16px" }}>{row.oracle ? "✓" : "✕"}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ROI callout */}
        <div style={{
          marginTop: "28px",
          background: `linear-gradient(135deg, ${T.blue} 0%, ${T.purple} 100%)`,
          borderRadius: "16px",
          padding: "24px 28px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "24px",
        }}>
          <div>
            <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.7)", marginBottom: "4px", fontWeight: 500 }}>
              Ortalama Yatırım Geri Dönüşü
            </div>
            <div style={{ fontSize: "13px", color: "#fff", lineHeight: 1.6, maxWidth: "380px" }}>
              Müşterilerimiz ortalama <strong>14 ay</strong> içinde yatırımlarını geri kazanmakta;
              3 yıllık dönemde <strong>%340 ROI</strong> elde etmektedir.
            </div>
          </div>
          <div style={{ textAlign: "right", flexShrink: 0 }}>
            <div style={{ fontSize: "44px", fontWeight: 900, color: T.turquoise, fontFamily: "Manrope, sans-serif", letterSpacing: "-0.04em", lineHeight: 1 }}>
              340%
            </div>
            <div style={{ fontSize: "10px", color: "rgba(255,255,255,0.6)", marginTop: "4px" }}>3 Yıllık ROI</div>
          </div>
        </div>
      </div>

      <RunningFooter page={7} total={9} />
    </Page>
  )
}

// ═══════════════════════════════════════════════════════════════════════════════
// PAGE 8 — TESTIMONIALS
// ═══════════════════════════════════════════════════════════════════════════════
function TestimonialsPage() {
  const testimonials = [
    {
      quote: "Gökkuşağı ERP'yi hayata geçirdikten sonra, 14 farklı şehirdeki operasyonumuzu tek ekrandan yönetir hale geldik. Proje öngörülen süre ve bütçe içinde tamamlandı — bu sektörde nadir görülen bir başarı.",
      name: "Selin Kaya",
      title: "CEO",
      company: "Kaya Lojistik Grubu",
      color: T.blue,
      initials: "SK",
      metric: "%52 verimlilik artışı",
    },
    {
      quote: "Finans ve muhasebe modülü, yıl sonu kapanış süremizi 18 günden 3 güne indirdi. Denetçilerimiz raporlama kalitesinden son derece memnun. Gökkuşağı sadece bir yazılım şirketi değil, stratejik bir iş ortağı.",
      name: "Ahmet Öztürk",
      title: "CFO",
      company: "Öztürk Tekstil Holding",
      color: T.purple,
      initials: "AÖ",
      metric: "18 günden 3 güne",
    },
    {
      quote: "e-Fatura ve yerel mevzuat entegrasyonu sorunsuz çalışıyor. Ekip proaktif, çözüm odaklı. Beş yıldır kullanıyoruz ve her güncellemeyle platform daha güçlü hale geliyor.",
      name: "Dr. Fatma Şahin",
      title: "Operasyon Direktörü",
      company: "Şahin Sağlık Sistemleri",
      color: T.turquoise,
      initials: "FŞ",
      metric: "%99.98 sistem uptime",
    },
  ]

  return (
    <Page>
      <div style={{ padding: "64px 56px 80px" }}>
        <SectionTag label="Referanslar" color={T.turquoise} />
        <PageHeading title="Müşterilerimiz Anlatıyor" subtitle="340+ kurumsal müşteriden seçilmiş deneyimler." />

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", marginBottom: "40px" }}>
          {testimonials.map((t) => (
            <div key={t.name} style={{
              background: T.bg,
              border: `1px solid ${T.border}`,
              borderRadius: "18px",
              padding: "28px",
              display: "grid",
              gridTemplateColumns: "1fr auto",
              gap: "24px",
              alignItems: "start",
            }}>
              <div>
                <div style={{
                  fontSize: "28px",
                  color: `${t.color}30`,
                  fontFamily: "Georgia, serif",
                  lineHeight: 1,
                  marginBottom: "8px",
                  fontWeight: 900,
                }}>
                  "
                </div>
                <p style={{ fontSize: "13px", color: T.slate, lineHeight: 1.75, margin: "0 0 20px", fontStyle: "italic" }}>
                  {t.quote}
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    background: `linear-gradient(135deg, ${t.color}, ${t.color}88)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "12px",
                    fontWeight: 800,
                    color: "#fff",
                    fontFamily: "Manrope, sans-serif",
                    flexShrink: 0,
                  }}>
                    {t.initials}
                  </div>
                  <div>
                    <div style={{ fontSize: "12px", fontWeight: 700, color: T.ink, fontFamily: "Manrope, sans-serif" }}>{t.name}</div>
                    <div style={{ fontSize: "10px", color: T.muted }}>{t.title}, {t.company}</div>
                  </div>
                </div>
              </div>
              <div style={{
                background: `${t.color}10`,
                border: `1px solid ${t.color}25`,
                borderRadius: "12px",
                padding: "16px 20px",
                textAlign: "center",
                minWidth: "120px",
              }}>
                <div style={{ fontSize: "11px", fontWeight: 800, color: t.color, fontFamily: "Manrope, sans-serif", lineHeight: 1.3 }}>
                  {t.metric}
                </div>
                <div style={{ fontSize: "9px", color: T.muted, marginTop: "4px", lineHeight: 1.3 }}>Elde edilen sonuç</div>
              </div>
            </div>
          ))}
        </div>

        {/* Client logos strip */}
        <div style={{
          background: T.surface,
          borderRadius: "16px",
          border: `1px solid ${T.border}`,
          padding: "20px 28px",
        }}>
          <div style={{ fontSize: "9px", letterSpacing: "0.15em", textTransform: "uppercase", color: T.faint, fontWeight: 700, textAlign: "center", marginBottom: "16px" }}>
            Güvenilir Müşteri Portföyünden Seçmeler
          </div>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", justifyContent: "center" }}>
            {[
              "Kaya Lojistik", "Öztürk Tekstil", "Şahin Sağlık", "Yıldız Holding",
              "Türk Çelik A.Ş.", "Ankara Üniversitesi", "Marmara Sigorta",
              "Boğaz Enerji", "Anadolu Gıda", "Metro Perakende",
            ].map(company => (
              <div key={company} style={{
                background: T.bg,
                border: `1px solid ${T.border}`,
                borderRadius: "8px",
                padding: "8px 14px",
                fontSize: "10px",
                fontWeight: 600,
                color: T.slate,
              }}>
                {company}
              </div>
            ))}
          </div>
        </div>
      </div>

      <RunningFooter page={8} total={9} />
    </Page>
  )
}

// ═══════════════════════════════════════════════════════════════════════════════
// PAGE 9 — CONTACT & NEXT STEPS
// ═══════════════════════════════════════════════════════════════════════════════
function ContactPage() {
  const steps = [
    { num: "01", title: "Keşif Toplantısı", desc: "30 dakikalık ücretsiz online görüşme ile ihtiyaçlarınızı değerlendiriyoruz.", icon: "🗓️" },
    { num: "02", title: "Proje Analizi", desc: "2 hafta içinde özelleştirilmiş çözüm mimarisi ve kesin teklif sunumu.", icon: "📋" },
    { num: "03", title: "Pilot Demo", desc: "Gerçek verilerinizle ücretsiz 30 günlük pilot uygulama imkânı.", icon: "🚀" },
    { num: "04", title: "Proje Başlangıcı", desc: "Mutabakat sonrası 2 hafta içinde proje yöneticisi atanır ve çalışmalar başlar.", icon: "✅" },
  ]

  return (
    <Page>
      {/* Bottom gradient fill */}
      <div style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: "320px",
        background: `linear-gradient(180deg, transparent 0%, ${T.ink} 100%)`,
      }} />

      <div style={{ position: "absolute", bottom: "5px", left: 0, right: 0, height: "5px", background: `linear-gradient(90deg, ${T.blue} 0%, ${T.purple} 35%, ${T.turquoise} 65%, ${T.orange} 100%)` }} />

      <div style={{ padding: "64px 56px 340px" }}>
        <SectionTag label="İletişim & Sonraki Adımlar" color={T.orange} />
        <PageHeading
          title="Projenizi Başlatalım"
          subtitle="Dijital dönüşüm yolculuğunuzun ilk adımını birlikte atalım."
        />

        {/* Next steps */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "44px" }}>
          {steps.map(step => (
            <div key={step.num} style={{
              background: T.surface,
              border: `1px solid ${T.border}`,
              borderRadius: "16px",
              padding: "22px",
              display: "flex",
              gap: "14px",
              alignItems: "flex-start",
            }}>
              <div style={{ fontSize: "11px", fontWeight: 800, color: T.blue, fontFamily: "Manrope, sans-serif", minWidth: "20px" }}>
                {step.num}
              </div>
              <div>
                <div style={{ fontSize: "13px", fontWeight: 700, color: T.ink, fontFamily: "Manrope, sans-serif", marginBottom: "5px" }}>
                  {step.icon} {step.title}
                </div>
                <div style={{ fontSize: "11.5px", color: T.slate, lineHeight: 1.65 }}>{step.desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{
          background: `linear-gradient(135deg, ${T.blue} 0%, ${T.purple} 100%)`,
          borderRadius: "18px",
          padding: "28px 32px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "0",
        }}>
          <div>
            <div style={{ fontSize: "18px", fontWeight: 800, color: "#fff", fontFamily: "Manrope, sans-serif", letterSpacing: "-0.02em", marginBottom: "6px" }}>
              Bugün Keşif Toplantısı Ayarlayın
            </div>
            <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.7)" }}>
              Ücretsiz, taahhütsüz. 30 dakikada ihtiyaçlarınızı değerlendiriyoruz.
            </div>
          </div>
          <div style={{
            background: "#fff",
            borderRadius: "12px",
            padding: "12px 24px",
            fontSize: "12px",
            fontWeight: 800,
            color: T.blue,
            fontFamily: "Manrope, sans-serif",
            flexShrink: 0,
            cursor: "pointer",
            boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
          }}>
            Toplantı Ayarla →
          </div>
        </div>
      </div>

      {/* Contact info at bottom (over dark gradient) */}
      <div style={{
        position: "absolute",
        bottom: "70px",
        left: "56px",
        right: "56px",
        display: "grid",
        gridTemplateColumns: "1fr 1px 1fr 1px 1fr 1px 1fr",
        gap: "0",
        zIndex: 2,
      }}>
        {[
          { icon: "📍", label: "Adres", value: "Levent, İstanbul\nTürkiye" },
          { icon: "📞", label: "Telefon", value: "+90 212 555 0847\n+90 850 555 1234" },
          { icon: "✉️", label: "E-Posta", value: "teklif@gokkusagiyazilim.com\ndestek@gokkusagiyazilim.com" },
          { icon: "🌐", label: "Web", value: "www.gokkusagiyazilim.com\nlinkedin.com/in/gokkusagi" },
        ].map((contact, i) => (
          <React.Fragment key={contact.label}>
            {i > 0 && <div style={{ background: "rgba(255,255,255,0.1)" }} />}
            <div style={{ padding: "0 24px", textAlign: "center" }}>
              <div style={{ fontSize: "16px", marginBottom: "6px" }}>{contact.icon}</div>
              <div style={{ fontSize: "9px", letterSpacing: "0.1em", color: "rgba(255,255,255,0.5)", textTransform: "uppercase", fontWeight: 700, marginBottom: "6px" }}>
                {contact.label}
              </div>
              <div style={{ fontSize: "10px", color: "rgba(255,255,255,0.8)", lineHeight: 1.6, whiteSpace: "pre-line" }}>
                {contact.value}
              </div>
            </div>
          </React.Fragment>
        ))}
      </div>

      <RunningFooter page={9} total={9} />
    </Page>
  )
}

// ═══════════════════════════════════════════════════════════════════════════════
// NAVIGATION SIDEBAR
// ═══════════════════════════════════════════════════════════════════════════════
function NavSidebar({ active, onChange }: { active: number; onChange: (n: number) => void }) {
  const pages = [
    { n: 0, label: "Kapak" },
    { n: 1, label: "İçindekiler" },
    { n: 2, label: "Şirket" },
    { n: 3, label: "Çözüm" },
    { n: 4, label: "Yol Haritası" },
    { n: 5, label: "Fiyat" },
    { n: 6, label: "Neden Biz" },
    { n: 7, label: "Referanslar" },
    { n: 8, label: "İletişim" },
  ]

  return (
    <div style={{
      position: "fixed",
      right: "24px",
      top: "50%",
      transform: "translateY(-50%)",
      zIndex: 100,
      display: "flex",
      flexDirection: "column",
      gap: "6px",
      background: "rgba(255,255,255,0.9)",
      backdropFilter: "blur(12px)",
      borderRadius: "16px",
      padding: "12px 8px",
      border: `1px solid ${T.border}`,
      boxShadow: "0 8px 32px rgba(0,0,0,0.08)",
    }}>
      {pages.map(p => (
        <button
          key={p.n}
          onClick={() => onChange(p.n)}
          title={p.label}
          style={{
            width: "8px",
            height: "8px",
            borderRadius: "50%",
            border: "none",
            cursor: "pointer",
            padding: 0,
            background: active === p.n ? T.blue : T.borderMed,
            transition: "all 0.2s",
            transform: active === p.n ? "scale(1.4)" : "scale(1)",
          }}
        />
      ))}
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════════
// ROOT APP
// ═══════════════════════════════════════════════════════════════════════════════
export default function App() {
  const [activePage, setActivePage] = useState(0)

  const pageRefs: React.RefObject<HTMLDivElement | null>[] = Array.from({ length: 9 }, () => ({
    current: null,
  } as React.RefObject<HTMLDivElement | null>))

  const scrollToPage = (n: number) => {
    setActivePage(n)
    const el = document.getElementById(`page-${n}`)
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  const pages = [
    <CoverPage key={0} />,
    <TableOfContentsPage key={1} />,
    <CompanyProfilePage key={2} />,
    <SolutionPage key={3} />,
    <RoadmapPage key={4} />,
    <PricingPage key={5} />,
    <WhyUsPage key={6} />,
    <TestimonialsPage key={7} />,
    <ContactPage key={8} />,
  ]

  return (
    <div style={{
      minHeight: "100vh",
      background: "#ECEEF2",
      padding: "40px 80px 60px",
    }}>
      {/* Top bar */}
      <div style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: "48px",
        background: "rgba(255,255,255,0.92)",
        backdropFilter: "blur(12px)",
        borderBottom: `1px solid ${T.border}`,
        zIndex: 200,
        display: "flex",
        alignItems: "center",
        padding: "0 40px",
        justifyContent: "space-between",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{
            width: "24px", height: "24px", borderRadius: "6px",
            background: `linear-gradient(135deg, ${T.blue}, ${T.purple})`,
          }} />
          <span style={{ fontSize: "12px", fontWeight: 700, color: T.ink, fontFamily: "Manrope, sans-serif" }}>
            Gökkuşağı Yazılım
          </span>
          <span style={{ fontSize: "11px", color: T.faint }}>—</span>
          <span style={{ fontSize: "11px", color: T.muted }}>Kurumsal ERP Teklifi 2026</span>
        </div>
        <div style={{ display: "flex", gap: "8px" }}>
          {["Kapak", "Özet", "Şirket", "Çözüm", "Yol Haritası", "Fiyat", "Neden Biz", "Referanslar", "İletişim"].map((label, i) => (
            <button
              key={label}
              onClick={() => scrollToPage(i)}
              style={{
                fontSize: "10px",
                fontWeight: activePage === i ? 700 : 500,
                color: activePage === i ? T.blue : T.muted,
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "4px 8px",
                borderRadius: "6px",
                transition: "all 0.15s",
                backgroundColor: activePage === i ? `${T.blue}10` : "transparent",
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ marginTop: "48px" }}>
        {pages.map((page, i) => (
          <div
            key={i}
            id={`page-${i}`}
            ref={pageRefs[i]}
            onMouseEnter={() => setActivePage(i)}
          >
            {page}
          </div>
        ))}
      </div>

      <NavSidebar active={activePage} onChange={scrollToPage} />
    </div>
  )
}
