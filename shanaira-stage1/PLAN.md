# Plan
## Files
src/{store, ui, scenes/{RainbowMeadow,EnchantedForest,BirthdayCastle}, characters, systems (controller, camera, collision, collectibles), missions, rewards, audio}. Only store and ui exist now.
## 3D assets (procedural first, GLB swappable later)
Shanaira (rigged; face/hair replaceable from a photo), unicorn, baby unicorns, forest animals, trees, mushrooms, flowers, crystals, waterfall, castle, cake, balloons.
## Game state
Now: crystals per world, stars, coins, badges, dress, audio, quality. Later: completed mission ids, checkpoint, unlocked items, finaleSeen.
## Progression
Meadow (2 crystals) -> Forest (3) -> Castle (2) -> finale at 7.
## Stages
1 menus and save (this) · 2 three worlds · 3 Shanaira and unicorn · 4 controls and missions · 5 audio, rewards, PWA · 6 finale · 7 testing and optimization
## Risks
- Mobile frame rate: instancing, few shadows, quality setting.
- Character quality: procedural models look simple; a lifelike likeness needs a modelled GLB.
- Touch controls and camera must be easy for a 7-year-old.
- iOS blocks audio until a tap.
- LocalStorage can be cleared, losing progress.
