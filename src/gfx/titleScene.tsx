import { Foreground, Glow, Layer, NightWindow, Shaft, Shelves, Specks, VGrad, rng, W, H, type Rig } from './sceneKit'

/*
 * The title screen's key art: a detective's office late at night. Rain on a tall window over
 * the city, a green banker's lamp, two cups going cold beside an open file, and two coats on
 * the stand by the door, because there are two of you.
 */

function Skyline() {
  const r = rng(1900)
  const towers: JSX.Element[] = []
  const lit: JSX.Element[] = []
  // far row, then near row: lower and darker as they come closer
  ;[
    { base: 470, tall: [70, 200], fill: '#121a2a', light: 0.5, step: [26, 56] },
    { base: 540, tall: [60, 170], fill: '#0a0f19', light: 0.8, step: [34, 70] },
  ].forEach((row, k) => {
    let x = 860
    while (x < 1420) {
      const w = row.step[0] + r() * (row.step[1] - row.step[0])
      const h = row.tall[0] + r() * (row.tall[1] - row.tall[0])
      const top = row.base - h
      towers.push(<rect key={`t${k}-${x}`} x={x} y={top} width={w} height={h + 80} fill={row.fill} />)
      if (r() > 0.6) towers.push(<rect key={`c${k}-${x}`} x={x + w * 0.3} y={top - 14} width={w * 0.4} height="14" fill={row.fill} />)
      for (let wy = top + 10; wy < row.base - 6; wy += 15) {
        for (let wx = x + 5; wx < x + w - 8; wx += 11) {
          if (r() > 0.22) continue
          const warm = r() > 0.25
          lit.push(<rect key={`w${k}-${wx}-${wy}`} x={wx} y={wy} width="5" height="7" fill={warm ? '#ffcf7a' : '#a9c8e6'} opacity={(0.35 + r() * 0.6) * row.light} />)
        }
      }
      x += w + 2 + r() * 6
    }
  })
  return (
    <g>
      {/* sodium glow over the streets */}
      <Glow x={1140} y={560} r={420} ry={150} color="#ff9e5e" o={0.32} />
      {towers.slice(0, Math.ceil(towers.length / 2))}
      {/* the clock tower, the one landmark you can make out */}
      <rect x="1176" y="196" width="46" height="300" fill="#0f1624" />
      <path d="M1170 200 L1199 140 L1228 200 Z" fill="#0f1624" />
      <circle cx="1199" cy="232" r="15" fill="#f3d9a0" opacity="0.9" />
      <path d="M1199 232V222M1199 232L1206 236" stroke="#5a4320" strokeWidth="2" strokeLinecap="round" />
      <Glow x={1199} y={232} r={60} color="#ffd9a0" o={0.5} />
      {towers.slice(Math.ceil(towers.length / 2))}
      {lit}
      {/* low cloud lit from below, and mist in the streets */}
      <rect x="860" y="500" width="560" height="60" fill="url(#titleMist)" />
      <Specks seed={44} n={20} x={880} y={120} w={520} h={110} color="#cfe0ff" max={0.9} twinkle />
    </g>
  )
}

function Coat({ x, color, dark, hat }: { x: number; color: string; dark: string; hat: 'fedora' | 'cloche' }) {
  return (
    <g>
      <path d={`M${x} 238 C${x - 34} 250 ${x - 46} 330 ${x - 50} 470 L${x - 40} 560 L${x + 42} 560 L${x + 48} 470 C${x + 44} 330 ${x + 34} 250 ${x} 238 Z`} fill={color} />
      <path d={`M${x} 238 L${x - 14} 330 L${x - 4} 560 M${x} 238 L${x + 16} 320`} stroke={dark} strokeWidth="4" fill="none" />
      <path d={`M${x - 50} 470 L${x - 40} 560 L${x - 22} 560 L${x - 30} 440 Z`} fill="#000" opacity="0.25" />
      {/* belt */}
      <rect x={x - 46} y="392" width="92" height="12" fill={dark} />
      {hat === 'fedora' ? (
        <g>
          <ellipse cx={x} cy="230" rx="48" ry="9" fill="#1e1a16" />
          <path d={`M${x - 30} 230 C${x - 30} 196 ${x - 18} 186 ${x} 192 C${x + 18} 186 ${x + 30} 196 ${x + 30} 230 Z`} fill="#26211b" />
          <rect x={x - 30} y="216" width="60" height="9" fill="#5a2a22" />
        </g>
      ) : (
        <g>
          <path d={`M${x - 36} 236 C${x - 34} 200 ${x - 22} 186 ${x} 186 C${x + 22} 186 ${x + 34} 200 ${x + 36} 236 C${x + 20} 228 ${x - 20} 228 ${x - 36} 236 Z`} fill="#3d2a3a" />
          <path d={`M${x - 30} 214 C${x - 10} 208 ${x + 10} 208 ${x + 30} 214`} stroke="#c9a04e" strokeWidth="4" fill="none" />
        </g>
      )}
    </g>
  )
}

function Cup({ x, glaze, steam }: { x: number; glaze: string; steam: number }) {
  return (
    <g>
      <ellipse cx={x} cy="646" rx="40" ry="9" fill="#d9d2c2" />
      <ellipse cx={x} cy="646" rx="40" ry="9" fill="#000" opacity="0.15" />
      <path d={`M${x - 26} 602 L${x + 26} 602 L${x + 20} 640 Q${x} 648 ${x - 20} 640 Z`} fill={glaze} />
      <path d={`M${x + 24} 612 C${x + 44} 610 ${x + 44} 632 ${x + 20} 632`} stroke={glaze} strokeWidth="6" fill="none" />
      <ellipse cx={x} cy="602" rx="26" ry="6" fill="#2a1a10" />
      <path d={`M${x - 22} 606 L${x - 17} 636`} stroke="#fff" strokeOpacity="0.35" strokeWidth="4" strokeLinecap="round" />
      {[0, 1].map((i) => (
        <path
          key={i}
          className="fx-steam"
          style={{ animationDelay: `${-(steam + i * 2.4)}s` }}
          d={`M${x - 6 + i * 12} 594 C${x - 18 + i * 12} 570 ${x + 8 + i * 12} 556 ${x - 4 + i * 12} 528`}
          stroke="#f4ead6" strokeWidth="5" strokeLinecap="round" fill="none"
        />
      ))}
    </g>
  )
}

function Study() {
  const r = rng(31)
  return (
    <>
      <defs>
        <VGrad id="titleWall" stops={[[0, '#1f2c33'], [1, '#111a1f']]} />
        <VGrad id="titleMist" stops={[[0, '#7f8fb0', 0], [0.6, '#7f8fb0', 0.28], [1, '#7f8fb0', 0.12]]} />
        <VGrad id="titleDesk" stops={[[0, '#4a2f1d'], [1, '#2c1b10']]} />
        <VGrad id="titleShade" stops={[[0, '#2f7a5c'], [0.55, '#1b5540'], [1, '#0f3326']]} />
        <linearGradient id="titleVelvet" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3a161a" /><stop offset="0.3" stopColor="#5c2228" /><stop offset="0.55" stopColor="#2c1013" />
          <stop offset="0.8" stopColor="#4e1d22" /><stop offset="1" stopColor="#2a0f12" />
        </linearGradient>
      </defs>

      <Layer depth={-4}>
        <rect width={W} height={H} fill="url(#titleWall)" />
        {/* damask-ish wallpaper: faint stripes and a repeating mark */}
        {Array.from({ length: 34 }, (_, i) => <rect key={i} x={i * 48} y="0" width="16" height="700" fill="#fff" opacity="0.016" />)}
        {Array.from({ length: 70 }, (_, i) => (
          <path key={`d${i}`} d={`M${(i % 10) * 160 + 80 + (Math.floor(i / 10) % 2) * 80} ${150 + Math.floor(i / 10) * 70}l6 -10 6 10 -6 10Z`} fill="#000" opacity="0.12" />
        ))}
        <rect y="112" width={W} height="10" fill="#0b1013" />
        {/* wainscot */}
        <rect y="500" width={W} height="200" fill="#141c20" />
        <rect y="494" width={W} height="10" fill="#22303a" />
        {Array.from({ length: 9 }, (_, i) => <rect key={`p${i}`} x={i * 190 + 20} y="528" width="150" height="140" fill="none" stroke="#000" strokeOpacity="0.32" strokeWidth="3" />)}
        <rect y="700" width={W} height={H - 700} fill="#0b0c0e" />
        {Array.from({ length: 12 }, (_, i) => <line key={`f${i}`} x1={900 + (i * 160 - 900) * 0.35} y1="700" x2={i * 160 - 100} y2={H} stroke="#000" strokeOpacity="0.35" strokeWidth="2" />)}
        <rect y="696" width={W} height="8" fill="#000" opacity="0.4" />
      </Layer>

      <Layer depth={-10}>
        <NightWindow x={900} y={110} w={500} h={430} cols={3} rows={3} sky="#0c1424" skyLow="#2b3552" frame="#0d1216" rain>
          <Skyline />
          {/* a storm a long way off: the sky behind the city brightens now and then */}
          <rect className="fx-lightning" x="900" y="110" width="500" height="430" fill="#c9dcff" opacity="0" />
        </NightWindow>
        <Shaft points="900,540 1400,540 1560,900 760,900" color="#8fa9cf" o={0.1} />
      </Layer>

      <Layer depth={-6}>
        {/* drapes and valance */}
        <path d="M842 96 C852 260 836 470 852 652 L912 652 C902 460 920 250 910 96 Z" fill="url(#titleVelvet)" />
        <path d="M1390 96 C1380 250 1398 460 1388 652 L1448 652 C1464 470 1448 260 1458 96 Z" fill="url(#titleVelvet)" />
        <path d="M826 80 H1474 V124 Q1400 150 1326 124 Q1250 150 1150 124 Q1050 150 974 124 Q900 150 826 124 Z" fill="#4a1b20" />
        <rect x="818" y="74" width="664" height="10" fill="#b8914a" />

        {/* bookcase in the dark corner */}
        <Shelves x={30} y={150} w={250} h={520} rows={5} seed={88} palette={['#3a2620', '#26302c', '#3b3324', '#2a2230', '#4a2e22', '#1f2a33']} wood="#1a120d" />

        {/* framed certificate and a map of the city with pins */}
        <rect x="360" y="190" width="130" height="96" fill="#2a1b10" /><rect x="370" y="200" width="110" height="76" fill="#d9ceb2" opacity="0.6" />
        <rect x="560" y="170" width="210" height="150" fill="#2a1b10" /><rect x="570" y="180" width="190" height="130" fill="#b9ad8e" opacity="0.55" />
        {Array.from({ length: 9 }, (_, i) => <path key={`m${i}`} d={`M${574 + r() * 180} ${184 + r() * 120} q${20 + r() * 30} ${r() * 20 - 10} ${40 + r() * 40} ${r() * 30 - 15}`} stroke="#5a4a32" strokeOpacity="0.5" strokeWidth="2" fill="none" />)}
        {[[610, 220], [700, 260], [660, 290], [728, 206]].map(([px, py]) => <circle key={`${px}`} cx={px} cy={py} r="5" fill="#c8271e" />)}
        <path d="M610 220 L700 260 L660 290" stroke="#c8271e" strokeWidth="1.6" fill="none" opacity="0.8" />

        {/* coat stand by the door, two coats, two hats */}
        <rect x="688" y="210" width="10" height="470" fill="#1d130c" />
        <path d="M660 680 L693 640 L726 680" stroke="#1d130c" strokeWidth="9" fill="none" />
        <Coat x={660} color="#4a3d2c" dark="#2f2619" hat="fedora" />
        <Coat x={736} color="#5e2622" dark="#3a1512" hat="cloche" />
      </Layer>

      <Layer depth={3}>
        {/* the desk */}
        <path d="M600 636 H1640 V700 H540 Z" fill="url(#titleDesk)" />
        <path d="M600 636 H1640" stroke="#7a5236" strokeWidth="3" />
        <rect x="540" y="700" width="1100" height="200" fill="#1f140c" />
        <rect x="540" y="700" width="1100" height="10" fill="#120b06" />
        {[600, 1060].map((x) => <rect key={x} x={x} y="730" width="400" height="140" fill="none" stroke="#000" strokeOpacity="0.4" strokeWidth="3" />)}
        <rect x="770" y="790" width="60" height="10" rx="5" fill="#b8914a" /><rect x="1230" y="790" width="60" height="10" rx="5" fill="#b8914a" />
        {/* green leather blotter */}
        <path d="M820 642 H1300 L1316 690 H800 Z" fill="#1c3a2e" /><path d="M820 642 H1300 L1316 690 H800 Z" fill="none" stroke="#0e1f18" strokeWidth="3" />

        {/* candlestick telephone */}
        <ellipse cx="650" cy="640" rx="32" ry="8" fill="#0d0d0f" />
        <rect x="644" y="530" width="12" height="110" fill="#141416" />
        <path d="M640 530 Q650 512 660 530 Z" fill="#141416" /><ellipse cx="650" cy="520" rx="16" ry="12" fill="#1c1c20" />
        <path d="M664 560 L700 560 L700 600" stroke="#141416" strokeWidth="6" fill="none" /><rect x="692" y="596" width="16" height="34" rx="6" fill="#1c1c20" />
        <path d="M650 640 C620 700 720 690 700 760" stroke="#0d0d0f" strokeWidth="3" fill="none" />

        {/* a stack of old files */}
        <path d="M738 622 L842 620 L846 640 L734 642 Z" fill="#b59b6c" />
        <path d="M742 606 L840 604 L842 622 L738 624 Z" fill="#c9ae7d" />
        <path d="M746 592 L836 591 L840 606 L742 608 Z" fill="#a98f60" />
        <rect x="760" y="586" width="26" height="8" fill="#c9ae7d" />

        {/* two cups, one each */}
        <Cup x={930} glaze="#e9e0cc" steam={0.4} />
        <Cup x={1022} glaze="#9fb6c4" steam={1.6} />

        {/* the open case file, a photograph clipped inside, and the glass */}
        <path d="M1320 612 L1560 606 L1590 650 L1300 656 Z" fill="#c9ad79" />
        <path d="M1332 616 L1446 613 L1452 650 L1318 653 Z" fill="#efe6cf" />
        <path d="M1456 612 L1556 610 L1578 647 L1462 649 Z" fill="#e8dec5" />
        {Array.from({ length: 5 }, (_, i) => <path key={`l${i}`} d={`M${1340 + i * 1} ${622 + i * 6}h${80 - (i % 2) * 22}`} stroke="#3a3226" strokeOpacity="0.55" strokeWidth="2" />)}
        <path d="M1474 616 L1530 615 L1536 640 L1478 641 Z" fill="#2a2a2c" /><path d="M1482 620 L1526 619 L1530 636 L1485 637 Z" fill="#6c6a66" />
        <path d="M1500 610 v14" stroke="#c8271e" strokeWidth="3" strokeLinecap="round" />
        <g transform="rotate(-18 1418 640)">
          <ellipse cx="1418" cy="640" rx="30" ry="12" fill="#bcd4ff" opacity="0.18" />
          <ellipse cx="1418" cy="640" rx="30" ry="12" fill="none" stroke="#c9a04e" strokeWidth="5" />
          <rect x="1448" y="636" width="56" height="9" rx="4" fill="#3a2416" />
        </g>

        {/* the banker's lamp */}
        <ellipse cx="1200" cy="638" rx="54" ry="11" fill="#8a6a2e" />
        <ellipse cx="1200" cy="634" rx="44" ry="8" fill="#c9a04e" />
        <rect x="1196" y="560" width="8" height="76" fill="#b8914a" />
        <path d="M1112 566 Q1200 512 1288 566 L1280 588 Q1200 566 1120 588 Z" fill="url(#titleShade)" />
        <path d="M1124 560 Q1200 520 1276 560" stroke="#8fe0bc" strokeOpacity="0.45" strokeWidth="3" fill="none" />
        <path d="M1120 588 Q1200 566 1280 588" stroke="#ffe7b0" strokeOpacity="0.9" strokeWidth="3" fill="none" />
        <path d="M1250 584 v28" stroke="#b8914a" strokeWidth="2" /><circle cx="1250" cy="614" r="4" fill="#c9a04e" />
        <Shaft points="1124,588 1276,588 1400,650 1000,650" color="#ffd9a0" o={0.34} />
        <Glow x={1200} y={600} r={340} ry={150} color="#ffcf87" o={0.55} flicker />
        <Specks seed={9} n={26} x={1060} y={470} w={280} h={170} color="#ffe4b0" max={1.2} twinkle />
      </Layer>

      <Layer depth={9}>
        {/* the back of a leather chair, close to us */}
        <Foreground d="M300 900 C300 760 330 700 420 690 L560 690 C650 700 680 760 680 900 Z" fill="#0b0807" o={0.97} />
        <path d="M330 860 C334 770 360 718 420 708 L560 708 C620 718 646 770 650 860" stroke="#2a1a12" strokeOpacity="0.6" strokeWidth="3" fill="none" />
        {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={360 + i * 52} cy="712" r="3.5" fill="#5a4024" opacity="0.7" />)}
      </Layer>
    </>
  )
}

export const titleScenes = { title: Study }

export const titleRigs: Record<string, Rig> = {
  title: {
    shade: '#05080e',
    depth: 0.62,
    lights: [
      { x: 1200, y: 610, r: 620, ry: 400, color: '#ffc46e', power: 1 },
      { x: 1150, y: 330, r: 430, ry: 380, color: '#6f8fc4', power: 0.55 },
    ],
    haze: { color: '#3a4a66', y0: 560, y1: 900, o: 0.08 },
  },
}
