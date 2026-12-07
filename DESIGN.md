# figurine — site tasarım dili (DESIGN.md)

figurine'in dokümantasyon ve tanıtım sitesi için tasarım kuralları.

swoth.dev'den **esinlenir, onu kopyalamaz.** Oradan alınan ruh:
- sakinlik,
- bol boşluk,
- tipografinin düzeni kurması,
- tek bir yumuşak geçiş eğrisi.

Geri kalan her şey figurine'in kendisinden gelir:
- logodaki lacivert, kırmızı ve krem,
- el çizimi wordmark,
- baş birimi (head unit) ızgarası,
- ve **kütüphanenin kendi çizdiği figürler**.

Sitede stok görsel, illüstrasyon ya da ekran görüntüsü yok; her figür sayfada `@figurine/react` ile canlı çizilir.

## 1. swoth.dev ile fark

| | swoth.dev | figurine |
|---|---|---|
| Düzen | Sola yaslı sütun, solda yapışkan menü | Ortalanmış 1120 px kap, üstte yapışkan menü |
| Hero | Sola yaslı metin | Ortalanmış metin, altında yedi kişilik figür dizisi |
| İçerik ritmi | Tek sütun, alt alta liste | Bento ızgaraları (`XXY / ZZY`), karolar |
| Zemin | Kâğıt `#f7f5f0` | Krem beyazı `#fbf9f4`, yüzeyler logo kremi `#f3ede1` |
| Kartlar | Hepsi aynı gri yüzey | Her kartın kendi pastel tonu: gök, lavanta, gül, tereyağı, adaçayı, şeftali |
| Başlık fontu | Manrope | Capriola (diğer setler: Gluten, Special Gothic Expanded One, Bebas Neue, Bricolage Grotesque, Fraunces) |
| Gövde fontu | Manrope | Manrope |
| El yazısı | Gochi Hand, proje adlarında | Caveat, yalnızca figür üzerindeki notlarda |
| Aksan | Mavi `#2450e6` | Logo kırmızısı `#c8323f` |
| İmza öğe | Dev "SWOTH" yazısı | Baş birimi ızgarası (7 baş) ve el çizimi wordmark |

## 2. İlkeler

1. **Figür sahnenin yıldızıdır.** Arayüz sakin kalır; renk ve hareket figürlerden gelir.
2. **Her özellik kendini gösterir.** Bento karolarında açıklama kısa, gösterim canlı: özelliği anlatan bir figür ya da etkileşim.
3. **Çizim masası hissi.** Figür sahnelerinde ince baş birimi ızgarası ve ölçü çizgileri. Kütüphanenin oranlarla çalıştığını görsel olarak söyler.
4. **Kırmızı nadirdir.** Aksan rengi kullanılan yerler:
   - aktif menü,
   - bağlantılar,
   - not yazıları,
   - wordmark'taki i noktaları,
   - tek bir vurgu karosu.
5. **Her şey veriden.** Örnekler `presets` ve `generateCharacter(seed)` ile üretilir; kütüphane değiştikçe site de değişir.

## 3. Renk token'ları

Site yalnızca açık temadır; koyu tema yok.

| Token | Değer | Kullanım | Kontrast |
|---|---|---|---|
| `--bg` | `#fbf9f4` | Sayfa zemini | – |
| `--cream` | `#f3ede1` | Varsayılan karo ve sahne yüzeyi (logo kremi) | – |
| `--cream-2` | `#ece4d4` | Krem karonun üzerine gelince, ızgara çizgileri | – |
| `--navy` | `#2b3446` | Birincil düğme | – |
| `--navy-ink` | `#f3ede1` | Lacivert üzerindeki metin | 10.7 |
| `--ink` | `#1b2130` | Başlıklar | 15.3 (bg) / 13.8 (cream) |
| `--copy` | `#474b57` | Gövde metni | 8.3 / 7.5 |
| `--muted` | `#666a75` | Meta, etiket, çip | 5.1 / 4.6 |
| `--accent` | `#c8323f` | Noktalar, notlar, büyük metin | 5.0 (bg) |
| `--accent-ink` | `#a92a36` | Krem üzerindeki küçük bağlantı ve uyarı metni | 5.9 (cream) |
| `--line` | `#1b213014` | Ayraç çizgileri | – |
| `--grid` | `#1b21300f` | Sahnedeki baş birimi ızgarası | – |

### Pastel karo tonları

Bento ve galeri karoları bu tonları paylaşır. Hepsinin üzerinde metin `--ink` / `--copy`'dir (en az 7:1).

| Token | Değer |
|---|---|
| `--sky` | `#e4edf6` |
| `--lavender` | `#ece6f5` |
| `--rose` | `#f7e4e2` |
| `--butter` | `#f8efd2` |
| `--sage` | `#e4eee1` |
| `--peach` | `#fbe7da` |
| `--on-pastel` | `#ffffffb3`: pastel karo içindeki kod, adım ve iç sahne yüzeyi |

Logo dosyaları: sitede `*-transparent.svg`, favicon `mark.svg`.

Sitede wordmark, metin rengini izleyen satır içi SVG olarak kullanılır.

### Figürlerin renkleri

Karakterler kendi paletleriyle çizilir; arayüz token'ları figürlere uygulanmaz. Pastel karolardaki figürler, zemin gölgesi görünsün diye `--on-pastel` bir iç sahnede durur.

## 4. Tipografi

Altı font seti vardır. Etkin set `site/src/layouts/Base.astro` içindeki `<html data-fonts>` ile seçilir (şu an `capriola`; `gluten`, `expanded`, `poster`, `classic` ya da özniteliği kaldırınca `editorial`); setler `site/src/styles/tokens.css` içinde tanımlıdır. Kullanılmayan setin dosyaları indirilmez.

| Rol | `capriola` (etkin) | `gluten` | `expanded` | `poster` | `editorial` | `classic` |
|---|---|---|---|---|---|---|
| Başlık (`--font-display`) | Capriola, 400, −0.03em; boyutlar ×0.94, hero satır aralığı 1.14 | Gluten, 640, −0.01em; italik gerçek eğim ekseniyle (`slnt`), hero satır aralığı 1.02 | Special Gothic Expanded One, 400, −0.02em; boyutlar ×0.8, hero satır aralığı 1.04 | Bebas Neue, 400, +0.01em, büyük harf; boyutlar ×1.22, hero satır aralığı 0.92 | Fraunces, 560, −0.025em, `SOFT 60` | Bricolage Grotesque, 680, −0.035em |
| Gövde (`--font-sans`) | Manrope | Manrope | Manrope | Manrope | Onest | Figtree |
| Not (`--font-hand`) | Caveat 700, 1.3rem | Caveat 700, 1.3rem | Caveat 700, 1.3rem | Caveat 700, 1.3rem | Kalam 700, 1.15rem | Caveat 700, 1.3rem |
| Kod (`--font-mono`) | JetBrains Mono | JetBrains Mono | JetBrains Mono | JetBrains Mono | Geist Mono | JetBrains Mono |

Bir set başlık boyutunu `--display-scale` ve hero satır aralığını `--display-leading` ile ayarlayabilir; aşağıdaki boyutlar bu çarpandan öncedir.

| Rol | Boyut / satır |
|---|---|
| Hero başlığı | clamp(2.8rem, 7vw, 5.4rem) / 1 |
| Bölüm başlığı (h2) | clamp(1.9rem, 3.4vw, 2.6rem) / 1.1 |
| Karo başlığı (h3) | 1.35rem / 1.2 |
| Hero alt metni | 1.2rem / 1.6, ağırlık 420 |
| Gövde | 1rem / 1.65 |
| Menü | 0.9375rem, 500 |
| Bölüm üst etiketi | 0.8125rem, 600, 0.04em, `--accent` ve başında `●` |
| Çip | 0.75rem, 500 |
| Kod | 0.8125rem / 1.65 |

- Bölüm etiketleri swoth'taki BÜYÜK HARF etiketlerin yerine kırmızı noktalı, normal harfli kısa bir satırdır ("● Features").
- Wordmark bir yazı tipi değildir; her zaman `assets/logo/` içindeki SVG'dir.

## 5. Düzen

- **Kap:** `max-width: 1120px`, ortalanmış, yanlarda `clamp(20px, 4vw, 40px)` boşluk.
- **Üst menü:**
  - Yapışkan, 68 px yükseklik.
  - Sayfanın en üstünde zemin yok. Kayınca 0.35 s içinde bulanık bir zemin belirir: `backdrop-filter: blur(14px)`, `--bg` rengi aşağı doğru şeffaflaşır ve maske ile 28 px kadar menünün altına taşarak söner. Alt çizgi yok.
  - Solda alt marka düzeni: swoth logosu (22 px, swoth.dev'e bağlı, %85 opak), ince açık bir `/`, ardından el çizimi figurine wordmark'ı (34 px); ortada bağlantılar (Features, Install, Parts), sağda lacivert "Get started" düğmesi.
- **Hero:** Ortalanmış metin, altında figür dizisi.
  - Arkasında ışıma yok, düz `--bg`.
  - İki satırlık başlık, ortalı: "Draw people" / [yüz hapı] "from data." Başlık diğer başlıklardan kalındır (700; tek ağırlıklı fontlarda tarayıcı kalınlaştırır). İlk satır koyu lacivertten (`#141a28`) tabana doğru hafifçe açılan (`#3a4566`) bir gradyan; ikinci satır düz (italik değil), ana rengin açık tonu: `#4d5878`'den `#7f8aa8`'e açılan yatay bir gradyan. Yüz hapı, alttaki dizinin üç kişisinin yüzlerini pastel daireler içinde üst üste gösteren beyaz, yükseltilmiş bir haptır; yüzler yaylanarak belirir.
  - Altında ortalı açıklama, birincil düğme ve kopyalanan kurulum komutu (`$ bun add …` · "copy"), kesikli çizginin altında üç sayı (parça, paket, çekirdek bağımlılığı). Rozet yok.
  - Ardından tam kap genişliğinde, krem zeminli figür dizisi (`HeroLineup`):
    - Yedi kişi, `lineup(seed)` ile tüm gardıroptan rastgele giydirilir (`site/src/lib/lineup.ts`). Kadın ve erkek sırayla dizilir; takım ceketi hep kumaş pantolon ve klasik ayakkabıyla gelir.
    - Ortadaki en büyük, kenarlara doğru küçülür (ölçek 1 → 0.84); komşular hafifçe üst üste biner, her birinin altında yumuşak bir zemin gölgesi var.
    - Bir kişiye tıklayınca 10 px yükselir ve göğüs hizasında beyaz bir kart açılır: parçalar `slot` · renk noktası · `id`. Dışarı tıklamak kartı kapatır.
    - Düğme yok: her ziyarette sayfa yüklenince yeni bir seed seçilir (`lineup-seed.ts`), başlıktaki yüzler ve dizi aynı kişileri gösterir. Sunucu seed 7 ile çizer, o çizim seed değişene kadar gizli kalır; figürler 45 ms arayla aşağıdan yaylanarak gelir. Üstte el yazısıyla "click anyone".
    - Zemin kutu değil: ortada `--cream`, kenarlara doğru her yönde sayfaya karışan dairesel bir gradyan. Zemin çizgisi de iki yanda söner; dizinin alt 96 px'i maskeyle sayfaya karışır, kesik bir alt kenar yoktur.
    - Tablette beş, telefonda üç kişi; telefonda kart dizinin üstünde ortalanır.
- **Bölümler arası:** `clamp(88px, 12vw, 140px)`.
- **Bölüm başlığı:** Ortalanmış etiket ve h2, h2'nin altında en fazla 52ch genişlikte açıklama.

### Bento ızgarası

3 sütun, `gap: 16px`, satır yüksekliği `minmax(300px, auto)`:

```
Blok A        Blok B (aynalı)
X X Y         Y X X
Z Z Y         Y Z Z
```

- `X` ve `Z`: 2 sütun geniş, 1 satır.
- `Y`: 1 sütun, 2 satır boyunca uzun karo.
- Blok A:
  - `X` Karakter bir veri nesnesi: kod ve figür yan yana.
  - `Y` Katman katman giydirme: dikey üç adım.
  - `Z` Gölgeler otomatik: aç/kapa düğmesi.
- Blok B:
  - `Y` Rastgele NPC: seed ızgarası.
  - `X` İskelet ve pozlar: aynı figür birkaç kol açısında.
  - `Z` Oyun motoruna hazır: sprite sheet şeridi.
- Karo tonları pastel paletten gelir; aynı blokta bir ton tekrar etmez (bkz. §8 Bento karosu).
- 860 px altında 2 sütun: `Y` tek sütun ve 1 satır olur, `X` ve `Z` 2 sütun kalır. 600 px altında tek sütun.

## 6. Biçim

| Öğe | Değer |
|---|---|
| `--radius-lg` (bento karo, sahne) | 28 px |
| `--radius` (kod bloğu, galeri karosu) | 18 px |
| `--radius-sm` (satır içi kod) | 8 px |
| Düğme, çip | tam yuvarlak |
| Gölge | Yok. Derinliği karo tonları verir. |
| Kenarlık | Yalnızca menü altı ve ayraçlar, 1 px `--line` |

## 7. Hareket

- **Tek eğri:** `cubic-bezier(0.4, 0, 0.2, 1)`, süre 0.2 s (etkileşim) ve 0.35 s (figür değişimi).
- **Karo:** Üzerine gelince zemin bir ton değişir (`--cream` → `--cream-2`); büyüme yok.
- **Figür değişimi:** Seed ya da gölge değişince 0.35 s çapraz geçiş. Yalnızca değişimde oynar, ilk yüklemede oynamaz.
- **Menü:** Kaydırınca alt çizgi ve bulanıklık belirir.
- `prefers-reduced-motion: reduce` iken bütün geçişler kapalı.

## 8. Bileşenler

### Figür dizisi (hero)
- Ortadan dışa sönen `--cream` dairesel gradyan, ayakların altında iki yanda sönen kesikli bir zemin çizgisi. Ayrıntılar Hero maddesinde.
- Figürler düğmedir (`aria-pressed`); kart `role="note"`. Hareket `prefers-reduced-motion` ile kapanır.

### Kaydırma çubuğu
- İnce (12 px alan, 4 px kenar boşluklu), şeffaf ray, yuvarlak `#1b213030` tutamak; üzerine gelince koyulaşır, sürüklerken `--accent`. Firefox'ta `scrollbar-width: thin`.

### Bento karosu
- 28 px köşe, iç boşluk 28 px.
- Üstte h3 ve tek cümlelik açıklama, altta gösterim alanı.
- Her karo bir pastel ton alır; aynı blokta iki karo aynı tonu almaz. Blok A: sky, lavender, rose. Blok B: butter, sage, peach.
- Karo içindeki kod, adım ve iç sahneler `--on-pastel` yüzeyindedir. Üzerine gelince ton %5 koyulaşır.
- Yükseltilmiştir: yalnızca altta, kendi tonunun %22 `--ink` ile koyulaşmış hali olan 4 px kenar; diğer kenarlarda çizgi yok. Aynı kenar "Not using React?" kartlarında, parça karolarında ve footer'daki kapanış bandında da vardır.

### Düğmeler
- Hepsi yükseltilmiş tuş görünümündedir: yalnızca altta, zemin renginin koyusu 4 px kenar (`--fill` üzerinden `color-mix`); diğer kenarlarda çizgi yok. Üzerine gelince 1 px yükselir, basınca 1 px iner.
- **Birincil:** `--navy` zemin, `--navy-ink` metin, `11px 20px 9px`, tam yuvarlak.
- **İkincil:** `--cream` zemin, `--ink` metin.
- **Hayalet:** Zemin ve kenar yok, `--copy` metin, üzerine gelince `--cream`.

### Kod ve inline code
Kod blokları ve inline `code` aynı "yükseltilmiş tuş" görünümündedir: beyaz zemin, 1 px `#1b21301c` kenar, altta 3 px daha koyu kenar. Kod bloğu 18 px köşe, `16px 18px`, 13 px; inline code 8 px köşe, `1px 7px`. Söz dizimi renkleri:
- anahtar sözcük `--ink` 600,
- dize `--accent-ink`,
- yorum `--muted`,
- geri kalan `--copy`.

Sağ üstte, üzerine gelince görünen "Kopyala".

### Kurulum bölümü
- Üç numaralı adım alt alta: solda numara balonu (beyaz, yükseltilmiş), başlık ve tek cümle; sağda kod. Balonları kesikli dikey bir çizgi bağlar.
  1. **Paketleri ekle:** paket yöneticisi sekmeleri (bun varsayılan, npm, pnpm, yarn) ve tek satırlık komut.
  2. **Register the parts:** `registerDefaultParts()`, paket yöneticisi sekmeleri gibi React / Next.js sekmeleriyle. React: giriş dosyasında ilk render'dan önce. Next.js: `Character`'ı yeniden dışa veren bir `lib/figurine.ts` içinde; server component, sunucu render'ı ve tarayıcı ayrı kayıt tuttuğu için figür çizen her dosya `Character`'ı oradan alır.
  3. **Figürü çiz:** `<Character>` kodu ve yanında `--lavender` zeminli "çıktı" kartında kodun çizdiği figür.
- Altında iki pastel kart: "React kullanmıyor musun?" (`toSvgString`, sky) ve "Oyun motoruna aktar" (`spriteSheetSvg`, `rasterize`, peach).
- 860 px altında adımlar tek sütun olur, çizgi gizlenir.

### Parça galerisi
- Karolar tüm figürü değil, yalnızca parçanın oturduğu bölgeyi gösterir: SVG'nin `viewBox`'ı parçanın yerine kırpılır (saç → baş, sakal/gözlük/küpe → yüz, üst giyim → gövde, alt giyim → bacaklar, ayakkabı → ayaklar, eşyalar → el). Katalog `site/src/lib/parts-catalog.ts`'de; her parça için sade bir vitrin figürü ve kırpma kutusu tanımlar.
- Kapalı halde elle seçilmiş 8 öne çıkan karo (her türden biri), doğrudan sayfa zemininde; kart içinde kart yok. Bu karolar tam ekran görünümün dışında durur, açılıp kapanırken yerinden oynamaz. 4 sütun (860 px altında 3, 600 px altında 2).
- Karo tek yüzeydir: pastel ton (sky, peach, sage, lavender, butter, rose), 28 px köşe. Ton sıradan değil parçanın kimliğinin özetinden seçilir, böylece hangi sütun sayısında olursa olsun tonlar alt alta dizilmez; önceki iki karoyla aynı ton gelirse bir sonrakine geçilir. Üstte kırpılmış figür, altında ince bir ayırıcıyla İngilizce ad (600) ve düz `slot/id` (mono, `--muted`). Yeni parçalarda sağ üstte kırmızı "new" hapı.
- Figüre ince bir mürekkep kontürü (`drop-shadow` 0.6 px) verilir; beyaz gömlek ve bluz açık zeminlerde kaybolmaz. Kontür kırpma kenarında çizgi bırakmasın diye SVG `overflow: hidden` bir kutudadır.
- Karoların altında yükseltilmiş (keycap) "Tüm parçaları göster · N" düğmesi.
- **Tam ekran görünüm:** düğme başka sayfa açmaz; aynı alan `position: fixed` olup ekranı kaplar.
  - Açılış: düğme kendisi büyür. Sayfa bulanıklaşıp kararırken (`--ink` %42) düğmenin tam üstünde aynı hap şeklinde bir yüzey şeffaftan beyaza dolar, hafifçe şişer, sonra `clip-path: inset(...)` ile köşeleri düzleşerek tam ekrana açılır (760 ms). Üst çubuk yukarıdan iner; başlıklar ve karolar 34 ms arayla (en fazla 14 adım) bulanıktan netleşerek aşağıdan yükselir.
  - Kapanış: içerik söner, panel düğmenin hap şekline geri küçülür ve şeffaflaşarak düğmeyi açığa çıkarır; perde aynı anda kalkar.
  - Hap kutusu panelin kendi ölçüsüne göre hesaplanır; sayfa `scrollbar-gutter: stable` kullanır, kaydırma kilitlenince sayfa yana kaymaz.
  - `prefers-reduced-motion`'da animasyon yoktur.
  - Üstte bulanık zeminli çubuk: "N parça · K kategori", kategori hapları (panel içinde ilgili başlığa kayar), kapat düğmesi.
  - Altında kategoriler başlık + sayı ile alt alta; ızgara `auto-fill, minmax(176px, 1fr)`, mobilde 2 sütun.
  - Açıkken sayfa kaydırması kilitlenir, odak kapat düğmesine gider; Escape ya da kapat düğmesi kapatır ve odağı açma düğmesine geri verir.

### Footer
Kart yok; üç katman, yukarıdan aşağı. swoth logosu footer'da yer almaz (yalnızca menüde).
- **Kapanış bandı:** `--cream` zemin, 28 px köşe. Solda "Give your app a cast." başlığı ve tek cümle, sağda tıklayınca kopyalanan kurulum komutu (hero'daki `$ … · copy` hapının aynısı). Mobilde alt alta.
- **Bağlantılar:** kartsız iki sütun. "Site" (Features, Install, Parts, "Back to top ↑") ve "Packages": dört paket iki sütunda, her biri mono ad ve altında ne yaptığını söyleyen kısa bir satır.
- **Kapanış sahnesi:** tam kap genişliğinde, %7 opak dev figurine wordmark'ı; önünde, zemin çizgisinin üstünde 7 kişilik gündelik bir kalabalık (96 px'e kadar, mobilde 5 kişi). Hero gibi her ziyarette değişir: aynı ziyaret seed'inden ama dizinin başka bir yerinden (`lineup(seed * 7 + 3)`), yani hero'dakilerden farklı kişilerdir; görününce sırayla yaylanarak gelir (`FooterCrowd`, `client:visible`). Dekoratiftir, `aria-hidden`.
- **Alt satır:** kesikli çizginin altında solda "© 2026 figurine", sağda "MIT license · Light from the top left".

## 9. Sayfa yapısı

| Sayfa | İçerik |
|---|---|
| `/` tanıtım | Hero ve figür dizisi → Features `#features` (Blok A, Blok B) → Install `#install` → Parts `#parts` (8 karo + tam ekran tüm parçalar) → footer |
| `/docs/*` | Başlangıç, Spec, Katmanlar, Parça yazmak, Vücut tipleri, Dışa aktarma |

## 10. Ses ve metin

- Site tek dilli ve İngilizce (`<html lang="en">`), README ile aynı ton: kısa, düz, teknik. Ünlem ve abartı yok. Bölüm id'leri de İngilizce.
- Başlıklar kısa ve fiille: "Draw people from data.", "Your first character in three steps."
- Kod tanımlayıcıları çevrilmez.

## 11. Erişilebilirlik

- Her figür `<Character title="…">` ile `role="img"` ve açıklayıcı ad alır.
- Odak halkası: 2 px `--accent`, `outline-offset: 2px`. Hiçbir yerde kaldırılmaz.
- Küçük metinler en az 4.5:1 kontrastta.

## 12. Uygulama notları

- **Konum:** `site/` workspace paketi; `@figurine/*` kaynaklarını doğrudan kullanır.
- **Runtime ve paket yöneticisi:** Bun (`bun install`, `bun run site:dev`).
- **Teknoloji:** Astro (statik çıktı) ve figürler için React adaları. Figürler sunucuda SVG olarak üretilir; sayfa JavaScript'siz de figür gösterir.
- **Token'lar:** `site/src/styles/tokens.css` bu dosyadaki tablolarla aynı tutulur.
