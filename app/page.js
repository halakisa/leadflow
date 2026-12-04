import Link from "next/link";

const features = [
  {
    number: "01",
    title: "Müşteri talepleri",
    description: "Gelen talepleri ve müşteri bilgilerini tek yerde düzenli tut. Her görüşmede ne konuşulduğunu kolayca takip et.",
    tag: "TALEP YÖNETİMİ",
  },
  {
    number: "02",
    title: "Teklif paylaşımı",
    description: "Teklif sürecini ayrı mesajlar ve dosyalar arasında kaybetme. Müşteriye sunduğun işi ve sonraki adımı görünür kıl.",
    tag: "TEKLİF SÜRECİ",
  },
  {
    number: "03",
    title: "Proje ve iş takibi",
    description: "Üstlendiğin işlerin hangi aşamada olduğunu gör. Günlük iş akışını daha kontrollü yönet.",
    tag: "İŞ TAKİBİ",
  },
];

const steps = [
  ["Talebi kaydet", "Müşterini ve ihtiyacını sisteme ekle."],
  ["Teklifini paylaş", "Teklif sürecini düzenli şekilde takip et."],
  ["İşi sonuçlandır", "Projenin aşamalarını ve sonraki adımı gözden geçir."],
];

export default function Home() {
  return (
    <main className="landing">
      <header className="site-header">
        <div className="site-header-inner">
          <Link className="landing-brand" href="/" aria-label="LeadFlow ana sayfa">
            leadflow<span>.</span>
          </Link>
          <nav className="desktop-nav" aria-label="Ana menü">
            <a href="#ozellikler">Özellikler</a>
            <a href="#nasil-calisir">Nasıl çalışır?</a>
          </nav>
          <div className="header-actions">
            <Link className="header-login" href="/login">Giriş yap</Link>
            <Link className="button button-small" href="/register">Hesap oluştur <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </header>

      <section className="hero-section">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="hero-label"><span className="status-dot" /> MÜŞTERİDEN TESLİMATA TEK AKIŞ</div>
            <h1>Müşterini kaçırma. <em>İşini</em> kontrol altında tut.</h1>
            <p className="hero-description">
              LeadFlow; müşteri taleplerini, teklif paylaşımını ve proje takibini
              tek bir çalışma alanında toplaman için tasarlandı.
            </p>
            <div className="hero-actions">
              <Link className="button button-large" href="/register">Hemen hesap oluştur <span aria-hidden="true">↗</span></Link>
              <Link className="button-quiet" href="/login">Zaten hesabın var mı? Giriş yap</Link>
            </div>
            <div className="hero-points">
              <span><b>✓</b> Daha düzenli müşteri takibi</span>
              <span><b>✓</b> Teklif ve iş süreçleri bir arada</span>
            </div>
          </div>

          <div className="preview-wrap" aria-label="LeadFlow örnek panel görünümü">
            <div className="preview-glow" />
            <div className="preview-window">
              <div className="preview-topbar">
                <div className="preview-brand"><span className="preview-brand-mark">L</span> leadflow</div>
                <div className="preview-top-icons"><i /><i /><span>İ</span></div>
              </div>
              <div className="preview-body">
                <aside className="preview-sidebar">
                  <div className="preview-side-active"><span>▦</span> Genel bakış</div>
                  <div><span>◫</span> Talepler</div>
                  <div><span>▤</span> Teklifler</div>
                  <div><span>▧</span> İş takibi</div>
                  <div><span>⚙</span> Ayarlar</div>
                  <div className="preview-side-bottom"><span className="preview-avatar">İ</span><span>Hesabım</span></div>
                </aside>
                <div className="preview-content">
                  <div className="preview-caption">ÖRNEK EKRAN</div>
                  <div className="preview-heading">Genel bakış <span>Bugün</span></div>
                  <div className="preview-stats">
                    <div><small>Yeni talepler</small><strong>08</strong><span>Takip edilmeyi bekliyor</span></div>
                    <div><small>Teklif aşamasında</small><strong>04</strong><span>Müşteri dönüşü bekleniyor</span></div>
                    <div><small>Devam eden işler</small><strong>06</strong><span>Süreçteki projeler</span></div>
                  </div>
                  <div className="preview-list">
                    <div className="preview-list-head">Son hareketler <span>Örnek veriler</span></div>
                    <div className="preview-row"><span className="preview-row-icon blue">T</span><div><b>Yeni müşteri talebi</b><small>Az önce · Talep kaydı</small></div><label className="pill-blue">Yeni</label></div>
                    <div className="preview-row"><span className="preview-row-icon violet">₺</span><div><b>Teklif paylaşımı</b><small>Bugün · Teklif süreci</small></div><label className="pill-violet">Bekliyor</label></div>
                    <div className="preview-row"><span className="preview-row-icon green">✓</span><div><b>Proje güncellendi</b><small>Bugün · İş takibi</small></div><label className="pill-green">Devam ediyor</label></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="preview-note"><span>✦</span> İş akışın için tek merkez</div>
          </div>
        </div>
      </section>

      <section className="intro-strip">
        <div className="intro-strip-inner">
          <span>DAHA AZ DAĞINIKLIK</span><i />
          <span>DAHA NET TAKİP</span><i />
          <span>DAHA KONTROLLÜ İŞ AKIŞI</span>
        </div>
      </section>

      <section className="features-section section-container" id="ozellikler">
        <div className="section-heading">
          <div className="section-kicker">LEADFLOW İLE TANIŞ</div>
          <h2>İşinin her aşaması,<br /><em>gözünün önünde.</em></h2>
          <p>Müşteriyle ilk temastan işin tamamlanmasına kadar süreci tek bir düzende tut.</p>
        </div>
        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.number}>
              <div className="feature-card-top"><span>{feature.number}</span><div className="feature-symbol">{feature.number === "01" ? "↗" : feature.number === "02" ? "▤" : "◫"}</div></div>
              <div className="feature-tag">{feature.tag}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <div className="feature-line" />
            </article>
          ))}
        </div>
      </section>

      <section className="workflow-section" id="nasil-calisir">
        <div className="section-container workflow-inner">
          <div className="workflow-copy">
            <div className="section-kicker">BASİT BİR AKIŞ</div>
            <h2>İlk talepten son adıma<br /><em>kadar yanında.</em></h2>
            <p>Gün içinde farklı kanallardan gelen işleri tek bir düzene taşı. Ne üzerinde çalıştığını ve sıradaki adımı daha rahat gör.</p>
            <Link className="text-link" href="/register">LeadFlow ile başla <span aria-hidden="true">→</span></Link>
          </div>
          <div className="workflow-steps">
            {steps.map(([title, description], index) => (
              <div className="workflow-step" key={title}>
                <div className="step-number">0{index + 1}</div>
                <div><h3>{title}</h3><p>{description}</p></div>
                {index < steps.length - 1 && <div className="step-connector" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="closing-section">
        <div className="closing-card">
          <div className="closing-orb orb-one" /><div className="closing-orb orb-two" />
          <div className="section-kicker">SIRADAKİ ADIM SENİN</div>
          <h2>İşlerini daha düzenli<br />yönetmeye başla.</h2>
          <p>LeadFlow hesabını oluştur, çalışma alanına geç.</p>
          <Link className="button button-large button-light" href="/register">Hesap oluştur <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <footer className="site-footer">
        <div className="site-footer-inner">
          <Link className="landing-brand" href="/">leadflow<span>.</span></Link>
          <span>Müşteri, teklif ve iş takibi için tek çalışma alanı.</span>
          <div><Link href="/login">Giriş yap</Link><Link href="/register">Hesap oluştur</Link></div>
        </div>
      </footer>
    </main>
  );
}
