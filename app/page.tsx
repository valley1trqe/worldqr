import QRGenerator from './components/QRGenerator';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section style={{ background: 'linear-gradient(135deg, #f0f4ff 0%, #f0f9ff 100%)', padding: '3rem 1rem' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
          <h1 style={{ marginBottom: '1rem' }}>Ücretsiz QR Kod Oluşturucu</h1>
          <p style={{ fontSize: '1.125rem', color: '#475569', marginBottom: '2rem', maxWidth: '700px', margin: '0 auto 2rem' }}>
            Hızlı, basit ve güvenli. URL, metin, Wi-Fi, telefon, e-posta ve WhatsApp QR kodlarını anında oluşturun. Veritabanı yok, hepsi tarayıcınızda işleniyor.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button style={{ padding: '0.75rem 2rem', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: '0.5rem', fontWeight: 600, cursor: 'pointer' }}>
              Şimdi Başla
            </button>
            <button style={{ padding: '0.75rem 2rem', backgroundColor: 'white', color: '#2563eb', border: '2px solid #2563eb', borderRadius: '0.5rem', fontWeight: 600, cursor: 'pointer' }}>
              Daha Fazla Bilgi
            </button>
          </div>
        </div>
      </section>

      {/* QR Generator Section */}
      <section style={{ padding: '2rem 0', backgroundColor: 'white' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1rem' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '3rem' }}>QR Kod Oluşturucunuzu Kullanın</h2>
          <QRGenerator />
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '3rem 1rem', backgroundColor: '#f8fafc' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '3rem' }}>Neden QRify Kullanmalısınız?</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {/* Feature 1 */}
            <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '0.75rem', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚡</div>
              <h3 style={{ marginBottom: '1rem' }}>İnanılmaz Hızlı</h3>
              <p style={{ color: '#64748b' }}>
                QR kodunuz anında oluşturulur. Hiç sunucuya veri gönderilmez, tamamı tarayıcınızda işleniyor.
              </p>
            </div>

            {/* Feature 2 */}
            <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '0.75rem', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔒</div>
              <h3 style={{ marginBottom: '1rem' }}>Tamamen Güvenli</h3>
              <p style={{ color: '#64748b' }}>
                Verilerin hiç bir yere gönderilmez. HTTPS şifreli, gizliliğiniz korunur.
              </p>
            </div>

            {/* Feature 3 */}
            <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '0.75rem', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>💯</div>
              <h3 style={{ marginBottom: '1rem' }}>6 Farklı Türü</h3>
              <p style={{ color: '#64748b' }}>
                URL, Metin, Wi-Fi, Telefon, E-posta ve WhatsApp QR kodlarını oluşturun.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How to Use Section */}
      <section style={{ padding: '3rem 1rem', backgroundColor: 'white' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '3rem' }}>3 Adımda Kullanın</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ width: '64px', height: '64px', backgroundColor: '#dbeafe', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', fontSize: '2rem', fontWeight: 'bold', color: '#2563eb' }}>
                1
              </div>
              <h3 style={{ marginBottom: '0.75rem' }}>Türü Seçin</h3>
              <p style={{ color: '#64748b' }}>
                URL, metin, Wi-Fi gibi QR kod türünü seçin.
              </p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ width: '64px', height: '64px', backgroundColor: '#dbeafe', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', fontSize: '2rem', fontWeight: 'bold', color: '#2563eb' }}>
                2
              </div>
              <h3 style={{ marginBottom: '0.75rem' }}>Bilgi Girin</h3>
              <p style={{ color: '#64748b' }}>
                QR kodun içine yazılacak bilgileri girin.
              </p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ width: '64px', height: '64px', backgroundColor: '#dbeafe', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', fontSize: '2rem', fontWeight: 'bold', color: '#2563eb' }}>
                3
              </div>
              <h3 style={{ marginBottom: '0.75rem' }}>İndirin</h3>
              <p style={{ color: '#64748b' }}>
                PNG, JPG veya SVG olarak indirin ve kullanın.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: '3rem 1rem', background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)', color: 'white' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ marginBottom: '1rem' }}>Hazır mısınız? Şimdi Başlayın!</h2>
          <p style={{ fontSize: '1.125rem', marginBottom: '2rem', opacity: 0.9 }}>
            Ücretsiz QR kod oluşturmaya başlamak için yukarıya gidin.
          </p>
          <button style={{ padding: '0.75rem 2rem', backgroundColor: 'white', color: '#2563eb', border: 'none', borderRadius: '0.5rem', fontWeight: 600, fontSize: '1rem', cursor: 'pointer' }}>
            ↑ Yukarı Kaydır
          </button>
        </div>
      </section>
    </>
  );
}
