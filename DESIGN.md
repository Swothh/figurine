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
| Hero | Sola yaslı metin | Ortalanmış metin, altında geniş figür sahnesi |
| İçerik ritmi | Tek sütun, alt alta liste | Bento ızgaraları (`XXY / ZZY`), karolar |
| Zemin | Kâğıt `#f7f5f0` | Krem beyazı `#fbf9f4`, yüzeyler logo kremi `#f3ede1` |
| Kartlar | Hepsi aynı gri yüzey | Her kartın kendi tonu: krem, lacivert, açık kırmızı |
| Başlık fontu | Manrope | Bricolage Grotesque |
| Gövde fontu | Manrope | Figtree |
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

### Açık tema (varsayılan)

| Token | Değer | Kullanım | Kontrast |
|---|---|---|---|
| `--bg` | `#fbf9f4` | Sayfa zemini | – |
| `--cream` | `#f3ede1` | Varsayılan karo ve sahne yüzeyi (logo kremi) | – |
| `--cream-2` | `#ece4d4` | Krem karonun üzerine gelince, ızgara çizgileri | – |
| `--navy` | `#2b3446` | Vurgu karosu, birincil düğme, logo kartı | – |
| `--navy-ink` | `#f3ede1` | Lacivert üzerindeki metin | 10.7 |
| `--navy-soft` | `#c4c2c0` | Lacivert üzerindeki ikincil metin | 7.0 |
| `--rose` | `#f6e3e1` | Açık kırmızı karo | – |
| `--ink` | `#1b2130` | Başlıklar | 15.3 (bg) / 13.8 (cream) |
| `--copy` | `#474b57` | Gövde metni | 8.3 / 7.5 |
| `--muted` | `#666a75` | Meta, etiket, çip | 5.1 / 4.6 |
| `--accent` | `#c8323f` | Noktalar, notlar, büyük metin | 5.0 (bg) |
| `--accent-ink` | `#a92a36` | Krem üzerindeki küçük bağlantı ve uyarı metni | 5.9 (cream) |
| `--line` | `#1b213014` | Ayraç çizgileri | – |
| `--grid` | `#1b21300f` | Sahnedeki baş birimi ızgarası | – |

### Koyu tema (`:root[data-theme="dark"]`)

| Token | Değer | Kontrast |
|---|---|---|
| `--bg` | `#0f131c` | – |
| `--cream` | `#171c28` (karo yüzeyi) | – |
| `--cream-2` | `#1f2635` | – |
| `--navy` | `#243049` | – |
| `--navy-ink` | `#f3ede1` | 11.3 |
| `--rose` | `#2a1c24` | – |
| `--ink` | `#f1ede4` | 15.9 |
| `--copy` | `#c3c1bb` | 10.3 |
| `--muted` | `#9a9a9f` | 6.1 (karo üzerinde) |
| `--accent` / `--accent-ink` | `#ff6b77` | 6.2 (karo üzerinde) |
| `--line` | `#ffffff14` | – |
| `--grid` | `#ffffff0d` | – |

Logo dosyaları:
- açık tema: `*-transparent.svg`
- koyu tema: `*-transparent-light.svg`
- favicon: her iki temada `mark.svg`

Sitede wordmark ve işaret, metin rengini izleyen satır içi SVG olarak kullanılır.

### Figürlerin renkleri

Karakterler kendi paletleriyle çizilir; arayüz token'ları figürlere uygulanmaz. Lacivert karo üzerindeki figürler, zemin gölgesi görünsün diye krem bir sahne kartının içinde durur.

## 4. Tipografi

| Rol | Font | Boyut / satır | Ağırlık | Harf aralığı |
|---|---|---|---|---|
| Hero başlığı | Bricolage Grotesque | clamp(2.6rem, 6vw, 4.5rem) / 1.02 | 700 | −0.035em |
| Bölüm başlığı (h2) | Bricolage Grotesque | clamp(1.9rem, 3.4vw, 2.6rem) / 1.1 | 650 | −0.03em |
| Karo başlığı (h3) | Bricolage Grotesque | 1.35rem / 1.2 | 650 | −0.02em |
| Hero alt metni | Figtree | 1.25rem / 1.55 | 450 | normal |
| Gövde | Figtree | 1rem / 1.65 | 400 | normal |
| Menü | Figtree | 0.9375rem | 500 | normal |
| Bölüm üst etiketi | Figtree | 0.8125rem | 600 | 0.04em, normal harf, `--accent` ve başında `●` |
| Çip | Figtree | 0.75rem | 500 | normal |
| Kod | JetBrains Mono | 0.8125rem / 1.65 | 400 | normal |
| Not | Caveat | 1.3rem / 1.1 | 600 | normal |

- Fontlar siteyle birlikte barındırılır:
  - `@fontsource-variable/bricolage-grotesque`
  - `@fontsource-variable/figtree`
  - `@fontsource-variable/caveat`
  - `@fontsource-variable/jetbrains-mono`
- Bölüm etiketleri swoth'taki BÜYÜK HARF etiketlerin yerine kırmızı noktalı, normal harfli kısa bir satırdır ("● Özellikler").
- Wordmark bir yazı tipi değildir; her zaman `assets/logo/` içindeki SVG'dir.

## 5. Düzen

- **Kap:** `max-width: 1120px`, ortalanmış, yanlarda `clamp(20px, 4vw, 40px)` boşluk.
- **Üst menü:**
  - Yapışkan, 64 px yükseklik.
  - Zemin `--bg` %85 opak ve `backdrop-filter: blur(14px)`; sayfa kayınca altında 1 px `--line` belirir.
  - Solda logo, ortada bağlantılar (Özellikler, Kurulum, Parçalar, Dışa aktarma), sağda tema düğmesi ve lacivert "Başla" düğmesi.
- **Hero:** Ortalanmış.
  - Üstte küçük çip ("v0 · React + SVG").
  - Başlık en fazla 14ch genişlikte, alt metin 46ch.
  - Altında iki düğme.
  - Ardından tam kap genişliğinde figür sahnesi.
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
- Karo tonları sırayla krem, lacivert ve açık kırmızı; her blokta bir lacivert ve en fazla bir açık kırmızı karo olur.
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

### Figür sahnesi
- `--cream` zemin, 28 px köşe.
- Zeminde baş birimi ızgarası: figür yüksekliğinin yedide biri aralıkla yatay `--grid` çizgileri; solda küçük `1…7` ölçü numaraları, `--muted`, 11 px.
- Ortada iki figür.
- Sağ üstte "Rastgele ↻" düğmesi; sol üstte seed çipi.
- Figürlerin yanında en fazla iki Caveat notu: `--accent`, el çizimi okla. Notlar `aria-hidden`; aynı bilgi metinde de geçer.

### Bento karosu
- 28 px köşe, iç boşluk 28 px.
- Üstte h3 ve tek cümlelik açıklama, altta gösterim alanı.
- Lacivert karoda metin `--navy-ink` ve `--navy-soft`, figürler krem bir iç sahnede.

### Düğmeler
- **Birincil:** `--navy` zemin, `--navy-ink` metin, `10px 18px`, tam yuvarlak. Koyu temada `--navy-ink` zemin, `--bg` metin.
- **İkincil:** `--cream` zemin, `--ink` metin.
- **Hayalet:** Zemin yok, `--copy` metin, üzerine gelince `--cream`.

### Kod bloğu
`--cream` zemin (lacivert karoda `#ffffff10`), 18 px köşe, `16px 18px`, JetBrains Mono 13 px. Söz dizimi renkleri:
- anahtar sözcük `--ink` 600,
- dize `--accent-ink`,
- yorum `--muted`,
- geri kalan `--copy`.

Sağ üstte, üzerine gelince görünen "Kopyala".

### Parça galerisi
- 4 sütun (860 px altında 3, 600 px altında 2).
- Karolar `--cream`, 18 px köşe; altta `slot/id` JetBrains Mono 12 px.

### Footer
- Ortalanmış.
- Üstte el çizimi wordmark (yükseklik 44 px), altında tek satır bağlantılar ve "© 2026 figurine · MIT".
- Zemin `--cream`, üst köşeleri 28 px.

## 9. Sayfa yapısı

| Sayfa | İçerik |
|---|---|
| `/` tanıtım | Hero ve sahne → Özellikler (Blok A, Blok B) → Kurulum → Parçalar (8 karo) → footer |
| `/docs/*` | Başlangıç, Spec, Katmanlar, Parça yazmak, Vücut tipleri, Dışa aktarma |
| `/parcalar` | Tam parça galerisi |
| `/oyun-alani` | Playground |

## 10. Ses ve metin

- Türkçe, README ile aynı ton: kısa, düz, teknik. Ünlem ve abartı yok.
- Başlıklar kısa ve fiille: "Karakterleri veriden çiz", "Parça yaz".
- Kod tanımlayıcıları çevrilmez.

## 11. Erişilebilirlik

- Her figür `<Character title="…">` ile `role="img"` ve açıklayıcı ad alır.
- Odak halkası: 2 px `--accent`, `outline-offset: 2px`. Hiçbir yerde kaldırılmaz.
- Tema seçimi `prefers-color-scheme`'den başlar, `localStorage`'da saklanır.
- Küçük metinler en az 4.5:1 kontrastta.

## 12. Uygulama notları

- **Konum:** `site/` workspace paketi; `@figurine/*` kaynaklarını doğrudan kullanır.
- **Runtime ve paket yöneticisi:** Bun (`bun install`, `bun run site:dev`).
- **Teknoloji:** Astro (statik çıktı) ve figürler için React adaları. Figürler sunucuda SVG olarak üretilir; sayfa JavaScript'siz de figür gösterir.
- **Token'lar:** `site/src/styles/tokens.css` bu dosyadaki tablolarla aynı tutulur.
