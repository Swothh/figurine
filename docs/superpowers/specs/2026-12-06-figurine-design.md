# Figurine — 2D insan figürü kütüphanesi (tasarım)

Kaynak: bu oturumdaki konuşma ve üç prototip (paper-doll, gölgeli haber sunucusu, orantılı erkek/kadın).

## Amaç

Oyunlarda kullanılmak üzere, bir veri nesnesinden (CharacterSpec) katmanlı SVG insan figürü üreten bir TypeScript kütüphanesi. Kıyafet, yüz detayları, saç, eldeki eşyalar parça olarak eklenir; renkler parametre, gölgeler otomatik.

## Temel kararlar

1. **Karakter = veri.** `CharacterSpec` JSON-serileştirilebilir; çizim tamamen ondan türetilir.
2. **Çekirdek framework'ten bağımsız.** `core` bir render ağacı (`RenderNode`) üretir; React paketi bunu JSX'e, `toSvgString` SVG metnine çevirir. Oyun motorları (PixiJS/Phaser) için PNG/sprite sheet `export` paketinde.
3. **Orantı = baş birimi.** Çizim çerçevesi 400 birim genişlik, merkez x=200, baş yüksekliği `h = 72`. Kafa tepesi y=40, ayak tabanı y=544 (7 baş). Vücut ölçüleri `BodyType` tablosundadır; parçalar sabit sayı değil bu ölçüleri kullanır.
4. **İskelet + bağlantı noktaları.** Kollar iki parçalı (omuz → dirsek → el). Eşyalar el çerçevesine bağlanır ve kolla döner; `upright: true` olan eşya kol açısını telafi eder (`rotate(-(shoulder + elbow))`).
5. **Katman sırası** varsayılan olarak sabit, poz tarafından değiştirilebilir (örn. mikrofonlu kol kafanın önünde):
   `ground, hair-back, legs, bottom, shoes, neck, torso, torso-inner, arm-left, ears, head, face-skin, face, earrings, hair-front, headwear, arm-right`
6. **Gölgelendirme.** Işık sol üstten. Her parçanın şekli ayrıca `clipPath`; gölge kaba bir şekil olarak çizilip bu clip'e kırpılır. Gölge/parlama tonları `shade()` ile ana renkten türetilir. Gölge düğümleri işaretlidir ve `shading: false` ile kaldırılır.
7. **Ayna.** Simetrik parçalar sol tarafta yazılır, `mirrorPath` (x → 400 − x) ile sağa çevrilir.
8. **Parça kayıt sistemi.** Çekirdek parçaları bilmez; `registerPart` ile kayıt olur. Varsayılan set `parts` paketindedir.

## Vücut ölçüleri (prototipten, 2x çerçeve)

| Alan | Erkek | Kadın |
|---|---|---|
| Boyun yarı genişliği | 13 | 10 |
| Gövde `nw / sh / wa / hi / hem` | 17 / 64 / 52 / 56 / 318 | 14 / 52 / 38 / 57 / 298 |
| Kol eklemi `jx, jy` | 56, 158 | 46, 156 |
| Üst kol `ul`, `uw` | 96, [14, 11] | 90, [11.5, 9] |
| Ön kol `fl`, `fw` | 82, [11, 8.5] | 78, [9, 6.5] |
| El `hl`, `hw` | 40, 20 | 34, 16 |

El merkezi ön kol çerçevesinde `y = fl + hl * 0.42`.

## Renk türetme

`shade(hex, a)`: `a < 0` ise her kanal `v * (1 + a * 1.6)`, `a > 0` ise `v + (255 − v) * a`; 0–255'e kırpılır, yuvarlanır.

## İlk parça seti

- Yüz: göz (erkek/kadın, eyeliner), kaş, burun, ağız (gülümseme, ciddi, konuşuyor, ruj), kirli sakal, bıyık, sakal, allık.
- Saç: yana taranmış, kısa, kel, uzun, küt, topuz (arka + ön katman).
- Kıyafet: takım ceketi, gömlek + yaka, kravat, cep mendili, blazer, bluz, kolye, kalem etek, pantolon, erkek ayakkabı, topuklu.
- Aksesuar: gözlük, inci küpe, bilezik.
- Eşya: mikrofon, not kartları (upright), kalem.
- Hazır karakterler: `newsAnchorMale`, `newsAnchorFemale` (prototip renkleriyle).

## Kapsam dışı (şimdilik)

Yan/arka görünüş, iskelet animasyon zaman çizelgesi, editör UI, oyun motoru eklentileri.
