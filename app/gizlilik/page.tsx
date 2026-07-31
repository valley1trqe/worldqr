import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gizlilik Politikası - QRify',
  description: 'QRify gizlilik politikası. Verileriniz nasıl korunuyor?',
};

export default function Privacy() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'white' }}>
      {/* Hero Section */}
      <section style={{ background: 'linear-gradient(135deg, #f0f4ff 0%, #f0f9ff 100%)', padding: '3rem 1rem' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
          <h1 style={{ marginBottom: '1rem' }}>Gizlilik Politikası</h1>
          <p style={{ fontSize: '1.125rem', color: '#64748b' }}>
            Verilerinizin güvenliği bizim için önemlidir.
          </p>
        </div>
      </section>

      {/* Content */}
      <section style={{ padding: '3rem 1rem' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ marginBottom: '2rem' }}>
            <h2 style={{ marginBottom: '1rem' }}>1. Tanım</h2>
            <p style={{ color: '#64748b', marginBottom: '1rem' }}>
              QRify ("Hizmet"), tarafından barındırılan ve yönetilen bir web uygulamasıdır. Hizmet
              kullanıcılara ücretsiz QR kod oluşturma olanağı sağlar.
            </p>
            <p style={{ color: '#64748b' }}>
              Bu Gizlilik Politikası, Hizmet aracılığıyla toplanan, kullanılan ve açıklanan
              bilgilerin türlerini açıklar.
            </p>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <h2 style={{ marginBottom: '1rem' }}>2. Toplanan Veriler</h2>
            <p style={{ color: '#64748b', marginBottom: '1rem', fontWeight: 600 }}>
              QRify, şu veri türlerini toplamaz:
            </p>
            <ul style={{ marginLeft: '1.5rem', color: '#64748b', marginBottom: '1rem' }}>
              <li>QR kodunuzun içeriği (URL, metin, telefon numarası, vb.)</li>
              <li>İşletim sistemi veya cihaz bilgileri</li>
              <li>Kişisel kimlik numaraları</li>
              <li>Ödeme bilgileri</li>
              <li>Hassas kişisel veriler</li>
            </ul>

            <p style={{ color: '#64748b', marginBottom: '1rem', fontWeight: 600 }}>
              QRify, otomatik olarak şu bilgileri toplar:
            </p>
            <ul style={{ marginLeft: '1.5rem', color: '#64748b' }}>
              <li>IP adresi</li>
              <li>Tarayıcı türü ve versiyonu</li>
              <li>Sayfada harcanan süre</li>
              <li>Tıklanan bağlantılar (yalnızca istatistik amaçlı)</li>
              <li>Ziyaret tarihi ve saati</li>
            </ul>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <h2 style={{ marginBottom: '1rem' }}>3. Verilerin Kullanımı</h2>
            <p style={{ color: '#64748b', marginBottom: '1rem' }}>
              Toplanan veriler aşağıdaki amaçlar için kullanılır:
            </p>
            <ul style={{ marginLeft: '1.5rem', color: '#64748b' }}>
              <li>Hizmetin performansını iyileştirmek</li>
              <li>Sitedeki sorunları tespit etmek</li>
              <li>Kullanıcı deneyimini geliştirmek</li>
              <li>Hizmetin kullanım istatistikleri</li>
              <li>Yasal yükümlülükleri yerine getirmek</li>
            </ul>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <h2 style={{ marginBottom: '1rem' }}>4. Veri Güvenliği</h2>
            <p style={{ color: '#64748b', marginBottom: '1rem' }}>
              QRify, aşağıdaki güvenlik önlemleri alır:
            </p>
            <ul style={{ marginLeft: '1.5rem', color: '#64748b', marginBottom: '1rem' }}>
              <li>HTTPS şifrelemesi (SSL/TLS)</li>
              <li>İleri tarayıcı tabanlı güvenlik</li>
              <li>Düzenli güvenlik güncellemeleri</li>
              <li>Verilerin sunucuda saklanmaması</li>
            </ul>
            <p style={{ color: '#64748b' }}>
              Tüm veriler tarayıcınızda işlendiğinden, sunucuya gönderilmez ve depolanmaz.
            </p>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <h2 style={{ marginBottom: '1rem' }}>5. Cookies</h2>
            <p style={{ color: '#64748b' }}>
              QRify, tarayıcı işlevselliğini iyileştirmek için cookies kullanabilir. Cookies'i
              tarayıcı ayarlarınızdan devre dışı bırakabilirsiniz.
            </p>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <h2 style={{ marginBottom: '1rem' }}>6. Haklarınız</h2>
            <p style={{ color: '#64748b', marginBottom: '1rem' }}>
              Kişisel verileriniz hakkında şu haklara sahipsiniz:
            </p>
            <ul style={{ marginLeft: '1.5rem', color: '#64748b' }}>
              <li>Verileriniz hakkında bilgi edinme</li>
              <li>Verilerin düzeltilmesini isteme</li>
              <li>Verilerin silinmesini isteme</li>
              <li>Verilerin işlenmesine itiraz etme</li>
              <li>Veriler hakkında şikayet yapma</li>
            </ul>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <h2 style={{ marginBottom: '1rem' }}>7. Politika Değişiklikleri</h2>
            <p style={{ color: '#64748b' }}>
              Bu Gizlilik Politikası zaman zaman güncellenebilir. Değişiklikler bu sayfada
              yayınlandıktan sonra yürürlüğe girer.
            </p>
          </div>

          {/* CTA */}
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <h2 style={{ marginBottom: '1rem' }}>Verileriniz Güvendedir</h2>
            <p style={{ color: '#64748b', marginBottom: '2rem' }}>
              QRify, gizliliğinizi korumayı ciddiye alır.
            </p>
            <a
              href="/"
              style={{
                display: 'inline-block',
                padding: '0.75rem 2rem',
                backgroundColor: '#2563eb',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '0.5rem',
                fontWeight: 600,
              }}
            >
              Anasayfaya Dön
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
