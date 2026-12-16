import { Books, Foreground, Glow, Layer, NightWindow, Rocks, Room, Shaft, Specks, VGrad, Waves, rng, W, H, type Rig } from '../../gfx/sceneKit'
import type { SceneProps } from '../registry'

/* ---------- 1. The Keepers' Kitchen ---------- */

function Chair({ x }: { x: number }) {
  return (
    <g>
      <rect x={x} y="520" width="10" height="170" fill="#2a1b12" /><rect x={x + 70} y="520" width="10" height="170" fill="#2a1b12" />
      <rect x={x} y="528" width="80" height="12" fill="#3a2718" /><rect x={x} y="566" width="80" height="10" fill="#3a2718" />
      <rect x={x - 4} y="612" width="88" height="12" fill="#4a3220" />
    </g>
  )
}

function Kitchen({ flags }: SceneProps) {
  const r = rng(404)
  return (
    <>
      <Layer depth={-5}>
        <Room wall="#3a4a52" wallLow="#161d22" floor="#0b0d0f" floorFar="#2a2f33" horizon={650} boards={9} />
        {/* whitewashed stone: faint courses */}
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M0 ${60 + i * 66}H${W}`} stroke="#000" strokeOpacity="0.12" strokeWidth="2" />)}
        {Array.from({ length: 40 }, (_, i) => <path key={`v${i}`} d={`M${r() * W} ${60 + Math.floor(r() * 9) * 66}v66`} stroke="#000" strokeOpacity="0.1" strokeWidth="2" />)}
        <rect width={W} height="60" fill="#10161a" />
        {[200, 620, 1040, 1460].map((x) => <rect key={x} x={x} y="0" width="34" height="60" fill="#1c1410" />)}
      </Layer>

      <Layer depth={-9}>
        {/* deep-set window */}
        <path d="M600 130H820L850 350H570Z" fill="#151c21" />
        <NightWindow x={626} y={150} w={168} h={180} cols={2} rows={2} sky="#22364a" skyLow="#5a7388" frame="#10161a" />
        <Shaft points="626,330 794,330 1000,650 480,650" color="#a8c4d8" o={0.2} />
      </Layer>

      <Layer depth={-3}>
        {/* wall clock, stopped */}
        <rect x="212" y="186" width="76" height="150" rx="8" fill="#2a1b12" />
        <circle cx="250" cy="232" r="28" fill="#e6dcc0" /><path d="M250 232V212M250 232L266 240" stroke="#1a120c" strokeWidth="3" strokeLinecap="round" />
        <path d="M250 270V316" stroke="#b8914a" strokeWidth="3" /><circle cx="250" cy="320" r="10" fill="#b8914a" />
        {/* the slate */}
        <rect x="408" y="262" width="124" height="140" fill="#3a2718" /><rect x="416" y="270" width="108" height="124" fill="#12161a" />
        {Array.from({ length: 6 }, (_, i) => <rect key={i} x="426" y={284 + i * 17} width={50 + ((i * 29) % 40)} height="3" fill="#dfe6ea" opacity="0.75" />)}
        <path d="M470 262V244" stroke="#8a7a5c" strokeWidth="2" />
        {/* the range */}
        <rect x="70" y="430" width="300" height="220" fill="#0e1012" /><rect x="60" y="418" width="320" height="18" fill="#1a1d20" />
        <rect x="100" y="470" width="110" height="90" rx="4" fill="#05060a" stroke="#2a2f33" strokeWidth="3" /><rect x="240" y="470" width="100" height="150" rx="4" fill="#090b0d" stroke="#2a2f33" strokeWidth="3" />
        <rect x="170" y="230" width="40" height="190" fill="#0e1012" />
        <path d="M250 418V392Q250 372 290 372H318Q340 372 340 392V418Z" fill="#20262a" /><path d="M340 384Q372 376 376 398" stroke="#20262a" strokeWidth="8" fill="none" />
        {/* dish rack */}
        <rect x="440" y="470" width="180" height="10" fill="#3a2718" />
        {[452, 482, 512].map((x) => <ellipse key={x} cx={x + 12} cy="452" rx="6" ry="20" fill="#dfe6ea" opacity="0.85" />)}
        {[560, 586].map((x) => <rect key={x} x={x} y="446" width="20" height="24" rx="3" fill="#8fa3b0" />)}
        {/* bunk-room doorway, with the plank from the Morag over the far bed */}
        <rect x="920" y="140" width="200" height="512" fill="#0a0d10" /><rect x="908" y="128" width="224" height="16" fill="#1c1410" /><rect x="908" y="128" width="14" height="524" fill="#1c1410" /><rect x="1118" y="128" width="14" height="524" fill="#1c1410" />
        <rect x="940" y="380" width="170" height="24" fill="#3a4a52" /><rect x="940" y="404" width="170" height="80" fill="#1d262c" /><rect x="940" y="360" width="50" height="24" rx="6" fill="#cfd8dd" opacity="0.6" />
        <g transform="rotate(-2 1010 240)"><rect x="944" y="222" width="132" height="34" fill="#2f5f8a" /><text x="1010" y="246" textAnchor="middle" fontFamily="Special Elite, monospace" fontSize="20" fill="#e9eef2" opacity="0.85">MORAG</text></g>
        {/* pegs by the outer door */}
        <rect x="1196" y="300" width="170" height="10" fill="#2a1b12" />
        {[1220, 1280, 1340].map((x) => <circle key={x} cx={x} cy="312" r="7" fill="#c9a04e" />)}
        <path d="M1296 318C1262 330 1250 420 1256 540L1340 540C1352 430 1340 330 1322 318Z" fill="#c9a43a" /><path d="M1296 318C1280 360 1284 470 1290 540" stroke="#8a6f1f" strokeWidth="3" fill="none" /><rect x="1310" y="446" width="34" height="40" fill="none" stroke="#8a6f1f" strokeWidth="3" />
        <path d="M1268 560H1300V640H1262Z M1310 560H1342V640H1304Z" fill="#14181b" />
        {/* outer door */}
        <rect x="1410" y="150" width="170" height="500" fill="#1c2a33" /><rect x="1422" y="166" width="146" height="200" fill="none" stroke="#000" strokeOpacity="0.4" strokeWidth="4" /><rect x="1422" y="390" width="146" height="240" fill="none" stroke="#000" strokeOpacity="0.4" strokeWidth="4" /><circle cx="1436" cy="410" r="8" fill="#c9a04e" />
      </Layer>

      <Layer depth={0}>
        {/* the table, set square, with the log and a lantern */}
        <Chair x={560} /><Chair x={690} /><Chair x={880} />
        <path d="M520 600H1000L1040 644H480Z" fill="#5a4028" /><rect x="480" y="644" width="560" height="14" fill="#2a1b12" /><rect x="500" y="658" width="16" height="150" fill="#1d120b" /><rect x="1004" y="658" width="16" height="150" fill="#1d120b" />
        <g transform="rotate(-4 600 596)"><rect x="548" y="582" width="110" height="26" fill="#1d2a44" /><rect x="554" y="576" width="98" height="26" fill="#e6dcc0" /><path d="M603 576V602" stroke="#8a7a5c" strokeWidth="2" /></g>
        <rect x="750" y="548" width="34" height="52" rx="6" fill="#ffd9a0" opacity="0.7" /><rect x="744" y="540" width="46" height="10" fill="#3a2718" /><rect x="744" y="598" width="46" height="8" fill="#3a2718" /><path d="M750 540Q767 510 784 540" stroke="#3a2718" strokeWidth="4" fill="none" />
        <Glow x={767} y={574} r={360} color="#ffcf8a" o={0.55} flicker />
        {/* Ross's sea chest */}
        <rect x="1020" y="632" width="150" height="76" fill="#3a2a1c" /><path d="M1020 632Q1095 606 1170 632Z" fill="#4a3624" /><rect x="1020" y="650" width="150" height="6" fill="#1a110b" />
        <rect x="1080" y="640" width="30" height="24" rx="3" fill={flags.has('pz.chest') ? '#6b5330' : '#c9a04e'} />
        {flags.has('pz.chest') && <path d="M1020 632Q1095 560 1170 600L1170 632Z" fill="#2a1b12" />}
      </Layer>

      <Layer depth={12}>
        <Foreground d="M-20 900V700H260V900Z" />
        <Foreground d="M40 700V560H56V700Z M200 700V560H216V700Z M40 580H216V600H40Z" />
        <Foreground d="M1500 900V740C1530 720 1580 716 1600 724V900Z" />
      </Layer>
    </>
  )
}

/* ---------- 2. The West Landing ---------- */

function Landing() {
  return (
    <>
      <Layer depth={-10}>
        <defs><VGrad id="landSky" stops={[[0, '#16222f'], [0.45, '#3f566a'], [0.7, '#93a7b3'], [1, '#5a6f7c']]} /></defs>
        <rect width={W} height={H} fill="url(#landSky)" />
        <Glow x={260} y={520} r={620} color="#e3edf2" o={0.45} ry={190} />
        {[[200, 120, 520, 60], [760, 70, 700, 70], [1200, 190, 640, 60], [480, 250, 760, 50]].map(([x, y, w, h], i) => (
          <ellipse key={i} className="fx-bob" style={{ animationDuration: `${14 + i * 4}s` }} cx={x} cy={y} rx={w / 2} ry={h} fill="#0a1018" opacity="0.5" filter="url(#bigBlur)" />
        ))}
      </Layer>

      <Layer depth={-6}>
        {/* the tower, far above */}
        <path d="M1440 150 1452 40H1484L1496 150Z" fill="#dfe6ea" opacity="0.85" /><rect x="1446" y="22" width="44" height="22" fill="#10161a" /><path d="M1444 22 1468 4 1492 22Z" fill="#10161a" />
        <rect x="1380" y="150" width="170" height="26" fill="#cfd8dd" opacity="0.6" />
        <Glow x={1468} y={32} r={60} color="#ffe0a0" o={0.5} flicker />
        {/* the island's back */}
        <path d="M520 900C580 720 610 430 720 270C810 140 1000 116 1220 150L1600 170V900Z" fill="#1b262d" />
        <path d="M520 900C580 720 610 430 720 270C810 140 1000 116 1220 150" fill="none" stroke="#6f8590" strokeWidth="3" opacity="0.5" />
        <path d="M1180 150C1300 170 1460 172 1600 170V230C1460 226 1300 220 1180 190Z" fill="#2b3a2a" />
        <Rocks seed={7} x0={-100} x1={520} base={640} height={260} fill="#11181c" rim="#9fb3bf" />
      </Layer>

      <Layer depth={-2}>
        <Waves y={590} rows={6} color="#0d1a24" colorFar="#6f8a9a" seed={3} amp={14} />
        {/* the sea still breaking on the foot of the stair */}
        <g className="fx-bob" style={{ mixBlendMode: 'screen' }}>
          <path d="M260 640C300 560 360 600 400 520C430 590 470 560 500 640Z" fill="#e9f1f5" opacity="0.35" filter="url(#softBlur)" />
          <path d="M120 690C170 620 230 660 270 600C300 660 340 640 380 700Z" fill="#e9f1f5" opacity="0.3" filter="url(#softBlur)" />
        </g>
      </Layer>

      <Layer depth={0}>
        {/* the cliff the stair is cut into */}
        <path d="M420 900C440 760 520 700 600 640C700 560 740 470 860 420C980 380 1060 300 1180 250C1300 210 1420 220 1600 200V900Z" fill="#242f36" />
        <path d="M420 900C440 760 520 700 600 640C700 560 740 470 860 420C980 380 1060 300 1180 250" fill="none" stroke="#7d919b" strokeWidth="4" opacity="0.7" />
        <path d="M700 900C760 800 900 700 1000 640C1120 560 1260 520 1600 470V900Z" fill="#1a2329" />
        {Array.from({ length: 26 }, (_, i) => {
          const t = i / 25
          const x = 470 + t * 760
          const y = 800 - t * 520 - Math.sin(t * 6) * 16
          return <g key={i}><rect x={x} y={y} width="40" height="9" fill="#c2ced4" opacity={0.75 + t * 0.2} /><rect x={x} y={y + 9} width="40" height="12" fill="#0e1418" opacity="0.6" /></g>
        })}
        {/* landing store */}
        <rect x="170" y="390" width="150" height="110" fill="#2a3338" /><path d="M160 390 245 340 330 390Z" fill="#161d21" /><rect x="228" y="430" width="40" height="70" fill="#0b0f12" /><rect x="240" y="440" width="18" height="24" fill="#e6dcc0" opacity="0.8" />
        <Rocks seed={12} x0={100} x1={420} base={560} height={70} fill="#161d21" rim="#7d919b" />
        {/* flattened railings, and the stone that was not there before */}
        <g stroke="#9aa9b2" strokeWidth="5" strokeLinecap="round" fill="none">
          <path d="M440 620 470 560M440 620 520 600 600 570M500 606 520 552M560 588 566 540" />
          <path d="M470 560Q520 580 566 540" />
        </g>
        <path d="M560 560C566 520 620 506 660 520C700 534 706 580 680 600C640 616 574 606 560 560Z" fill="#3a474d" /><path d="M580 548Q620 520 668 536" stroke="#5f7078" strokeWidth="4" fill="none" />
        {/* the crane on its platform */}
        <rect x="700" y="420" width="210" height="22" fill="#55636b" /><rect x="720" y="442" width="16" height="70" fill="#2a3338" /><rect x="874" y="442" width="16" height="70" fill="#2a3338" />
        <path d="M800 420V300M800 304 930 250M800 340 880 272" stroke="#0e1316" strokeWidth="10" strokeLinecap="round" /><path d="M930 250V330" stroke="#c9b78c" strokeWidth="2.500" /><path d="M924 330h12v14h-12Z" fill="#0e1316" />
        <path d="M820 420Q860 380 902 344Q936 360 960 410" stroke="#b89a6a" strokeWidth="5" fill="none" />
        {/* the cleft with the smashed rope box */}
        <path d="M960 330 1070 280 1090 330 980 372Z" fill="#0e1316" />
        <g transform="rotate(-18 1010 306)"><rect x="972" y="286" width="60" height="38" fill="#5a4028" /><path d="M972 286 990 264 1050 270 1032 286Z" fill="#4a3220" /><path d="M1032 286 1058 300 1046 330 1032 324Z" fill="#3a2718" /></g>
        <path d="M1040 320Q1010 380 960 400Q900 430 880 480M1020 330Q1060 400 1000 470" stroke="#b89a6a" strokeWidth="5" fill="none" />
        {/* turf at the head of the path, and something brass in it */}
        <path d="M1180 250C1300 210 1420 220 1600 200V250C1460 262 1300 262 1180 290Z" fill="#3a4a30" />
        {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M${1200 + i * 18} ${254 - (i % 3) * 3}l4 -16`} stroke="#5a6f44" strokeWidth="2.500" />)}
        <g transform="rotate(28 1340 250)"><path d="M1310 244H1352L1372 232V268L1352 256H1310Z" fill="#c9a04e" /><ellipse cx="1372" cy="250" rx="5" ry="18" fill="#8a6a2a" /></g>
        <Glow x={1340} y={250} r={40} color="#ffd97a" o={0.3} />
        {/* the bare lifebuoy post */}
        <rect x="654" y="660" width="10" height="90" fill="#9aa9b2" /><path d="M648 690h22M648 704h22" stroke="#cfc4a4" strokeWidth="4" />
      </Layer>

      <Layer depth={14}>
        <Rocks seed={31} x0={-80} x1={520} base={930} height={210} fill="#04070a" />
        <Rocks seed={32} x0={1180} x1={1700} base={930} height={170} fill="#04070a" />
        <Specks seed={9} n={40} y={500} h={300} color="#e9f1f5" max={2.2} twinkle />
      </Layer>
    </>
  )
}

/* ---------- 3. The Light-Room ---------- */

function LightRoom() {
  const prisms = []
  for (let i = 0; i < 9; i++) {
    const y = 250 + i * 40
    const half = 150 - Math.abs(i - 4) * 14
    prisms.push(<path key={i} d={`M${800 - half} ${y}Q800 ${y - 16} ${800 + half} ${y}L${800 + half} ${y + 30}Q800 ${y + 14} ${800 - half} ${y + 30}Z`} fill="#bfe6e0" opacity={0.2 + (i % 2) * 0.08} stroke="#e9fff8" strokeOpacity="0.45" strokeWidth="1.500" />)
  }
  return (
    <>
      <Layer depth={-12}>
        <defs><VGrad id="lightSky" stops={[[0, '#04070d'], [0.6, '#0f1c2c'], [1, '#22384a']]} /></defs>
        <rect width={W} height={H} fill="url(#lightSky)" />
        <Specks seed={21} n={130} h={520} twinkle />
        <path d="M0 560H1600V900H0Z" fill="#060c13" />
        <path d="M0 560Q400 548 800 560T1600 556" stroke="#3f5868" strokeWidth="2" fill="none" opacity="0.7" />
      </Layer>

      <Layer depth={-6}>
        {/* the two beams, turning */}
        <g className="fx-beam" style={{ transformOrigin: '800px 420px', mixBlendMode: 'screen' }}>
          <Shaft points="800,400 800,440 2300,640 2300,200" color="#ffe0a0" o={0.5} x2={1} y2={0} />
          <Shaft points="800,400 800,440 -700,640 -700,200" color="#ffe0a0" o={0.5} x1={1} x2={0} y2={0} />
        </g>
        <g className="fx-flash"><Glow x={800} y={420} r={900} color="#fff0c8" o={0.55} /></g>
      </Layer>

      <Layer depth={-2}>
        {/* the lantern glazing: diagonal astragals */}
        <g stroke="#0a0e12" strokeWidth="14" fill="none">
          {[-200, 120, 440, 760, 1080, 1400].map((x) => <path key={x} d={`M${x} 640 ${x + 320} 60M${x + 320} 640 ${x} 60`} />)}
          <path d="M0 60H1600M0 640H1600" strokeWidth="22" />
        </g>
        <rect width={W} height="60" fill="#070a0e" />
        <path d="M0 640H1600V900H0Z" fill="#141a1f" />
        {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${800 + (i - 6) * 60} 640L${800 + (i - 6) * 220} 900`} stroke="#000" strokeOpacity="0.4" strokeWidth="3" />)}
        <path d="M0 640H1600" stroke="#3a4a52" strokeWidth="4" />
      </Layer>

      <Layer depth={0}>
        {/* the great lens */}
        <Glow x={800} y={420} r={520} color="#ffcf7a" o={0.45} />
        <ellipse cx="800" cy="420" rx="176" ry="226" fill="#0d1a1c" opacity="0.6" />
        {prisms}
        <ellipse cx="800" cy="420" rx="62" ry="80" fill="#bfe6e0" opacity="0.22" stroke="#e9fff8" strokeOpacity="0.6" strokeWidth="2" />
        <ellipse cx="800" cy="420" rx="176" ry="226" fill="none" stroke="#c9a04e" strokeWidth="9" />
        <path d="M624 420H976M800 194V646" stroke="#c9a04e" strokeWidth="5" opacity="0.8" />
        {/* the lamp itself, ready */}
        <rect x="786" y="396" width="28" height="60" rx="8" fill="#fff3d0" /><Glow x={800} y={420} r={130} color="#fff0c0" o={0.9} flicker />
        {/* pedestal and the machine */}
        <path d="M700 646H900L930 700H670Z" fill="#2a3338" />
        <rect x="690" y="700" width="220" height="110" fill="#1d262c" stroke="#c9a04e" strokeWidth="3" />
        <circle cx="750" cy="756" r="30" fill="none" stroke="#c9a04e" strokeWidth="5" /><circle cx="750" cy="756" r="6" fill="#c9a04e" />
        <circle cx="822" cy="744" r="20" fill="none" stroke="#c9a04e" strokeWidth="4" strokeDasharray="5 5" />
        <circle cx="868" cy="772" r="5" fill="#07090c" stroke="#c9a04e" strokeWidth="2" /><rect x="852" y="694" width="26" height="5" fill="#e9eef2" transform="rotate(-10 865 696)" />
        <path d="M920 700V810" stroke="#8a9aa3" strokeWidth="3" /><rect x="908" y="700" width="24" height="34" fill="#55636b" />
        {/* tool roll */}
        <path d="M1060 770H1200L1210 800H1050Z" fill="#6b5330" /><path d="M1080 776v20M1104 776v20M1128 776v20M1152 776v20" stroke="#3a2718" strokeWidth="5" />
        <rect x="1140" y="744" width="46" height="8" rx="3" fill="#9aa9b2" transform="rotate(18 1163 748)" /><rect x="1096" y="748" width="10" height="34" fill="#5a4028" transform="rotate(-50 1101 765)" /><rect x="1070" y="742" width="26" height="14" fill="#55636b" transform="rotate(-50 1083 749)" />
        {/* signal locker */}
        <rect x="190" y="490" width="140" height="150" fill="#1d262c" /><rect x="200" y="500" width="120" height="130" fill="none" stroke="#3a4a52" strokeWidth="3" /><circle cx="260" cy="560" r="34" fill="#07090c" /><rect x="304" y="556" width="10" height="20" fill="#c9a04e" />
        {/* gallery door */}
        <rect x="1340" y="300" width="130" height="340" fill="#10171c" stroke="#3a4a52" strokeWidth="4" /><rect x="1356" y="320" width="98" height="130" fill="#0f1c2c" stroke="#3a4a52" strokeWidth="3" /><circle cx="1358" cy="480" r="7" fill="#c9a04e" />
        <path d="M1470 640V560M1500 640V560M1530 640V560M1560 640V560M1460 560H1600" stroke="#3a4a52" strokeWidth="5" />
      </Layer>

      <Layer depth={14}>
        <Foreground d="M-20 900V0H70V900Z" fill="#05080b" />
        <Foreground d="M1540 900V0H1620V900Z" fill="#05080b" />
        <Foreground d="M300 900C320 840 460 820 560 850V900Z" />
      </Layer>
    </>
  )
}

/* ---------- 4. Port Caillte ---------- */

const PORT_BOOKS = ['#4a3220', '#2f4a43', '#5b2b2b', '#243a52', '#6b5330', '#3a3a3a']

function Port({ flags }: SceneProps) {
  return (
    <>
      <Layer depth={-5}>
        <Room wall="#4a3a2a" wallLow="#1a130c" floor="#0c0906" floorFar="#3a2a1a" horizon={660} boards={12} />
        {Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 140 - 10} y="0" width="6" height="660" fill="#000" opacity="0.18" />)}
        <rect width={W} height="46" fill="#120c07" />
        {[160, 560, 960, 1360].map((x) => <rect key={x} x={x} y="0" width="40" height="46" fill="#1c1410" />)}
      </Layer>

      <Layer depth={-10}>
        {/* the harbour window: sea, a quay lamp, and far out, the Dorcha light */}
        <NightWindow x={1110} y={150} w={300} h={300} cols={3} rows={2} sky="#0d1a2a" skyLow="#2a4256" frame="#1c1410" />
        <path d="M1110 380H1410V450H1110Z" fill="#081018" opacity="0.85" />
        <path d="M1130 380 1160 350 1170 380M1210 380V330l30 50" stroke="#050a10" strokeWidth="5" fill="none" />
        <circle className="fx-blink" style={{ animationDuration: '3.2s' }} cx="1360" cy="372" r="3.500" fill="#ffe0a0" />
        <Glow x={1360} y={372} r={34} color="#ffe0a0" o={0.6} flicker />
      </Layer>

      <Layer depth={-2}>
        {/* peat fire */}
        <rect x="60" y="330" width="250" height="330" fill="#2a2420" /><rect x="40" y="312" width="290" height="24" fill="#3a322c" />
        <path d="M100 660V470Q185 420 270 470V660Z" fill="#070506" />
        <path className="fx-flame" d="M130 660C134 620 160 616 170 590C186 618 216 606 228 632C240 624 250 640 248 660Z" fill="#ff8a3a" opacity="0.8" />
        <path className="fx-flame" style={{ animationDelay: '-0.8s' }} d="M156 660C160 640 178 634 186 620C198 636 216 636 222 660Z" fill="#ffd27a" opacity="0.85" />
        <Glow x={186} y={610} r={380} color="#ff9a4a" o={0.45} flicker />
        <rect x="90" y="250" width="60" height="60" fill="#c9a04e" opacity="0.5" /><rect x="170" y="262" width="34" height="48" rx="6" fill="#8fa3b0" opacity="0.7" /><rect x="230" y="270" width="54" height="40" fill="#5b2b2b" />
        {/* shelves behind the counter, with the fat red code book */}
        <rect x="380" y="200" width="300" height="12" fill="#1c1410" /><rect x="380" y="340" width="300" height="12" fill="#1c1410" />
        <Books x={390} y={130} w={280} h={70} seed={8} palette={PORT_BOOKS} />
        <Books x={390} y={270} w={120} h={70} seed={9} palette={PORT_BOOKS} />
        <rect x="310" y="262" width="44" height="78" fill="#a8261c" /><rect x="310" y="278" width="44" height="5" fill="#f1d27a" /><rect x="310" y="318" width="44" height="5" fill="#f1d27a" />
        <rect x="290" y="340" width="100" height="12" fill="#1c1410" />
        <rect x="540" y="286" width="60" height="54" fill="#55636b" /><rect x="620" y="300" width="44" height="40" rx="4" fill="#8a6a3a" />
        {/* pigeon-holes */}
        <rect x="700" y="380" width="200" height="150" fill="#2a1b12" />
        {Array.from({ length: 12 }, (_, i) => <rect key={i} x={708 + (i % 4) * 48} y={388 + Math.floor(i / 4) * 47} width="42" height="40" fill="#0c0906" />)}
        <rect x="712" y="434" width="34" height="30" fill="#e6dcc0" /><rect x="808" y="400" width="34" height="26" fill="#cfc4a4" />
        <g transform="rotate(-8 762 448)"><rect x="754" y="430" width="40" height="34" fill="#f4f1e6" /><path d="M754 430 774 446 794 430" stroke="#8a7a5c" strokeWidth="2" fill="none" /><circle cx="774" cy="452" r="5" fill="#a8261c" /></g>
        <rect x="940" y="250" width="110" height="140" fill="#e6dcc0" opacity="0.8" />{Array.from({ length: 7 }, (_, i) => <rect key={i} x="952" y={268 + i * 16} width={60 + ((i * 23) % 30)} height="3" fill="#2a2318" opacity="0.55" />)}
      </Layer>

      <Layer depth={0}>
        {/* the counter */}
        <path d="M360 600H900L940 660H320Z" fill="#5a4028" /><rect x="320" y="660" width="620" height="240" fill="#20150c" />
        {[340, 500, 660, 820].map((x) => <rect key={x} x={x} y="684" width="110" height="190" fill="none" stroke="#000" strokeOpacity="0.45" strokeWidth="4" />)}
        {/* telegraph key and sounder */}
        <rect x="400" y="578" width="90" height="22" fill="#2a1b12" /><rect x="410" y="566" width="50" height="12" fill="#c9a04e" /><circle cx="470" cy="566" r="9" fill="#07090c" /><rect x="430" y="548" width="8" height="20" fill="#c9a04e" />
        <path d="M490 590Q560 640 640 600" stroke="#1a1612" strokeWidth="3" fill="none" />
        {/* the wire book */}
        <g transform="rotate(5 560 566)"><rect x="500" y="556" width="130" height="40" fill="#1d2a44" /><rect x="506" y="548" width="118" height="40" fill="#e6dcc0" /><path d="M565 548V588" stroke="#8a7a5c" strokeWidth="2" />{Array.from({ length: 4 }, (_, i) => <rect key={i} x="512" y={556 + i * 7} width="46" height="2" fill="#2a3a6a" opacity="0.6" />)}</g>
        <rect x="700" y="560" width="40" height="40" rx="5" fill="#ffd9a0" opacity="0.75" /><rect x="694" y="552" width="52" height="10" fill="#2a1b12" /><Glow x={720} y={580} r={240} color="#ffcf8a" o={0.5} flicker />
        {/* a table with the inn register */}
        <rect x="930" y="606" width="220" height="16" fill="#4a3220" /><rect x="950" y="622" width="14" height="150" fill="#1d120b" /><rect x="1116" y="622" width="14" height="150" fill="#1d120b" />
        <g transform="rotate(-6 1000 592)"><rect x="950" y="580" width="110" height="28" fill="#5b2b2b" /><rect x="956" y="574" width="98" height="28" fill="#e6dcc0" /><path d="M1005 574V602" stroke="#8a7a5c" strokeWidth="2" /></g>
        <rect x="1090" y="574" width="20" height="32" rx="3" fill="#8fa3b0" opacity="0.8" />
        {/* settle with Mr. Crane's bag */}
        <rect x="1200" y="560" width="320" height="130" fill="#2a1b12" /><rect x="1190" y="690" width="340" height="18" fill="#3a2718" /><rect x="1200" y="708" width="16" height="80" fill="#1d120b" /><rect x="1504" y="708" width="16" height="80" fill="#1d120b" />
        <path d="M1260 690V640Q1260 616 1290 616H1356Q1386 616 1386 640V690Z" fill={flags.has('ev.policy') ? '#6b4a2a' : '#4a2f1a'} />
        <path d="M1296 616Q1323 588 1350 616" stroke="#2a1b12" strokeWidth="6" fill="none" /><rect x="1312" y="644" width="22" height="14" rx="2" fill="#c9a04e" />
        {flags.has('ev.policy') && <rect x="1300" y="600" width="60" height="20" fill="#e6dcc0" transform="rotate(-8 1330 610)" />}
      </Layer>

      <Layer depth={14}>
        <Foreground d="M-20 900V760C60 740 180 744 260 780V900Z" />
        <Foreground d="M1300 900C1310 850 1400 820 1480 830C1560 838 1600 860 1600 900Z" />
        <Foreground d="M1380 834C1376 790 1400 760 1440 760S1500 790 1498 834Z" />
      </Layer>
    </>
  )
}

export const lampScenes = {
  'lamp.kitchen': Kitchen,
  'lamp.landing': Landing,
  'lamp.lightroom': LightRoom,
  'lamp.port': Port,
}

/** How each place is lit: one lamp against a whole North Atlantic of dark. */
export const lampRigs: Record<string, Rig> = {
  'lamp.kitchen': {
    shade: '#0b1624', depth: 0.62,
    lights: [
      { x: 767, y: 560, r: 620, ry: 470, color: '#ffc77a', power: 1 },
      { x: 720, y: 470, r: 380, ry: 300, color: '#9fbcd6', power: 0.55 },
    ],
  },
  'lamp.landing': {
    shade: '#0a1420', depth: 0.38,
    lights: [
      { x: 260, y: 520, r: 900, ry: 380, color: '#dfe9f0', power: 0.7 },
      { x: 1468, y: 40, r: 240, color: '#ffe0a0', power: 0.5 },
    ],
    haze: { color: '#a9bccb', y0: 520, y1: 900, o: 0.16 },
  },
  'lamp.lightroom': {
    shade: '#050a14', depth: 0.6,
    lights: [{ x: 800, y: 420, r: 760, ry: 560, color: '#ffcf7a', power: 1 }],
  },
  'lamp.port': {
    shade: '#0d1119', depth: 0.58,
    lights: [
      { x: 190, y: 600, r: 560, ry: 460, color: '#ff9a4a', power: 1 },
      { x: 720, y: 575, r: 470, ry: 380, color: '#ffcf8a', power: 0.85 },
      { x: 1260, y: 310, r: 320, color: '#5f7f9f', power: 0.4 },
    ],
  },
}

export const lampExhibits = {}

