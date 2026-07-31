'use client';

import React, { useState, useEffect, useRef } from 'react';
import QRCode from 'qrcode';

type QRType = 'url' | 'text' | 'wifi' | 'phone' | 'email' | 'whatsapp';

interface QRInputs {
  url: string;
  text: string;
  wifiSsid: string;
  wifiPassword: string;
  phone: string;
  email: string;
  emailSubject: string;
  whatsappNumber: string;
  whatsappMessage: string;
}

export default function QRGenerator() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [qrType, setQrType] = useState<QRType>('url');
  const [inputs, setInputs] = useState<QRInputs>({
    url: 'https://example.com',
    text: 'Merhaba Dünya',
    wifiSsid: 'MyWiFi',
    wifiPassword: 'password123',
    phone: '+905551112233',
    email: 'example@example.com',
    emailSubject: 'Konu',
    whatsappNumber: '905551112233',
    whatsappMessage: 'Merhaba',
  });

  const [bgColor, setBgColor] = useState('#ffffff');
  const [fgColor, setFgColor] = useState('#000000');
  const [size, setSize] = useState(300);
  const [loading, setLoading] = useState(false);

  const getQRData = (): string => {
    switch (qrType) {
      case 'url':
        return inputs.url || 'https://example.com';
      case 'text':
        return inputs.text || 'Metin';
      case 'wifi':
        return `WIFI:T:WPA;S:${inputs.wifiSsid};P:${inputs.wifiPassword};;`;
      case 'phone':
        return `tel:${inputs.phone}`;
      case 'email':
        return `mailto:${inputs.email}${inputs.emailSubject ? '?subject=' + encodeURIComponent(inputs.emailSubject) : ''}`;
      case 'whatsapp':
        return `https://wa.me/${inputs.whatsappNumber}${inputs.whatsappMessage ? '?text=' + encodeURIComponent(inputs.whatsappMessage) : ''}`;
      default:
        return '';
    }
  };

  useEffect(() => {
    const renderQRCode = async () => {
      if (canvasRef.current) {
        try {
          await QRCode.toCanvas(canvasRef.current, getQRData(), {
            width: size,
            margin: 1,
            color: {
              dark: fgColor,
              light: bgColor,
            },
            errorCorrectionLevel: 'H',
          });
        } catch (err) {
          console.error('QR kod oluşturma hatası:', err);
        }
      }
    };

    renderQRCode();
  }, [qrType, inputs, bgColor, fgColor, size]);

  const downloadQR = async (format: 'png' | 'jpg' | 'svg') => {
    if (!canvasRef.current) return;

    setLoading(true);
    try {
      let dataUrl = '';
      let filename = `qr-code-${Date.now()}`;

      if (format === 'svg') {
        const qrData = getQRData();
        const qrCode = await new Promise<string>((resolve) => {
          QRCode.toString(
            qrData,
            {
              width: size,
              margin: 1,
              color: {
                dark: fgColor,
                light: bgColor,
              },
              type: 'svg',
            },
            (err, url) => {
              if (!err) resolve(url);
            }
          );
        });
        dataUrl =
          'data:image/svg+xml;base64,' +
          Buffer.from(qrCode).toString('base64');
        filename += '.svg';
      } else {
        const mimeType =
          format === 'png' ? 'image/png' : 'image/jpeg';
        dataUrl = canvasRef.current.toDataURL(mimeType);
        filename += `.${format}`;
      }

      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      console.error('İndirme hatası:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: keyof QRInputs, value: string) => {
    setInputs((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <div style={{ width: '100%', maxWidth: '1280px', margin: '0 auto', padding: '2rem 1rem' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        {/* Sol taraf - Form */}
        <div style={{ padding: '1.5rem', backgroundColor: 'white', borderRadius: '0.75rem' }}>
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}>
              QR Kod Türünü Seç
            </label>
            <select
              value={qrType}
              onChange={(e) => setQrType(e.target.value as QRType)}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid #cbd5e1',
                borderRadius: '0.5rem',
              }}
            >
              <option value="url">🔗 URL</option>
              <option value="text">📝 Metin</option>
              <option value="wifi">📡 Wi-Fi</option>
              <option value="phone">☎️ Telefon</option>
              <option value="email">✉️ E-posta</option>
              <option value="whatsapp">💬 WhatsApp</option>
            </select>
          </div>

          {/* Dinamik input alanları */}
          {qrType === 'url' && (
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}>
                URL
              </label>
              <input
                type="url"
                value={inputs.url}
                onChange={(e) => handleInputChange('url', e.target.value)}
                placeholder="https://example.com"
              />
            </div>
          )}

          {qrType === 'text' && (
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}>
                Metin
              </label>
              <textarea
                value={inputs.text}
                onChange={(e) => handleInputChange('text', e.target.value)}
                placeholder="Metninizi girin..."
                style={{ minHeight: '100px' }}
              />
            </div>
          )}

          {qrType === 'wifi' && (
            <>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}>
                  Ağ Adı (SSID)
                </label>
                <input
                  type="text"
                  value={inputs.wifiSsid}
                  onChange={(e) => handleInputChange('wifiSsid', e.target.value)}
                  placeholder="MyWiFi"
                />
              </div>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}>
                  Şifre
                </label>
                <input
                  type="password"
                  value={inputs.wifiPassword}
                  onChange={(e) => handleInputChange('wifiPassword', e.target.value)}
                  placeholder="password123"
                />
              </div>
            </>
          )}

          {qrType === 'phone' && (
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}>
                Telefon Numarası
              </label>
              <input
                type="tel"
                value={inputs.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                placeholder="+905551112233"
              />
            </div>
          )}

          {qrType === 'email' && (
            <>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}>
                  E-posta Adresi
                </label>
                <input
                  type="email"
                  value={inputs.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="example@example.com"
                />
              </div>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}>
                  Konu (İsteğe Bağlı)
                </label>
                <input
                  type="text"
                  value={inputs.emailSubject}
                  onChange={(e) => handleInputChange('emailSubject', e.target.value)}
                  placeholder="E-posta konusu"
                />
              </div>
            </>
          )}

          {qrType === 'whatsapp' && (
            <>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}>
                  WhatsApp Numarası
                </label>
                <input
                  type="tel"
                  value={inputs.whatsappNumber}
                  onChange={(e) => handleInputChange('whatsappNumber', e.target.value)}
                  placeholder="905551112233"
                />
              </div>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}>
                  Mesaj (İsteğe Bağlı)
                </label>
                <textarea
                  value={inputs.whatsappMessage}
                  onChange={(e) => handleInputChange('whatsappMessage', e.target.value)}
                  placeholder="Gönderilecek mesaj..."
                  style={{ minHeight: '80px' }}
                />
              </div>
            </>
          )}

          {/* Renk seçimi */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}>
                Ön Plan Rengi
              </label>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <input
                  type="color"
                  value={fgColor}
                  onChange={(e) => setFgColor(e.target.value)}
                  style={{ width: '50px', height: '40px', marginBottom: 0 }}
                />
                <input
                  type="text"
                  value={fgColor}
                  onChange={(e) => setFgColor(e.target.value)}
                  style={{ flex: 1 }}
                />
              </div>
            </div>
            <div>
              <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}>
                Arka Plan Rengi
              </label>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <input
                  type="color"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  style={{ width: '50px', height: '40px', marginBottom: 0 }}
                />
                <input
                  type="text"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  style={{ flex: 1 }}
                />
              </div>
            </div>
          </div>

          {/* Boyut ayarı */}
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}>
              QR Kod Boyutu: {size}px
            </label>
            <input
              type="range"
              min="200"
              max="1000"
              value={size}
              onChange={(e) => setSize(parseInt(e.target.value))}
              style={{ width: '100%' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', color: '#64748b', marginTop: '0.5rem' }}>
              <span>200px</span>
              <span>1000px</span>
            </div>
          </div>
        </div>

        {/* Sağ taraf - Ön İzleme */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1.5rem' }}>
          <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '0.75rem', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)' }}>
            <canvas
              ref={canvasRef}
              width={size}
              height={size}
              style={{ border: '1px solid #cbd5e1', borderRadius: '0.5rem' }}
            />
          </div>

          {/* İndirme butonları */}
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button
              onClick={() => downloadQR('png')}
              disabled={loading}
              style={{ opacity: loading ? 0.5 : 1, cursor: loading ? 'not-allowed' : 'pointer' }}
            >
              {loading ? 'İndiriliyor...' : '⬇️ PNG'}
            </button>
            <button
              onClick={() => downloadQR('jpg')}
              disabled={loading}
              style={{ opacity: loading ? 0.5 : 1, cursor: loading ? 'not-allowed' : 'pointer' }}
            >
              {loading ? 'İndiriliyor...' : '⬇️ JPG'}
            </button>
            <button
              onClick={() => downloadQR('svg')}
              disabled={loading}
              style={{ opacity: loading ? 0.5 : 1, cursor: loading ? 'not-allowed' : 'pointer' }}
            >
              {loading ? 'İndiriliyor...' : '⬇️ SVG'}
            </button>
          </div>

          <p style={{ fontSize: '0.875rem', color: '#64748b', textAlign: 'center', maxWidth: '300px' }}>
            Yukarıdaki butonlardan herhangi birine tıklayarak QR kodunuzu indirebilirsiniz.
          </p>
        </div>
      </div>
    </div>
  );
}
