# Photos needed

Rule: own photos first (cooked at home), otherwise a free Wikimedia Commons photo that clearly shows the dish
(tool: `scripts/hero-images/` – find → review → apply). Never copy photos from other sites.

## New recipes (Dec 2026) – [CẦN NẤU THỬ], cook and photograph
Hero: 1 photo from above or 45°, daylight, 1600 px or more. Save as `public/images/recipes/<slug>.jpg`.

| Recipe | File | Shots |
|---|---|---|
| Cá hồi kho tiêu | `ca-hoi-kho-tieu.jpg` | caramel colour in the pan, finished pan with rice |
| Đậu hũ sốt cà chua | `dau-hu-sot-ca-chua.jpg` | golden tofu, finished dish |
| Canh cải thảo thịt băm | `canh-cai-thao-thit-bam.jpg` | bowl from above |
| Cơm chiên trứng | `com-chien-trung.jpg` | plate with cucumber |
| Cải thìa xào tỏi | `cai-thia-xao-toi.jpg` | glossy pak choi on a plate |
| Bánh mì ốp la | `banh-mi-op-la.jpg` | eggs in the pan with crispy edges + baguette |
| Cá sốt cà chua | `ca-sot-ca-chua.jpg` | fish in sauce, dill on top |
| Mì xào bò | `mi-xao-bo.jpg` | noodles in the wok |
| Trứng chiên thịt băm | `trung-chien-thit-bam.jpg` | omelette cut in wedges |
| Bò xào bông cải | `bo-xao-bong-cai.jpg` | stir-fry with rice |
| Bún bò Nam Bộ | `bun-bo-nam-bo.jpg` | bowl before mixing |
| Miến xào | `mien-xao.jpg` | glossy noodles on a platter from above, coriander on top |

## Existing recipes without a hero photo
About 480 recipe pages show the "Photo coming soon" card. The current list is generated at every build:
`src/data/recipes-missing-hero.generated.json`. Start with the dishes people search for most
(phở variants, bún, bánh, chè) and run `node scripts/hero-images/find.mjs --limit 40`.

## Pages whose content belongs to another dish (rewrite, then photograph)
See docs/audit.md → "Duplicate / wrong content". Until rewritten they point their canonical to the original page.
