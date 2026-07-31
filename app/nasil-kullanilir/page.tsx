import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Nasıl Kullanılır - QRify',
  description: 'QRify QR kod oluşturucusunu adım adım öğrenin.',
};

export default function HowToUse() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'white' }}>
      {/* Hero Section */}
      <section style={{ background: 'linear-gradient(135deg, #f0f4ff 0%, #f0f9ff 100%)', padding: '3rem 1rem' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
          <h1 style={{ marginBottom: '1rem' }}>Nasıl Kullanılır</h1>
          <p style={{ fontSize: '1.125rem', color: '#64748b' }}>
            QRify ile QR kod oluşturmak çok kolay. Adım adım rehberimizi takip edin.
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section style={{ padding: '3rem 1rem' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          {/* Step 1 */}
          <div style={{ borderLeft: '4px solid #2563eb', paddingLeft: '1.5rem', paddingTop: '1rem', paddingBottom: '1rem', marginBottom: '2rem' }}>
            <h2 style={{ marginBottom: '0.75rem' }}>1️⃣ QR Kod Türünü Seçin</h2>
            <p style={{ color: '#64748b', marginBottom: '1rem' }}>
              Sayfanın başındaki açılır menüden istediğiniz QR kod türünü seçin:
            </p>
            <ul style={{ marginLeft: '1.5rem', color: '#64748b' }}>
              <li style={{ marginBottom: '0.5rem' }}>
                <strong>🔗 URL</strong> - Web sitesi linklerini QR kod olarak oluşturun
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <strong>📝 Metin</strong> - Basit metinleri QR kod haline getirin
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <strong>📡 Wi-Fi</strong> - Ağ adı ve şifresini içeren QR kod oluşturun
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <strong>☎️ Telefon</strong> - Telefon numarası QR kodu oluşturun
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <strong>✉️ E-posta</strong> - E-posta adresine QR kod gönderimi
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <strong>💬 WhatsApp</strong> - WhatsApp numarası içeren QR kod oluşturun
              </li>
            </ul>
          </div>

          {/* Step 2 */}
          <div style={{ borderLeft: '4px solid #2563eb', paddingLeft: '1.5rem', paddingTop: '1rem', paddingBottom: '1rem', marginBottom: '2rem' }}>
            <h2 style={{ marginBottom: '0.75rem' }}>2️⃣ Bilgileri Girin</h2>
            <p style={{ color: '#64748b', marginBottom: '1rem' }}>
              Seçtiğiniz QR türüne göre gerekli bilgileri girin.
            </p>
            <div style={{ backgroundColor: '#f8fafc', padding: '1rem', borderRadius: '0.5rem', color: '#64748b' }}>
              <p><strong>URL Türü için:</strong> Tam web adresi (https://example.com)</p>
              <p><strong>Metin Türü için:</strong> Herhangi bir metin</p>
              <p><strong>Wi-Fi Türü için:</strong> Ağ adı (SSID) ve şifre</p>
              <p><strong>Telefon Türü için:</strong> Ülke kodu ile telefon numarası (+905...)</p>
              <p><strong>E-posta Türü için:</strong> E-posta adresi ve opsiyonel konu</p>
              <p><strong>WhatsApp Türü için:</strong> Telefon numarası ve opsiyonel mesaj</p>
            </div>
          </div>

          {/* Step 3 */}
          <div style={{ borderLeft: '4px solid #2563eb', paddingLeft: '1.5rem', paddingTop: '1rem', paddingBottom: '1rem', marginBottom: '2rem' }}>
            <h2 style={{ marginBottom: '0.75rem' }}>3️⃣ Tasarımı Özelleştirin</h2>
            <p style={{ color: '#64748b', marginBottom: '1rem' }}>
              QR kodun görünümünü özelleştirin (İsteğe bağlı):
            </p>
            <ul style={{ marginLeft: '1.5rem', color: '#64748b', marginBottom: '1rem' }}>
              <li style={{ marginBottom: '0.5rem' }}>
                <strong>Ön Plan Rengi</strong> - QR kodun siyah kısmının rengini değiştirin
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <strong>Arka Plan Rengi</strong> - QR kodun beyaz kısmının rengini değiştirin
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <strong>Boyut</strong> - 200px ile 1000px arasında boyut ayarlayın
              </li>
            </ul>
            <p style={{ fontSize: '0.875rem', color: '#64748b' }}>
              💡 <strong>İpucu:</strong> Renklerin kontrastı ne kadar yüksekse, QR kodu taramak o kadar kolay olur.
            </p>
          </div>

          {/* Step 4 */}
          <div style={{ borderLeft: '4px solid #2563eb', paddingLeft: '1.5rem', paddingTop: '1rem', paddingBottom: '1rem', marginBottom: '2rem' }}>
            <h2 style={{ marginBottom: '0.75rem' }}>4️⃣ İndirme</h2>
            <p style={{ color: '#64748b', marginBottom: '1rem' }}>
              Sağ tarafta QR kodun canlı ön izlemesini görebilirsiniz. Beğenmediğiniz takdirde ayarları değiştirebilirsiniz.
            </p>
            <p style={{ color: '#64748b' }}>
              QR kodunuzu indirmek için aşağıdaki formatlardan birini seçin:
            </p>
            <ul style={{ marginLeft: '1.5rem', color: '#64748b' }}>
              <li style={{ marginBottom: '0.5rem' }}>
                <strong>PNG</strong> - En yaygın format, saydamlığı destekler
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <strong>JPG</strong> - Daha küçük dosya boyutu
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <strong>SVG</strong> - Vektör formatı, hiç kalite kaybı olmaz
              </li>
            </ul>
          </div>

          {/* Tips */}
          <div style={{ backgroundColor: '#dbeafe', border: '1px solid #bfdbfe', borderRadius: '0.5rem', padding: '2rem', marginTop: '2rem' }}>
            <h2 style={{ marginBottom: '1rem' }}>💡 Faydalı İpuçları</h2>
            <ul style={{ marginLeft: '1.5rem', color: '#1e293b', lineHeight: '1.8' }}>
              <li style={{ marginBottom: '0.75rem' }}>
                <strong>Renk Seçimi:</strong> Siyah-beyaz kombinasyonu en güvenli seçimdir.
              </li>
              <li style={{ marginBottom: '0.75rem' }}>
                <strong>Boyut:</strong> Web için 200-300px yeterlidir, ancak baskı için 500px veya daha büyük seçin.
              </li>
              <li style={{ marginBottom: '0.75rem' }}>
                <strong>Test Etme:</strong> İndirdikten sonra telefonunuz ile tarama yaparak test edin.
              </li>
              <li>
                <strong>Güvenlik:</strong> Tüm işlemler tarayıcınızda yapılır, hiçbir veri saklanmaz.
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <h2 style={{ marginBottom: '1rem' }}>Hazır mısınız?</h2>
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
              QR Kod Oluşturmaya Başla
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
