import type { ReactNode } from 'react'
import { Books, Foreground, Glow, Layer, NightWindow, PictureFrame, Room, Shaft, Shelves, Specks, rng, W, type Rig } from '../../gfx/sceneKit'
import type { SceneProps } from '../registry'

const BOOKS = ['#5b2b2b', '#2f4a43', '#6b5330', '#243a52', '#4a2f45', '#7a6a4a', '#1f2d2a']

/* ---------- miniature paintings, each drawn in a 100x100 box ---------- */

function Art({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children: ReactNode }) {
  return <g transform={`translate(${x} ${y}) scale(${w / 100} ${h / 100})`}>{children}</g>
}

function ArtSea() {
  return (
    <g>
      <rect width="100" height="100" fill="#1d2c33" />
      <rect width="100" height="52" fill="#3b4a4a" />
      <path d="M0 30Q30 12 60 28T100 22V0H0Z" fill="#1a2226" opacity="0.8" />
      <path d="M58 20 44 62H74Z" fill="#c9b78c" opacity="0.85" />
      <path d="M38 64H80L72 74H46Z" fill="#2a1b12" />
      <path d="M0 70Q14 60 28 70T56 70T84 70T112 70V100H0Z" fill="#0f1e24" />
      <path d="M0 82Q14 74 28 82T56 82T84 82T112 82" fill="none" stroke="#7f9a9a" strokeWidth="1.5" opacity="0.6" />
    </g>
  )
}

function ArtPortrait({ tone = '#2a1c14' }: { tone?: string }) {
  return (
    <g>
      <rect width="100" height="100" fill={tone} />
      <ellipse cx="50" cy="40" rx="15" ry="19" fill="#c9a680" />
      <path d="M20 100C22 70 40 62 50 62S78 70 80 100Z" fill="#0c0a09" />
      <path d="M32 62Q50 74 68 62L64 56Q50 64 36 56Z" fill="#e6e0d0" />
      <path d="M35 34Q50 14 65 34Q58 24 50 24T35 34Z" fill="#1a120c" />
    </g>
  )
}

function ArtLandscape() {
  return (
    <g>
      <rect width="100" height="100" fill="#6b5a34" />
      <rect y="58" width="100" height="42" fill="#2b2a18" />
      <circle cx="26" cy="46" r="20" fill="#27301c" /><circle cx="42" cy="52" r="15" fill="#1e2616" />
      <path d="M72 58V26l3-6 3 6v32Z" fill="#b8a880" />
      <path d="M0 62Q50 52 100 64" stroke="#8a7a4a" strokeWidth="2" fill="none" />
    </g>
  )
}

/** The Lute Lesson: window light from the left, a lady with a lute, a master, a mirror. */
export function ArtLute() {
  return (
    <g>
      <rect width="100" height="100" fill="#4a4636" />
      <path d="M0 0H22V70H0Z" fill="#cfd6c0" opacity="0.9" />
      <path d="M0 0H22V70H0Z M11 0V70 M0 24H22 M0 47H22" fill="none" stroke="#3a3a2c" strokeWidth="1.6" />
      <path d="M22 4 100 30V100H22Z" fill="#f4e3b0" opacity="0.2" />
      <rect x="60" y="14" width="22" height="26" fill="#1a1712" /><rect x="63" y="17" width="16" height="20" fill="#7d8478" />
      <path d="M0 74H100V100H0Z" fill="#2a241a" />
      <g fill="#c8c0a4" opacity="0.5">
        <path d="M10 78 22 74 34 78 22 82Z" /><path d="M34 78 46 74 58 78 46 82Z" /><path d="M58 78 70 74 82 78 70 82Z" /><path d="M22 90 34 86 46 90 34 94Z" /><path d="M46 90 58 86 70 90 58 94Z" /><path d="M70 90 82 86 94 90 82 94Z" />
      </g>
      <path d="M34 82C32 62 38 52 46 52S60 62 58 82Z" fill="#d9b23c" />
      <ellipse cx="46" cy="44" rx="6" ry="7.500" fill="#e6c8a4" />
      <path d="M40 42Q46 32 52 42Q50 37 46 37T40 42Z" fill="#f1ead8" />
      <ellipse cx="54" cy="66" rx="8" ry="6" fill="#8a5a2a" transform="rotate(-24 54 66)" />
      <path d="M58 62 76 50" stroke="#5a3a1a" strokeWidth="2.400" />
      <path d="M72 84C70 58 74 46 80 46S90 58 88 84Z" fill="#141210" />
      <ellipse cx="80" cy="39" rx="5.500" ry="6.500" fill="#d2b08c" />
      <path d="M73 36H87L84 29H76Z" fill="#0c0b0a" />
      <rect x="20" y="64" width="16" height="3" fill="#efe6cc" transform="rotate(-8 28 65)" />
    </g>
  )
}

function Stripes({ y0, y1, color, o = 0.05, gap = 46 }: { y0: number; y1: number; color: string; o?: number; gap?: number }) {
  const out = []
  for (let x = 0; x < W; x += gap) out.push(<rect key={x} x={x} y={y0} width={gap / 2} height={y1 - y0} fill={color} opacity={o} />)
  return <g>{out}</g>
}

/* ---------- 1. The Director's Study ---------- */

function Study({ flags }: SceneProps) {
  return (
    <>
      <Layer depth={-5}>
        <Room wall="#1d362f" wallLow="#0c1614" floor="#0d0906" floorFar="#2b1c12" horizon={640} />
        <Stripes y0={0} y1={470} color="#fff" o={0.022} />
        <rect y="470" width={W} height="170" fill="#0b1210" />
        {[40, 300, 560, 820, 1080, 1340].map((x) => <rect key={x} x={x} y={492} width="220" height="126" fill="none" stroke="#fff" strokeOpacity="0.05" strokeWidth="3" />)}
      </Layer>

      <Layer depth={-9}>
        <NightWindow x={1030} y={60} w={290} h={410} arch rain cols={3} rows={4} sky="#0e1a2e" skyLow="#324a66" frame="#0a0d10" />
        <Glow x={1120} y={420} r={70} color="#ffb86b" o={0.5} />
        <Glow x={1230} y={440} r={50} color="#8fd0ff" o={0.4} />
        <Glow x={1180} y={380} r={36} color="#ff8f7a" o={0.35} />
        <path d="M990 40C1010 200 1000 380 972 500L1030 500V40Z" fill="#3a1418" />
        <path d="M1360 40C1340 200 1350 380 1378 500L1320 500V40Z" fill="#2c0f13" />
        <rect x="960" y="30" width="430" height="16" fill="#0a0d10" />
      </Layer>

      <Layer depth={-3}>
        <Shelves x={90} y={110} w={300} h={410} rows={4} seed={11} palette={BOOKS} wood="#150e0a" />
        {/* the framed page of the will */}
        <PictureFrame x={440} y={210} w={130} h={180} gold="#b8914a">
          <rect x="440" y="210" width="130" height="180" fill="#e6dcc0" />
          {Array.from({ length: 11 }, (_, i) => <rect key={i} x={462} y={236 + i * 12} width={i % 4 === 3 ? 50 : 86} height="2.500" fill="#3a2c1c" opacity="0.6" />)}
        </PictureFrame>
        {/* long-case clock */}
        <rect x="650" y="150" width="84" height="490" fill="#170f0a" />
        <rect x="660" y="160" width="64" height="100" fill="#0b0705" />
        <circle cx="692" cy="210" r="27" fill="#e2d8bc" /><path d="M692 210V192M692 210L704 216" stroke="#1a120c" strokeWidth="3" strokeLinecap="round" />
        <rect x="668" y="290" width="48" height="230" fill="#070504" />
        <g className="fx-pendulum" style={{ transformOrigin: '692px 296px' }}><path d="M692 296V440" stroke="#b8914a" strokeWidth="3" /><circle cx="692" cy="452" r="16" fill="#c9a04e" /></g>
        {/* personnel cabinet */}
        <rect x="96" y="536" width="170" height="106" fill="#20262a" />
        {[0, 1, 2].map((i) => <g key={i}><rect x="104" y={542 + i * 33} width="154" height="28" fill="#2c343a" /><rect x="164" y={552 + i * 33} width="34" height="7" rx="3" fill="#9aa4aa" /></g>)}
        {flags.has('ch.4') && <rect x="104" y="540" width="154" height="30" fill="#3a444b" transform="translate(0 6)" />}
        {/* side table with archive box */}
        <rect x="1360" y="636" width="220" height="14" fill="#2a1b12" /><rect x="1380" y="650" width="12" height="150" fill="#1a110b" /><rect x="1548" y="650" width="12" height="150" fill="#1a110b" />
        <rect x="1392" y="556" width="124" height="80" fill="#6f6048" /><rect x="1386" y="548" width="136" height="20" fill="#8a7a5c" />
        <rect x="1420" y="586" width="68" height="30" fill="#e6dcc0" /><rect x="1428" y="594" width="40" height="3" fill="#3a2c1c" /><rect x="1428" y="602" width="52" height="3" fill="#3a2c1c" />
      </Layer>

      <Layer depth={0}>
        {/* the desk */}
        <path d="M352 606H1250L1336 694H266Z" fill="#3b2415" />
        <path d="M352 606H1250L1262 618H340Z" fill="#fff" opacity="0.06" />
        <rect x="266" y="694" width="1070" height="206" fill="#150d08" />
        <rect x="300" y="724" width="300" height="150" fill="none" stroke="#000" strokeOpacity="0.5" strokeWidth="4" />
        <rect x="1000" y="724" width="300" height="150" fill="none" stroke="#000" strokeOpacity="0.5" strokeWidth="4" />
        {/* banker's lamp */}
        <ellipse cx="520" cy="626" rx="46" ry="10" fill="#8a6a2a" /><rect x="514" y="540" width="12" height="86" fill="#a8842f" />
        <path d="M440 506Q520 470 600 506L590 540H450Z" fill="#1f7a55" /><path d="M450 540H590L586 548H454Z" fill="#ffe7b0" />
        <Glow x={520} y={600} r={330} color="#ffd9a0" o={0.5} ry={150} />
        <Shaft points="454,548 586,548 760,694 300,694" color="#ffe2b0" o={0.34} />
        {/* wrapping paper */}
        <path d="M590 636 628 620 700 628 716 656 688 684 612 680 580 662Z" fill="#8a6a44" /><path d="M628 620 646 652 688 684M646 652 716 656M646 652 580 662" stroke="#5a4226" strokeWidth="2" fill="none" />
        <circle cx="668" cy="644" r="2" fill="#ffd97a" /><circle cx="632" cy="664" r="1.600" fill="#ffd97a" /><circle cx="690" cy="668" r="1.800" fill="#ffd97a" />
        {/* the parcel and the finial */}
        <path d="M704 560H828V622H704Z" fill="#7a5c3a" /><path d="M704 560 690 540H716L730 560Z M828 560 842 540H816L802 560Z" fill="#94734a" />
        <path d="M712 566H820V584Q766 572 712 584Z" fill="#efe9da" />
        <g>
          <rect x="752" y="552" width="28" height="12" fill="#6b4f22" />
          <path d="M766 552C752 540 752 518 766 506C780 518 780 540 766 552Z" fill="#b58a3c" />
          <path d="M766 520C744 512 726 494 722 474C742 482 758 494 766 512Z" fill="#c89a44" />
          <path d="M766 520C788 512 806 494 810 474C790 482 774 494 766 512Z" fill="#8f6a2a" />
          <circle cx="766" cy="500" r="9" fill="#c89a44" /><path d="M772 500 784 503 772 506Z" fill="#e6c06a" />
        </g>
        <Glow x={766} y={506} r={60} color="#ffd97a" o={0.3} />
        {/* the typed strip */}
        <g transform="rotate(-6 912 630)"><rect x="852" y="620" width="120" height="22" fill="#efe9da" /><rect x="862" y="629" width="96" height="3" fill="#2a2318" opacity="0.7" /></g>
        {/* diary */}
        <g transform="rotate(4 1030 646)"><rect x="984" y="622" width="96" height="50" fill="#1f3a34" /><rect x="988" y="626" width="88" height="42" fill="#e6dcc0" /><path d="M1032 626V668" stroke="#8a7a5c" strokeWidth="2" /><path d="M1060 622V684L1066 678 1072 684V622Z" fill="#8c1f2b" /></g>
        {/* pen and ink */}
        <rect x="1130" y="632" width="34" height="26" rx="4" fill="#0b0d12" /><path d="M1150 632 1190 580" stroke="#2a2018" strokeWidth="4" strokeLinecap="round" />
      </Layer>

      <Layer depth={12}>
        <Foreground d="M-40 900V660C10 610 120 600 190 650C230 690 236 780 232 900Z" />
        <Foreground d="M1500 900C1490 780 1520 700 1600 660V900Z" />
        <Foreground d="M1470 700C1440 640 1450 580 1490 560C1480 610 1500 650 1520 690Z M1540 690C1530 620 1560 560 1600 540V700Z" fill="#06100c" />
      </Layer>
    </>
  )
}

/* ---------- 2. The Dutch Gallery ---------- */

function Gallery() {
  const r = rng(77)
  return (
    <>
      <Layer depth={-5}>
        <Room wall="#4a161c" wallLow="#1c080b" floor="#0e0806" floorFar="#3a2414" horizon={650} boards={22} />
        <Stripes y0={0} y1={636} color="#000" o={0.1} gap={64} />
        <rect y="610" width={W} height="26" fill="#120708" />
        <rect y="0" width={W} height="56" fill="#0f0607" /><rect y="56" width={W} height="6" fill="#b8914a" opacity="0.35" />
      </Layer>

      <Layer depth={-3}>
        {/* moonlight from a lay-light above the Alcove */}
        <Shaft points="1090,0 1300,0 1420,650 960,650" color="#bcd4ff" o={0.22} />
        {/* the Alcove */}
        <path d="M1040 636V230A150 150 0 0 1 1340 230V636Z" fill="#2a0c10" />
        <path d="M1040 636V230A150 150 0 0 1 1340 230V636" fill="none" stroke="#b8914a" strokeOpacity="0.4" strokeWidth="5" />
        <Glow x={1190} y={350} r={230} color="#bcd4ff" o={0.22} />
      </Layer>

      <Layer depth={0}>
        <PictureFrame x={84} y={236} w={170} h={220}><Art x={84} y={236} w={170} h={220}><ArtLandscape /></Art></PictureFrame>
        {/* Squall off Texel: slashed out */}
        <PictureFrame x={300} y={190} w={400} h={330} empty backing="#2a0c10">
          {Array.from({ length: 30 }, (_, i) => {
            const side = i % 4
            const t = r()
            const len = 10 + r() * 26
            const [px, py] = side === 0 ? [334 + t * 332, 224] : side === 1 ? [334 + t * 332, 486] : side === 2 ? [334, 224 + t * 262] : [666, 224 + t * 262]
            const [dx, dy] = side === 0 ? [0, len] : side === 1 ? [0, -len] : side === 2 ? [len, 0] : [-len, 0]
            return <path key={i} d={`M${px - 7} ${py}L${px + dx + (r() - 0.5) * 8} ${py + dy + (r() - 0.5) * 8}L${px + 7} ${py}Z`} fill={i % 3 ? '#3b4a4a' : '#c9b78c'} opacity="0.85" />
          })}
        </PictureFrame>
        <PictureFrame x={760} y={250} w={150} h={200}><Art x={760} y={250} w={150} h={200}><ArtPortrait /></Art></PictureFrame>
        <PictureFrame x={940} y={300} w={70} h={96}><Art x={940} y={300} w={70} h={96}><ArtPortrait tone="#1c2420" /></Art></PictureFrame>
        {/* The Lute Lesson: lifted out clean */}
        <PictureFrame x={1096} y={236} w={188} h={236} empty backing="#35101a" gold="#d9b25c" />
        {[[1120, 262], [1260, 262], [1120, 446], [1260, 446]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="2.400" fill="#000" opacity="0.7" />)}
        <rect x="1322" y="506" width="48" height="30" fill="#e6dcc0" /><rect x="1328" y="514" width="30" height="2.500" fill="#3a2c1c" /><rect x="1328" y="521" width="36" height="2.500" fill="#3a2c1c" /><rect x="1328" y="528" width="22" height="2.500" fill="#3a2c1c" />
        <PictureFrame x={1400} y={270} w={130} h={170}><Art x={1400} y={270} w={130} h={170}><ArtSea /></Art></PictureFrame>
        {/* motion sensor */}
        <path d="M1478 86H1522L1514 124H1486Z" fill="#cfc7ae" /><circle className="fx-blink" cx="1500" cy="108" r="4" fill="#ff3b30" />
        <Glow x={1500} y={108} r={26} color="#ff3b30" o={0.5} flicker />
      </Layer>

      <Layer depth={5}>
        {/* stanchions and rope */}
        {[240, 640, 1040, 1440].map((x) => (
          <g key={x}><rect x={x - 5} y="664" width="10" height="110" fill="#8a6a2a" /><circle cx={x} cy="660" r="11" fill="#c9a04e" /><ellipse cx={x} cy="776" rx="26" ry="7" fill="#5a4420" /></g>
        ))}
        <path d="M240 672Q440 730 640 672Q840 730 1040 672Q1240 730 1440 672" fill="none" stroke="#7a1420" strokeWidth="9" strokeLinecap="round" />
        <Specks seed={5} n={40} y={100} h={520} color="#ffe2b0" max={1.4} twinkle />
      </Layer>

      <Layer depth={14}>
        <Foreground d="M420 900V826H1180V900Z" />
        <Foreground d="M460 826V800H1140V826Z" fill="#0a0605" />
      </Layer>
    </>
  )
}

/* ---------- 3. The Security Office ---------- */

function Monitor({ x, y, hue }: { x: number; y: number; hue: string }) {
  return (
    <g>
      <rect x={x} y={y} width="170" height="140" rx="10" fill="#c9c2ac" />
      <rect x={x + 14} y={y + 12} width="142" height="104" rx="10" fill="#07090c" />
      <rect className="fx-crt" x={x + 18} y={y + 16} width="134" height="96" rx="8" fill={hue} opacity="0.55" />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={x + 18} y={y + 18 + i * 8} width="134" height="2" fill="#000" opacity="0.25" />)}
      <rect x={x + 60} y={y + 140} width="50" height="14" fill="#a8a08a" />
    </g>
  )
}

function Security() {
  return (
    <>
      <Layer depth={-5}>
        <Room wall="#1b2229" wallLow="#0c1014" floor="#0a0c0e" floorFar="#22282c" horizon={650} boards={10} />
        {Array.from({ length: 9 }, (_, i) => <rect key={i} x={0} y={70 + i * 66} width={W} height="2" fill="#000" opacity="0.2" />)}
        <rect x="0" y="86" width={W} height="26" fill="#2a3138" /><rect x="0" y="124" width={W} height="14" fill="#20262c" />
        {[180, 620, 1100].map((x) => <rect key={x} x={x} y="80" width="18" height="64" fill="#343c44" />)}
      </Layer>

      <Layer depth={-2}>
        {/* strip light */}
        <rect className="fx-flicker" x="560" y="30" width="420" height="16" fill="#eaf4ff" />
        <Glow x={770} y={60} r={520} color="#cfe6ff" o={0.26} ry={300} flicker />
        {/* key cabinet */}
        <rect x="90" y="240" width="170" height="200" fill="#2c343a" /><rect x="100" y="250" width="150" height="180" fill="#151a1e" />
        {Array.from({ length: 12 }, (_, i) => <g key={i}><circle cx={122 + (i % 4) * 36} cy={276 + Math.floor(i / 4) * 52} r="3" fill="#9aa4aa" /><rect x={119 + (i % 4) * 36} y={280 + Math.floor(i / 4) * 52} width="6" height="22" fill="#b8914a" /></g>)}
        {/* clipboard: the patrol sheet */}
        <rect x="1010" y="270" width="84" height="130" fill="#6b4a2a" /><rect x="1018" y="286" width="68" height="106" fill="#e6dcc0" /><rect x="1034" y="264" width="36" height="16" rx="3" fill="#9aa4aa" />
        {Array.from({ length: 7 }, (_, i) => <rect key={i} x="1024" y={298 + i * 13} width="56" height="2.500" fill="#2a2318" opacity="0.6" />)}
        {/* roster board */}
        <rect x="1180" y="216" width="200" height="190" fill="#3a2a1c" /><rect x="1190" y="226" width="180" height="170" fill="#b89a6a" />
        {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M1190 ${256 + i * 28}H1370`} stroke="#5a4226" strokeWidth="1.500" />)}
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${1216 + i * 26} 226V396`} stroke="#5a4226" strokeWidth="1.500" />)}
        <rect x="1300" y="316" width="62" height="44" fill="#f4e7a0" transform="rotate(4 1331 338)" /><circle cx="1330" cy="318" r="4" fill="#c8443a" />
        {/* the standpipe */}
        <rect x="1440" y="0" width="30" height="760" fill="#3a444b" /><rect x="1440" y="0" width="8" height="760" fill="#fff" opacity="0.08" />
        <rect x="1432" y="470" width="46" height="14" fill="#2a3138" /><path d="M1444 500H1466M1444 548H1466" stroke="#9aa4aa" strokeWidth="2" opacity="0.7" />
      </Layer>

      <Layer depth={0}>
        {/* desk */}
        <path d="M250 586H1010L1070 660H190Z" fill="#3a3f44" /><rect x="190" y="660" width="880" height="240" fill="#14181b" />
        <rect x="560" y="640" width="80" height="26" rx="4" fill="#0b0d0f" /><circle cx="600" cy="653" r="8" fill="#c8443a" />
        <Monitor x={300} y={410} hue="#5a8fb8" />
        <Monitor x={490} y={410} hue="#6aa88a" />
        <path d="M352 450H432V500H352Z" fill="#000" opacity="0.5" /><rect x="380" y="456" width="22" height="44" fill="#cfe0ff" opacity="0.35" />
        <rect x="300" y="566" width="170" height="24" fill="#22272b" /><rect x="330" y="574" width="80" height="6" fill="#07090c" />
        <Glow x={470} y={470} r={260} color="#7ab8e0" o={0.3} />
        {/* dot-matrix printer */}
        <rect x="750" y="516" width="180" height="70" rx="6" fill="#cfc7ae" /><rect x="766" y="500" width="148" height="22" fill="#a8a08a" />
        <path d="M776 502V430Q840 410 904 430V502Z" fill="#e9f1e6" />
        {Array.from({ length: 7 }, (_, i) => <rect key={i} x="788" y={440 + i * 8} width={60 + ((i * 37) % 40)} height="2.500" fill="#2a3a2c" opacity="0.7" />)}
        {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M776 ${436 + i * 14}H904`} stroke="#9fc8a0" strokeWidth="5" opacity="0.18" />)}
        <circle className="fx-blink" cx="912" cy="566" r="4" fill="#57e389" />
        {/* phone and mug */}
        <rect x="660" y="556" width="70" height="30" rx="5" fill="#0b0d0f" /><path d="M664 552Q695 536 726 552" stroke="#0b0d0f" strokeWidth="10" fill="none" strokeLinecap="round" />
      </Layer>

      <Layer depth={12}>
        <Foreground d="M1090 900V700C1090 640 1140 610 1200 610S1310 640 1310 700V900Z" fill="#06080a" />
        <Foreground d="M1150 610C1150 560 1250 560 1250 610Z" fill="#06080a" />
        <Foreground d="M-20 900V760H150V900Z" fill="#06080a" />
      </Layer>
    </>
  )
}

/* ---------- 4. The Conservation Lab ---------- */

function Lab() {
  return (
    <>
      <Layer depth={-5}>
        <Room wall="#2a2a2c" wallLow="#111214" floor="#0c0a08" floorFar="#2e2318" horizon={640} boards={16} />
        {/* sloping attic ceiling */}
        <path d="M0 0H1600V40L1100 0Z" fill="#0b0b0c" />
        <path d="M0 0V330L520 0Z" fill="#101012" />
        <path d="M0 330L520 0" stroke="#3a2a1c" strokeWidth="16" />
        <path d="M1600 300 1180 0H1600Z" fill="#0d0d0f" />
        <path d="M1600 300 1180 0" stroke="#3a2a1c" strokeWidth="16" />
      </Layer>

      <Layer depth={-8}>
        {/* skylight */}
        <path d="M560 40H1040L1090 250H520Z" fill="#101c30" />
        <circle cx="900" cy="120" r="34" fill="#e9f0ff" opacity="0.9" /><Glow x={900} y={120} r={150} color="#bcd4ff" o={0.5} />
        <path d="M680 40 650 250M800 40V250M920 40 950 250M540 145H1066" stroke="#0a0c10" strokeWidth="10" />
        <path d="M560 40H1040L1090 250H520Z" fill="none" stroke="#0a0c10" strokeWidth="14" />
        <Shaft points="520,250 1090,250 1260,640 420,640" color="#bcd4ff" o={0.2} />
      </Layer>

      <Layer depth={-2}>
        {/* pigment chart */}
        <rect x="760" y="296" width="140" height="176" fill="#e6dcc0" />
        {['#f2efe6', '#3f8f7a', '#c8443a', '#1d3f73', '#2f5fb8', '#fbfaf5', '#e6c21f', '#ffffff'].map((c, i) => (
          <g key={i}><rect x={772 + (i % 2) * 62} y={310 + Math.floor(i / 2) * 39} width="24" height="24" fill={c} stroke="#2a2318" strokeWidth="1" /><rect x={802 + (i % 2) * 62} y={316 + Math.floor(i / 2) * 39} width="22" height="3" fill="#2a2318" opacity="0.6" /><rect x={802 + (i % 2) * 62} y={324 + Math.floor(i / 2) * 39} width="16" height="3" fill="#2a2318" opacity="0.4" /></g>
        ))}
        {/* shelf with books */}
        <rect x="1250" y="400" width="190" height="10" fill="#2a1b12" />
        <Books x={1256} y={340} w={96} h={60} seed={31} palette={BOOKS} />
        <g transform="rotate(-8 1345 384)"><rect x="1360" y="372" width="64" height="26" fill="#2f4a43" /><rect x="1396" y="364" width="30" height="20" fill="#f4f1e6" /><rect x="1400" y="368" width="22" height="12" fill="#7fb8d8" /></g>
        {/* stove and flue */}
        <rect x="1456" y="0" width="34" height="470" fill="#17181a" />
        <path d="M1408 470H1540V640H1408Z" fill="#101113" /><rect x="1398" y="458" width="152" height="18" fill="#1c1d20" />
        <rect x="1438" y="520" width="72" height="70" rx="6" fill="#050506" /><rect className="fx-flicker" x="1446" y="560" width="56" height="22" rx="4" fill="#ff7a3a" opacity="0.5" />
        <Glow x={1474} y={566} r={120} color="#ff7a3a" o={0.35} flicker />
        <rect x="1416" y="640" width="14" height="30" fill="#101113" /><rect x="1518" y="640" width="14" height="30" fill="#101113" />
      </Layer>

      <Layer depth={0}>
        {/* drying rack of old stretcher bars */}
        <g stroke="#b89a6a" strokeWidth="14" strokeLinecap="square">
          <path d="M170 380V680M350 380V680" /><path d="M170 420H350M170 500H350M170 580H350M170 660H350" stroke="#a08456" />
        </g>
        <g fill="#d9dde0">{Array.from({ length: 9 }, (_, i) => <rect key={i} x={186 + i * 17} y="496" width="7" height="2.500" />)}</g>
        <rect x="196" y="430" width="130" height="60" fill="#e6dcc0" opacity="0.75" transform="rotate(-2 260 460)" />
        <rect x="204" y="594" width="120" height="56" fill="#cfc4a4" opacity="0.6" transform="rotate(2 260 620)" />
        {/* easel */}
        <path d="M400 700 470 300M580 700 510 300M490 300V720" stroke="#3a2a1c" strokeWidth="12" strokeLinecap="round" />
        <rect x="404" y="330" width="172" height="220" fill="#8a7a5c" /><rect x="412" y="338" width="156" height="204" fill="#b8a880" />
        <path d="M412 338 568 542M568 338 412 542" stroke="#8a7a5c" strokeWidth="6" />
        <rect x="396" y="550" width="188" height="12" fill="#3a2a1c" />
        {/* workbench */}
        <rect x="500" y="580" width="560" height="18" fill="#4a3220" /><rect x="520" y="598" width="14" height="140" fill="#2a1b12" /><rect x="1026" y="598" width="14" height="140" fill="#2a1b12" />
        {/* letter tray */}
        <path d="M520 566H606L598 580H528Z" fill="#20262a" /><rect x="530" y="552" width="68" height="14" fill="#f4f1e6" transform="rotate(-3 564 559)" /><rect x="534" y="546" width="64" height="12" fill="#e6dcc0" transform="rotate(2 566 552)" />
        {/* telephone */}
        <rect x="668" y="552" width="64" height="28" rx="5" fill="#cfc0a0" /><path d="M672 548Q700 532 728 548" stroke="#cfc0a0" strokeWidth="10" fill="none" strokeLinecap="round" /><circle cx="700" cy="566" r="7" fill="#8a7a5c" />
        {/* jars and brushes */}
        {[760, 796, 832].map((x, i) => <g key={x}><rect x={x} y={540 - i * 6} width="26" height={40 + i * 6} rx="3" fill={['#3f6f8f', '#8f3f3f', '#c9a04e'][i]} opacity="0.8" /><rect x={x} y={536 - i * 6} width="26" height="6" fill="#d9dde0" /></g>)}
        <path d="M880 580V520M888 580 894 512M872 580 866 516" stroke="#6b4a2a" strokeWidth="3.500" strokeLinecap="round" /><rect x="864" y="560" width="32" height="20" fill="#20262a" />
        {/* invoice box */}
        <rect x="920" y="536" width="84" height="44" fill="#6f6048" /><rect x="926" y="526" width="72" height="14" fill="#f4f1e6" /><rect x="932" y="520" width="60" height="10" fill="#e6dcc0" />
        {/* plan chest */}
        <rect x="1040" y="620" width="270" height="150" fill="#3a2a1c" />
        {[0, 1, 2, 3].map((i) => <g key={i}><rect x="1050" y={630 + i * 34} width="250" height="28" fill="#4a3624" /><rect x="1150" y={640 + i * 34} width="50" height="6" rx="3" fill="#b8914a" /></g>)}
        <rect x="1216" y="666" width="48" height="22" rx="3" fill="#c9a04e" /><rect x="1070" y="668" width="40" height="18" fill="#f4f1e6" />
        <text x="1090" y="682" textAnchor="middle" fontFamily="Special Elite, monospace" fontSize="15" fill="#2a2318">Ti</text>
      </Layer>

      <Layer depth={12}>
        <Foreground d="M-20 900V720C60 700 200 706 300 760V900Z" />
        <Foreground d="M40 720 70 600 86 604 60 724Z M110 716 150 590 164 596 128 720Z M180 722 190 620 204 622 198 724Z" fill="#070606" />
      </Layer>
    </>
  )
}

/* ---------- 5. The Blue Room ---------- */

function BlueRoom({ flags }: SceneProps) {
  const open = flags.has('pz.panel')
  return (
    <>
      <Layer depth={-5}>
        <Room wall="#14294a" wallLow="#081122" floor="#0a0806" floorFar="#2b1c14" horizon={640} boards={18} />
        <Stripes y0={0} y1={626} color="#fff" o={0.018} gap={54} />
        <rect y="600" width={W} height="26" fill="#060d1a" /><rect y="0" width={W} height="50" fill="#050b16" />
      </Layer>

      <Layer depth={-2}>
        {/* salon hang */}
        <PictureFrame x={90} y={150} w={150} h={110}><Art x={90} y={150} w={150} h={110}><ArtSea /></Art></PictureFrame>
        <PictureFrame x={270} y={130} w={110} h={150}><Art x={270} y={130} w={110} h={150}><ArtPortrait tone="#20261c" /></Art></PictureFrame>
        <PictureFrame x={110} y={300} w={110} h={130}><Art x={110} y={300} w={110} h={130}><ArtPortrait /></Art></PictureFrame>
        <PictureFrame x={250} y={320} w={160} h={110}><Art x={250} y={320} w={160} h={110}><ArtLandscape /></Art></PictureFrame>
        <PictureFrame x={600} y={90} w={320} h={200}><Art x={600} y={90} w={320} h={200}><ArtLandscape /></Art></PictureFrame>

        {/* fireplace */}
        <rect x="540" y="330" width="440" height="26" fill="#d9d2c0" /><rect x="560" y="356" width="400" height="284" fill="#b8b09c" />
        <rect x="620" y="410" width="280" height="230" fill="#07080a" />
        <path className="fx-flame" d="M660 640C660 590 700 580 710 540C730 580 760 560 770 600C790 570 820 590 830 560C850 600 870 610 866 640Z" fill="#ff8a3a" opacity="0.75" />
        <path className="fx-flame" style={{ animationDelay: '-0.8s' }} d="M700 640C704 610 730 606 740 580C756 606 790 600 800 620C812 610 830 624 828 640Z" fill="#ffd27a" opacity="0.8" />
        <Glow x={760} y={600} r={420} color="#ff8a3a" o={0.42} flicker />
        {/* mantel clock and the letter behind it */}
        <rect x="726" y="278" width="68" height="52" rx="8" fill="#3a2a1c" /><circle cx="760" cy="304" r="17" fill="#e6dcc0" />
        <rect x="846" y="296" width="52" height="34" fill="#f4f1e6" transform="rotate(-10 872 313)" /><path d="M850 300 872 316 894 300" stroke="#8a7a5c" strokeWidth="2" fill="none" transform="rotate(-10 872 313)" />
        <rect x="592" y="300" width="12" height="30" fill="#b8914a" /><rect x="916" y="300" width="12" height="30" fill="#b8914a" />

        {/* the bookcase wall */}
        <Shelves x={1010} y={130} w={110} h={480} rows={5} seed={51} palette={BOOKS} wood="#120c08" />
        <Shelves x={1300} y={130} w={210} h={480} rows={5} seed={63} palette={BOOKS} wood="#120c08" />
        {open ? (
          <g>
            <rect x="1120" y="120" width="180" height="500" fill="#050608" />
            <Glow x={1210} y={360} r={230} color="#ffe2b0" o={0.75} />
            <PictureFrame x={1132} y={236} w={156} h={196} gold="#e6c06a"><Art x={1132} y={236} w={156} h={196}><ArtLute /></Art></PictureFrame>
            <path d="M1300 120 1380 150V650L1300 620Z" fill="#150e0a" /><path d="M1310 170 1370 190V600L1310 580Z" fill="#2f4a43" opacity="0.4" />
          </g>
        ) : (
          <g>
            <Shelves x={1130} y={130} w={160} h={480} rows={5} seed={57} palette={BOOKS} wood="#120c08" />
            <rect x="1120" y="356" width="180" height="46" fill="#1a110b" />
            {[1154, 1192, 1230, 1268].map((x) => <g key={x}><circle cx={x} cy="379" r="15" fill="#c9a04e" /><circle cx={x} cy="379" r="9" fill="#8a6a2a" /><path d={`M${x} 370V379`} stroke="#ffe7b0" strokeWidth="2.500" strokeLinecap="round" /></g>)}
          </g>
        )}
      </Layer>

      <Layer depth={0}>
        {/* writing desk and lamp */}
        <rect x="100" y="560" width="400" height="18" fill="#3b2415" /><rect x="120" y="578" width="14" height="130" fill="#1d120b" /><rect x="466" y="578" width="14" height="130" fill="#1d120b" /><rect x="120" y="578" width="360" height="40" fill="#24160d" />
        <rect x="412" y="470" width="8" height="90" fill="#a8842f" /><path d="M376 440H456L440 476H392Z" fill="#e6c98a" /><Glow x={416} y={500} r={190} color="#ffd9a0" o={0.5} />
        <g transform="rotate(-5 300 550)"><rect x="262" y="538" width="80" height="22" fill="#5b2b2b" /><rect x="266" y="541" width="72" height="16" fill="#e6dcc0" /><path d="M302 541V557" stroke="#8a7a5c" strokeWidth="1.500" /></g>
        <rect x="170" y="534" width="54" height="26" rx="3" fill="#0b0d12" />
        <path d="M0 690Q800 660 1600 690V900H0Z" fill="#3a1418" opacity="0.5" />
      </Layer>

      <Layer depth={14}>
        {/* wing chair in silhouette, with its occupant's hand on the arm */}
        <g transform="translate(-170 120)">
          <Foreground d="M40 900V560C40 470 110 430 180 430S330 470 330 560V690L420 700V900Z" />
          <Foreground d="M330 690C360 676 410 680 424 700L420 720 330 716Z" fill="#0a0c12" />
        </g>
        <Foreground d="M1500 900V780C1520 740 1570 730 1600 740V900Z" />
      </Layer>
    </>
  )
}

/* ---------- 6. DeLuca & Daughter ---------- */

function HangingFrame({ x, y, w, h, tag, tilt = 0 }: { x: number; y: number; w: number; h: number; tag?: string; tilt?: number }) {
  return (
    <g transform={`rotate(${tilt} ${x + w / 2} ${y})`}>
      <path d={`M${x + w / 2} ${y - 40}V${y}`} stroke="#5a4226" strokeWidth="2" />
      <PictureFrame x={x} y={y} w={w} h={h} empty backing="#1a120c" />
      {tag && (
        <g>
          <path d={`M${x + w - 8} ${y + h}V${y + h + 22}`} stroke="#cfc4a4" strokeWidth="1.500" />
          <rect x={x + w - 34} y={y + h + 22} width="52" height="24" fill="#efe6cf" />
          <text x={x + w - 8} y={y + h + 39} textAnchor="middle" fontFamily="Special Elite, monospace" fontSize="13" fill="#2a2318">{tag}</text>
        </g>
      )}
    </g>
  )
}

function Framer() {
  return (
    <>
      <Layer depth={-5}>
        <Room wall="#33241a" wallLow="#140d08" floor="#0c0906" floorFar="#3a2a1a" horizon={650} boards={16} />
        {Array.from({ length: 7 }, (_, i) => <rect key={i} x={i * 240 - 20} y="0" width="26" height="640" fill="#000" opacity="0.16" />)}
        <rect y="0" width={W} height="40" fill="#0c0806" />
      </Layer>

      <Layer depth={-9}>
        {/* shop window on the wharf */}
        <NightWindow x={90} y={130} w={430} h={380} cols={4} rows={3} rain sky="#0c1626" skyLow="#2a4058" frame="#140d08" />
        <path d="M90 440H520V510H90Z" fill="#060a10" opacity="0.8" />
        <path d="M150 440V300L240 250M150 300H130M240 250V280" stroke="#060a10" strokeWidth="8" fill="none" opacity="0.9" />
        <path d="M360 440V340H400V440M420 440V370H470V440" fill="#060a10" opacity="0.9" />
        <Glow x={250} y={430} r={46} color="#ffb86b" o={0.6} /><Glow x={380} y={420} r={34} color="#8fd0ff" o={0.5} /><Glow x={470} y={436} r={30} color="#ff8f7a" o={0.5} />
      </Layer>

      <Layer depth={-2}>
        {/* the motto board */}
        <rect x="610" y="84" width="420" height="92" fill="#1a110b" /><rect x="618" y="92" width="404" height="76" fill="none" stroke="#c9a04e" strokeWidth="2.500" />
        <text x="820" y="146" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontWeight="700" fontSize="50" letterSpacing="10" fill="#e6c06a">GILD FRAMES</text>
        <Glow x={820} y={130} r={200} color="#ffd97a" o={0.18} ry={70} />
        {/* frames */}
        <HangingFrame x={1080} y={150} w={150} h={190} tag="LF.SS" tilt={-2} />
        <HangingFrame x={1270} y={190} w={110} h={90} tilt={3} />
        <HangingFrame x={1420} y={140} w={130} h={170} tag="GDS.SS" tilt={1} />
        <PictureFrame x={1340} y={250} w={92} h={72} gold="#6b5330" dark="#2a1b12"><rect x="1340" y="250" width="92" height="72" fill="#8a8474" /><circle cx="1366" cy="284" r="9" fill="#2a2318" /><circle cx="1386" cy="280" r="10" fill="#2a2318" /><circle cx="1406" cy="284" r="9" fill="#2a2318" /><path d="M1352 322V300Q1386 290 1420 300V322Z" fill="#1a1612" /></PictureFrame>
        {/* key hook */}
        <rect x="1486" y="446" width="40" height="8" fill="#5a4226" /><path d="M1506 454V470" stroke="#9aa4aa" strokeWidth="2" /><circle cx="1506" cy="478" r="8" fill="none" stroke="#c9a04e" strokeWidth="3" /><rect x="1503" y="486" width="6" height="18" fill="#c9a04e" /><rect x="1512" y="482" width="26" height="16" fill="#efe6cf" transform="rotate(12 1512 482)" />
        {/* leaning stack of frames */}
        <g transform="rotate(-8 1520 640)"><PictureFrame x={1440} y={420} w={150} h={220} empty backing="#140d08" /></g>
        <g transform="rotate(-14 1470 640)"><PictureFrame x={1400} y={470} w={130} h={170} empty backing="#140d08" gold="#8a6a2a" /></g>
      </Layer>

      <Layer depth={0}>
        {/* gilding bench */}
        <rect x="540" y="596" width="560" height="22" fill="#5a4226" /><rect x="560" y="618" width="16" height="150" fill="#2a1b12" /><rect x="1064" y="618" width="16" height="150" fill="#2a1b12" /><rect x="560" y="690" width="520" height="12" fill="#2a1b12" />
        <path d="M700 300V420" stroke="#1a110b" strokeWidth="4" /><path d="M650 420H750L730 460H670Z" fill="#2f4a43" /><Glow x={700} y={520} r={300} color="#ffd9a0" o={0.5} ry={170} />
        <Shaft points="670,460 730,460 900,596 520,596" color="#ffe2b0" o={0.3} />
        {/* book of gold leaf */}
        <rect x="716" y="570" width="76" height="26" fill="#efe6cf" transform="rotate(-4 754 583)" /><rect x="724" y="566" width="60" height="24" fill="#f6d77a" transform="rotate(-4 754 578)" />
        <Glow x={754} y={578} r={70} color="#ffe07a" o={0.5} />
        {/* glue pot on its warmer */}
        <rect x="610" y="566" width="50" height="30" rx="4" fill="#3a444b" /><ellipse cx="635" cy="566" rx="25" ry="6" fill="#6b4a2a" /><path d="M640 566 664 530" stroke="#b89a6a" strokeWidth="4" strokeLinecap="round" />
        {/* kraft paper roll */}
        <rect x="840" y="566" width="150" height="30" rx="15" fill="#8a6a44" /><ellipse cx="990" cy="581" rx="8" ry="15" fill="#5a4226" /><path d="M840 596H900L930 620H870Z" fill="#94734a" />
        <rect x="1010" y="572" width="40" height="24" rx="3" fill="#2a1b12" /><rect x="1018" y="564" width="24" height="10" fill="#5a4226" />
        {/* desk with the safe and the day book */}
        <rect x="1120" y="650" width="330" height="20" fill="#3b2415" /><rect x="1120" y="670" width="330" height="230" fill="#150d08" />
        <rect x="1330" y="560" width="110" height="90" fill="#20262a" /><circle cx="1385" cy="605" r="18" fill="none" stroke="#9aa4aa" strokeWidth="4" /><path d="M1385 590V605" stroke="#9aa4aa" strokeWidth="3" />
        <g transform="rotate(-6 1220 636)"><rect x="1160" y="618" width="124" height="34" fill="#2f1c14" /><rect x="1166" y="612" width="112" height="34" fill="#e6dcc0" /><path d="M1222 612V646" stroke="#8a7a5c" strokeWidth="2" />{Array.from({ length: 4 }, (_, i) => <rect key={i} x="1172" y={620 + i * 6} width="44" height="2" fill="#2a3a6a" opacity="0.6" />)}</g>
      </Layer>

      <Layer depth={14}>
        <Foreground d="M-20 900V640L60 600 140 640V900Z" />
        <Foreground d="M-20 660 300 720V900H-20Z" />
        <PictureFrame x={150} y={690} w={260} h={260} empty backing="#050403" gold="#3a2c14" dark="#140d06" />
      </Layer>
    </>
  )
}

/* ---------- exhibits ---------- */

function Floorplan() {
  const rooms: [string, string, number, number, number, number][] = [
    ['S01', 'Side entrance', 20, 250, 110, 60],
    ['S02', 'Cloister', 140, 250, 150, 60],
    ['S03', 'Grand stair', 300, 250, 110, 60],
    ['S12', 'Basement corridor', 20, 320, 390, 44],
    ['S04', 'Tapestry Hall', 20, 150, 170, 90],
    ['S05', 'Short Gallery', 200, 150, 210, 90],
    ['S06', 'Blue Gallery', 20, 50, 130, 90],
    ['S07', 'Dutch Gallery (west)', 160, 50, 150, 90],
    ['S08', 'Dutch Gallery (east)', 320, 50, 90, 90],
    ['S09', 'The Alcove', 420, 50, 80, 90],
    ['S10', 'Chapel passage', 420, 150, 80, 90],
    ['S11', 'Conservation stair', 420, 250, 80, 114],
  ]
  return (
    <svg viewBox="0 0 520 384" className="exhibit-svg exhibit-plan">
      <rect width="520" height="384" fill="#1d3557" />
      <g stroke="#a9c7ee" strokeOpacity="0.14">
        {Array.from({ length: 26 }, (_, i) => <path key={`v${i}`} d={`M${i * 20} 0V384`} />)}
        {Array.from({ length: 20 }, (_, i) => <path key={`h${i}`} d={`M0 ${i * 20}H520`} />)}
      </g>
      <text x="20" y="30" fontFamily="IBM Plex Mono, monospace" fontSize="13" fill="#dbe9ff" letterSpacing="2">VANE HOUSE — MOTION SENSORS</text>
      {rooms.map(([id, name, x, y, w, h]) => (
        <g key={id}>
          <rect x={x} y={y} width={w} height={h} fill="none" stroke="#dbe9ff" strokeWidth="1.600" />
          <text x={x + 8} y={y + 20} fontFamily="IBM Plex Mono, monospace" fontSize="14" fontWeight="500" fill="#ffd97a">{id}</text>
          <text x={x + 8} y={y + 37} fontFamily="IBM Plex Mono, monospace" fontSize={w < 100 ? 8.500 : 10} fill="#dbe9ff">{name}</text>
        </g>
      ))}
    </svg>
  )
}

function Songbook() {
  // Treble staff: lines bottom-up E G B D F at y = 150, 130, 110, 90, 70; spaces between them.
  const notes = [150, 130, 120, 100]
  return (
    <svg viewBox="0 0 520 300" className="exhibit-svg">
      <defs>
        <radialGradient id="songGlass" cx="0.3" cy="0.2" r="1">
          <stop offset="0" stopColor="#9aa596" /><stop offset="1" stopColor="#4c5549" />
        </radialGradient>
      </defs>
      <rect width="520" height="300" fill="#1a1712" />
      <rect x="14" y="14" width="492" height="196" fill="#3a2a14" stroke="#c9a04e" strokeWidth="3" />
      <rect x="30" y="30" width="460" height="164" fill="url(#songGlass)" />
      <path d="M30 30H180L80 194H30Z" fill="#fff" opacity="0.07" />
      <rect x="86" y="46" width="350" height="132" fill="#efe6cf" transform="rotate(-2 260 112)" />
      <g transform="rotate(-2 260 112)">
        {[70, 90, 110, 130, 150].map((y) => <path key={y} d={`M104 ${y}H420`} stroke="#2a2318" strokeWidth="1.600" />)}
        <path d="M104 70V150M420 70V150" stroke="#2a2318" strokeWidth="2.500" />
        {notes.map((y, i) => (
          <g key={i}>
            <ellipse cx={170 + i * 66} cy={y} rx="12" ry="8.500" fill="#1a1612" transform={`rotate(-18 ${170 + i * 66} ${y})`} />
            <path d={`M${181 + i * 66} ${y - 2}V${y - 54}`} stroke="#1a1612" strokeWidth="2.500" />
          </g>
        ))}
      </g>
      <text x="260" y="238" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontStyle="italic" fontSize="17" fill="#e6dcc0">The songbook, as it appears in the looking-glass.</text>
      <text x="260" y="266" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="12" fill="#c9a04e">lines, bottom to top: E G B D F  ·  spaces, bottom to top: F A C E</text>
    </svg>
  )
}

function Pigments() {
  const rows: [string, string, string, string][] = [
    ['Pb', 'Lead white', 'antiquity', '#f2efe6'],
    ['Cu', 'Verdigris', 'antiquity', '#3f8f7a'],
    ['Hg', 'Vermilion', 'antiquity', '#c8443a'],
    ['Fe', 'Prussian blue', '1704', '#1d3f73'],
    ['Co', 'Cobalt blue', '1802', '#2f5fb8'],
    ['Zn', 'Zinc white', '1834', '#fbfaf5'],
    ['Cd', 'Cadmium yellow', '1846', '#e6c21f'],
    ['Ti', 'Titanium white', '1921', '#ffffff'],
  ]
  return (
    <svg viewBox="0 0 420 420" className="exhibit-svg">
      <rect width="420" height="420" fill="#e6dcc0" />
      <text x="24" y="40" fontFamily="Caveat, cursive" fontSize="28" fontWeight="700" fill="#2a2318">Pigments — first use in painting</text>
      <path d="M24 52H396" stroke="#2a2318" strokeWidth="1.500" />
      {rows.map(([sym, name, year, colour], i) => (
        <g key={sym} transform={`translate(24 ${72 + i * 42})`}>
          <rect width="30" height="30" fill={colour} stroke="#2a2318" strokeWidth="1.200" />
          <text x="46" y="22" fontFamily="Special Elite, monospace" fontSize="18" fill="#2a2318">{sym}</text>
          <text x="90" y="23" fontFamily="Caveat, cursive" fontSize="24" fill="#2a2318">{name}</text>
          <text x="372" y="23" textAnchor="end" fontFamily="Caveat, cursive" fontSize="24" fill="#8c1f2b">{year}</text>
        </g>
      ))}
    </svg>
  )
}

/** How each room is lit: a museum after hours, where every lamp is a small island. */
export const vaneRigs: Record<string, Rig> = {
  'vane.study': {
    shade: '#0d1a2a', depth: 0.56,
    lights: [
      { x: 500, y: 590, r: 640, ry: 440, color: '#ffcf8a', power: 1 },
      { x: 1175, y: 290, r: 430, ry: 380, color: '#7f9cc8', power: 0.5 },
    ],
  },
  'vane.gallery': {
    shade: '#120a14', depth: 0.5,
    lights: [
      { x: 1190, y: 380, r: 560, ry: 520, color: '#a9c2ee', power: 0.85 },
      { x: 560, y: 330, r: 700, ry: 420, color: '#ffd9a0', power: 0.45 },
    ],
  },
  'vane.security': {
    shade: '#08101a', depth: 0.52,
    lights: [
      { x: 770, y: 120, r: 760, ry: 520, color: '#cfe6ff', power: 0.85 },
      { x: 470, y: 470, r: 420, ry: 320, color: '#7ab8e0', power: 0.6 },
    ],
  },
  'vane.lab': {
    shade: '#100e16', depth: 0.52,
    lights: [
      { x: 860, y: 400, r: 620, ry: 480, color: '#bcd4ff', power: 0.85 },
      { x: 1474, y: 570, r: 320, color: '#ff7a3a', power: 0.6 },
    ],
  },
  'vane.blueroom': {
    shade: '#08122c', depth: 0.52,
    lights: [
      { x: 760, y: 590, r: 600, ry: 420, color: '#ff8a3a', power: 1 },
      { x: 1210, y: 360, r: 360, color: '#ffe2b0', power: 0.7 },
      { x: 416, y: 500, r: 400, ry: 340, color: '#ffd9a0', power: 0.75 },
    ],
  },
  'vane.framer': {
    shade: '#0e1420', depth: 0.55,
    lights: [
      { x: 700, y: 540, r: 560, ry: 400, color: '#ffd9a0', power: 1 },
      { x: 300, y: 320, r: 400, ry: 340, color: '#6a8ab8', power: 0.5 },
      { x: 820, y: 140, r: 360, ry: 200, color: '#ffd97a', power: 0.4 },
    ],
  },
}

export const vaneScenes = {
  'vane.study': Study,
  'vane.gallery': Gallery,
  'vane.security': Security,
  'vane.lab': Lab,
  'vane.blueroom': BlueRoom,
  'vane.framer': Framer,
}

export const vaneExhibits = {
  'vane.floorplan': Floorplan,
  'vane.songbook': Songbook,
  'vane.pigments': Pigments,
}

