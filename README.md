# QRify - Ücretsiz QR Kod Oluşturucu

Hızlı, basit ve güvenli bir QR kod oluşturma web uygulaması. Veritabanı yok, tümü tarayıcıda işleniyor.

## 🚀 Özellikler

- ✅ 6 farklı QR kod türü (URL, Metin, Wi-Fi, Telefon, E-posta, WhatsApp)
- ✅ Canlı ön izleme
- ✅ Renk özelleştirmesi
- ✅ Boyut ayarlama
- ✅ Çoklu format indirme (PNG, JPG, SVG)
- ✅ Mobil responsive
- ✅ Tamamen güvenli (istemci tarafı işleme)
- ✅ Hiçbir veri depolanmıyor

## 📋 Gereksinimler

- Node.js 18+
- npm veya yarn

## 🛠️ Kurulum

### 1. Projeyi Klonla

```bash
git clone <repository-url>
cd qr-studio
```

### 2. Bağımlılıkları Kur

```bash
npm install
```

### 3. Development Server'ı Çalıştır

```bash
npm run dev
```

Tarayıcını aç: `http://localhost:3000`

## 📦 Production Build

```bash
npm run build
npm run start
```

## 🌐 Vercel'de Deploy

1. GitHub'a Push Yap
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

2. Vercel.com → Sign in with GitHub
3. New Project → Repository seç
4. Deploy

**Hazır!** Siteniz `https://qr-studio.vercel.app` adresinde canlı olur.

## 💰 Para Kazanç

### Google AdSense

1. [AdSense.google.com](https://adsense.google.com) → Başvur
2. Sitenin URL'sini girin
3. 2-4 hafta onay bekle
4. `app/layout.tsx` içine AdSense code'unu ekle

**Kazanç Beklentisi:**
- 1000 impression = $1-5 (RPM)
- 10k UV/ay = $100-500/ay

## 📁 Dosya Yapısı

```
qr-studio/
├── app/
│   ├── layout.tsx              # Global layout
│   ├── page.tsx                # Ana sayfa
│   ├── globals.css             # Global styles
│   ├── components/
│   │   └── QRGenerator.tsx     # QR oluşturucu
│   ├── gizlilik/
│   │   └── page.tsx            # Gizlilik politikası
│   └── nasil-kullanilir/
│       └── page.tsx            # Kullanım kılavuzu
├── public/                      # Statik dosyalar
├── package.json
├── tsconfig.json
└── next.config.ts
```

## 🔧 Teknoloji Stack

- **Framework:** Next.js 16 + React 19
- **Language:** TypeScript 5
- **Styling:** Basit CSS (Tailwind yok - daha hafif)
- **QR Library:** qrcode v1.5
- **Hosting:** Vercel (Serverless)

## 🔒 Güvenlik

- ✅ HTTPS şifrelemesi
- ✅ Hiçbir veri sunucuda saklanmıyor
- ✅ Tümü istemci tarafında işleniyor
- ✅ XSS koruması (React built-in)
- ✅ CSRF koruması (Next.js built-in)

## 📊 Analytics & Monetization

### Google Analytics
- Otomatik kurulu (ID'yi değiştir: `app/layout.tsx`)
- Ziyaretçi analizi

### Google AdSense
- Hazır (AdSense onayından sonra aktif et)
- Reklam placement'ları ayarlanmış

## 🚀 Hızlı Başlangıç (5 Dakika)

```bash
# 1. Kurulum
npm install

# 2. Development
npm run dev
# http://localhost:3000 aç

# 3. Test Et
# URL seç → Link gir → QR kod oluştur → PNG indir

# 4. Production Build
npm run build
npm run start

# 5. Vercel'ye Deploy
git push origin main
```

## 🐛 Troubleshooting

### Build hatası
```bash
rm -rf .next node_modules
npm install
npm run build
```

### Port 3000 kullanımda
```bash
npm run dev -- -p 3001
```

## 📚 Kaynaklar

- [Next.js Docs](https://nextjs.org/docs)
- [QRCode.js](https://davidshimjs.github.io/qrcodejs/)
- [Vercel Deployment](https://vercel.com/docs)

## 📄 Lisans

MIT License - Özgürce kullan, değiştir ve dağıt!

## 🤝 Kontribüsyon

Katkılara açığız! Fork'la, değişiklik yap, PR gönder.

## 📞 İletişim

- **E-posta:** support@qrify.com
- **GitHub:** Issues
- **Twitter:** @QRifyApp

---

**Happy QR Coding!** 🎯
