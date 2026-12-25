let musicTone = null;
let AC, sound = localStorage.getItem('lowtide-sound') !== 'off';

// Song notation. A tune plays its sections in the order given by `form`.
//   chords: one per bar, or two joined by a comma to split the bar. "G/B" puts B in the bass.
//   lead:   notes such as "c#5" or "bb4"; "-" holds, "." rests, "|" ends a bar.
//   harm, bass, drum: the same notes, or a short pattern that repeats bar by bar.
//           Pattern digits climb the notes of the current chord (0 is the lowest).
//   A bar is `bar` sixteenths long (default 16) and its symbols share it equally.
//   like:   start from another section and change only what is listed.
// Drums: k kick, s snare, h hat, o open hat, t tom, d water drip, w wave on the shore.
const TUNES = {
  title: {
    key: 'Dm', bpm: 76, form: 'I A B C', echo: .35,
    lead: { duty: .25, vol: .075, sus: .7, vib: 9 }, harm: { duty: .125, vol: .032, dec: .3, sus: .2 }, bass: { vol: .12, sus: .7 },
    I: { chords: 'Dm Dm Bb C', lead: '.', harm: '01234321', bass: '0-------', drum: 'w...|....' },
    A: {
      chords: 'Dm Am Gm C Bb Dm/A C Dm', harm: '01232321', bass: '0-----2-', drum: 'w...|....',
      lead: 'a4 - - d5 f5 - e5 -|c5 - - - - - a4 -|bb4 - - d5 g5 - f5 -|e5 - - - - - - -|d5 - - f5 a5 - g5 -|f5 - - - - - d5 -|e5 - - f5 e5 - c5 -|a4 - - - - - . .'
    },
    B: {
      chords: 'Bb C Am Dm Gm Am Bb A', harm: '0-1-2-1-', bass: '0---2---', drum: 'h...h.h.',
      lead: 'f5 - - e5 d5 - f5 -|e5 - - d5 c5 - g4 -|a4 - - bb4 c5 - e5 -|d5 - - - a4 - - -|bb4 - - c5 d5 - g5 -|e5 - - d5 c5 - a4 -|d5 - - c5 bb4 - d5 -|c#5 - - - - - . .'
    },
    C: { like: 'A', harm: '02343432', bass: '0---3-2-', drum: 'w...h...|....h...' }
  },
  pit: {
    key: 'Am', bpm: 92, form: 'A C B', echo: .25,
    lead: { duty: .5, vol: .05, dec: .25, sus: .5, vib: 6 }, harm: { duty: .125, vol: .03, dec: .08, sus: .1 }, bass: { vol: .15, dec: .2, sus: .4 },
    A: {
      chords: 'Am Am F E Am Am Bb E', harm: '..2...1.|..2.3...', bass: '0..0..2.', drum: 'k.......|k.....d.',
      lead: 'e4 - - f4 e4 - . .|. . c5 - b4 - a4 -|a4 - - g4 f4 - . .|. . e4 - g#4 - b4 -|c5 - - b4 a4 - . .|. . e5 - d5 - c5 -|bb4 - - a4 f4 - . .|e4 - - - - - . .'
    },
    B: {
      chords: 'Dm Am Bb F Dm Am E E', harm: '0.1.2.1.', bass: '0-0-0-2-', drum: 'k..k..t.|k..k.tt.',
      lead: 'd4 f4 a4 - - - g4 f4|e4 - - - c4 - e4 -|d4 f4 bb4 - - - a4 g4|a4 - - - f4 - . .|d5 - - c5 a4 - f4 -|e4 - a4 - c5 - b4 a4|g#4 - - - b4 - - -|e4 - - - - - . .'
    },
    C: { like: 'A', harm: '0.1.2.1.|0.2.3.2.', drum: 'k..h..h.|k..h..t.' }
  },
  flats: {
    key: 'Gm', bpm: 122, form: 'A D B C', echo: .22,
    lead: { duty: .25, vol: .078, dec: .3, sus: .65, vib: 8 }, harm: { duty: .5, vol: .03, dec: .15, sus: .45 }, bass: { vol: .14, dec: .25, sus: .6 },
    A: {
      chords: 'Gm F Eb Dm Gm Bb Eb,F Gm', harm: '.1.2.1.2', bass: '0-.02-3-', drum: 'k..hs.h.k.k.s.h.',
      lead: 'g4 - - d5 - - c5 bb4|c5 - - a4 f4 - - -|g4 - - bb4 - - a4 g4|a4 - - - - - d4 f4|g4 - - d5 - - c5 d5|f5 - - d5 bb4 - - -|c5 - - bb4 a4 - f4 -|g4 - - - - - . .'
    },
    D: {
      chords: 'Gm F Eb Dm Gm Bb Eb,F Bb', bass: '0-.02-3-', drum: 'k..hs.h.k.k.s.h.|k..hs.h.k.k.s.ss',
      lead: 'g4 - - d5 - - c5 bb4|c5 - - a4 f4 - - -|g4 - - bb4 - - a4 g4|a4 - - - - - d4 f4|g4 - - d5 - - c5 d5|f5 - - d5 bb4 - - -|eb5 - - d5 c5 - a4 -|bb4 - - - - - bb4 c5',
      harm: 'bb3 - d4 - g4 - - f4|f4 - - c4 a3 - c4 -|bb3 - eb4 - g4 - f4 eb4|f4 - - - d4 - - -|bb3 - d4 - g4 - - bb4|d5 - - bb4 f4 - - -|g4 - - g4 f4 - c4 -|d4 - f4 - d4 - - -'
    },
    B: {
      chords: 'Bb F Gm Dm Eb Bb/D C D', harm: '01232123', bass: '0---2---|0---3-2-', drum: 'k...h...k.k.h...',
      lead: 'd5 - - - - c5 bb4 c5|a4 - - - f4 - a4 -|bb4 - - - - a4 g4 a4|f4 - - - d4 - f4 -|g4 - bb4 - eb5 - - f5|d5 - - bb4 f4 - bb4 -|c5 - - d5 e5 - g5 -|f#5 - - - d5 - - -'
    },
    C: {
      chords: 'Gm Eb Cm D Gm Eb Cm,D Gm', harm: '0-2-3-2-', bass: '0-----2-', drum: 'k.......s.......|k.....k.s.....h.',
      lead: 'g5 - - - - - f5 d5|eb5 - - - - - d5 bb4|c5 - - d5 eb5 - g5 -|d5 - - - a4 - - -|bb4 - - a4 g4 - d5 -|eb5 - - d5 bb4 - g4 -|c5 - bb4 - a4 - f#4 -|g4 - - - - - . .'
    }
  },
  keel: {
    key: 'F', bpm: 104, form: 'A B D C', echo: .12,
    lead: { duty: .5, vol: .055, dec: .2, sus: .5, vib: 7 }, harm: { duty: .25, vol: .032, dec: .1, sus: .25 }, bass: { vol: .14, dec: .2, sus: .4 },
    A: {
      chords: 'F C7/E Dm Bb F/A Gm C7 F', harm: '..1...2.|..1.2.1.', bass: '0-..2-..', drum: 'k.h.h.h.',
      lead: 'c5 - a4 - f4 - a4 c5|bb4 - g4 - e4 - . .|a4 - f4 - d4 - f4 a4|g4 - - f4 d4 - . .|c4 - f4 - a4 - g4 f4|bb4 - a4 g4 d5 - - -|c5 - bb4 a4 g4 - e4 -|f4 - - - - - . .'
    },
    B: {
      chords: 'Bb F Gm Am Bb Bdim C C7', harm: '0-2-1-2-', bass: '0---2---', drum: 'k...h...|k...h.h.',
      lead: 'd5 - - c5 bb4 - f4 -|c5 - - bb4 a4 - f4 -|bb4 - a4 - g4 - d4 -|e4 - g4 - c5 - a4 -|bb4 - - a4 bb4 - d5 -|b4 - - a4 b4 - f5 -|e5 - - d5 c5 - g4 -|bb4 - - - g4 - e4 -'
    },
    C: {
      chords: 'Dm Am Bb F Gm F/A Bb,C F', harm: '32..1.2.', bass: '0-..2-0.', drum: 'k.h.s.h.',
      lead: '. . a4 a4 d5 - - -|. . a4 a4 c5 - - -|. . f4 g4 bb4 - a4 g4|a4 - - - c4 - - -|d4 - g4 - bb4 - a4 g4|a4 - c5 - f5 - - -|d5 - bb4 - g4 - e4 -|f4 - - - - - . .'
    },
    D: { like: 'A', harm: '.1.2.1.2', bass: '0-.02-3-', drum: 'k.h.s.h.|k.h.s.hh' }
  },
  wreck: {
    key: 'Cm', bpm: 138, bar: 12, form: 'A B', echo: .3,
    lead: { duty: .125, vol: .085, dec: .35, sus: .6, vib: 22 }, harm: { duty: .5, vol: .026, dec: .07, sus: .15 }, bass: { vol: .14, dec: .2, sus: .3 },
    A: {
      chords: 'Cm Cm Ab Ab Fm Fm G G Cm Cm Db Db Fm G Cm Cm', harm: '.12', bass: '0..|2..', drum: 't.h|...',
      lead: 'g4 - ab4|g4 - eb4|c5 - b4|c5 - ab4|f4 - g4|ab4 - c5|b4 - -|g4 - .|g4 - ab4|g4 - eb5|db5 - c5|db5 - ab4|c5 - ab4|b4 - f4|eb4 - d4|c4 - .'
    },
    B: {
      chords: 'Ab Ab Eb Eb Fm Fm Cm Cm Ab Ab Gb Gb G G7 G G7', harm: '0.1.2.|3.2.1.', bass: '0--|2--', drum: 't..|..h|t..|.hh',
      lead: 'eb5 - -|- d5 c5|bb4 - -|- ab4 g4|ab4 - c5|f4 - ab4|g4 - -|c4 - .|eb5 - -|- f5 eb5|db5 - -|- bb4 gb4|g4 - b4|d5 - f5|eb5 - d5|b4 - .'
    }
  },
  light: {
    key: 'F#m', bpm: 70, form: 'A B', echo: .45,
    lead: { duty: .5, vol: .05, dec: .6, sus: .5, vib: 10 }, harm: { duty: .125, vol: .036, dec: .25, sus: .1 }, bass: { vol: .12, sus: .75 },
    A: {
      chords: 'F#m D F#m G F#m D Bm C#', harm: '0.2.4.3.', bass: '0-------', drum: '..h.....|......h.',
      lead: 'c#5 - - - - - f#4 -|a4 - - - - - - -|c#5 - - - e5 - c#5 -|b4 - - - - - g4 -|a4 - - - - - c#5 -|f#5 - - - - - d5 -|b4 - - c#5 d5 - b4 -|c#5 - - - f5 - - -'
    },
    B: {
      chords: 'D E A F#m D E C# C#', harm: '0123.321', bass: '0-----2-', drum: 'k.h.....|k.....h.',
      lead: 'f#5 - - e5 d5 - a4 -|b4 - - - g#4 - - -|a4 - - b4 c#5 - e5 -|c#5 - - - a4 - - -|f#4 - a4 - d5 - - -|e5 - - d5 b4 - g#4 -|f5 - - - g#5 - - -|c#5 - - - - - . .'
    }
  },
  drain: {
    key: 'Cm', bpm: 104, form: 'A C B', echo: .35,
    lead: { duty: .25, vol: .068, dec: .25, sus: .55, vib: 7 }, harm: { duty: .125, vol: .034, dec: .1, sus: .2 }, bass: { vol: .15, dec: .3, sus: .6 },
    A: {
      chords: 'Cm G/B Gm/Bb F/A Ab Eb/G Fm G', harm: '43210...', bass: '0--0--0-', drum: 'k.....h.|k..k..d.',
      lead: 'g4 - c5 - eb5 - d5 c5|d5 - - b4 g4 - - -|bb4 - d5 - g4 - f4 g4|a4 - - f4 c4 - - -|ab4 - c5 - eb5 - c5 ab4|bb4 - - g4 eb4 - - -|f4 - ab4 - c5 - ab4 f4|g4 - - - b4 - d5 -'
    },
    B: {
      chords: 'Cm Cm Db Db Cm Bbm Ab G', harm: '4.3.2.1.', bass: '3-2-0---', drum: 'k...s...|k.k.s..t',
      lead: 'c5 b4 g4 eb4 c5 b4 g4 eb4|c5 - - - g4 - - -|db5 c5 ab4 f4 db5 c5 ab4 f4|db5 - - - ab4 - - -|eb5 - - d5 c5 - g4 -|db5 - - c5 bb4 - f4 -|c5 - - bb4 ab4 - eb4 -|g4 - - - - - - -'
    },
    C: { like: 'A', harm: '4321032143210321', bass: '0-00--0-', drum: 'k.h.s.h.|k.hks.h.' }
  },
  plumb: {
    key: 'Eb lydian', bpm: 112, bar: 20, form: 'A C B', echo: .28,
    lead: { duty: .5, vol: .052, dec: .22, sus: .4, vib: 6 }, harm: { duty: .25, vol: .03, dec: .12, sus: .15 }, bass: { vol: .13, dec: .3, sus: .5 },
    A: {
      chords: 'Eb F Eb F Cm Gm F Eb', harm: '..1.2...3.', bass: '0-----2---', drum: 'h.....h...|h.....h.d.',
      lead: 'bb4 - - a4 g4 - eb4 - g4 -|a4 - - g4 f4 - c4 - . .|bb4 - - c5 d5 - bb4 - g4 -|a4 - - - - - c5 - . .|c5 - - bb4 g4 - eb4 - g4 -|bb4 - - a4 g4 - d4 - . .|a4 - - bb4 c5 - a4 - f4 -|g4 - - - - - - - . .'
    },
    B: {
      chords: 'Gm Dm Eb Bb Gm Dm F F', harm: '0-1-2-3-2-', bass: '0-----3-2-', drum: 'k..h..k.h.|k..h..k.d.',
      lead: 'd5 - d5 - bb4 - g4 - bb4 -|a4 - a4 - f4 - d4 - . .|g4 - g4 a4 bb4 - eb5 - d5 -|d5 - - - bb4 - f4 - . .|d5 - d5 - bb4 - g4 - d5 -|f5 - f5 - d5 - a4 - . .|c5 - - d5 c5 - a4 - f4 -|a4 - - - - - - - . .'
    },
    C: { like: 'A', harm: '3.2.1.2.1.', drum: 'k..h..k.h.|k..h..k.d.' }
  },
  deep: {
    key: 'Bm', bpm: 60, form: 'A B', echo: .55,
    lead: { duty: .5, vol: .042, dec: 1, sus: .6, vib: 8 }, harm: { duty: .125, vol: .034, dec: .5, sus: .1 }, bass: { vol: .13, sus: .8 },
    A: {
      chords: 'Bm G Bm C Em G Cmaj7 F#', harm: '4---....|....3---', bass: '0---', drum: 'w.......|......d.',
      lead: 'f#5 - - - - - - -|- - - - d5 - - -|b4 - - - - - - -|c5 - - - - - g4 -|b4 - - - - - - -|- - d5 - g5 - - -|e5 - - - - - b4 -|c#5 - - - a#4 - - -'
    },
    B: {
      chords: 'Bm A G Em Bm A G F#', harm: '0-2-4---|3-2-0---', bass: '0---', drum: 'w.......|...d....',
      lead: 'b4 - - - f#5 - - -|e5 - - - - - c#5 -|d5 - - - g4 - - -|b4 - - - - - - -|d5 - - - f#5 - - -|e5 - - - a5 - - -|g5 - - - - - d5 -|f#5 - - - - - . .'
    }
  },
  city: {
    key: 'Fm', bpm: 108, form: 'A D B C', echo: .1,
    lead: { duty: .5, vol: .06, dec: .2, sus: .6, vib: 6 }, harm: { duty: .25, vol: .034, dec: .09, sus: .3 }, bass: { vol: .15, dec: .15, sus: .4 },
    A: {
      chords: 'Fm Fm Db Eb Fm Cm Db C', harm: '..12..1.', bass: '0.0.2.0.', drum: 'k...s..sk...s.ss',
      lead: 'f4 - - f4 ab4 - g4 f4|c5 - - - c5 - . .|db5 - - c5 bb4 - ab4 -|bb4 - - - eb4 - . .|ab4 - - ab4 c5 - bb4 ab4|g4 - - - eb4 - g4 -|f4 - ab4 - db5 - c5 bb4|c5 - - - e4 - g4 -'
    },
    B: {
      chords: 'Ab Eb Bbm Fm Db Ab Bbm C', harm: '0.012.10', bass: '0-0-2-3-', drum: 'k.h.s.h.k.k.s.h.',
      lead: 'eb5 - - eb5 db5 - c5 -|bb4 - - - g4 - eb4 -|f4 - - f4 bb4 - db5 -|c5 - - - ab4 - . .|f5 - - eb5 db5 - ab4 -|c5 - - bb4 ab4 - eb4 -|db5 - c5 - bb4 - f4 -|g4 - - - c5 - - -'
    },
    C: {
      chords: 'Fm Eb Db C Fm Gb C Fm', harm: '2.2.2-12', bass: '0.0.0-2-', drum: 'k..ss..sk..ssss.',
      lead: 'f5 . f5 . f5 - eb5 f5|g5 - - - eb5 - bb4 -|f5 . f5 . f5 - eb5 db5|e5 - - - c5 - g4 -|ab4 - c5 - f5 - ab5 -|gb5 - - f5 db5 - bb4 -|c5 - e5 - g5 - e5 -|f5 - - - . . . .'
    },
    D: { like: 'A', harm: '2--23-21', bass: '0.002.3.', drum: 'k.hhs.hsk.k.s.ss' }
  },
  boss: {
    key: 'Em', bpm: 160, form: 'A D B C', echo: .08,
    lead: { duty: .25, vol: .075, dec: .15, sus: .6, vib: 8 }, harm: { duty: .125, vol: .036, dec: .06, sus: .25 }, bass: { vol: .16, dec: .1, sus: .5 },
    A: {
      chords: 'Em D C Bm Em G C B', harm: '0.1.2.1.', bass: '00300302', drum: 'k.h.s.h.k.k.s.h.',
      lead: 'e4 . g4 . b4 - a4 g4|a4 - g4 - f#4 - d4 -|e4 . g4 . c5 - b4 a4|b4 - - - a4 - f#4 -|e4 . g4 . b4 - d5 b4|e5 - d5 - b4 - g4 -|c5 - b4 - a4 - g4 -|f#4 - - - d#4 - b3 -'
    },
    B: {
      chords: 'Am D G C Am F#dim B B7', harm: '01210121', bass: '0-002-3-', drum: 'k..ks..kk..ks.s.',
      lead: 'c5 - - b4 a4 - e5 -|d5 - - c5 a4 - f#4 -|b4 - - a4 g4 - d5 -|e5 - - d5 c5 - g4 -|a4 b4 c5 a4 e5 - c5 -|a4 b4 c5 a4 f#5 - c5 -|b4 . b4 . d#5 . d#5 .|f#5 - - - a5 - f#5 d#5'
    },
    C: {
      chords: 'Em F Em F G F Em B', harm: '1..1..1-', bass: '0..0..0-', drum: 'k.hhh.k.hhh.k.s.|k.hhh.k.hhh.ssss',
      lead: 'e5 . . e5 . . e5 -|f5 . . f5 . . f5 -|e5 . . b4 . . e5 -|f5 - e5 - c5 - a4 -|g5 . . d5 . . g5 -|f5 . . c5 . . f5 -|e5 - d5 - b4 - g4 -|f#4 - a4 - b4 - d#5 -'
    },
    D: { like: 'A', harm: '0123212301232123', drum: 'k.hks.h.k.kks.hs' }
  },
  final: {
    key: 'Dm', bpm: 152, form: 'I A B C', echo: .12,
    lead: { duty: .25, vol: .08, dec: .25, sus: .7, vib: 10 }, harm: { duty: .125, vol: .036, dec: .07, sus: .25 }, bass: { vol: .16, dec: .12, sus: .55 },
    I: {
      chords: 'Dm Dm Bb A', harm: '0.0.1.0.', bass: '00.03.20', drum: 'k...k...k.k.ssss',
      lead: 'd4 d4 . d4 f4 . e4 c4|d4 d4 . d4 a4 . g4 f4|bb4 bb4 . bb4 a4 . f4 d4|e4 e4 . e4 c#4 - e4 g4'
    },
    A: {
      chords: 'Dm Am Gm A Bb Dm/A A7 Dm', harm: '0121012101210121', bass: '00300320', drum: 'k.h.s.hkk.k.s.h.',
      lead: 'a4 - d5 - f5 - - e5|- - c5 - a4 - c5 -|bb4 - d5 - g5 - - f5|- - e5 - c#5 - e5 -|d5 - f5 - a5 - - g5|- - f5 - d5 - f5 -|e5 - f5 - e5 - c#5 -|d5 - - - . a4 c5 d5'
    },
    B: {
      chords: 'Eb Dm Eb Dm Gm Dm/F E7 A7', harm: '2.10.21.', bass: '0..0..0.|0.0.0.0.', drum: 'k..k..k.s..k..s.|k.k.s.k.k.k.ssss',
      lead: 'bb5 - g5 - eb5 - g5 -|a5 - f5 - d5 - - -|bb5 - g5 - eb5 - bb5 -|a5 - - - f5 - d5 -|g5 - - a5 bb5 - g5 -|f5 - - g5 a5 - f5 -|e5 - g#5 - b5 - g#5 -|a5 - g5 - e5 - c#5 -'
    },
    C: {
      chords: 'Dm Dm Am Am Gm Gm C A Bb Bb Dm/A Dm/A A7 A7 Dm Dm', harm: '0123212301232123', bass: '0-003-02', drum: 'k.hhs.hhk.k.s.hh|k.hhs.hhk.k.s.ss',
      lead: 'a4 - - - - - d5 -|f5 - - - e5 - - -|c5 - - - - - - -|- - - - a4 - - -|bb4 - - - - - d5 -|g5 - - - f5 - - -|e5 - - - - - - -|- - - - c#5 - e5 -|d5 - - - - - f5 -|a5 - - - g5 - - -|f5 - - - - - - -|- - - - d5 - f5 -|e5 - - - - - f5 -|e5 - - - c#5 - - -|d5 - - - - - - -|- - - - . . . .'
    }
  },
  sad: {
    key: 'Am', bpm: 66, form: 'A B', echo: .3,
    lead: { duty: .5, vol: .055, dec: .5, sus: .6, vib: 10 }, harm: { duty: .25, vol: .026, dec: .3, sus: .3 }, bass: { vol: .11, sus: .7 },
    A: {
      chords: 'Am Em/G F E F C/G E7 Am', harm: '..1-2-1-', bass: '0-------',
      lead: 'e4 - - a4 c5 - b4 -|g4 - - - - - e4 -|f4 - - a4 d5 - c5 -|b4 - - - - - - -|a4 - - c5 e5 - d5 -|c5 - - - - - a4 -|b4 - - c5 b4 - g#4 -|a4 - - - - - . .'
    },
    B: {
      chords: 'F C Dm E F C/E E7 Am', harm: '0-1-2-1-', bass: '0---2---',
      lead: 'c5 - - b4 a4 - c5 -|g4 - - - e4 - - -|f4 - - g4 a4 - c5 -|b4 - - - . . . .|a4 - - g4 f4 - a4 -|e4 - - - c5 - - -|b4 - - a4 g#4 - b4 -|a4 - - - - - . .'
    }
  },
  end: {
    key: 'D', bpm: 88, form: 'A B D C', echo: .25,
    lead: { duty: .25, vol: .075, dec: .4, sus: .7, vib: 9 }, harm: { duty: .5, vol: .034, dec: .25, sus: .45 }, bass: { vol: .14, dec: .4, sus: .65 },
    A: {
      chords: 'D A/C# G A Bm D/A Em7,A D', harm: '01232123', bass: '0-----2-', drum: 'w...|....',
      lead: 'a4 - - d5 f#5 - e5 -|c#5 - - - - - a4 -|b4 - - d5 g5 - f#5 -|e5 - - - - - - -|d5 - - f#5 a5 - g5 -|f#5 - - - - - d5 -|e5 - - f#5 e5 - c#5 -|d5 - - - - - . .'
    },
    B: {
      chords: 'G A F#m Bm Em7 F#m G A', harm: '0-2-1-2-', bass: '0---2---', drum: 'k...h...k.k.h...',
      lead: 'b5 - - a5 g5 - b5 -|a5 - - g5 e5 - c#5 -|f#5 - - g5 a5 - f#5 -|d5 - - - f#5 - - -|g5 - - f#5 e5 - g5 -|a5 - - g5 f#5 - c#5 -|d5 - - e5 g5 - b5 -|a5 - - - - - - -'
    },
    D: {
      chords: 'D A/C# G A Bm D/A Em7 A7 D D', bass: '0-0-2-3-', drum: 'k..hs.h.k.k.s.h.',
      lead: 'a4 - - d5 f#5 - e5 -|c#5 - - - - - a4 -|b4 - - d5 g5 - f#5 -|e5 - - - - - - -|d5 - - f#5 a5 - g5 -|f#5 - - - - - d5 -|b5 - - a5 g5 - e5 -|c#5 - e5 - g5 - f#5 e5|d5 - - - - - - -|- - - - . . . .',
      harm: 'f#4 - - a4 d5 - a4 -|a4 - - - - - e4 -|g4 - - b4 d5 - d5 -|c#5 - - - a4 - - -|b4 - - d5 f#5 - d5 -|d5 - - - - - a4 -|g5 - - e5 e5 - b4 -|a4 - c#5 - e5 - d5 c#5|a4 - - - f#4 - a4 -|f#4 - - - - - - -'
    },
    C: {
      chords: 'G D/F# Em7 D', harm: '0123432.', bass: '0-------', drum: 'w...|....',
      lead: 'b4 - d5 - g5 - - -|f#5 - - - a5 - - -|g5 - - e5 b4 - e5 -|d5 - - - - - . .'
    }
  }
};

const AUDIO = (() => {
  const LOOKAHEAD = .2, HARM_FLOOR = 57, BASS_FLOOR = 40;
  const PITCH = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
  const QUALITY = { '': [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 7, 10], m7: [0, 3, 7, 10], maj7: [0, 4, 7, 11], dim: [0, 3, 6] };
  const hz = m => 440 * 2 ** ((m - 69) / 12);
  const pitchClass = s => (PITCH[s[0].toLowerCase()] + (s[1] === '#' ? 1 : s[1] === 'b' ? 11 : 0)) % 12;

  function midi(s) {
    if (!/^[a-g][#b]?\d$/.test(s)) throw Error('bad note ' + s);
    return PITCH[s[0]] + (s[1] === '#' ? 1 : s.length === 3 ? -1 : 0) + 12 * (+s.slice(-1) + 1);
  }
  function chord(s) {
    const m = /^([A-G][#b]?)([a-z0-9]*)(?:\/([A-G][#b]?))?$/.exec(s);
    if (!m || !QUALITY[m[2]]) throw Error('bad chord ' + s);
    return { tones: QUALITY[m[2]].map(i => (i + pitchClass(m[1])) % 12), bass: pitchClass(m[3] || m[1]) };
  }
  function climb(tones, from, n) {
    let m = from;
    for (; ; m++) if (tones.includes(m % 12) && n-- === 0) return m;
  }
  const PICK = {
    lead: midi,
    harm: (s, c) => climb(c.tones, HARM_FLOOR, +s),
    bass: (s, c) => climb(c.tones, climb([c.bass], BASS_FLOOR, 0), +s),
    drum: s => s
  };

  function compile(name) {
    const tune = TUNES[name], bar = tune.bar || 16, song = { step: 15 / tune.bpm, bar };
    const sections = tune.form.split(' ').map(k => ({ ...tune[tune[k].like], ...tune[k] }));
    for (const voice in PICK) {
      const notes = [];
      let pos = 0, held = null;
      for (const sec of sections) {
        const chords = sec.chords.split(' ').map(c => c.split(',').map(chord));
        const text = sec[voice] || '.', literal = voice !== 'drum' && /[a-g][#b]?\d/.test(text), bars = text.split('|');
        if (literal ? bars.length !== chords.length : chords.length % bars.length) throw Error(`${name} ${voice}: ${bars.length} bars for ${chords.length} chords`);
        chords.forEach((c, i) => {
          const symbols = literal ? bars[i].split(' ') : [...bars[i % bars.length]], len = bar / symbols.length;
          if (len % 1) throw Error(`${name} ${voice}: uneven bar "${bars[i % bars.length]}"`);
          symbols.forEach((s, j) => {
            if (s === '-') { if (held) held.len += len; }
            else if (s === '.') held = null;
            else notes[pos] = held = { n: (literal ? midi : PICK[voice])(s, c[Math.floor(j * c.length / symbols.length)]), len };
            pos += len;
          });
        });
      }
      notes.length = pos;
      song[voice] = notes;
    }
    song.length = song.lead.length;
    return song;
  }

  const songs = {}, waves = {}, lastPlayed = {};
  let sfxBus, musicBus, noiseBuffer, playing = null;

  function setup() {
    const limiter = AC.createDynamicsCompressor();
    limiter.threshold.value = -10; limiter.ratio.value = 8; limiter.attack.value = .002; limiter.release.value = .12;
    limiter.connect(AC.destination);
    sfxBus = AC.createGain(); sfxBus.gain.value = 1.3; sfxBus.connect(limiter);
    musicBus = AC.createGain(); musicBus.gain.value = .36; musicTone = AC.createBiquadFilter(); musicTone.type = 'lowpass'; musicTone.frequency.value = 16000; musicBus.connect(musicTone); musicTone.connect(limiter);
    noiseBuffer = AC.createBuffer(1, AC.sampleRate * 2, AC.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = i % 2 ? data[i - 1] : Math.random() * 2 - 1;
    setInterval(tick, 40);
  }

  // `shape` is a pulse duty from 0 to 1, 'bass' for the wave voice, or a built-in oscillator type.
  function setShape(osc, shape) {
    if (typeof shape === 'string' && shape !== 'bass') { osc.type = shape; return; }
    if (!waves[shape]) {
      const size = shape === 'bass' ? 9 : 48, re = new Float32Array(size), im = new Float32Array(size);
      // The upper harmonics keep the bass audible on a phone speaker.
      for (let n = 1; n < size; n++) if (shape === 'bass') im[n] = 1 / n ** 1.3; else re[n] = 2 * Math.sin(Math.PI * n * shape) / (Math.PI * n);
      waves[shape] = AC.createPeriodicWave(re, im);
    }
    osc.setPeriodicWave(waves[shape]);
  }

  function run(src, nodes, from, to, live) {
    const done = () => { nodes.forEach(n => n.disconnect()); src.onended = null; if (live) live.delete(done); };
    if (live) live.add(done);
    src.onended = done;
    src.start(from);
    src.stop(to);
  }

  function musicNote(inst, shape, note, at, song, tune) {
    const len = note.len * song.step, osc = AC.createOscillator(), env = AC.createGain(), nodes = [osc, env], v = inst.vol, end = at + len;
    setShape(osc, shape);
    osc.frequency.setValueAtTime(hz(note.n), at);
    // Gains default to 1, which can leak one loud sample when a start time rounds down.
    env.gain.value = 0;
    env.gain.setValueAtTime(0, at);
    env.gain.linearRampToValueAtTime(v, at + .008);
    env.gain.setTargetAtTime(v * inst.sus, at + .01, inst.dec || .4);
    env.gain.setTargetAtTime(0, end - .03, .015);
    osc.connect(env); env.connect(tune.bus);
    if (inst.vib && len > .45) {
      const lfo = AC.createOscillator(), depth = AC.createGain();
      lfo.frequency.value = 5.2;
      depth.gain.setValueAtTime(0, at + .2);
      depth.gain.linearRampToValueAtTime(inst.vib, at + .5);
      lfo.connect(depth); depth.connect(osc.detune);
      lfo.start(at); lfo.stop(end + .06);
      nodes.push(lfo, depth);
    }
    run(osc, nodes, at, end + .06, tune.live);
  }

  function tone(shape, freq, dur, vol, o = {}) {
    const t = o.t || AC.currentTime + (o.at || 0), osc = AC.createOscillator(), env = AC.createGain();
    setShape(osc, shape);
    osc.frequency.setValueAtTime(freq, t);
    if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, t + (o.glide || dur));
    env.gain.value = 0;
    env.gain.setValueAtTime(.0001, t);
    env.gain.linearRampToValueAtTime(vol, t + (o.attack || .002));
    env.gain.exponentialRampToValueAtTime(.0001, t + dur);
    osc.connect(env); env.connect(o.out || sfxBus);
    run(osc, [osc, env], t, t + dur + .01, o.live);
  }
  function noise(dur, vol, freq, o = {}) {
    if (o.type === 'bandpass') vol *= 2.5;
    const t = o.t || AC.currentTime + (o.at || 0), src = AC.createBufferSource(), filter = AC.createBiquadFilter(), env = AC.createGain();
    src.buffer = noiseBuffer; src.loop = true;
    filter.type = o.type || 'lowpass';
    filter.frequency.setValueAtTime(freq, t);
    if (o.to) filter.frequency.exponentialRampToValueAtTime(o.to, t + dur);
    env.gain.value = 0;
    env.gain.setValueAtTime(.0001, t);
    env.gain.linearRampToValueAtTime(vol, t + (o.attack || .001));
    env.gain.exponentialRampToValueAtTime(.0001, t + dur);
    src.connect(filter); filter.connect(env); env.connect(o.out || sfxBus);
    run(src, [src, filter, env], t, t + dur + .01, o.live);
  }

  const DRUMS = {
    k: o => { tone('triangle', 170, .14, .3, { ...o, to: 45, glide: .09 }); noise(.02, .08, 2500, o); },
    s: o => { noise(.12, .13, 5500, o); tone('triangle', 230, .07, .12, { ...o, to: 130 }); },
    h: o => noise(.035, .06, 7000, { ...o, type: 'highpass' }),
    o: o => noise(.16, .06, 6500, { ...o, type: 'highpass' }),
    t: o => { tone('triangle', 120, .28, .24, { ...o, to: 58 }); noise(.05, .06, 700, o); },
    d: o => tone('sine', 900, .09, .07, { ...o, to: 1900 }),
    w: o => noise(4.2, .05, 350, { ...o, to: 1100, attack: 1.9 })
  };

  function start(name) {
    const song = songs[name] = songs[name] || compile(name), bus = AC.createGain(), echo = AC.createDelay(1), wet = AC.createGain();
    echo.delayTime.value = Math.min(.9, song.step * 3);
    wet.gain.value = TUNES[name].echo;
    bus.connect(musicBus); bus.connect(echo); echo.connect(wet); wet.connect(musicBus); wet.connect(echo);
    playing = { name, song, bus, echo, wet, live: new Set(), pos: 0, next: AC.currentTime + .08 };
  }
  function stop() {
    if (!playing) return;
    const { bus, echo, wet, live } = playing, t = AC.currentTime;
    playing = null;
    for (const g of [bus.gain, wet.gain]) { g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0, t + .08); }
    setTimeout(() => { [...live].forEach(done => done()); [bus, echo, wet].forEach(n => n.disconnect()); }, 150);
  }
  function tick() {
    if (!sound || document.hidden) return stop();
    if (AC.state !== 'running') return;
    const want = typeof music === 'function' && music() || '';
    if (want !== (playing ? playing.name : '')) { stop(); if (TUNES[want]) start(want); }
    if (!playing) return;
    const { song, name } = playing, inst = TUNES[name], now = AC.currentTime;
    if (playing.next < now) playing.next = now + .05;
    for (; playing.next < now + LOOKAHEAD; playing.next += song.step, playing.pos = (playing.pos + 1) % song.length) {
      const { pos, next } = playing, { lead, harm, bass, drum } = song;
      if (lead[pos]) musicNote(inst.lead, inst.lead.duty, lead[pos], next, song, playing);
      if (harm[pos]) musicNote(inst.harm, inst.harm.duty, harm[pos], next, song, playing);
      if (bass[pos]) musicNote(inst.bass, 'bass', bass[pos], next, song, playing);
      if (drum[pos]) DRUMS[drum[pos].n]({ t: next, out: playing.bus, live: playing.live });
    }
  }

  const arp = (shape, notes, gap, dur, vol) => notes.split(' ').forEach((n, i) => tone(shape, hz(midi(n)), dur, vol, { at: i * gap }));
  const vary = f => f * (.95 + Math.random() * .1);
  const thump = (vol, from = 190, dur = .16) => tone('triangle', from, dur, vol, { to: 42, glide: dur * .6 });
  const FX = {
    swing: () => noise(.1, .16, vary(1800), { to: 6500, type: 'bandpass' }),
    spin: () => { noise(.3, .22, 1200, { to: 6000, type: 'bandpass' }); tone(.25, 260, .26, .06, { to: 880 }); },
    axe: () => { noise(.17, .24, vary(700), { to: 2600, type: 'bandpass' }); thump(.18, 130, .14); },
    sickle: () => { noise(.06, .16, 3500, { to: 8000, type: 'bandpass' }); noise(.07, .14, 7500, { to: 3000, type: 'bandpass', at: .07 }); },
    spear: () => { noise(.07, .2, 5000, { to: 1500, type: 'bandpass' }); tone(.125, vary(900), .07, .05, { to: 320 }); },
    star: () => { noise(.04, .4, 6000); thump(.65, 240, .42); noise(.45, .34, 1600, { to: 120 }); tone(.5, 70, .3, .13, { to: 32 }); tone(.125, 1480, .22, .045, { at: .02, to: 1390 }); },
    hook: () => { noise(.12, .1, 2500, { type: 'bandpass' }); tone(.25, 200, .17, .07, { to: 760 }); },
    hit: () => { noise(.025, .32, 7000); noise(.09, .2, 2000, { to: 500, at: .01 }); thump(.34, vary(240), .12); tone(.25, vary(330), .07, .09, { to: 110 }); },
    counter: () => { noise(.03, .4, 9000); thump(.5, 280, .2); tone(.125, 1175, .1, .12); tone(.125, 1760, .28, .13, { at: .05 }); tone(.25, 2637, .22, .05, { at: .05 }); noise(.16, .16, 3500, { type: 'highpass', at: .01 }); },
    clang: () => { noise(.02, .16, 8000); tone(.125, 1480, .12, .18, { to: 1390 }); tone(.25, 2093, .08, .1); },
    hurt: () => { noise(.06, .22, 1800); tone(.5, 300, .24, .15, { to: 75 }); },
    kill: () => { noise(.24, .26, 3000, { to: 250 }); tone(.25, 480, .2, .1, { to: 55 }); thump(.28, 160, .16); },
    boom: () => { noise(.03, .34, 5000); thump(.6, 150, .4); noise(.5, .36, 1100, { to: 90 }); },
    die: () => arp(.25, 'e4 c4 a3 f3 d3', .17, .34, .11),
    tell: () => tone(.25, 990, .1, .2, { to: 1175 }),
    charge: () => tone('sawtooth', 110, .38, .11, { to: 280, attack: .1 }),
    spit: () => { noise(.05, .1, 1500); tone(.5, 520, .13, .13, { to: 170 }); },
    zap: () => { tone('sawtooth', 1200, .16, .13, { to: 1800 }); tone(.125, 640, .13, .09, { to: 2100 }); },
    cut: () => noise(.08, .14, vary(4200), { to: 1800, type: 'bandpass' }),
    magic: () => { arp(.125, 'd5 a5 e6 a6', .045, .2, .07); tone('sine', 420, .35, .1, { to: 1300 }); },
    freeze: () => { arp(.125, 'b6 f#6 c#6 g#5', .04, .16, .055); noise(.35, .09, 6000, { type: 'highpass', attack: .05 }); },
    burn: () => { noise(.5, .24, 500, { to: 2200, attack: .06 }); noise(.3, .1, 3000, { to: 900, type: 'bandpass', at: .08 }); tone('sawtooth', 90, .3, .07, { to: 170 }); },
    spark: () => [0, .05, .09, .15].forEach((at, i) => { tone(.125, vary(1500 + i * 280), .04, .08, { to: 420, at }); noise(.03, .13, 5000, { type: 'highpass', at }); }),
    mend: () => { arp('triangle', 'f4 a4 c5 f5 a5', .09, .4, .16); arp(.125, 'a5 c6 f6', .12, .3, .028); },
    heal: () => arp('triangle', 'e5 a5', .08, .16, .22),
    item: () => { arp(.25, 'g4 c5 e5 a5 g5', .075, .18, .09); arp('triangle', 'c4 e4 g4', .15, .24, .14); },
    level: () => { arp(.25, 'f4 a4 c5 g5 e5 f5 a5', .085, .26, .09); arp('triangle', 'f3 c4 bb3 f4', .17, .3, .18); },
    secret: () => { arp(.125, 'd5 g5 a5 d6 b5 e6 f#6', .08, .3, .08); arp('triangle', 'g4 b4 d5 a5', .14, .4, .13); },
    key: () => { noise(.03, .1, 6000, { type: 'highpass' }); arp(.125, 'b5 e6 b6', .06, .16, .08); },
    coin: () => arp(.25, 'a5 d6', .05, .11, .08),
    save: () => { arp('triangle', 'd4 a4 d5 f#5', .13, .5, .16); arp(.125, 'a5 d6', .26, .4, .026); },
    door: () => { noise(.32, .22, 900, { to: 200 }); tone(.5, 105, .26, .08, { to: 72 }); thump(.22, 110, .14); },
    step: () => noise(.04, .1, vary(900)),
    splash: () => { noise(.28, .22, 3200, { to: 600 }); tone('sine', 380, .1, .09, { to: 900, at: .04 }); tone('sine', 520, .08, .06, { to: 1200, at: .13 }); },
    bell: () => [[1, 1.8, .18], [2, 1.2, .09], [2.4, .9, .07], [3, .6, .05], [4.5, .35, .035]].forEach(([k, dur, vol]) => tone('sine', 293.7 * k, dur, vol)),
    flash: () => { noise(.02, .12, 3500); tone(.5, 740, .09, .05, { at: .02 }); tone('sine', 1480, .3, .09, { at: .02 }); },
    blip: () => tone(.5, vary(620), .035, .07)
  };

  function play(name) {
    if (!sound || !AC || AC.state !== 'running' || !FX[name]) return;
    const now = AC.currentTime;
    if (now - lastPlayed[name] < .03) return;
    lastPlayed[name] = now;
    FX[name]();
  }

  return { FX, compile, midi, setup, play };
})();

function wake() {
  if (!AC) {
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!Context) return;
    AC = new Context();
    AUDIO.setup();
  }
  if (AC.state !== 'running') { const p = AC.resume(); if (p && p.catch) p.catch(() => {}); }
}
function sfx(name) { AUDIO.play(name); }
