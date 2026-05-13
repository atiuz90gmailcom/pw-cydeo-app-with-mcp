# Kullanım kılavuzu (Türkçe) — Gherkin, agent’lar ve Playwright MCP

English version: [USERGUIDE.en.md](USERGUIDE.en.md)

## Bu proje ne sunuyor?

- **Gherkin** senaryoları: `src/features/**/*.feature`
- **Cucumber** + **TypeScript** adım tanımları: `src/step_definitions/`
- **Sayfa nesneleri**: `src/pages/` (mümkünse `getByRole` / `getByLabel`)
- **Resmi E2E koşusu**: `npm run build` ardından `npm run test:e2e` (`package.json`)
- **Playwright MCP**: Cursor içinde canlı keşif ve hata ayıklama; Cucumber’ın yerini almaz

Yapay zekâ orkestrasyonu: [`.cursor/AGENTS.md`](.cursor/AGENTS.md). İsteğe bağlı skill: [`.cursor/skills/gherkin-bdd-automation/SKILL.md`](.cursor/skills/gherkin-bdd-automation/SKILL.md).

## Başlamadan önce

1. Bağımlılıklar: `npm install`
2. Gerekirse tarayıcılar: `npx playwright install`
3. Gizli bilgileri repoya koyma; `.env` ile yapılandır (URL, kullanıcı bilgisi vb.).
4. Cursor’da **Playwright MCP** sunucusunun açık ve hatasız olduğundan emin ol. Bu repoda genelde `.cursor/mcp.json` içinde `npx` + `@playwright/mcp` kullanılır.

## Günlük akış (sen veya agent)

1. `src/features/<alan>.feature` dosyasını yaz veya güncelle
2. Adımlar ve sayfaları UI ile uyumlu olacak şekilde düzenle
3. `npm run build`, sonra `npm run test:e2e` (sadece duman testi için `npm run test:e2e:smoke`)

## Slash komutları (Cursor)

| Komut | Ne zaman |
|--------|----------|
| `/automate-gherkin-feature` | Tam döngü: gerekirse MCP ile gezin → adımlar/sayfalar → test → kırmızıyı düzelt |
| `/e2e-run-and-fix` | Öncelikle `build` + `test:e2e`; DOM belirsizse MCP |

Komut tanımları: [`.cursor/commands/`](.cursor/commands/).

## Agent ve MCP birlikte nasıl çalışır?

- **Cucumber + Playwright (terminal)** = yeşil/kırmızı ve CI tarzı koşunun **asıl kaynağı**.
- **Playwright MCP** = Cursor’daki tarayıcı; erişilebilir isimleri, yönlendirmeleri (ör. IdP) ve kırılgan adımları **gözlemlemek** için.

Agent, MCP’ten gördüklerini `src/pages` ve `src/step_definitions` içine **kod olarak** aktarır. MCP `.feature` dosyasını kendi başına yazmaz; senaryo metni dosya düzenlemesiyle gelir.

## Agent için kopyala-yapıştır örnekleri

`BÜYÜK_HARF` yer tutucularını kendi değerlerinle değiştir. Cursor sohbetine yapıştırabilir veya `/automate-gherkin-feature` ile birlikte kullanabilirsin.

### A. Tek bir `.feature` dosyası (otomasyonu tamamla veya yaz)

```text
Bu repo için Gherkin otomasyon lideri gibi davran (.cursor/AGENTS.md).

Hedef dosya: src/features/MY_FEATURE.feature

1. Özelliği oku ve tüm adımları listele (Given/When/Then/And).
2. src/step_definitions içinde grep ile mevcut bağlamaları bul; mümkünse aynı cümleleri yeniden kullan.
3. UI veya giriş akışı belirsizse Playwright MCP ile gezin + snapshot al, sonra page object ve adımları güncelle.
4. npm run build ve npm run test:e2e yeşil olana kadar çalıştır. Değişen dosyaları ve gerekli .env değişkenlerini özetle (gizli bilgi yazma).
```

### B. Henüz feature yokken URL + “şunu doğrula”

```text
Gherkin otomasyon lideri gibi davran (.cursor/AGENTS.md).

Amaç: TEK_CÜMLELİK_AMAÇ (ör. "giriş yapıp gösterge paneline düş")
Başlangıç URL: https://ORNEK.COM/yol

1. Playwright MCP ile akışı gez; snapshot’tan başlık/düğme adlarını not al.
2. src/features/ALAN.feature içinde net Feature/Scenario yaz; mümkünse mevcut adım cümleleriyle hizala (önce grep).
3. Eksik step tanımlarını ve sayfa nesnelerini yaz (getByRole/getByLabel).
4. npm run build ve npm run test:e2e yeşil olana kadar çalıştır. Gerekli .env anahtarlarını belirt; sırları repoya koyma.
```

### C. Kırmızı build — log ile düzelt (MCP isteğe bağlı)

```text
npm run build ve npm run test:e2e çalıştır. Hata varsa:
1. Kırmızı adımı ve stack trace’i oku.
2. src/step_definitions veya src/pages içinde en küçük düzeltmeyi yap.
3. DOM veya yönlendirme anlaşılmıyorsa Playwright MCP ile aynı akışı tekrarla (gezin + snapshot), patchle ve yeşil olana kadar yeniden çalıştır.
```

### D. Sadece duman (`@smoke`)

```text
npm run build ve npm run test:e2e:smoke çalıştır. Hataları minimal diff ile düzelt; log tek başına yetmiyorsa MCP kullan.
```

## Hızlı başvuru

| Konu | Yer |
|--------|----------|
| Agent rolleri ve MCP döngüsü | `.cursor/AGENTS.md` |
| Slash komutları | `.cursor/commands/` |
| Cucumber yolları ve Allure | `cucumber.js` |
| NPM script’leri | `package.json` |
| MCP sunucu yapılandırması | `.cursor/mcp.json` |
