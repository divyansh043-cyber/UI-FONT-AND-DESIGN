# Palettes

A hundred and twenty palettes, two per style. Indian and global first, then Japanese, Thai, web and movements. Every one passes the checker: ink on `bg` and on `surface` is at least 7:1, button labels at least 4.5:1 (at rest, on hover and pressed), and muted text (72% ink) at least 4.5:1.

Treat these as starting points. `python scripts/remix.py "Project name" --palette "Night pond"` shifts one colour so two projects never share the same seven values.

After changing any value, run `python scripts/check_palette.py references/palettes.md` or check your own `DESIGN.md`.

**Outline** = this colour is too close to the ground to carry meaning alone, so give it an ink outline or use it only as decoration. **Label** = these two look alike to some colour-blind people, so add a word, icon or pattern. **Edge** = cards barely stand out from the page, so give them a border, outline or shadow. **State surface** = write `--state: var(--surface);`, because mixing towards ink makes the hover label unreadable or the change invisible.

## Indian styles

| Style: palette | bg | surface | ink | primary | on-primary | secondary | accent |
|---|---|---|---|---|---|---|---|
| Mandala: Marigold dusk | `#2A0F3D` | `#3B1A54` | `#FFF3DC` | `#FFB020` | `#2A0F3D` | `#E9578A` | `#3FC1B0` |
| Mandala: Lotus morning | `#FFF7FA` | `#FFE6EE` | `#3A0B2E` | `#B4125F` | `#FFFFFF` | `#C77E00` | `#0F7C78` |
| Kolam: Threshold at dawn | `#17363B` | `#1F474D` | `#F6FBF7` | `#F4C430` | `#17363B` | `#F08365` | `#9AD9C6` |
| Kolam: Rice flour | `#F1F5F3` | `#FFFFFF` | `#12302F` | `#B23A2E` | `#FFFFFF` | `#1F7A6C` | `#D98E04` |
| Madhubani: Mithila wall | `#FBEFC6` | `#FFF8E1` | `#1B1036` | `#B5174B` | `#FFFFFF` | `#0B6E4F` | `#E07A00` |
| Madhubani: Night pond | `#0E2A47` | `#153A60` | `#FFF4D6` | `#FF8A4C` | `#0E2A47` | `#59C28A` | `#FFD23F` |
| Warli: Geru wall | `#6B2A1A` | `#7A331F` | `#FFF8EE` | `#FFE9C2` | `#6B2A1A` | `#F0AE4A` | `#B4D3A2` |
| Warli: Monsoon field | `#233B2A` | `#2E4C37` | `#FBF6E9` | `#F3E3B3` | `#233B2A` | `#E58F5F` | `#8FC7E8` |
| Gond: Forest clearing | `#F1FAF4` | `#DFF2E8` | `#10241C` | `#0A6B5E` | `#FFFFFF` | `#D9481C` | `#8A4FD0` |
| Gond: Deer at night | `#101B2D` | `#1A2A44` | `#F1F7FF` | `#FF9F45` | `#101B2D` | `#2FBF9B` | `#F2719A` |
| Truck art: Highway noon | `#FFE14D` | `#FFF3B0` | `#1C0B3A` | `#C40D45` | `#FFFFFF` | `#00629B` | `#0A7A42` |
| Truck art: Night haul | `#0F1E5A` | `#1B2D7A` | `#FFFFFF` | `#FFD400` | `#0F1E5A` | `#FF6B9E` | `#36D399` |
| Ajrakh: Indigo vat | `#1B2A6B` | `#24378A` | `#FBF5EA` | `#F2C166` | `#1B2A6B` | `#EC7B66` | `#9CC3E8` |
| Ajrakh: Madder block | `#FAF3F1` | `#F3E0DB` | `#1A1C3B` | `#8E1F2F` | `#FFFFFF` | `#1F3A8A` | `#B87A12` |
| Jali: Sandstone noon | `#F3E2DC` | `#FCF4F1` | `#3A1A1E` | `#A23B47` | `#FFFFFF` | `#2F6F73` | `#B97A12` |
| Jali: Moonlit marble | `#16202B` | `#22303F` | `#EFF4F7` | `#8FD3D1` | `#16202B` | `#E7B5A0` | `#F3D37A` |

| Palette | Story | Care |
|---|---|---|
| Marigold dusk | Temple flowers at nightfall: aubergine, marigold, rani pink | Label secondary/accent |
| Lotus morning | Pale petal ground with one deep lotus pink | Label primary/accent. Edge |
| Threshold at dawn | White flour on a freshly washed dark step |  |
| Rice flour | Red-oxide line on clean flour white | Outline accent. Edge |
| Mithila wall | Hand-made paper, red-pink, leaf green | Outline accent. Label primary/secondary. Edge |
| Night pond | Fish and lamps in dark water |  |
| Geru wall | Rice paste on red earth. Almost two colours | State surface |
| Monsoon field | The same figures after rain, on deep green | State surface |
| Forest clearing | Bright fills on clean pale green | Edge |
| Deer at night | Orange, jade and pink on midnight | Label secondary/accent |
| Highway noon | Full truck-back yellow. Very loud | Label primary/accent |
| Night haul | Headlights and paint on deep blue | Label secondary/accent |
| Indigo vat | Indigo cloth, undyed white, a turmeric gold |  |
| Madder block | Madder red on pale cloth with indigo |  |
| Sandstone noon | Pink stone in full sun | Outline accent. Label primary/secondary |
| Moonlit marble | Cool marble with one warm lamp | Label primary/secondary |

## Global styles (the first fourteen)

| Style: palette | bg | surface | ink | primary | on-primary | secondary | accent |
|---|---|---|---|---|---|---|---|
| Neumorphism: Warm plaster | `#E9DDD3` | `#F1E7DF` | `#2F2430` | `#7A3B57` | `#FFFFFF` | `#5E6E9E` | `#B5651D` |
| Neumorphism: Plum dusk | `#43365A` | `#4E4069` | `#FFF1E0` | `#FFB787` | `#2A1F3D` | `#B7A6E8` | `#F2D479` |
| Glass: Clear noon | `#BFE3F7` | `#FFFFFF` | `#0C2A3A` | `#0B5C8A` | `#FFFFFF` | `#E9A23B` | `#D6482F` |
| Glass: Night window | `#0E1E33` | `#1B3150` | `#EEF6FF` | `#FFC65C` | `#0E1E33` | `#6FC3F0` | `#F58A6B` |
| Neobrutalism: Sticker sheet | `#C9F2FF` | `#FFFFFF` | `#0A0A0A` | `#FF6B35` | `#0A0A0A` | `#FFD93D` | `#B388FF` |
| Neobrutalism: Loud lilac | `#C9B3FF` | `#FFFFFF` | `#120B24` | `#B6F23C` | `#120B24` | `#FF7AB6` | `#2EC4FF` |
| Bauhaus: Workshop | `#E6EAED` | `#FFFFFF` | `#111111` | `#CF1F1B` | `#FFFFFF` | `#1D4E9E` | `#F5B800` |
| Bauhaus: Blue hall | `#173F82` | `#1F4E9C` | `#FFFFFF` | `#F5C400` | `#111111` | `#FF8A7D` | `#BFD7FF` |
| Memphis: Milan party | `#FFEFF5` | `#FFFFFF` | `#1E1B3A` | `#CF1560` | `#FFFFFF` | `#00857A` | `#FFC93C` |
| Memphis: Arcade carpet | `#2B2D6E` | `#383B8A` | `#FFFFFF` | `#FFD166` | `#2B2D6E` | `#FF8DB3` | `#4EE1C1` |
| Risograph: Pink and blue | `#FBFBF8` | `#F0F1EA` | `#17205A` | `#FF5A70` | `#17205A` | `#2B45C4` | `#FFB511` |
| Risograph: Teal and orange | `#E9F5EF` | `#F8FCFA` | `#0B3435` | `#00695C` | `#FFFFFF` | `#E8552B` | `#FFE04A` |
| Swiss: One red | `#FFFFFF` | `#F2F2F2` | `#000000` | `#D90019` | `#FFFFFF` | `#000000` | `#0057FF` |
| Swiss: Signal yellow | `#FFDD00` | `#FFFFFF` | `#000000` | `#000000` | `#FFDD00` | `#C40016` | `#0046D5` |
| Art deco: Emerald lobby | `#0E3B36` | `#14504A` | `#FBF3DD` | `#E6BC62` | `#0E3B36` | `#F0A084` | `#A9D8CE` |
| Art deco: Wine lounge | `#FAF4F5` | `#F0E1E5` | `#2B1224` | `#7A1F3D` | `#FFFFFF` | `#8C6A24` | `#1F5F5B` |
| Ukiyo-e: Washi and Prussian | `#E7EDE9` | `#F6F9F6` | `#12263F` | `#1F4E79` | `#FFFFFF` | `#C9472B` | `#B5800F` |
| Ukiyo-e: Evening bay | `#0F2F4F` | `#17426C` | `#F7F1E3` | `#F4976C` | `#0F2F4F` | `#9CC5C9` | `#F5D38A` |
| Paper cut: Peach diorama | `#FDE3D3` | `#FFF6F0` | `#2D1E4F` | `#B8265A` | `#FFFFFF` | `#1F7A6F` | `#F59F00` |
| Paper cut: Deep reef | `#0B3954` | `#124D6E` | `#FFFFFF` | `#FFB86B` | `#0B3954` | `#FF9585` | `#8ADFD0` |
| Clay: Sky toys | `#DFF3FF` | `#FFFFFF` | `#12304A` | `#0B66AA` | `#FFFFFF` | `#F0627C` | `#FFC857` |
| Clay: Berry dough | `#FFE6ED` | `#FFFFFF` | `#4A1330` | `#B81F55` | `#FFFFFF` | `#1F8F78` | `#FFB347` |
| Isometric: Model town | `#E6F5EE` | `#FFFFFF` | `#0F2E2A` | `#0B7253` | `#FFFFFF` | `#F2A900` | `#3B62E0` |
| Isometric: City after dark | `#1B1F3B` | `#282E57` | `#F4F6FF` | `#FFC145` | `#1B1F3B` | `#5CD6C0` | `#FF8A98` |
| Blueprint: Cyanotype | `#0A3A8A` | `#0F479F` | `#FFFFFF` | `#FFE15A` | `#0A3A8A` | `#A9CEFF` | `#FFB08F` |
| Blueprint: Drafting table | `#F2F7FC` | `#FFFFFF` | `#0B2545` | `#1255CC` | `#FFFFFF` | `#D0461D` | `#0B7D70` |
| Pixel: Arcade | `#20133A` | `#33215C` | `#F5F0FF` | `#5EF0A0` | `#20133A` | `#FF7DB0` | `#FFD65C` |
| Pixel: Handheld | `#DDEBC8` | `#EEF6E0` | `#1D2F1A` | `#2F6B2E` | `#FFFFFF` | `#A4502A` | `#2A5DA8` |

| Palette | Story | Care |
|---|---|---|
| Warm plaster | Sunlit wall, plum ink and wine buttons | Label secondary/accent. Edge |
| Plum dusk | Last light on plum clay, apricot lamp | Label primary/accent. Edge |
| Clear noon | Washed sky, sea blue, one amber | Outline secondary. Edge |
| Night window | Lit windows on a blue night |  |
| Sticker sheet | Pale sky with orange, yellow, violet stickers | Outline primary, secondary, accent. State surface |
| Loud lilac | Lime on lilac. Needs its black outlines | Outline primary, secondary, accent |
| Workshop | Classic primaries on cool grey-white | Outline accent |
| Blue hall | The same shapes on a deep blue wall |  |
| Milan party | Candy pink with teal and yellow | Outline accent. Label primary/secondary. Edge |
| Arcade carpet | Brights on navy | Label secondary/accent |
| Pink and blue | Two inks on white. The overlap makes purple | Outline primary, accent. Edge. State surface |
| Teal and orange | Warmer two-ink pair | Outline accent. Edge |
| One red | White, black, one red | Edge |
| Signal yellow | Black on full yellow, red for emphasis | State surface |
| Emerald lobby | Deep green with soft gold lines | Label primary/secondary |
| Wine lounge | Pale rose with wine and bronze | Label primary/accent |
| Washi and Prussian | Washed paper, Prussian blue, one vermilion | Outline accent. Label secondary/accent. Edge |
| Evening bay | Last light over dark water |  |
| Peach diorama | Sunset paper from cream to berry | Outline accent. Label primary/secondary |
| Deep reef | Coral tones on deep teal-blue | Label primary/secondary |
| Sky toys | Blue and coral toys on pale sky | Outline secondary, accent. Edge |
| Berry dough | Berry and mango on pale pink | Outline accent. Label primary/secondary |
| Model town | Fresh green model with yellow and blue | Outline secondary. Edge |
| City after dark | Lit windows on navy | Label secondary/accent |
| Cyanotype | White lines on true blueprint blue |  |
| Drafting table | Blue ink on drafting paper | Edge |
| Arcade | Mint, pink and gold on purple-black | Label primary/accent |
| Handheld | Old handheld-screen greens | Label primary/secondary. Edge |

## Japanese styles

| Style: palette | bg | surface | ink | primary | on-primary | secondary | accent |
|---|---|---|---|---|---|---|---|
| Sumi-e: Ink and paper | `#F6F3EC` | `#FFFFFF` | `#141414` | `#2B2B2B` | `#FFFFFF` | `#6E6E69` | `#B8322A` |
| Sumi-e: Wet ink | `#141414` | `#222222` | `#F2EFE8` | `#E8E4DA` | `#141414` | `#9A9A93` | `#E0574A` |
| Rinpa: Gold screen | `#D9B865` | `#F6EBC8` | `#17150E` | `#1F5E4A` | `#FFFFFF` | `#23418C` | `#9E2A33` |
| Rinpa: Iris night | `#13233F` | `#1C3156` | `#F6EFD9` | `#E2C16B` | `#13233F` | `#6FBF8E` | `#9DB2FF` |
| Wagara: Indigo and kinari | `#F4EEDF` | `#FFFAF0` | `#14213D` | `#1F3A7A` | `#FFFFFF` | `#A8322F` | `#557233` |
| Wagara: Festival night | `#1A1F3B` | `#252B4F` | `#FFF6E5` | `#F2A541` | `#1A1F3B` | `#EE7F98` | `#7ECFB3` |
| Kintsugi: Celadon and gold | `#E6EEE7` | `#F8FBF7` | `#1D231F` | `#3A2A22` | `#FFFFFF` | `#8F6A12` | `#A0442E` |
| Kintsugi: Raku night | `#1D1B1A` | `#2B2826` | `#F4EEE4` | `#D9B45A` | `#1D1B1A` | `#9DBBA9` | `#E58A6E` |
| Superflat: Flower field | `#FFF7FB` | `#FFFFFF` | `#1A1026` | `#D6006F` | `#FFFFFF` | `#E8A300` | `#0089C9` |
| Superflat: Candy dark | `#24123F` | `#331B58` | `#FFF5FD` | `#FF8AD8` | `#24123F` | `#FFE14D` | `#6FE3FF` |
| Japanese modernism: Red circle | `#F5F3EE` | `#FFFFFF` | `#101010` | `#C8161D` | `#FFFFFF` | `#2B4C9B` | `#9C7A2E` |
| Japanese modernism: Stadium night | `#0F1626` | `#1A2338` | `#F3F5F8` | `#FF5A55` | `#0F1626` | `#E8C766` | `#7FB7FF` |
| Manga: Screentone | `#FFFFFF` | `#F0F0F0` | `#0A0A0A` | `#D7001F` | `#FFFFFF` | `#4A4A4A` | `#C79A00` |
| Manga: Night chapter | `#111111` | `#1E1E1E` | `#FAFAFA` | `#FF5C7A` | `#111111` | `#BDBDBD` | `#FFD23F` |
| Sashiko: Indigo cloth | `#1E2A4A` | `#27365D` | `#F5F1E8` | `#E9D8B4` | `#1E2A4A` | `#E8746F` | `#8FB3D9` |
| Sashiko: Faded denim | `#E3E9F1` | `#F6F9FC` | `#13203A` | `#23396B` | `#FFFFFF` | `#A93A2B` | `#4F6E99` |
| Showa retro: Kissaten | `#F6ECD6` | `#FFF8EA` | `#2B1A12` | `#B23A2E` | `#FFFFFF` | `#22796D` | `#B97F0E` |
| Showa retro: City pop | `#DCEBFF` | `#FFFFFF` | `#1B1B3A` | `#C83A6E` | `#FFFFFF` | `#2E6FB8` | `#D9822B` |

| Palette | Story | Care |
|---|---|---|
| Ink and paper | Paper white, ink, water greys, one red seal | Edge. State surface |
| Wet ink | The same ink, wet and fresh, with a seal | State surface |
| Gold screen | Gold leaf, malachite, azurite and a red plum | Label primary/accent |
| Iris night | Gold and iris on deep azurite | Label primary/secondary |
| Indigo and kinari | Indigo, madder and tea green on unbleached cloth | Label secondary/accent. Edge |
| Festival night | Lanterns and yukata on a summer night | Label secondary/accent |
| Celadon and gold | Pale glaze, lacquer brown, a gold seam | Label secondary/accent. Edge. State surface |
| Raku night | Dark raku glaze with gold repairs | Label primary/accent. Label secondary/accent |
| Flower field | Candy flowers on white | Outline secondary. Edge |
| Candy dark | The same flowers glowing at night | Label primary/accent |
| Red circle | White paper, black type, one red circle | Label primary/accent. Edge |
| Stadium night | Floodlights, gold medals, a red signal |  |
| Screentone | Black, white, tone greys and one spot red | Outline accent. Label primary/secondary. Edge |
| Night chapter | Inverted pages with a pink spot colour | Edge |
| Indigo cloth | Cotton thread on indigo, a red stitch | State surface |
| Faded denim | Worn denim mended in indigo and red | State surface |
| Kissaten | Coffee shop cream, faded red, mint, mustard | Outline accent. Edge |
| City pop | Pastel sky and a sunset over the bay | Outline accent |

## Thai styles

| Style: palette | bg | surface | ink | primary | on-primary | secondary | accent |
|---|---|---|---|---|---|---|---|
| Lai kranok: Temple red | `#7A1712` | `#8E1F18` | `#FFF4DE` | `#E7C15A` | `#5A100C` | `#A8DDB9` | `#F5A66B` |
| Lai kranok: Gold leaf day | `#F7EBD0` | `#FFF7E6` | `#2A0E0A` | `#9E1B14` | `#FFFFFF` | `#1F5C45` | `#946A0A` |
| Lai rot nam: Lacquer cabinet | `#121010` | `#1F1B19` | `#F6EEDF` | `#D8B15A` | `#121010` | `#D96A4E` | `#A9C4B8` |
| Lai rot nam: Gilded day | `#F4ECDD` | `#FFF9EE` | `#1A1411` | `#2A1F1A` | `#E9C46A` | `#9C2F22` | `#8C6614` |
| Benjarong: Green jar | `#0F4D3A` | `#12553F` | `#FFFAEC` | `#F2C85B` | `#0F4D3A` | `#F59CBE` | `#8FDCEE` |
| Benjarong: Pink jar | `#F9DCE4` | `#FFF0F4` | `#2A0F1E` | `#A3164F` | `#FFFFFF` | `#0E6B5C` | `#8C6A0E` |
| Temple murals: Earth wall | `#E8D3B0` | `#F6E8CF` | `#24130C` | `#8E2A1B` | `#FFFFFF` | `#2E5A3C` | `#7A5A0C` |
| Temple murals: Dark wall | `#1E1A17` | `#2B2521` | `#F4E9D6` | `#E1B94F` | `#1E1A17` | `#DD7458` | `#8CC199` |
| Thai movie posters: Saturday matinee | `#FFD43B` | `#FFF1B5` | `#1B0F2E` | `#C8102E` | `#FFFFFF` | `#005F82` | `#3A2FB0` |
| Thai movie posters: Night show | `#0E1B3D` | `#172A5A` | `#FFF7E8` | `#FF6A4D` | `#0E1B3D` | `#FFD23F` | `#4FD1C5` |
| Mudmee: Lac and indigo | `#F3E8DA` | `#FFF8EF` | `#1C1426` | `#9B1D3A` | `#FFFFFF` | `#22406E` | `#8F6B12` |
| Mudmee: Night silk | `#2A0F2C` | `#3A1640` | `#FFF0FA` | `#FF6CC0` | `#2A0F2C` | `#2FD3A0` | `#FFC94A` |

| Palette | Story | Care |
|---|---|---|
| Temple red | Gold flames on cinnabar walls | Label primary/accent |
| Gold leaf day | Red and green on gilded cream | Edge |
| Lacquer cabinet | Gold leaf on warm black lacquer | Edge |
| Gilded day | Lacquer buttons with gold labels on pale wood | Label secondary/accent. Edge. State surface |
| Green jar | Gold outlines and enamels on deep green | Label secondary/accent. Edge |
| Pink jar | Pink enamel ground with green and gold | Label primary/secondary |
| Earth wall | Ochre plaster, earth red, dark green, gold | Label primary/secondary. Label primary/accent. Label secondary/accent |
| Dark wall | Early Bangkok dark ground with gold figures | Edge |
| Saturday matinee | Poster yellow, painted red, teal sky |  |
| Night show | Painted faces in deep blue shadow |  |
| Lac and indigo | Natural dyes on raw silk | Edge |
| Night silk | Modern magenta and emerald silk | Label primary/secondary. Edge |

## Web styles

| Style: palette | bg | surface | ink | primary | on-primary | secondary | accent |
|---|---|---|---|---|---|---|---|
| Bento grid: Lunch tray | `#EFECE6` | `#FFFFFF` | `#16181D` | `#2B55D9` | `#FFFFFF` | `#B98100` | `#C9452F` |
| Bento grid: Night console | `#101317` | `#1C2129` | `#EEF1F5` | `#8BD3FF` | `#0E1A24` | `#F7C66B` | `#FF8F7A` |
| Frutiger Aero: Clear sky | `#DDF3FF` | `#FFFFFF` | `#08304A` | `#0A66A8` | `#FFFFFF` | `#2F7F3A` | `#00809A` |
| Frutiger Aero: Aqua evening | `#0B3550` | `#11476B` | `#F2FBFF` | `#7EE0FF` | `#0B3550` | `#A6E57A` | `#FFD66B` |
| Y2K chrome: Silver disc | `#E9E8F2` | `#FFFFFF` | `#15131F` | `#C8137A` | `#FFFFFF` | `#4A4FC9` | `#5E8C00` |
| Y2K chrome: Club chrome | `#0B0B10` | `#1A1A24` | `#F4F4FA` | `#C6FF3D` | `#0B0B10` | `#FF6FC0` | `#B9C2D9` |
| Kinetic type: Stop press | `#F4F1EA` | `#FFFFFF` | `#0D0D0D` | `#FF3B1F` | `#0D0D0D` | `#1F3BFF` | `#A87F00` |
| Kinetic type: Black stage | `#0D0D0D` | `#1C1C1C` | `#F7F7F2` | `#D7FF3A` | `#0D0D0D` | `#FF6E96` | `#4DD8FF` |
| Scrapbook collage: Kraft and tape | `#EADFC9` | `#FFFDF7` | `#2A2118` | `#B93D0B` | `#FFFFFF` | `#2B62A3` | `#2F7A52` |
| Scrapbook collage: Graph paper | `#F3F7FA` | `#FFFFFF` | `#1B2430` | `#C92A62` | `#FFFFFF` | `#A86F00` | `#1C6FC0` |
| Hypercolor: Fruit market | `#FF7DBB` | `#FFE45C` | `#14001F` | `#2A2AFF` | `#FFFFFF` | `#00A85A` | `#C25400` |
| Hypercolor: Acid night | `#1B0033` | `#2B0052` | `#FFF3FF` | `#FF4FAE` | `#1B0033` | `#00E5A0` | `#FFE500` |
| Retro-futurism: Grid at dusk | `#140B33` | `#20124D` | `#F5EEFF` | `#FF6FD8` | `#140B33` | `#3DE8FF` | `#FF9F45` |
| Retro-futurism: Beige box | `#E6E1D3` | `#F5F2E9` | `#1D1B25` | `#3B3FB8` | `#FFFFFF` | `#0B7A6E` | `#B82C63` |
| Skeuomorphic: Brushed aluminium | `#D9DCDF` | `#EEF0F2` | `#1C1F23` | `#B50F2A` | `#FFFFFF` | `#2B6689` | `#8A6200` |
| Skeuomorphic: Walnut console | `#2A1D15` | `#3A291E` | `#F7EBDD` | `#FFB547` | `#2A1D15` | `#8FC9B8` | `#EE8466` |
| Editorial: Newsprint | `#F7F4EE` | `#FFFFFF` | `#111111` | `#B3261E` | `#FFFFFF` | `#1E4E8C` | `#8C6400` |
| Editorial: Night edition | `#121212` | `#1F1F1F` | `#F2EFE9` | `#FF8466` | `#121212` | `#9DB8FF` | `#E6C86E` |
| Raw web: Default | `#FFFFFF` | `#F2F2F2` | `#000000` | `#0000EE` | `#FFFFFF` | `#551A8B` | `#CC0000` |
| Raw web: Terminal | `#0B0B0B` | `#171717` | `#E8E8E8` | `#8AB8FF` | `#0B0B0B` | `#C9A3FF` | `#FF7B7B` |

| Palette | Story | Care |
|---|---|---|
| Lunch tray | White rice, egg yolk and salmon in a pale tray | Outline secondary. Label secondary/accent |
| Night console | Dark tiles with lit widgets |  |
| Clear sky | Sky blue, fresh grass and aqua | Edge |
| Aqua evening | Deep water, green hills and the last sun | Label secondary/accent |
| Silver disc | Pale lilac silver, hot pink, electric blue |  |
| Club chrome | Lime and pink lasers on black | Label secondary/accent. Edge |
| Stop press | Paper, black and one signal red | Label primary/accent. Edge. State surface |
| Black stage | Acid yellow letters on a dark stage | Edge |
| Kraft and tape | Kraft paper, orange marker, ballpoint blue |  |
| Graph paper | Highlighters on squared paper | Edge |
| Fruit market | Pink, mango, ultramarine, lime | Outline secondary, accent. Label secondary/accent |
| Acid night | Hot pink, mint and yellow on violet | Edge |
| Grid at dusk | Magenta and cyan grid under a sunset | Edge |
| Beige box | An old computer case and its start-up screen | Label secondary/accent |
| Brushed aluminium | Metal, red enamel and an amber light | Label primary/accent |
| Walnut console | Walnut panel with lit dials |  |
| Newsprint | Paper, ink and one spot red | Label primary/accent. Edge |
| Night edition | The evening edition in reverse | Edge |
| Default | The browser's own colours: link blue, visited purple | Edge |
| Terminal | Plain text on a dark screen | Label primary/secondary. Edge |

## Movements

| Style: palette | bg | surface | ink | primary | on-primary | secondary | accent |
|---|---|---|---|---|---|---|---|
| Arts and Crafts: Woad and weld | `#EFE8D8` | `#FAF5EA` | `#1E2321` | `#2C4A7A` | `#FFFFFF` | `#9B3B2A` | `#5C6B24` |
| Arts and Crafts: Evening study | `#1F2A24` | `#2B3830` | `#F4EEDC` | `#E2B85C` | `#1F2A24` | `#E8957A` | `#A6BEE0` |
| Art Nouveau: Iris and olive | `#EFE6D2` | `#FBF5E8` | `#23261A` | `#556228` | `#FFFFFF` | `#844464` | `#966414` |
| Art Nouveau: Absinthe night | `#1C2A26` | `#27382F` | `#F3EAD5` | `#C9D86A` | `#1C2A26` | `#E8A9AE` | `#E0B45A` |
| Vienna Secession: Black and gold | `#F4F1EA` | `#FFFFFF` | `#111111` | `#1C1C1C` | `#E2C06A` | `#4E6B4A` | `#8C6A12` |
| Vienna Secession: Gilded hall | `#141414` | `#222222` | `#F5F0E1` | `#D9B65C` | `#141414` | `#A5BDA2` | `#D9897A` |
| Futurism: Machine red | `#EFE9DD` | `#FAF6EE` | `#141414` | `#C4161C` | `#FFFFFF` | `#4A4F55` | `#946C00` |
| Futurism: Night race | `#121315` | `#1E2023` | `#F2F2F0` | `#FF5245` | `#121315` | `#B8BEC6` | `#FFC23D` |
| Dada: Newsprint montage | `#E9E6DF` | `#F7F5F0` | `#141414` | `#C1272D` | `#FFFFFF` | `#4D4D4D` | `#2A6AA8` |
| Dada: Cabaret | `#161414` | `#242020` | `#F1ECE4` | `#FF5E52` | `#161414` | `#CFC8BC` | `#F2D04B` |
| Constructivism: Red wedge | `#F1E9DA` | `#FBF6EC` | `#121212` | `#C8201E` | `#FFFFFF` | `#2A2A2A` | `#7A1411` |
| Constructivism: Black poster | `#141414` | `#232120` | `#F3EBDD` | `#FF4A3A` | `#141414` | `#C9C0B0` | `#E88A80` |
| De Stijl: Composition | `#F4F4F0` | `#FFFFFF` | `#101010` | `#1B3FA0` | `#FFFFFF` | `#D62828` | `#9A7B00` |
| De Stijl: Grey and black | `#1A1A1A` | `#272727` | `#F5F5F0` | `#F6C700` | `#1A1A1A` | `#FF6A5F` | `#6E9BFF` |
| Mid-century modern: Walnut and mustard | `#F3EAD7` | `#FFF8EA` | `#2A1C12` | `#1F6F6B` | `#FFFFFF` | `#A87400` | `#B54E22` |
| Mid-century modern: Lounge | `#2B211A` | `#3A2C22` | `#F6ECDC` | `#F2B84B` | `#2B211A` | `#6FC1B5` | `#EE8A62` |
| Pop art: Ben-Day | `#FFF3C4` | `#FFFFFF` | `#0E0E0E` | `#D9151A` | `#FFFFFF` | `#1F57C3` | `#8F7000` |
| Pop art: Silkscreen | `#2EC4B6` | `#FFF06A` | `#0B0B14` | `#B5105F` | `#FFFFFF` | `#5B2EFF` | `#7A3B00` |
| Op art: Current | `#FFFFFF` | `#F2F2F2` | `#000000` | `#1A1A1A` | `#FFFFFF` | `#C42A22` | `#2D62C8` |
| Op art: Riley stripes | `#F6F1E7` | `#FFFFFF` | `#15151A` | `#1D5FAF` | `#FFFFFF` | `#C2531E` | `#217A52` |
| Psychedelic: Fillmore | `#FF7A1A` | `#FFE066` | `#1A0626` | `#5B1FB3` | `#FFFFFF` | `#1F8FFF` | `#C2105F` |
| Psychedelic: Black light | `#12051F` | `#1E0B33` | `#FCF3FF` | `#B6FF2E` | `#12051F` | `#FF4FD2` | `#FF9A1F` |
| New Wave: Basel | `#F2F2EE` | `#FFFFFF` | `#111111` | `#C8215A` | `#FFFFFF` | `#2F66CC` | `#8F6A00` |
| New Wave: Greiman | `#DDE7F7` | `#FFFFFF` | `#161A2E` | `#6A3FD0` | `#FFFFFF` | `#B8305A` | `#0B7C75` |
| Grunge: Photocopy | `#E6E2DA` | `#F4F1EA` | `#121110` | `#2A2826` | `#E6FF3D` | `#8B1E1E` | `#5E5A52` |
| Grunge: Acid | `#151514` | `#232321` | `#EDEAE2` | `#D4FF2A` | `#151514` | `#FF6A4A` | `#A6A49C` |

| Palette | Story | Care |
|---|---|---|
| Woad and weld | Indigo, madder and willow on linen | Label secondary/accent. Edge |
| Evening study | Lamplight on a dark green room | Label primary/secondary |
| Iris and olive | Olive stems, iris purple, ochre | Label primary/secondary. Label primary/accent. Edge |
| Absinthe night | Green glass, rose and gold in a dark café | Label primary/accent |
| Black and gold | Black squares, gold labels, muted green | Label secondary/accent. Edge. State surface |
| Gilded hall | Gold and sage on a black hall | Label secondary/accent |
| Machine red | Red, metal grey and a speed yellow on cream | Label primary/accent. Edge |
| Night race | Tail lights and chrome after dark | Edge |
| Newsprint montage | Grey newsprint, black, one red | Label primary/secondary. Edge |
| Cabaret | A dark stage with red and yellow posters | Edge |
| Red wedge | Red and black on cream, nothing else | Label secondary/accent. Edge |
| Black poster | Red and cream on black | Edge |
| Composition | Primaries between black lines | Label secondary/accent. Edge |
| Grey and black | Primaries glowing on dark grey |  |
| Walnut and mustard | Teal, mustard and burnt orange on cream | Label secondary/accent. Edge |
| Lounge | A walnut room at cocktail hour |  |
| Ben-Day | Primary red, blue and yellow with black outlines | Label primary/accent. Edge |
| Silkscreen | Turquoise, magenta and orange in flat ink | Outline secondary |
| Current | Black and white with Riley's red and blue | Edge |
| Riley stripes | Warm white with blue, orange and green stripes | Label secondary/accent. Edge |
| Fillmore | Orange and blue that vibrate, purple ink | Outline secondary, accent |
| Black light | Ultraviolet green, pink and orange | Edge |
| Basel | Grey paper, black, a pink and a blue | Label primary/accent. Edge |
| Greiman | Pastel blue screen, purple, pink and teal | Label secondary/accent |
| Photocopy | Toner black on grey paper, acid labels | Label primary/secondary. Label secondary/accent. Edge. State surface |
| Acid | Acid green and red on dirty black |  |

## Moving a palette to another style

Palettes and styles can be swapped, and that is a quick way to something new: Kolam in the Cyanotype palette, or Bauhaus in Night pond. Check two things after swapping:

- Outlined styles (neobrutalism, truck art, Madhubani) accept any brights, because the ink line separates them.
- Styles without outlines (paper cut, isometric, Swiss) need clear steps of lightness between neighbouring colours.

## Adding a palette

Add a row in the same column order, run the checker, and add its story and care notes. A palette without a story usually means the colours were picked at random.
