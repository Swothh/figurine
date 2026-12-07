<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/logo/logo-transparent-light.svg">
    <img src="assets/logo/logo-transparent.svg" alt="figurine" width="360">
  </picture>
</p>

# figurine

Katmanlı SVG insan figürleri çizen TypeScript kütüphanesi. Bir karakter tamamen veridir (`CharacterSpec`): kıyafet, yüz, saç, aksesuar ve eldeki eşyalar parça olarak eklenir, renkler parametre, gölgeler otomatik.

| Paket | Ne yapar |
|---|---|
| `@figurine/core` | Spec → `RenderNode` ağacı, iskelet, katmanlar, parça kayıt sistemi, `toSvgString`. Framework'ten bağımsız. |
| `@figurine/parts` | Varsayılan parça seti (yüz, saç, kıyafet, aksesuar, eşya), hazır karakterler, rastgele üretici. |
| `@figurine/react` | `<Character />` bileşeni. |
| `@figurine/export` | Sprite sheet SVG'si ve tarayıcıda PNG'ye çevirme (PixiJS/Phaser için). |
| `@figurine/mcp` | MCP sunucusu: yapay zekâ asistanları parçaları listeler, spec yazar, doğrular, SVG/PNG çizer. `claude mcp add figurine -- bunx @figurine/mcp` |

## Geliştirme

Runtime ve paket yöneticisi [Bun](https://bun.sh).

```bash
bun install
bun run test         # vitest, tüm paketler
bun run typecheck
bun run build
bun run storybook    # http://localhost:6006
bun run site:dev     # docs ve tanıtım sitesi, http://localhost:4321
```

## Kullanım

```tsx
import { Character } from "@figurine/react";
import { newsAnchorFemale } from "@figurine/parts";

export function Studio() {
  return <Character spec={newsAnchorFemale} size={240} title="Haber sunucusu" />;
}
```

Varsayılan parçalar `@figurine/react` yüklenince kendiliğinden kaydedilir; `registerDefaultParts()` çağırmak gerekmez. Next.js'te de böyle: server component, sunucu render'ı ve tarayıcı `Character`'ı ayrı ayrı yükler, her biri kaydı kendisi yapar. `shading={false}` gölgeleri kaldırır. Aynı sayfada birden fazla karakter olabilir: clipPath id'leri her bileşen için ayrı önekle üretilir.

React olmadan parçaları bir kez kendin kaydet:

```ts
import { compose, toSvgString } from "@figurine/core";
import { registerDefaultParts, generateCharacter } from "@figurine/parts";

registerDefaultParts();
const svg = toSvgString(compose(generateCharacter(42)));
```

clipPath id önekleri varsayılan olarak spec'in özetinden üretilir: farklı karakterler aynı HTML sayfasında çakışmaz, aynı spec her zaman aynı çıktıyı verir. Kendi öneki için `compose(spec, { idPrefix: "npc42" })`; sprite sheet için `spriteSheetSvg(spec, poses, frame, columns, { idPrefix })`.

### Spec

```ts
const spec: CharacterSpec = {
  body: { type: "female", skin: "#eac09a" },   // kayıtlı bir vücut tipi
  face: { eyes: "female", mood: "smile", lip: "#b03a4a" },
  hair: { style: "long", color: "#6b3a22" },
  outfit: [
    { slot: "top", id: "blazer", color: "#a3202f" },
    { slot: "inner", id: "blouse", color: "#f3ede1" },
    { slot: "bottom", id: "pencilSkirt", color: "#a3202f" },
    { slot: "feet", id: "heels" },
  ],
  accessories: [{ id: "necklace" }, { id: "pearlEarrings" }],
  hands: { right: "microphone", left: "cueCards" },
  pose: {
    armRight: { shoulder: 14, elbow: -150 },   // derece, SVG saat yönü
    armLeft: { shoulder: -10, elbow: 34 },
  },
};
```

Spec `compose` içinde doğrulanır: hatalı renk (`#rrggbb` değilse) ya da eksik alan, hatalı alanların yollarını taşıyan `InvalidSpecError` fırlatır; kayıtlı olmayan parça, slot ve id'yi söyleyen `PartNotFoundError` fırlatır.

## Yeni parça eklemek

Parça, bir slot ve id ile kaydedilen bir `PartDef`'tir. Her katman için bir fonksiyon döndürür; koordinatlar 400 birim genişlikte, merkezi x=200 olan çerçevededir (kafa tepesi y=40, ayak tabanı y=544).

```ts
import { el, registerPart, shadeNode, type PartDef } from "@figurine/core";

const beanie: PartDef = {
  id: "beanie",
  slot: "accessory",
  clips: (ctx) => [
    el("clipPath", { id: ctx.id("beanie") }, el("path", { d: "M170,72 Q170,30 200,30 Q230,30 230,72Z" })),
  ],
  layers: {
    headwear: (ctx) => [
      el("path", { d: "M170,72 Q170,30 200,30 Q230,30 230,72Z", fill: ctx.color }),
      // Gölge düğümleri shading:false ile kalkar; clip ile parçanın şekline kırpılır.
      shadeNode(el("rect", { x: 210, y: 28, width: 24, height: 48, fill: ctx.shade(ctx.color, -0.3), "clip-path": `url(#${ctx.id("beanie")})` })),
    ],
  },
};

registerPart(beanie);
// spec.accessories: [{ id: "beanie", color: "#2e6b4f" }]
```

- `ctx.body` vücut ölçülerini verir; sabit sayı yerine bunları kullanın ki parça her vücut tipine otursun.
- `ctx.id()` ile üretilmeyen clip id'leri sayfada çakışır.
- Bilekte çizilecekler için `cuff(ctx, side, wristHalfWidth, forearmLength)`.
- Eldeki eşyalar `slot: "items"` ve `draw(ctx)` kullanır: orijin el merkezi, +y ön kol yönü. `upright: true` eşyayı kol nasıl dönerse dönsün dik tutar, `overHand: true` eli kapatır.

Katman sırası `DEFAULT_LAYER_ORDER`'dadır; bir poz `pose.layerOrder` ile seçtiği katmanları en üste taşıyabilir (örn. mikrofonlu kolu kafanın önüne).

## Yeni vücut tipi eklemek

```ts
import { registerBodyType, MALE } from "@figurine/core";

registerBodyType({
  ...MALE,
  id: "broad",
  torso: { ...MALE.torso, sh: 72, wa: 60 },
  arm: { ...MALE.arm, jx: 62, uw: [16, 12] },
});
// spec.body: { type: "broad", skin: "#dba977" }
```

Ölçüler baş birimine (72) göre verilir. Bacaklar ve kıyafet kalıpları `sex` alanına göre seçildiği için yeni tip mevcut bir `sex` değerini kullanır.

## Logo

`assets/logo/` altında: `mark.svg` / `logo.svg` (lacivert kartlı, favicon ve avatar için), `*-transparent.svg` (açık zemin), `*-transparent-light.svg` (koyu zemin), `wordmark*.svg` (sadece yazı). Hepsi `python scripts/build-logo.py` ile üretilir; renkleri ve şekilleri orada değiştirin. `assets/logo/preview.html` hepsini yan yana gösterir.
