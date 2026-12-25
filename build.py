import hashlib, json, os, re, struct, zlib
from pathlib import Path
R = Path(__file__).parent; src = Path(os.environ.get('LT_SRC', R / 'src')); dist = Path(os.environ.get('LT_OUT', R / 'dist'))
rd = lambda n: (src / n).read_text()
html = rd('index.html').replace('/*CSS*/', rd('style.css')).replace('/*JS*/', '\n'.join(rd(n + '.js') for n in ['audio', 'engine', 'world', *[f'act{n}' for n in range(2, 5)], 'tides', 'bottles', 'giant', 'art', 'art2', 'light', 'deep', 'glow', 'mood', 'soul', 'hands', 'ui'] if (src / f'{n}.js').exists()))
(dist / 'index.html').write_text(html); (dist / 'low-tide.html').write_text(html)
(dist / 'manifest.json').write_text(json.dumps({'name': 'Low Tide', 'short_name': 'Low Tide', 'start_url': './', 'display': 'standalone', 'background_color': '#17131f', 'theme_color': '#17131f', 'icons': [{'src': 'icon.png', 'sizes': '180x180', 'type': 'image/png'}]}))
ver = hashlib.sha256(html.encode()).hexdigest()[:10]
(dist / 'sw.js').write_text("const V='lowtide-%s';\nself.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(['./','index.html','manifest.json','icon.png'])).then(()=>self.skipWaiting())));\nself.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('lowtide-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));\nself.addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));});\n" % ver)
art = rd('art.js'); pal = dict(re.findall(r"(\w): '(#\w{6})'", re.search(r'const PAL = \{(.*?)\};', art).group(1))); pal.update(h='#3a2c3c', c='#c0453e', d='#7d2738')
rows = [r + r[::-1] for r in re.findall(r"'([^']+)'", re.search(r'front: \[(.*?)\]', art).group(1))]
hx = lambda c: tuple(int(c[i:i + 2], 16) for i in (1, 3, 5)); N, k = 180, 9
px = [[hx('#b8646c') if y < 60 else hx('#e8976a') if y < 100 else hx('#75506a') for _ in range(N)] for y in range(N)]
for j, r in enumerate(rows):
    for i, c in enumerate(r):
        if c != '.':
            for a in range(k):
                for b in range(k): px[18 + j * k + a][18 + i * k + b] = hx(pal[c])
raw = b''.join(b'\0' + bytes(v for p in r for v in p) for r in px)
ch = lambda t, d: struct.pack('>I', len(d)) + t + d + struct.pack('>I', zlib.crc32(t + d))
(dist / 'icon.png').write_bytes(b'\x89PNG\r\n\x1a\n' + ch(b'IHDR', struct.pack('>IIBBBBB', N, N, 8, 2, 0, 0, 0)) + ch(b'IDAT', zlib.compress(raw)) + ch(b'IEND', b''))
print('built', len(html), 'bytes', ver)
