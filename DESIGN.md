# figurine — site tasarım dili (DESIGN.md)

figurine'in dokümantasyon ve tanıtım sitesi için tasarım kuralları. Temel: swoth.dev'in sakin, kağıt tonlu, tipografi ağırlıklı minimalizmi. Üstüne: figurine'in kendi kimliği (lacivert + kırmızı + krem logo, el çizimi wordmark) ve en önemlisi **kütüphanenin kendi çizdiği figürler**. Sitede stok görsel, illüstrasyon ya da ekran görüntüsü yok; her figür sayfada `@figurine/react` ile canlı çizilir.

Kaynak: swoth.dev, 2026-12-06 tarihinde tarayıcıda ölçüldü (renkler CSS değişkenlerinden, ölçüler hesaplanmış stillerden, 1024 px genişlikte).

## 1. İlkeler

1. **Sessiz arayüz, canlı figür.** Arayüz nötr ve sıcak gri kalır; renk figürlerden gelir. Bir sayfada en canlı şey her zaman bir karakterdir.
2. **Tipografi düzeni kurar.** Kutu, gölge ve çizgi yerine boyut, ağırlık ve boşluk. Kenarlık yalnızca liste satırlarının altında, %9 opaklıkta.
3. **Kırmızı nadirdir.** Aksan rengi bir sayfada birkaç noktada görünür: aktif menü noktası, bağlantı, wordmark'taki i noktaları. Düğme dolgusu ya da büyük yüzey olmaz.
4. **El izi, ölçülü.** El yazısı yalnızca wordmark'ta ve figürlerin üzerindeki kısa açıklama notlarında. Gövde metni asla.
5. **Her şey veriden.** Örnek karakterler `presets` ve `generateCharacter(seed)` ile üretilir; görseller güncel kalır, kütüphane değiştikçe site de değişir.

## 2. Renk token'ları

swoth.dev'in yapısı (paper / surface / ink / copy / muted / faint / accent / line) korunur. Mürekkep logodaki laciverte çekilir, aksan logodaki kırmızıdır.

### Açık tema (varsayılan)

| Token | Değer | swoth.dev | Kullanım | Kontrast (paper / surface) |
|---|---|---|---|---|
| `--paper` | `#f7f5f0` | aynı | Sayfa zemini | – |
| `--surface` | `#eeece6` | aynı | Kart, kod bloğu, figür sahnesi | – |
| `--surface-hover` | `#e9e6df` | aynı | Kartın üzerine gelince | – |
| `--ink` | `#1f2330` | `#1d1d1b` | Başlıklar, ana metin | 14.4 / 13.3 |
| `--copy` | `#45464d` | `#45433f` | Alt başlık, paragraflar | 8.6 / 8.0 |
| `--muted` | `#68686f` | `#77746e` | Bölüm etiketleri, meta, çipler | 5.1 / 4.7 |
| `--faint` | `#a6a49e` | `#aaa69e` | Yalnızca dekoratif: numaralar, pasif menü | 2.3 (metin değil) |
| `--accent` | `#c8323f` | `#2450e6` (mavi) | Noktalar, işaretler, büyük metin | 4.8 / 4.5 |
| `--accent-ink` | `#b02a37` | – | Küçük bağlantı metni | 6.0 / 5.5 |
| `--brand-navy` | `#2b3446` | – | Logo kartı, figür sahnesi vurgusu | 11.5 / 10.6 |
| `--brand-cream` | `#f3ede1` | – | Logo içi, kart üzerindeki açık metin | – |
| `--line` | `#1f23301a` | `#1d1d1b17` | Liste satırı alt çizgisi | – |
| `--soft-line` | `#1f233012` | `#1d1d1b12` | Tablo içi ayraç | – |
| `--chip` | `#f7f5f0b8` | aynı | Kart içindeki etiket çipi | – |

swoth.dev'den iki kasıtlı fark var:
- Bölüm etiketleri swoth'ta `--faint` ile yazılıyor (2.3:1). Burada küçük metinler okunabilsin diye `--muted` kullanılıyor.
- `--muted` biraz koyulaştırıldı ki 11–13 px metin her iki zeminde de 4.5:1'i geçsin.

### Koyu tema (`:root[data-theme="dark"]`)

swoth.dev'in sıcak siyahı yerine logodaki laciverte yakın, çok koyu bir mavi.

| Token | Değer | Kontrast (paper / surface) |
|---|---|---|
| `--paper` | `#111319` | – |
| `--surface` | `#1a1d26` | – |
| `--surface-hover` | `#222633` | – |
| `--ink` | `#f2efe8` | 16.2 / 14.7 |
| `--copy` | `#c9c6bf` | 10.9 / 9.9 |
| `--muted` | `#a29f99` | 7.0 / 6.4 |
| `--faint` | `#6f6d6a` | 3.6 (dekoratif) |
| `--accent` / `--accent-ink` | `#ff6b77` | 6.7 / 6.1 |
| `--line` | `#ffffff17` | – |
| `--soft-line` | `#ffffff12` | – |
| `--chip` | `#111319b3` | – |

Koyu temada logo `mark-transparent-light.svg` / `logo-transparent-light.svg`; açık temada `*-transparent.svg`. Favicon her iki temada da `mark.svg` (lacivert kart).

### Figürlerin renkleri

Karakterler kendi paletleriyle çizilir; arayüz token'ları figürlerin üzerine uygulanmaz. Örnek ve galeri figürleri için önerilen palet logodan gelir: takım `#2b3446`, kırmızı `#a3202f` / `#c8323f`, krem `#f3ede1`, tenler `#dba977` ve `#eac09a`. Koyu temada figürlerin değişmesi gerekmez. Figür sahnesinin zemini `--surface` olduğu için iki temada da okunur; zemin gölgesi (`ground` katmanı) koyu temada da yumuşak kalır.

## 3. Tipografi

| Rol | Font | Boyut / satır | Ağırlık | Harf aralığı | Renk |
|---|---|---|---|---|---|
| Hero başlığı (h1) | Manrope Variable | 3.2rem (51.2 px) / 1.08 | 520 | −0.055em | `--ink` |
| Hero alt başlığı | Manrope Variable | 1.984rem (31.7 px) / 1.35 | 480 | −0.04em | `--copy` |
| Sayfa başlığı (docs h1) | Manrope Variable | 2.25rem / 1.15 | 560 | −0.045em | `--ink` |
| h2 | Manrope Variable | 1.45rem / 1.3 | 650 | −0.04em | `--ink` |
| h3 | Manrope Variable | 1.0625rem / 1.4 | 650 | −0.02em | `--ink` |
| Gövde | Manrope Variable | 1rem / 1.6 | 400 | normal | `--copy` |
| Menü, meta | Manrope Variable | 0.8125rem (13 px) / 1.6 | 400 | normal | `--faint`, aktifken `--ink` |
| Bölüm etiketi | Manrope Variable | 0.6875rem (11 px) / 1.6 | 650 | 0.17em, BÜYÜK HARF | `--muted` |
| Çip | Manrope Variable | 0.6875rem / 1.6 | 400 | normal | `--muted` |
| Kod | JetBrains Mono | 0.8125rem / 1.65 | 400 | normal | `--ink` |
| Açıklama notu | Gochi Hand | 1.05rem / 1.3 | 400 | normal | `--accent` |

- Manrope ve Gochi Hand swoth.dev'de de kullanılıyor; iki site kardeş görünür. Kod fontu swoth'ta yok; JetBrains Mono, Manrope'un yuvarlak, geniş harfleriyle uyumlu.
- Fontlar siteyle birlikte barındırılır (`@fontsource-variable/manrope`, `@fontsource/gochi-hand`, `@fontsource-variable/jetbrains-mono`). Dış CDN kullanılmaz.
- **Wordmark bir yazı tipi değildir.** "figurine" her zaman `assets/logo/` içindeki SVG'dir; metin olarak Gochi Hand ile yazılmaz.
- Rakam içeren tablolarda `font-variant-numeric: tabular-nums`.

## 4. Boşluk ve ızgara

- **Temel birim 4 px.** Kullanılan adımlar: 4, 8, 12, 14, 16, 20, 26, 28, 38, 56, 116, 124.
- **İçerik sütunu 714 px.** 1024 px genişlikte soldan 150 px (swoth.dev ile aynı). Tanıtım sayfasında sütun ortalanır.
- **Geniş blok 960 px.** Oyun alanı (playground) ve parça galerisi sütundan iki yana taşabilir. Metin her zaman 714 px içinde kalır.
- **Sol menü sütunu yaklaşık 118 px.** `position: sticky`, üstte logo; logo hero görünürken gizli, aşağı kaydırınca `opacity 0→1`, `translateY(-7px)→0` ile gelir.
- **Bölümler arası 116 px** (`padding-top`), sayfa sonu 124 px.
- **Kart iç boşluğu** `26px 28px 28px`.
- **Kırılma noktası** `width <= 600px`: sol menü kalkar, yerine yarı saydam üst başlık gelir (`--paper` %90 opak, `backdrop-filter: blur(12px)`); h1 2.4rem, alt başlık 1.5rem, bölümler arası 72 px.

## 5. Biçim

| Öğe | Değer |
|---|---|
| `--radius` (kart, figür sahnesi) | 22 px |
| `--radius-sm` (kod bloğu, girdi, küçük karo) | 14 px |
| Çip, hap düğme, tema düğmesi | tam yuvarlak |
| Kenarlık | Yok; yalnızca liste satırlarının altında 1 px `--line` |
| Gölge | Yok. Derinlik `--surface` ile `--paper` arasındaki ton farkından gelir. |

## 6. Hareket

- **Tek eğri:** `0.2s cubic-bezier(0.4, 0, 0.2, 1)`. Renk, zemin ve padding geçişleri.
- **Liste satırı:** üzerine gelince `padding-left` 0 → 8 px kayar, ok `↗` 2 px sağ üste gider.
- **Kart:** üzerine gelince `--surface` → `--surface-hover`. Büyüme ya da gölge yok.
- **Figür değişimi:** seed ya da spec değişince eski ve yeni SVG 200 ms çapraz geçiş yapar. Zıplama, dönme ya da yay animasyonu yok.
- `html { scroll-behavior: smooth; scroll-padding-top: 5rem }`.
- `prefers-reduced-motion: reduce` iken bütün geçişler 0.01 ms, kaydırma anlık, figür değişimi geçişsiz.

## 7. Bileşenler

### Sol menü (docs gezinmesi)
13 px metin, pasif `--faint`, aktif `--ink`. Aktif öğenin solunda 4 px'lik `--accent` nokta (swoth.dev'deki siyah noktanın kırmızısı). Gruplar bölüm etiketi stiliyle başlar: BAŞLANGIÇ, KAVRAMLAR, PARÇALAR, API, DIŞA AKTARMA. Altta sabit, 32 px yuvarlak tema düğmesi (`--surface` zemin).

### Hero (tanıtım sayfası)
- Üstte solda `logo-transparent.svg` (yükseklik 40 px), sağda hap düğme "GitHub ↗".
- h1: "Karakterleri veriden çiz." Altında alt başlık: "Kıyafetinden kravatına, katmanlı ve gölgeli 2D insan figürleri. Bir JSON nesnesi, bir React bileşeni."
- Altında **figür sahnesi**.

### Figür sahnesi
- `--surface` zemin, 22 px köşe, 400:580 oranında figür.
- Sol üstte numara (`01`, `--faint`, 11 px), sağ üstte yuvarlak ok düğmesi. Bu düzen swoth'taki öne çıkan proje kartıyla aynı.
- Altta çipler: o karakterin parçaları (`blazer`, `pencilSkirt`, `microphone`…).
- Hero'da sahne `newsAnchorFemale` ve `newsAnchorMale`'i yan yana gösterir. Bir "Rastgele" hap düğmesi `generateCharacter(seed)` ile yeni karakter çizer; seed çipte görünür (`seed 4127`).
- Figürün etrafında en fazla iki **açıklama notu**: Gochi Hand, `--accent`, el çizimi tek çizgi okla figürün bir parçasını gösterir ("kol iskelete bağlı", "gölge otomatik"). Notlar dekoratif, `aria-hidden`; aynı bilgi metinde de geçer.

### Liste satırı
API referansı, parça listesi ve sürüm notları için. Izgara `32px 1fr auto 18px`, en az 72 px yükseklik (swoth'ta 102 px; docs daha yoğun), alt çizgi `--line`:
- numara ya da küçük figür önizlemesi
- ad (h3) ve tek satırlık açıklama (`--muted`)
- meta (`slot: top`, `--muted`, 12 px)
- `↗`

### Kart
`--surface`, 22 px, iç boşluk `26/28/28`. Kavram açıklamaları ve "nereden başlamalı" bağlantıları için. İçinde başlık h2, metin `--copy`, altta çipler.

### Çip ve hap düğme
- **Çip:** `--chip` zemin, `4px 8px`, 11 px, `--muted`.
- **Hap düğme:** `--surface` zemin, `7px 12px`, 12 px, `--ink`; üzerine gelince `--surface-hover`. Birincil düğme rengi yok; en önemli eylem bile hap düğmedir.

### Kod bloğu
`--surface` zemin, 14 px köşe, `16px 18px` iç boşluk, JetBrains Mono 13 px. Söz dizimi renkleri tek tonlu: anahtar sözcük `--ink` 600, dize `--accent-ink`, yorum `--muted`, geri kalan `--copy`. Sağ üstte "Kopyala" hap düğmesi, yalnızca üzerine gelince görünür. Satır içi kod: `--surface`, `2px 6px`, 6 px köşe.

### Oyun alanı (playground)
960 px geniş blok, iki sütun. Solda spec düzenleyici (kod bloğu stili, düzenlenebilir), sağda canlı figür sahnesi. Altta çip satırları: vücut, saç, ruh hali, kıyafet; tıklanınca spec güncellenir. Geçersiz spec'te figür son geçerli halinde kalır. Düzenleyicinin altında `InvalidSpecError` yolu `--accent-ink` ile gösterilir (`outfit[0].color: "#12" geçerli bir renk değil`).

### Parça galerisi
4 sütunlu karo ızgarası (600 px altında 2 sütun). Her karo `--surface`, 14 px köşe, içinde o parçayı giymiş tek figür ve altında `slot/id` (`--muted`, 12 px). Karo bir spec örneğine bağlanır.

### Uyarı / not kutusu
Sol kenar çizgisi yok. `--surface` zemin, 14 px köşe, başta bölüm etiketi stiliyle "NOT" ya da "DİKKAT". Dikkat türünde etiket `--accent-ink`.

### Footer
İnce üst çizgi (`--line`), solda "© 2026 figurine", sağda "MIT · GitHub ↗". Altında, swoth.dev'deki dev SWOTH yazısının karşılığı olarak sayfa genişliğinde el çizimi wordmark. Rengi açık temada `#e4e0d8`, koyu temada `--surface-hover`; aşağıdan kırpılmış ve `aria-hidden`.

## 8. Sayfa yapısı

| Sayfa | İçerik |
|---|---|
| `/` tanıtım | Hero ve figür sahnesi → üç kavram kartı (veri, katman, gölge) → kurulum kod bloğu → parça galerisinden 8 karo → sprite sheet örneği → footer |
| `/docs/baslangic` | Kurulum, ilk karakter, `registerDefaultParts` |
| `/docs/spec` | `CharacterSpec` alanları: her alan için liste satırı ve canlı örnek |
| `/docs/katmanlar` | Katman sırası diyagramı (katmanları ayrık, kaydırılmış gösteren canlı figür) ve `pose.layerOrder` |
| `/docs/parca-yazmak` | `PartDef`, `ctx.id`, gölge düğümleri, el eşyaları |
| `/docs/vucut-tipleri` | Baş birimi, ölçü tablosu, `registerBodyType` |
| `/docs/disa-aktarma` | `toSvgString`, sprite sheet, PNG |
| `/parcalar` | Tam parça galerisi |
| `/oyun-alani` | Playground |

## 9. Ses ve metin

- Türkçe, README ile aynı ton: kısa, düz, teknik. Sitede ünlem ve abartı yok.
- Başlıklar fiille ve kısa: "Karakterleri veriden çiz", "Parça yaz", "Dışa aktar".
- Kod tanımlayıcıları çevrilmez: `CharacterSpec`, `slot`, `upright`.
- Bağlantı metni gideceği yeri söyler; "buraya tıklayın" yok.

## 10. Erişilebilirlik

- Her figür `<Character title="…">` ile `role="img"` ve açıklayıcı ad alır ("Kırmızı blazerli, mikrofon tutan haber sunucusu"). Galeri karolarında ad `slot/id`'den üretilir.
- Odak halkası: 2 px `--accent`, 2 px boşluk (`outline-offset: 2px`). Hiçbir yerde kaldırılmaz.
- Tema seçimi `prefers-color-scheme`'den başlar ve `localStorage`'da saklanır. Tema düğmesinin adı "Koyu temaya geç" / "Açık temaya geç".
- Küçük metinler en az 4.5:1 kontrastta; `--faint` yalnızca dekoratif öğelerde.

## 11. Uygulama notları (site aşaması için)

- **Konum:** monorepo içinde `site/` paketi. Workspace'teki `@figurine/*` paketlerini doğrudan kullanır; kütüphane değişince site de değişir.
- **Teknoloji önerisi:** Astro (statik çıktı, MDX docs) ve figürler için React adaları. swoth.dev de Astro ve Tailwind kullanıyor. Token'lar `site/src/styles/tokens.css` içinde CSS değişkeni olarak durur; Tailwind kullanılırsa tema bu değişkenlere bağlanır.
- **SSR:** figürler sunucuda `toSvgString` ile önceden çizilir, sayfa JavaScript'siz de figür gösterir. Etkileşim (rastgele, playground) yalnızca o adalarda yüklenir.
- **Logo dosyaları** `assets/logo/` kaynaklıdır; site bunları kopyalar, yeniden çizmez. Renk değişikliği `scripts/build-logo.py` üzerinden yapılır.
- **Token tek kaynak:** bu dosyadaki tablolar `tokens.css` ile aynı tutulur; bir değer değişirse ikisi birlikte değişir.
