import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: 'QRify - Ücretsiz QR Kod Oluşturucu',
  description:
    'Hızlı, basit ve güvenli QR kod oluşturucu. URL, metin, Wi-Fi, telefon, e-posta ve WhatsApp QR kodlarını anında oluşturun.',
  keywords:
    'QR kod, QR code, oluşturucu, generator, url, metin, wifi, telefon, whatsapp',
  openGraph: {
    title: 'QRify - Ücretsiz QR Kod Oluşturucu',
    description: 'Hızlı, basit ve ücretsiz QR kod oluşturucu. Şimdi deneyin!',
    type: 'website',
    locale: 'tr_TR',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <head>
        {/* Google Analytics - ID'yi değiştir */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXX"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-XXXXX');
            `,
          }}
        />

        {/* Google AdSense - Pub ID'yi değiştir */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXX"
          crossOrigin="anonymous"
        ></script>
      </head>
      <body>
        {/* Header */}
        <header>
          <nav>
            <Link href="/">
              <span style={{ fontSize: '1.5rem', color: '#2563eb', fontWeight: 'bold' }}>
                QRify
              </span>
            </Link>
            <div>
              <Link href="/" style={{ fontWeight: 600 }}>
                Başlangıç
              </Link>
              <Link href="/nasil-kullanilir" style={{ fontWeight: 600 }}>
                Nasıl Kullanılır
              </Link>
              <Link href="/gizlilik" style={{ fontWeight: 600 }}>
                Gizlilik
              </Link>
            </div>
          </nav>
        </header>

        {/* Main content */}
        <main style={{ flex: 1 }}>{children}</main>

        {/* Footer */}
        <footer>
          <div className="container">
            <p style={{ marginBottom: '0.5rem' }}>
              © 2024 QRify - Ücretsiz QR Kod Oluşturucu. Tüm hakları saklıdır.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '1rem' }}>
              <Link href="/gizlilik">Gizlilik Politikası</Link>
              <span style={{ color: '#64748b' }}>|</span>
              <Link href="/nasil-kullanilir">Nasıl Kullanılır</Link>
              <span style={{ color: '#64748b' }}>|</span>
              <a href="mailto:support@qrify.com">İletişim</a>
            </div>
            <p style={{ fontSize: '0.875rem', color: '#94a3b8' }}>
              Made with ❤️ for QR code enthusiasts
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
