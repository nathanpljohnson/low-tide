# Low Tide

A pixel sword-fighting adventure for your phone. Works offline.

**Play:** https://nathanpljohnson.github.io/low-tide/

![The town](pictures/10-depth-town.png)

On iPhone, open the link in Safari, tap Share, then Add to Home Screen. Open it from the home screen once while online, and after that it works with no internet.

## Thanks

The light, water and mist were written for this game after studying these projects:

- [Yaazarai/GMShaders-Radiance-Cascades](https://github.com/Yaazarai/GMShaders-Radiance-Cascades): light that bounces
- [evanw/webgl-water](https://github.com/evanw/webgl-water): water that bends and focuses light
- [Ameobea/three-good-godrays](https://github.com/Ameobea/three-good-godrays): light you can see in the air
- [KodyJKing/hello-threejs](https://github.com/KodyJKing/hello-threejs): crisp edges on 3D pixels

Spoiler warning: the whole story is in `src/`, `test/` and `dist/`.

Build with `python3 build.py`. Test with `node test/bot.js 2 ok all`. No packages needed.
