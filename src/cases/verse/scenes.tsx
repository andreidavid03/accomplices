import { Books, Foreground, Glow, Layer, Room, Shaft, Specks, VGrad, Waves, rng, W, H, type Rig } from '../../gfx/sceneKit'
import { encipher } from '../../engine/cipher'
import type { SceneProps } from '../registry'

/* ---------- 1. Marlow Sands ---------- */

function Beach({ flags }: SceneProps) {
  const r = rng(1949)
  return (
    <>
      <Layer depth={-12}>
        <defs>
          <VGrad id="beachSky" stops={[[0, '#2b3566'], [0.35, '#8a5a86'], [0.62, '#f08a5d'], [0.8, '#ffd29a']]} />
          <VGrad id="beachSand" stops={[[0, '#b98a5a'], [1, '#3a2a22']]} />
        </defs>
        <rect width={W} height={H} fill="url(#beachSky)" />
        <Glow x={210} y={452} r={420} color="#ffe2a8" o={0.85} />
        <circle cx="210" cy="452" r="46" fill="#fff3d0" />
        {[[520, 150, 600, 22], [1000, 90, 760, 26], [300, 250, 520, 18], [1300, 230, 520, 20]].map(([x, y, w, h], i) => (
          <ellipse key={i} className="fx-bob" style={{ animationDuration: `${18 + i * 5}s` }} cx={x} cy={y} rx={w / 2} ry={h} fill="#ffb07a" opacity="0.4" filter="url(#softBlur)" />
        ))}
      </Layer>

      <Layer depth={-8}>
        {/* the sea, and the long light on it */}
        <rect x="0" y="456" width="760" height="200" fill="#5b6fb8" />
        <Waves y={456} rows={5} color="#2a3566" colorFar="#c98a8a" seed={5} amp={5} />
        <Shaft points="150,456 270,456 520,700 -120,700" color="#ffe2a8" o={0.55} />
      </Layer>

      <Layer depth={-4}>
        {/* the esplanade: house, car, shop, all in silhouette against the dawn */}
        <path d="M560 456H1600V900H560Z" fill="#1a1626" />
        {/* Norfolk pines */}
        {[640, 760, 1500].map((x, i) => (
          <g key={x} fill="#0c0a14">
            <rect x={x - 5} y={150 + i * 12} width="10" height="320" />
            {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${x} ${160 + i * 12 + k * 30}l${-28 - k * 6} ${22}h${56 + k * 12}Z`} />)}
          </g>
        ))}
        {/* the first house */}
        <path d="M1010 230 1130 150 1250 230Z" fill="#0f0d18" /><rect x="1030" y="230" width="200" height="150" fill="#16131f" />
        <rect x="1010" y="270" width="240" height="10" fill="#0f0d18" /><rect x="1020" y="280" width="8" height="100" fill="#0f0d18" /><rect x="1232" y="280" width="8" height="100" fill="#0f0d18" />
        <rect x="1060" y="290" width="46" height="50" fill="#ffcf8a" opacity="0.75" /><Glow x={1083} y={315} r={60} color="#ffcf8a" o={0.5} />
        <rect x="1150" y="290" width="40" height="90" fill="#0a0810" /><rect x="1196" y="300" width="20" height="14" fill="#c9a04e" opacity="0.8" />
        <path d="M1000 380H1260V392H1000Z" fill="#0f0d18" />
        {Array.from({ length: 14 }, (_, i) => <rect key={i} x={1000 + i * 19} y="360" width="5" height="22" fill="#2a2636" />)}
        {/* the chemist's */}
        <rect x="1280" y="210" width="240" height="180" fill="#14111c" /><rect x="1270" y="198" width="260" height="20" fill="#0c0a14" />
        <rect x="1300" y="250" width="110" height="100" fill="#bfe6c8" opacity="0.8" /><Glow x={1355} y={300} r={130} color="#bfe6c8" o={0.55} flicker />
        <rect x="1352" y="250" width="4" height="100" fill="#14111c" /><circle cx="1330" cy="320" r="14" fill="#c8443a" opacity="0.7" /><circle cx="1380" cy="322" r="12" fill="#3f7fa8" opacity="0.7" />
        <rect x="1440" y="270" width="54" height="120" fill="#0a0810" />
        <text x="1400" y="238" textAnchor="middle" fontFamily="Special Elite, monospace" fontSize="17" fill="#e9e2d0" opacity="0.85">A. PIKE · CHEMIST</text>
        {/* lamp standard at the head of the steps */}
        <rect x="846" y="250" width="7" height="200" fill="#0c0a14" /><path d="M830 250H870L862 236H838Z" fill="#0c0a14" /><circle cx="850" cy="256" r="7" fill="#ffe2a8" opacity="0.6" />
        {/* the grey Hillman */}
        <g>
          <path d="M900 372C900 344 918 336 944 334L972 304C980 296 992 294 1004 294H1072C1088 294 1098 300 1106 312L1122 336C1140 340 1152 350 1152 372V386H900Z" fill="#6a6f7a" />
          <path d="M982 310H1030V334H960Z M1040 310H1078C1086 310 1090 314 1094 320L1104 334H1040Z" fill="#1d2233" /><rect x="1040" y="318" width="60" height="16" fill="#0a0c14" />
          <path d="M900 372H1152" stroke="#9aa0ac" strokeWidth="3" /><circle cx="950" cy="388" r="22" fill="#0a0810" /><circle cx="950" cy="388" r="9" fill="#9aa0ac" /><circle cx="1104" cy="388" r="22" fill="#0a0810" /><circle cx="1104" cy="388" r="9" fill="#9aa0ac" />
          {flags.has('ch.1') && !flags.has('ev.book') && <rect x="1056" y="322" width="22" height="10" fill="#8c1f2b" />}
        </g>
        <rect x="560" y="410" width="1040" height="50" fill="#221d2e" />
      </Layer>

      <Layer depth={0}>
        {/* the seawall and the steps */}
        <path d="M0 500H1600V640H0Z" fill="#3a3040" />
        {Array.from({ length: 5 }, (_, row) => Array.from({ length: 18 }, (_, i) => (
          <rect key={`${row}-${i}`} x={i * 94 - (row % 2) * 47} y={500 + row * 28} width="90" height="25" fill="#000" opacity={0.06 + r() * 0.12} />
        )))}
        <rect x="0" y="488" width={W} height="16" fill="#55495a" />
        <path d="M700 488H860V640H700Z" fill="#1c1626" />
        {Array.from({ length: 6 }, (_, i) => <rect key={i} x={700 + i * 4} y={500 + i * 24} width={160 - i * 4} height="12" fill="#6a5c6e" />)}
        <path d="M700 488V640M860 488V640" stroke="#9a8a9a" strokeWidth="5" />
        {/* the sand */}
        <path d="M0 640H1600V900H0Z" fill="url(#beachSand)" />
        <path d="M0 640C200 652 420 636 640 650S1200 640 1600 652V664H0Z" fill="#000" opacity="0.25" />
        {/* where he sat: the hollow against the wall, and the place the cigarette fell */}
        <ellipse cx="640" cy="672" rx="90" ry="20" fill="#000" opacity="0.35" /><path d="M580 640C590 600 690 600 700 640Z" fill="#000" opacity="0.28" />
        <path d="M660 676 760 700M640 680 730 716" stroke="#000" strokeOpacity="0.25" strokeWidth="10" strokeLinecap="round" />
        <rect x="612" y="662" width="14" height="4" rx="2" fill="#f4f1e6" transform="rotate(20 619 664)" />
        {/* footprints in the dry sand */}
        {Array.from({ length: 9 }, (_, i) => <ellipse key={i} cx={690 - i * 34} cy={690 + i * 9 + (i % 2) * 12} rx="11" ry="5" fill="#000" opacity="0.22" transform={`rotate(-18 ${690 - i * 34} ${690 + i * 9})`} />)}
        {Array.from({ length: 9 }, (_, i) => <ellipse key={`b${i}`} cx={720 - i * 34} cy={704 + i * 9 + (i % 2) * 12} rx="11" ry="5" fill="#000" opacity="0.14" transform={`rotate(-18 ${720 - i * 34} ${704 + i * 9})`} />)}
        {/* tide line of kelp, and a glint in it */}
        <path d="M300 800C460 760 620 790 780 770S1100 750 1300 772" fill="none" stroke="#2a2a1c" strokeWidth="12" strokeLinecap="round" opacity="0.7" />
        <path d="M340 806C480 780 640 800 800 780S1080 768 1260 784" fill="none" stroke="#3f3a22" strokeWidth="5" strokeLinecap="round" opacity="0.7" />
        <circle className="fx-twinkle" cx="900" cy="762" r="5" fill="#fff" /><Glow x={900} y={762} r={34} color="#ffffff" o={0.4} />
        {/* the tide coming in on the left */}
        <path className="fx-swell" d="M-80 700C60 680 160 720 260 700S320 760 220 800 20 820 -80 800Z" fill="#c9a0a8" opacity="0.4" />
      </Layer>

      <Layer depth={14}>
        <Foreground d="M1320 900C1340 820 1440 790 1520 800C1570 806 1600 820 1600 900Z" fill="#0c0810" />
        <Foreground d="M-20 900V850C80 830 220 836 320 880V900Z" fill="#0c0810" />
        <Specks seed={3} n={26} y={520} h={300} color="#ffe2a8" max={1.6} twinkle />
      </Layer>
    </>
  )
}

/* ---------- 2. The Property Room ---------- */

function PropertyRoom({ flags }: SceneProps) {
  return (
    <>
      <Layer depth={-5}>
        <Room wall="#4a5a4e" wallLow="#1a221c" floor="#0e0c0a" floorFar="#3a3026" horizon={650} boards={12} />
        <rect y="430" width={W} height="220" fill="#27332a" /><rect y="426" width={W} height="8" fill="#141a15" />
        <rect width={W} height="50" fill="#141a15" />
      </Layer>

      <Layer depth={-9}>
        {/* the window, and the morning through a venetian blind */}
        <rect x="1180" y="110" width="320" height="300" fill="#ffd9a0" />
        {Array.from({ length: 15 }, (_, i) => <rect key={i} x="1180" y={110 + i * 20} width="320" height="12" fill="#2a2a26" />)}
        <rect x="1168" y="98" width="344" height="16" fill="#141a15" /><rect x="1168" y="410" width="344" height="14" fill="#141a15" />
        <path d="M1340 110V410" stroke="#8a8474" strokeWidth="2" />
      </Layer>

      <Layer depth={-3}>
        {/* slatted light falling across the room */}
        {Array.from({ length: 9 }, (_, i) => (
          <Shaft key={i} points={`1180,${118 + i * 32} 1500,${118 + i * 32} ${700 - i * 20},${520 + i * 44} ${240 - i * 30},${520 + i * 44}`} color="#ffd9a0" o={0.1} x1={1} x2={0} y2={0} />
        ))}
        {/* ceiling fan */}
        <rect x="796" y="50" width="8" height="50" fill="#0c0f0c" /><circle cx="800" cy="106" r="16" fill="#141a15" />
        <g className="fx-fan" style={{ transformOrigin: '800px 106px' }}>
          <ellipse cx="800" cy="106" rx="190" ry="12" fill="#0c0f0c" opacity="0.8" /><ellipse cx="800" cy="106" rx="12" ry="60" fill="#0c0f0c" opacity="0.5" />
        </g>
        {/* notice board with the sergeant's notes */}
        <rect x="230" y="320" width="210" height="200" fill="#5a4028" /><rect x="240" y="330" width="190" height="180" fill="#8a6f4a" />
        <rect x="256" y="346" width="90" height="120" fill="#e6dcc0" transform="rotate(-3 300 406)" />{Array.from({ length: 8 }, (_, i) => <rect key={i} x="266" y={362 + i * 12} width={50 + ((i * 17) % 24)} height="2.500" fill="#2a2318" opacity="0.6" transform="rotate(-3 300 406)" />)}
        <rect x="356" y="360" width="60" height="76" fill="#cfc8b4" transform="rotate(4 386 398)" /><ellipse cx="386" cy="390" rx="16" ry="20" fill="#5a544a" transform="rotate(4 386 398)" />
        <circle cx="300" cy="350" r="4" fill="#c8443a" /><circle cx="386" cy="364" r="4" fill="#c8443a" />
        {/* shelves of boxed property */}
        <rect x="560" y="210" width="460" height="10" fill="#141a15" /><rect x="560" y="330" width="460" height="10" fill="#141a15" />
        {[570, 660, 770, 880].map((x, i) => <g key={x}><rect x={x} y={150 + (i % 2) * 10} width={80 + (i % 2) * 20} height={60 - (i % 2) * 10} fill="#6f6048" /><rect x={x + 14} y={170 + (i % 2) * 10} width="40" height="16" fill="#e6dcc0" /></g>)}
        {[580, 700, 830, 930].map((x, i) => <g key={x}><rect x={x} y={270 + (i % 2) * 8} width={90 - (i % 2) * 14} height={60 - (i % 2) * 8} fill="#5a4e3a" /><rect x={x + 12} y={290 + (i % 2) * 8} width="36" height="14" fill="#e6dcc0" /></g>)}
        {/* filing cabinet */}
        <rect x="70" y="330" width="130" height="320" fill="#2f3a36" />{[0, 1, 2, 3].map((i) => <g key={i}><rect x="80" y={342 + i * 76} width="110" height="66" fill="#3a4742" /><rect x="118" y={368 + i * 76} width="34" height="8" rx="3" fill="#9aa4aa" /></g>)}
      </Layer>

      <Layer depth={0}>
        {/* the trestle */}
        <path d="M300 620H1320L1380 690H240Z" fill="#6a5238" /><rect x="240" y="690" width="1140" height="14" fill="#2a1b12" />
        <path d="M340 704 300 900M420 704 460 900M1200 704 1160 900M1280 704 1320 900" stroke="#1d120b" strokeWidth="14" />
        {/* jacket, shirt, tie */}
        <path d="M450 560H680L700 640H430Z" fill="#6a6f7a" /><path d="M540 560 566 604 592 560Z" fill="#e9e6de" /><path d="M450 560 520 600 566 604 520 640H430Z" fill="#5a5f6a" /><path d="M680 560 612 600 566 604 612 640H700Z" fill="#555a65" />
        <path d="M560 566H572L578 630 566 640 554 630Z" fill="#8c1f2b" />
        {/* trousers */}
        <path d="M740 580H900L912 660H870L822 606 780 660H730Z" fill="#62677a" /><rect x="740" y="574" width="160" height="12" fill="#4f5464" />
        {flags.has('ev.scrap') ? null : <rect x="850" y="576" width="10" height="8" fill="#ff9d3a" />}
        {/* cigarette packet, matches, comb */}
        <rect x="676" y="640" width="46" height="30" fill="#b8452e" transform="rotate(-10 699 655)" /><rect x="680" y="634" width="38" height="8" fill="#e9e6de" transform="rotate(-10 699 655)" />
        <rect x="750" y="660" width="34" height="18" fill="#2a3a6a" /><rect x="610" y="664" width="56" height="8" rx="2" fill="#1a1612" />
        {/* railway ticket */}
        <rect x="990" y="600" width="44" height="22" fill="#d9c27a" transform="rotate(12 1012 611)" /><path d="M996 606h30M996 613h20" stroke="#2a2318" strokeWidth="2" transform="rotate(12 1012 611)" />
        {/* the report */}
        <g transform="rotate(-5 1180 590)"><rect x="1120" y="548" width="120" height="90" fill="#efe9da" /><rect x="1128" y="540" width="120" height="90" fill="#f7f3e6" />{Array.from({ length: 8 }, (_, i) => <rect key={i} x="1140" y={554 + i * 9} width={70 + ((i * 13) % 26)} height="2.500" fill="#2a2318" opacity="0.6" />)}</g>
        {/* shoes */}
        <path d="M1260 640C1260 622 1290 620 1320 628L1350 640V652H1260Z" fill="#2a1b12" /><path d="M1262 646H1350" stroke="#5a4028" strokeWidth="3" />
      </Layer>

      <Layer depth={12}>
        <Foreground d="M-20 900V740C80 720 220 730 300 780V900Z" />
        <Foreground d="M1420 900V700H1600V900Z" fill="#070807" />
        <Foreground d="M1440 700V560H1456V700Z M1560 700V560H1576V700Z M1440 580H1576V600H1440Z" fill="#070807" />
      </Layer>
    </>
  )
}

/* ---------- 3. The Harkness House ---------- */

const POETS = ['#5b2b2b', '#2f4a43', '#6b5330', '#243a52', '#4a2f45', '#7a6a4a']

function Parlour({ flags }: SceneProps) {
  return (
    <>
      <Layer depth={-5}>
        <Room wall="#7a4a4a" wallLow="#2a1618" floor="#120c0a" floorFar="#4a3020" horizon={650} boards={16} />
        {Array.from({ length: 27 }, (_, i) => <path key={i} d={`M${i * 62} 60V610`} stroke="#000" strokeOpacity="0.08" strokeWidth="14" />)}
        {Array.from({ length: 60 }, (_, i) => <circle key={`d${i}`} cx={31 + (i % 20) * 82} cy={120 + Math.floor(i / 20) * 170} r="5" fill="#ffd2a8" opacity="0.07" />)}
        <rect y="596" width={W} height="54" fill="#3a2418" /><rect width={W} height="60" fill="#241214" /><rect y="60" width={W} height="6" fill="#c9a04e" opacity="0.25" />
      </Layer>

      <Layer depth={-10}>
        {/* the window full of sea */}
        <defs><VGrad id="parlourSky" stops={[[0, '#6a5a96'], [0.55, '#f08a5d'], [0.72, '#ffd29a'], [0.74, '#5b6fb8'], [1, '#2a3566']]} /></defs>
        <rect x="80" y="130" width="230" height="330" fill="url(#parlourSky)" />
        <circle cx="200" cy="364" r="20" fill="#fff3d0" /><Glow x={200} y={364} r={130} color="#ffe2a8" o={0.7} />
        <path d="M80 130H310V460H80Z M195 130V460 M80 290H310" fill="none" stroke="#241214" strokeWidth="10" />
        <path d="M60 110C80 240 76 380 50 480H110C120 380 116 240 100 110Z" fill="#c98a6a" opacity="0.85" /><path d="M330 110C310 240 314 380 340 480H280C270 380 274 240 290 110Z" fill="#b87a5a" opacity="0.85" />
        <rect x="50" y="100" width="290" height="14" fill="#241214" />
        <Shaft points="80,460 310,460 760,650 200,650" color="#ffd2a8" o={0.28} />
      </Layer>

      <Layer depth={-2}>
        {/* poetry shelf, with one book missing between Keats and Kipling */}
        <rect x="470" y="210" width="310" height="130" fill="#241214" /><rect x="480" y="220" width="290" height="110" fill="#0e0808" />
        <Books x={486} y={232} w={118} h={98} seed={61} palette={POETS} />
        <Books x={634} y={232} w={132} h={98} seed={62} palette={POETS} />
        <rect x="606" y="322" width="26" height="8" fill="#e9e2d0" opacity="0.18" />
        <rect x="460" y="330" width="330" height="12" fill="#3a2418" />
        {/* wireless cabinet with the photograph on it */}
        <rect x="770" y="440" width="150" height="210" fill="#4a2f1c" /><rect x="784" y="470" width="122" height="80" rx="40" fill="#1a110b" /><rect x="784" y="566" width="122" height="60" fill="#8a6a3a" opacity="0.5" />
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${792 + i * 13} 570V622`} stroke="#1a110b" strokeWidth="3" />)}
        <circle cx="845" cy="510" r="22" fill="#ffcf8a" opacity="0.5" /><Glow x={845} y={510} r={60} color="#ffcf8a" o={0.4} />
        <rect x="792" y="366" width="60" height="74" fill="#c9a04e" /><rect x="798" y="372" width="48" height="62" fill="#d9c8a8" /><circle cx="822" cy="396" r="9" fill="#8a3f22" /><path d="M808 432C810 410 834 410 836 432Z" fill="#5b6fb8" />
        {/* fireplace and mantel, with the toby jug */}
        <rect x="940" y="440" width="230" height="20" fill="#e9e2d0" /><rect x="956" y="460" width="198" height="190" fill="#c9c0ae" /><rect x="996" y="500" width="118" height="150" fill="#0c0808" />
        <path d="M1010 650C1014 620 1040 624 1056 610C1070 628 1098 624 1100 650Z" fill="#3a2418" />
        <path d="M990 440V408C990 396 1000 390 1012 390S1034 396 1034 408V440Z" fill="#8a5a3a" /><circle cx="1012" cy="384" r="13" fill="#d9a98a" /><path d="M998 380H1026L1020 366H1004Z" fill="#2a3a6a" /><path d="M1034 410Q1050 414 1034 428" stroke="#8a5a3a" strokeWidth="6" fill="none" />
        <rect x="1080" y="388" width="50" height="52" rx="6" fill="#3a2418" /><circle cx="1105" cy="414" r="18" fill="#e6dcc0" />
        <rect x="1010" y="210" width="130" height="150" fill="#c9a04e" /><rect x="1020" y="220" width="110" height="130" fill="#5b6fb8" /><path d="M1020 300Q1075 280 1130 300V350H1020Z" fill="#2a3566" /><path d="M1070 300V250L1094 300Z" fill="#e9e2d0" />
        {/* door, and the nurse's bag beside it */}
        <rect x="1360" y="150" width="180" height="500" fill="#4a2f1c" /><rect x="1376" y="170" width="148" height="200" fill="none" stroke="#000" strokeOpacity="0.35" strokeWidth="4" /><rect x="1376" y="396" width="148" height="230" fill="none" stroke="#000" strokeOpacity="0.35" strokeWidth="4" /><circle cx="1384" cy="410" r="8" fill="#c9a04e" />
      </Layer>

      <Layer depth={0}>
        {/* telephone table */}
        <rect x="250" y="566" width="150" height="12" fill="#4a2f1c" /><rect x="262" y="578" width="10" height="130" fill="#2a1b12" /><rect x="378" y="578" width="10" height="130" fill="#2a1b12" />
        <path d="M286 566V546Q286 530 302 530H346Q362 530 362 546V566Z" fill="#0c0808" /><path d="M276 528Q324 500 372 528" stroke="#0c0808" strokeWidth="12" fill="none" strokeLinecap="round" /><circle cx="324" cy="548" r="11" fill="#e6dcc0" />
        {/* armchair */}
        <path d="M430 720V580C430 540 470 520 520 520S610 540 610 580V720Z" fill="#5a3a3a" /><path d="M410 720V620H450V720Z M590 720V620H630V720Z" fill="#4a2e2e" /><rect x="440" y="640" width="160" height="30" rx="10" fill="#6a4646" />
        {/* the table between you, and the book */}
        <path d="M660 640H900L930 690H630Z" fill="#6a4a2e" /><rect x="630" y="690" width="300" height="12" fill="#2a1b12" /><rect x="650" y="702" width="12" height="110" fill="#1d120b" /><rect x="898" y="702" width="12" height="110" fill="#1d120b" />
        <rect x="690" y="610" width="60" height="30" rx="4" fill="#d9d2c0" /><path d="M750 618Q764 620 750 632" stroke="#d9d2c0" strokeWidth="4" fill="none" />
        {flags.has('pr.jo.book') && (
          <g transform="rotate(-6 800 650)">
            <path d="M760 636H800V666H760Z M800 636H840V666H800Z" fill="#f1ead6" /><path d="M800 636V666" stroke="#8a7a5c" strokeWidth="2" /><path d="M756 640V670H844V640" fill="none" stroke="#8c1f2b" strokeWidth="5" />
            <path d="M806 644h26M806 650h22M806 656h28" stroke="#4a4a4a" strokeWidth="1.500" />
          </g>
        )}
        {flags.has('pr.jo.book') && <Glow x={800} y={650} r={70} color="#ffe2a8" o={0.35} />}
        {/* the nurse's bag */}
        <path d="M1240 690V640Q1240 616 1270 616H1336Q1366 616 1366 640V690Z" fill="#0c0808" /><path d="M1276 616Q1303 586 1330 616" stroke="#0c0808" strokeWidth="7" fill="none" /><rect x="1292" y="640" width="22" height="12" rx="2" fill="#c9a04e" />
        <rect x="1300" y="596" width="16" height="26" rx="3" fill="#6b3a1a" /><rect x="1302" y="590" width="12" height="8" fill="#1a110b" />
        <path d="M0 710Q800 680 1600 710V900H0Z" fill="#5a2a2e" opacity="0.4" />
      </Layer>

      <Layer depth={14}>
        <Foreground d="M-20 900V760C60 740 150 744 210 790V900Z" />
        <Foreground d="M1460 900V720C1500 700 1570 700 1600 712V900Z" />
        <Foreground d="M1090 900C1100 850 1180 830 1260 840C1330 848 1380 870 1390 900Z" fill="#0a0606" />
      </Layer>
    </>
  )
}

/* ---------- 4. The Cloak Room ---------- */

function Case({ x, y, w, h, fill, strap }: { x: number; y: number; w: number; h: number; fill: string; strap?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="6" fill={fill} />
      <rect x={x} y={y} width={w} height={h * 0.2} rx="6" fill="#fff" opacity="0.07" />
      <rect x={x + w / 2 - 14} y={y - 8} width="28" height="10" rx="5" fill="none" stroke="#1a110b" strokeWidth="4" />
      <rect x={x + w * 0.2} y={y + h * 0.42} width="12" height="10" fill="#c9a04e" /><rect x={x + w * 0.8 - 12} y={y + h * 0.42} width="12" height="10" fill="#c9a04e" />
      {strap && <><rect x={x + w * 0.28} y={y} width="8" height={h} fill="#000" opacity="0.3" /><rect x={x + w * 0.7} y={y} width="8" height={h} fill="#000" opacity="0.3" /></>}
      <rect x={x + w - 26} y={y + h - 4} width="16" height="24" fill="#efe6cf" />
    </g>
  )
}

function CloakRoom({ flags }: SceneProps) {
  return (
    <>
      <Layer depth={-5}>
        <Room wall="#5a5238" wallLow="#1f1c12" floor="#0d0b08" floorFar="#3a3020" horizon={660} boards={12} />
        {Array.from({ length: 17 }, (_, i) => <rect key={i} x={i * 100 - 10} y="60" width="5" height="600" fill="#000" opacity="0.14" />)}
        <rect width={W} height="60" fill="#17140c" /><rect y="330" width={W} height="10" fill="#17140c" opacity="0.6" />
      </Layer>

      <Layer depth={-9}>
        {/* hatch onto the platform */}
        <rect x="80" y="330" width="170" height="220" fill="#f0c890" /><rect x="80" y="470" width="170" height="80" fill="#8a6a4a" /><path d="M80 470 250 440" stroke="#5a4028" strokeWidth="4" />
        <path d="M80 330H250V550H80Z M165 330V550" fill="none" stroke="#17140c" strokeWidth="10" />
        <Shaft points="80,550 250,550 620,660 120,660" color="#ffd9a0" o={0.3} />
      </Layer>

      <Layer depth={-2}>
        {/* station clock */}
        <circle cx="300" cy="200" r="64" fill="#17140c" /><circle cx="300" cy="200" r="54" fill="#efe6cf" />
        {Array.from({ length: 12 }, (_, i) => <rect key={i} x="298" y="152" width="4" height="10" fill="#2a2318" transform={`rotate(${i * 30} 300 200)`} />)}
        <path d="M300 200V164M300 200L328 214" stroke="#2a2318" strokeWidth="5" strokeLinecap="round" /><circle cx="300" cy="200" r="5" fill="#8c1f2b" />
        {/* timetable board */}
        <rect x="420" y="130" width="200" height="180" fill="#17140c" /><rect x="430" y="140" width="180" height="160" fill="#1f3a34" />
        {Array.from({ length: 7 }, (_, i) => <g key={i}><rect x="442" y={156 + i * 20} width="70" height="4" fill="#efe6cf" opacity="0.8" /><rect x="556" y={156 + i * 20} width="40" height="4" fill="#f1d27a" opacity="0.8" /></g>)}
        {/* the luggage racks */}
        <g fill="#2a2416">
          <rect x="700" y="110" width="860" height="14" /><rect x="700" y="290" width="860" height="14" /><rect x="700" y="470" width="860" height="14" /><rect x="700" y="640" width="860" height="14" />
          <rect x="700" y="110" width="14" height="544" /><rect x="1120" y="110" width="14" height="544" /><rect x="1546" y="110" width="14" height="544" />
        </g>
        <Case x={730} y={190} w={150} h={100} fill="#4a5a6a" strap /><Case x={900} y={206} w={110} h={84} fill="#6a3a2a" /><Case x={1150} y={196} w={170} h={94} fill="#3a4a36" strap /><Case x={1340} y={170} w={180} h={120} fill="#5a4a3a" />
        {/* No. 4107 */}
        <Case x={820} y={376} w={170} h={94} fill={flags.has('ev.keane') ? '#9a6a3a' : '#7a5230'} />
        {flags.has('ev.keane') && <path d="M820 376 830 330H980L990 376Z" fill="#6a4624" />}
        <Case x={730} y={398} w={70} h={72} fill="#2a2a30" /><ellipse cx="1060" cy="436" rx="44" ry="34" fill="#8a3a4a" /><rect x="1040" y="398" width="40" height="8" rx="4" fill="none" stroke="#1a110b" strokeWidth="4" />
        {/* the pigskin valise */}
        <path d="M1160 470V376Q1160 350 1190 350H1290Q1320 350 1320 376V470Z" fill="#c9a06a" /><path d="M1160 400H1320" stroke="#8a6a3a" strokeWidth="4" /><path d="M1206 350Q1240 316 1274 350" stroke="#8a6a3a" strokeWidth="8" fill="none" />
        <rect x="1222" y="390" width="36" height="22" rx="3" fill={flags.has('pz.valise') ? '#6b5330' : '#e6c06a'} /><rect x="1296" y="462" width="16" height="26" fill="#efe6cf" />
        <Glow x={1240} y={400} r={80} color="#ffe2a8" o={0.18} />
        <Case x={1360} y={370} w={160} h={100} fill="#3a3a4a" strap />
        <Case x={740} y={540} w={190} h={100} fill="#5a3a3a" strap /><Case x={960} y={560} w={140} h={80} fill="#3f4a3a" /><Case x={1160} y={548} w={150} h={92} fill="#4a3a2a" /><Case x={1340} y={556} w={190} h={84} fill="#2f3a4a" strap />
        {/* hanging lamp */}
        <path d="M560 60V150" stroke="#17140c" strokeWidth="4" /><path d="M520 150H600L584 190H536Z" fill="#1f3a34" /><Glow x={560} y={230} r={360} color="#ffd9a0" o={0.42} ry={220} />
      </Layer>

      <Layer depth={0}>
        {/* the counter */}
        <path d="M220 600H1000L1040 660H180Z" fill="#6a4a2e" /><rect x="180" y="660" width="860" height="240" fill="#231809" />
        {[200, 410, 620, 830].map((x) => <rect key={x} x={x} y="684" width="180" height="190" fill="none" stroke="#000" strokeOpacity="0.45" strokeWidth="4" />)}
        {/* ledger */}
        <g transform="rotate(4 520 580)"><rect x="440" y="562" width="170" height="44" fill="#1f3a34" /><rect x="448" y="554" width="154" height="44" fill="#e6dcc0" /><path d="M525 554V598" stroke="#8a7a5c" strokeWidth="2" />{Array.from({ length: 5 }, (_, i) => <rect key={i} x="456" y={562 + i * 7} width="60" height="2" fill="#2a3a6a" opacity="0.6" />)}</g>
        {/* bell and ticket spike */}
        <path d="M700 600V586Q700 566 724 566T748 586V600Z" fill="#c9a04e" /><circle cx="724" cy="562" r="5" fill="#8a6a2a" /><rect x="694" y="598" width="60" height="6" fill="#8a6a2a" />
        <rect x="820" y="590" width="50" height="10" fill="#2a1b12" /><path d="M845 590V540" stroke="#9aa4aa" strokeWidth="3" /><rect x="832" y="560" width="26" height="14" fill="#efe6cf" transform="rotate(-8 845 567)" /><rect x="832" y="574" width="26" height="14" fill="#d9c27a" transform="rotate(6 845 581)" />
        {/* tea things */}
        <rect x="300" y="574" width="34" height="26" rx="4" fill="#d9d2c0" /><path d="M334 580Q346 582 334 594" stroke="#d9d2c0" strokeWidth="4" fill="none" />
      </Layer>

      <Layer depth={14}>
        <Foreground d="M-20 900V760C40 740 120 742 180 780V900Z" />
        <Foreground d="M1100 900V780H1600V900Z" />
        <Foreground d="M1180 780V720C1180 700 1200 690 1230 690H1330C1360 690 1380 700 1380 720V780Z" fill="#070605" />
        <Specks seed={44} n={20} y={120} h={400} color="#ffe2a8" max={1.4} twinkle />
      </Layer>
    </>
  )
}

/* ---------- exhibits ---------- */

function Scrap() {
  return (
    <svg viewBox="0 0 420 200" className="exhibit-svg">
      <rect width="420" height="200" fill="#1a1612" />
      <path d="M86 70 110 58 150 66 196 54 240 64 290 56 334 68 344 110 330 138 280 146 232 138 190 148 140 140 100 144 80 118Z" fill="#efe6cf" />
      <path d="M86 70 110 58 150 66 196 54 240 64 290 56 334 68" fill="none" stroke="#b8a880" strokeWidth="1.500" />
      <text x="212" y="114" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontWeight="700" fontSize="40" fill="#2a2318" letterSpacing="2">Tamám Shud</text>
      <text x="212" y="182" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="12" fill="#c9a04e">actual size: about as long as a matchstick</text>
    </svg>
  )
}

const KEY = 'TAMAMSHUD'

function Flyleaf() {
  const old = ['SCHEDULES READY', 'FERRY STEPS NINE', 'BRING THE BALANCE', 'N'].map((l) => encipher(l, KEY))
  const fresh = encipher('HE LIVES ASK THE CLOAKROOM TK', KEY)
  return (
    <svg viewBox="0 0 620 420" className="exhibit-svg">
      <rect width="620" height="420" fill="#3a1418" />
      <rect x="14" y="14" width="292" height="392" fill="#f1ead6" /><rect x="314" y="14" width="292" height="392" fill="#ede4cd" />
      <path d="M310 14V406" stroke="#1a0a0c" strokeWidth="6" />
      {/* flyleaf */}
      <text x="160" y="62" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="19" fontWeight="600" fill="#2a2318" letterSpacing="3">RUBÁIYÁT</text>
      <text x="160" y="82" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="12" fill="#2a2318" letterSpacing="2">OF OMAR KHAYYÁM</text>
      <text x="40" y="140" fontFamily="Caveat, cursive" fontSize="27" fontWeight="700" fill="#1d2a6a">For N. —</text>
      <text x="40" y="172" fontFamily="Caveat, cursive" fontSize="27" fontWeight="700" fill="#1d2a6a">remember LXX.</text>
      <text x="230" y="204" fontFamily="Caveat, cursive" fontSize="27" fontWeight="700" fill="#1d2a6a">— J.</text>
      <text x="160" y="254" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="13" fill="#2a2318">LXX</text>
      {['Indeed, indeed, Repentance oft before', 'I swore — but was I sober when I swore?', 'And then and then came Spring, and Rose-in-hand', 'My thread-bare Penitence apieces tore.'].map((l, i) => (
        <text key={i} x="160" y={278 + i * 21} textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontStyle="italic" fontSize="14.500" fill="#2a2318">{l}</text>
      ))}
      {/* inside back cover */}
      <text x="336" y="56" fontFamily="Caveat, cursive" fontSize="24" fill="#555">Marlow 239</text>
      {old.map((l, i) => <text key={i} x="336" y={118 + i * 40} fontFamily="Caveat, cursive" fontSize="25" letterSpacing="4" fill="#8a8a8a">{l}</text>)}
      <text x="336" y={118 + 4 * 40 + 8} fontFamily="Caveat, cursive" fontSize="23" fontWeight="700" letterSpacing="2.500" fill="#111">{fresh.slice(0, 16)}</text>
      <text x="336" y={118 + 5 * 40 + 2} fontFamily="Caveat, cursive" fontSize="23" fontWeight="700" letterSpacing="2.500" fill="#111">{fresh.slice(16)}</text>
      <path d="M520 372 548 366 574 376 606 368V406H520Z" fill="#3a1418" />
      <text x="336" y="392" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#8a7a5c">last words of the facing page: torn out</text>
    </svg>
  )
}

function UnitPhoto() {
  const men: [number, number, boolean, string][] = [
    [110, 150, false, ''], [200, 150, false, ''], [290, 150, false, ''], [380, 150, false, 'Sgt. T. KEANE'],
    [155, 232, true, ''], [245, 232, true, 'Lt. E. FALLON'], [335, 232, true, ''],
  ]
  return (
    <svg viewBox="0 0 490 400" className="exhibit-svg">
      <rect width="490" height="400" fill="#d9c8a8" />
      <rect x="24" y="24" width="442" height="290" fill="#6a5a44" />
      <rect x="24" y="24" width="442" height="120" fill="#8a7a60" /><rect x="24" y="250" width="442" height="64" fill="#4a3e2e" />
      {men.map(([x, y, seated, name], i) => (
        <g key={i}>
          <path d={`M${x - 30} ${y + (seated ? 76 : 110)}C${x - 30} ${y + 34} ${x - 14} ${y + 24} ${x} ${y + 24}S${x + 30} ${y + 34} ${x + 30} ${y + (seated ? 76 : 110)}Z`} fill={name ? '#3a3226' : '#4a4032'} />
          <ellipse cx={x} cy={y} rx="15" ry="19" fill="#c9b08a" />
          <path d={`M${x - 18} ${y - 10}C${x - 16} ${y - 28} ${x + 16} ${y - 28} ${x + 18} ${y - 10}Z`} fill="#3a3226" /><rect x={x - 20} y={y - 12} width="40" height="5" fill="#2a2318" />
          {name && <circle cx={x} cy={y} r="30" fill="none" stroke="#2a2318" strokeWidth="1.500" strokeDasharray="4 4" opacity="0.7" />}
        </g>
      ))}
      <text x="245" y="342" textAnchor="middle" fontFamily="Special Elite, monospace" fontSize="15" fill="#2a2318">No. 51 WIRELESS SECTION — SYDNEY — MARCH 1945</text>
      <text x="245" y="368" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="20" fill="#2a2318">seated centre: Lt. E. Fallon  ·  standing right: Sgt. T. Keane</text>
      <text x="245" y="388" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#6a5a44">Fallon: clean-shaven, no spectacles. Reported lost at sea, June 1945.</text>
    </svg>
  )
}

/** How each place is lit: the long warm end of a South Australian summer day, then lamps. */
export const verseRigs: Record<string, Rig> = {
  'verse.beach': {
    shade: '#1c1634', depth: 0.3,
    lights: [
      { x: 210, y: 452, r: 980, ry: 460, color: '#ffcf9a', power: 0.85 },
      { x: 1083, y: 315, r: 220, color: '#ffcf8a', power: 0.5 },
      { x: 1355, y: 300, r: 280, color: '#bfe6c8', power: 0.5 },
    ],
    haze: { color: '#d9a090', y0: 360, y1: 560, o: 0.12 },
  },
  'verse.propertyroom': {
    shade: '#0e1612', depth: 0.52,
    lights: [
      { x: 1340, y: 250, r: 520, ry: 380, color: '#ffd9a0', power: 0.75 },
      { x: 520, y: 610, r: 520, ry: 330, color: '#ffd9a0', power: 0.65 },
    ],
  },
  'verse.parlour': {
    shade: '#180a14', depth: 0.52,
    lights: [
      { x: 200, y: 380, r: 540, ry: 460, color: '#ffe2a8', power: 1 },
      { x: 430, y: 570, r: 400, ry: 220, color: '#ffd2a8', power: 0.6 },
      { x: 845, y: 510, r: 300, color: '#ffcf8a', power: 0.6 },
    ],
  },
  'verse.cloakroom': {
    shade: '#120f08', depth: 0.52,
    lights: [
      { x: 560, y: 250, r: 660, ry: 460, color: '#ffd9a0', power: 1 },
      { x: 300, y: 600, r: 340, ry: 200, color: '#ffd9a0', power: 0.5 },
      { x: 1240, y: 400, r: 300, color: '#ffe2a8', power: 0.35 },
    ],
  },
}

export const verseScenes = {
  'verse.beach': Beach,
  'verse.propertyroom': PropertyRoom,
  'verse.parlour': Parlour,
  'verse.cloakroom': CloakRoom,
}

export const verseExhibits = {
  'verse.scrap': Scrap,
  'verse.flyleaf': Flyleaf,
  'verse.unitphoto': UnitPhoto,
}
