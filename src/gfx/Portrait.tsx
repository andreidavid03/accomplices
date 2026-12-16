import { useId } from 'react'
import type { PortraitSpec } from '../engine/types'

/** Mixes a hex colour toward black (amount < 0) or white (amount > 0). */
export function shade(hex: string, amount: number): string {
  const n = parseInt(hex.replace('#', ''), 16)
  const target = amount < 0 ? 0 : 255
  const k = Math.abs(amount)
  const ch = (v: number) => Math.round(v + (target - v) * k)
  const r = ch((n >> 16) & 255), g = ch((n >> 8) & 255), b = ch(n & 255)
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`
}

const HEAD = {
  soft: 'M92 150C92 92 208 92 208 150C208 205 182 238 150 238C118 238 92 205 92 150Z',
  square: 'M92 148C92 92 208 92 208 148L204 196C200 222 176 238 150 238C124 238 100 222 96 196Z',
  narrow: 'M94 148C94 92 206 92 206 148C206 196 176 242 150 242C124 242 94 196 94 148Z',
}

const HAIR_FRONT: Record<string, string> = {
  short: 'M90 150C84 96 118 74 150 74C186 74 216 96 210 150C204 122 190 106 150 104C112 104 96 122 90 150Z',
  crop: 'M92 140C90 98 120 80 150 80C182 80 210 98 208 140C200 112 180 100 150 100C120 100 100 112 92 140Z',
  receding: 'M90 152C86 110 104 84 150 80C196 84 214 110 210 152C206 126 196 108 176 100C168 108 132 108 124 100C104 108 94 126 90 152Z',
  slick: 'M90 148C86 98 116 72 152 72C190 72 216 100 210 148C204 118 186 98 150 98C116 98 96 118 90 148Z',
  side: 'M88 152C82 98 114 70 152 72C192 72 218 102 211 150C206 128 196 112 180 104C150 116 118 112 104 104C96 118 92 134 88 152Z',
  bob: 'M90 150C86 96 118 74 150 74C186 74 214 96 210 150C200 124 176 108 150 112C124 108 100 124 90 150Z',
  bun: 'M88 152C82 98 114 70 152 72C192 72 218 102 211 150C206 128 196 112 180 104C150 116 118 112 104 104C96 118 92 134 88 152Z',
  long: 'M90 150C84 96 118 74 150 74C186 74 216 96 210 150C204 122 184 104 158 102C140 112 108 118 90 150Z',
  waves: 'M88 150C84 96 116 72 152 72C190 72 216 98 211 148C204 126 190 108 168 102C150 118 120 118 100 108C94 120 90 136 88 150Z',
  bald: 'M90 152C88 136 92 124 98 118L100 152ZM210 152C212 136 208 124 202 118L200 152Z',
}

const HAIR_BACK: Record<string, string> = {
  bob: 'M82 150C76 84 224 84 218 150L222 228C200 240 190 236 196 200L104 200C110 236 100 240 78 228Z',
  long: 'M80 150C72 80 228 80 220 150C224 220 236 270 244 300L56 300C64 270 76 220 80 150Z',
  waves: 'M82 150C76 84 224 84 218 150L220 204C204 216 198 206 202 180L98 180C102 206 96 216 80 204Z',
}

const BROWS: Record<PortraitSpec['mood'], [string, string]> = {
  calm: ['M112 148Q126 143 140 147', 'M160 147Q174 143 188 148'],
  stern: ['M112 143L140 150', 'M160 150L188 143'],
  warm: ['M112 149Q126 140 140 146', 'M160 146Q174 140 188 149'],
  wary: ['M112 146Q126 143 140 149', 'M160 144Q174 138 188 144'],
  sly: ['M112 148L140 148', 'M160 146Q176 136 188 143'],
}

const MOUTH: Record<PortraitSpec['mood'], string> = {
  calm: 'M136 214Q150 217 164 214',
  stern: 'M136 216Q150 211 164 216',
  warm: 'M134 211Q150 224 166 211',
  wary: 'M138 215L163 213',
  sly: 'M136 215Q152 220 166 209',
}

/** `bare` leaves out the backdrop, so the sitter can be placed in a room of its own. */
export function Portrait({ spec, className, bare }: { spec: PortraitSpec; className?: string; bare?: boolean }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
  const head = HEAD[spec.jaw ?? 'soft']
  const skinDark = shade(spec.skin, -0.32)
  const skinDeep = shade(spec.skin, -0.55)
  const hairLight = shade(spec.hair, 0.22)
  const clothDark = shade(spec.cloth, -0.4)
  const clothLight = shade(spec.cloth, 0.14)
  const [browL, browR] = BROWS[spec.mood]
  const hs = spec.hairStyle
  const old = spec.age === 'old'
  // Hooded lids for the guarded moods; a little more eye for the open ones.
  const lid = spec.mood === 'wary' || spec.mood === 'sly' ? 160 : spec.mood === 'stern' ? 159 : 157
  const lipY = { calm: 215, stern: 214, warm: 217, wary: 214, sly: 216 }[spec.mood]
  // Everyone blinks on their own clock, so a room of portraits never blinks in unison.
  const seed = Math.abs([...(spec.skin + spec.hair + spec.bg + spec.cloth)].reduce((n, ch) => (n * 31 + ch.charCodeAt(0)) | 0, 7))
  const blink = { animationDelay: `${-(seed % 60) / 10}s`, animationDuration: `${5.2 + (seed % 23) / 10}s` }
  const rim = shade(spec.bg, 0.55)

  return (
    <svg className={`portrait ${className ?? ''}`} viewBox="0 0 300 380" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Portrait">
      <defs>
        <radialGradient id={`${id}bg`} cx="0.28" cy="0.2" r="0.95">
          <stop offset="0" stopColor={shade(spec.bg, 0.2)} />
          <stop offset="0.55" stopColor={spec.bg} />
          <stop offset="1" stopColor={shade(spec.bg, -0.75)} />
        </radialGradient>
        <linearGradient id={`${id}skin`} x1="0" y1="0" x2="1" y2="0.25">
          <stop offset="0" stopColor={shade(spec.skin, 0.12)} />
          <stop offset="0.55" stopColor={spec.skin} />
          <stop offset="1" stopColor={skinDark} />
        </linearGradient>
        <linearGradient id={`${id}cloth`} x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0" stopColor={clothLight} />
          <stop offset="1" stopColor={clothDark} />
        </linearGradient>
        <linearGradient id={`${id}hair`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={hairLight} />
          <stop offset="1" stopColor={shade(spec.hair, -0.35)} />
        </linearGradient>
        <clipPath id={`${id}head`}><path d={head} /></clipPath>
        <clipPath id={`${id}left`}><rect x="0" y="0" width="118" height="380" /></clipPath>
        <linearGradient id={`${id}fall`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.7" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.55" />
        </linearGradient>
        <filter id={`${id}soft`} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7" /></filter>
        <radialGradient id={`${id}halo`}>
          <stop offset="0" stopColor={shade(spec.bg, 0.35)} stopOpacity="0.55" />
          <stop offset="1" stopColor={shade(spec.bg, 0.35)} stopOpacity="0" />
        </radialGradient>
        {HAIR_FRONT[hs] && <clipPath id={`${id}hairF`}><path d={HAIR_FRONT[hs]} /></clipPath>}
        <clipPath id={`${id}right`}><rect x="182" y="0" width="118" height="380" /></clipPath>
      </defs>

      {!bare && (
        <>
          <rect width="300" height="380" fill={`url(#${id}bg)`} />
          <path d="M-20 0 120 0 40 380-20 380Z" fill="#fff" opacity="0.035" />
          {/* a pale wash behind the head lifts the silhouette off the dark */}
          <ellipse cx="160" cy="150" rx="150" ry="140" fill={`url(#${id}halo)`} />
        </>
      )}

      {/* hair behind the head */}
      {HAIR_BACK[hs] && <path d={HAIR_BACK[hs]} fill={`url(#${id}hair)`} />}
      {hs === 'bun' && <circle cx="150" cy="68" r="27" fill={`url(#${id}hair)`} />}
      {hs === 'curly' && (
        <g fill={`url(#${id}hair)`}>
          {[[86, 150, 22], [84, 118, 24], [98, 90, 25], [124, 72, 26], [152, 66, 27], [180, 72, 26], [204, 90, 25], [216, 118, 24], [214, 150, 22]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} />)}
        </g>
      )}
      {spec.hat === 'scarf' && <path d="M78 156C70 76 230 76 222 156L232 250C200 262 190 250 196 210L104 210C110 250 100 262 68 250Z" fill={spec.accent} />}

      {/* shoulders and clothes */}
      <g transform="translate(0 -12)">
        <path d="M14 410C16 320 68 290 126 276L174 276C232 290 284 320 286 410Z" fill={`url(#${id}cloth)`} />
        <path d="M129 226L129 268C129 282 171 282 171 268L171 226Z" fill={skinDark} />
        <path d="M129 242C142 258 158 258 171 242L171 266C160 274 140 274 129 266Z" fill={skinDeep} opacity="0.6" />
        <Clothes spec={spec} dark={clothDark} light={clothLight} />
        <ellipse cx="150" cy="286" rx="70" ry="16" fill="#000" opacity="0.28" filter={`url(#${id}soft)`} />
        <path d="M40 360Q70 322 104 302M260 360Q230 322 196 302" fill="none" stroke="#000" strokeOpacity="0.14" strokeWidth="9" strokeLinecap="round" filter={`url(#${id}soft)`} />
      </g>

      {/* head */}
      <ellipse cx="90" cy="166" rx="9" ry="15" fill={skinDark} />
      <ellipse cx="210" cy="166" rx="9" ry="15" fill={skinDeep} />
      <path d={head} fill={`url(#${id}skin)`} />
      <g clipPath={`url(#${id}head)`}>
        <path d="M162 60C250 70 240 260 150 262C182 226 192 130 162 60Z" fill="#000" opacity="0.36" filter={`url(#${id}soft)`} />
        <ellipse cx="150" cy="250" rx="60" ry="16" fill="#000" opacity="0.22" filter={`url(#${id}soft)`} />
        <ellipse cx="116" cy="192" rx="16" ry="11" fill="#fff" opacity="0.07" filter={`url(#${id}soft)`} />
        {/* eye sockets under the brow, warmth in the cheeks, light down the bridge of the nose */}
        <ellipse cx="126" cy="158" rx="19" ry="10" fill={skinDeep} opacity="0.3" filter={`url(#${id}soft)`} />
        <ellipse cx="174" cy="158" rx="19" ry="10" fill={skinDeep} opacity="0.38" filter={`url(#${id}soft)`} />
        <ellipse cx="118" cy="196" rx="17" ry="11" fill="#d2544c" opacity="0.13" filter={`url(#${id}soft)`} />
        <ellipse cx="182" cy="196" rx="17" ry="11" fill="#d2544c" opacity="0.1" filter={`url(#${id}soft)`} />
        <path d="M147 168Q145 180 144 188" stroke="#fff" strokeOpacity="0.16" strokeWidth="4" strokeLinecap="round" fill="none" filter={`url(#${id}soft)`} />
        {spec.beard === 'stubble' && <path d="M96 180C98 226 124 250 150 250C176 250 202 226 204 180C196 204 180 212 166 206C158 202 142 202 134 206C120 212 104 204 96 180Z" fill={spec.hair} opacity="0.3" />}
      </g>

      {/* face */}
      <path d="M151 168L159 193 151 199Z" fill="#000" opacity="0.1" />
      <g fill="none" stroke={skinDeep} strokeLinecap="round" strokeLinejoin="round">
        <path d="M146 170Q143 186 140 193Q146 200 152 198Q158 199 161 194" strokeWidth="2" opacity="0.7" />
        {spec.age !== 'young' && <path d="M133 194Q128 204 131 213M167 194Q172 204 169 213" strokeWidth="1.3" opacity={old ? 0.5 : 0.28} />}
        {old && <path d="M126 125Q150 121 174 125M131 134Q150 131 169 134M108 161L103 158M108 166L102 167M192 161L197 158M192 166L198 167M118 175Q126 178 135 175M165 175Q174 178 182 175" strokeWidth="1.2" opacity="0.38" />}
      </g>
      {[126, 174].map((x) => (
        <g key={x}>
          <path d={`M${x - 12} 163Q${x} 153 ${x + 12} 163Q${x} 171 ${x - 12} 163Z`} fill="#d9d0c0" />
          <circle cx={x + 1} cy="162.500" r="4.800" fill={shade(spec.hair, -0.45)} />
          <circle cx={x + 1} cy="162.500" r="4.800" fill="none" stroke="#000" strokeOpacity="0.45" strokeWidth="1" />
          <path d={`M${x - 2.6} 165Q${x + 1} 167 ${x + 4.6} 165`} stroke="#fff" strokeOpacity="0.18" strokeWidth="1.2" fill="none" />
          <circle cx={x + 1} cy="162.500" r="2.200" fill="#06070a" />
          <circle cx={x - 0.500} cy="161" r="1.200" fill="#fff" opacity="0.85" />
          <circle cx={x + 3} cy="164.200" r="0.600" fill="#fff" opacity="0.5" />
          <path d={`M${x - 13} 163Q${x} 150 ${x + 13} 163Q${x} ${lid} ${x - 13} 163Z`} fill={skinDark} />
          <path d={`M${x - 13} 163Q${x} ${lid} ${x + 13} 163`} fill="none" stroke={skinDeep} strokeWidth="2.200" strokeLinecap="round" />
          <g className="pt-blink" style={blink}>
            <path d={`M${x - 13.5} 163Q${x} 150 ${x + 13.5} 163Q${x} 170 ${x - 13.5} 163Z`} fill={skinDark} />
            <path d={`M${x - 13} 163Q${x} 169 ${x + 13} 163`} fill="none" stroke={skinDeep} strokeWidth="2.200" strokeLinecap="round" />
          </g>
        </g>
      ))}
      <g fill="none" stroke={shade(spec.hair, -0.2)} strokeWidth="4.500" strokeLinecap="round">
        <path d={browL} /><path d={browR} />
      </g>
      <path d={`M139 ${lipY}Q150 ${lipY + 9} 161 ${lipY}Q150 ${lipY + 3} 139 ${lipY}Z`} fill={shade(spec.skin, -0.42)} opacity="0.75" />
      <path d={MOUTH[spec.mood]} fill="none" stroke={shade(spec.skin, -0.66)} strokeWidth="2.600" strokeLinecap="round" />
      <ellipse cx="152" cy={lipY + 6} rx="6" ry="1.6" fill="#fff" opacity="0.13" />

      {/* facial hair */}
      {spec.beard === 'full' && <path d="M96 180C98 226 124 250 150 250C176 250 202 226 204 180C196 204 180 212 166 206C158 202 142 202 134 206C120 212 104 204 96 180Z" fill={`url(#${id}hair)`} />}
      {spec.beard === 'chin' && <path d="M134 207C140 203 160 203 166 207C168 226 160 241 150 241C140 241 132 226 134 207Z" fill={`url(#${id}hair)`} />}
      {(spec.beard === 'full' || spec.beard === 'moustache' || spec.beard === 'chin') && <path d="M126 205C136 197 146 199 150 203C154 199 164 197 174 205C164 212 154 209 150 208C146 209 136 212 126 205Z" fill={`url(#${id}hair)`} />}

      {/* hair in front */}
      {HAIR_FRONT[hs] && <path d={HAIR_FRONT[hs]} fill={`url(#${id}hair)`} />}
      {hs === 'curly' && (
        <g fill={`url(#${id}hair)`}>
          {[[100, 112, 17], [118, 96, 18], [140, 88, 18], [162, 88, 18], [184, 96, 18], [200, 112, 17]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} />)}
        </g>
      )}
      {(hs === 'slick' || hs === 'side' || hs === 'waves') && <path d="M112 96Q140 80 176 86M120 104Q150 90 190 98" fill="none" stroke={hairLight} strokeWidth="2" opacity="0.5" strokeLinecap="round" />}
      {HAIR_FRONT[hs] && hs !== 'bald' && (
        <g clipPath={`url(#${id}hairF)`} fill="none" strokeLinecap="round">
          <path d="M94 146Q104 100 146 86M108 136Q122 100 160 90M206 146Q198 104 160 88M192 134Q178 102 142 94" stroke={hairLight} strokeOpacity="0.32" strokeWidth="1.6" />
          <path d="M100 150Q112 108 152 94M200 150Q190 110 150 96" stroke="#000" strokeOpacity="0.22" strokeWidth="2" />
        </g>
      )}

      {spec.glasses && (
        <g fill="none" stroke="#1a1612" strokeWidth="3.2">
          <rect x="108" y="149" width="36" height="28" rx="12" fill="#fff" fillOpacity="0.07" />
          <rect x="156" y="149" width="36" height="28" rx="12" fill="#fff" fillOpacity="0.07" />
          <path d="M144 161Q150 157 156 161M108 160L92 156M192 160L208 156" />
          <path d="M114 154L124 152M162 154L172 152" stroke="#fff" strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
      {spec.earrings && <g fill={spec.accent}><circle cx="89" cy="187" r="4.5" /><circle cx="211" cy="187" r="4.5" opacity="0.7" /></g>}

      <Hat spec={spec} />

      {/* key light catching the near edge */}
      <g clipPath={`url(#${id}left)`} fill="none" stroke="#ffe7c4" strokeOpacity="0.5" strokeWidth="3" strokeLinecap="round">
        <path d={head} />
        <path d="M24 372C28 322 72 294 124 280" strokeOpacity="0.3" />
      </g>
      <g clipPath={`url(#${id}right)`} fill="none" stroke={rim} strokeOpacity="0.32" strokeWidth="2.5" strokeLinecap="round">
        <path d={head} />
        <path d="M276 372C272 322 228 294 176 280" strokeOpacity="0.3" />
      </g>
      {!bare && <rect width="300" height="380" fill={`url(#${id}fall)`} />}
    </svg>
  )
}

function Clothes({ spec, dark, light }: { spec: PortraitSpec; dark: string; light: string }) {
  const a = spec.accent
  switch (spec.outfit) {
    case 'suit':
      return (
        <g>
          <path d="M132 276L150 322L168 276Z" fill="#d8d2c4" />
          <path d="M145 292L155 292L160 380L140 380Z" fill={a} />
          <path d="M143 284L150 296L157 284L154 278L146 278Z" fill={shade(a, -0.25)} />
          <path d="M126 276L150 334L136 380L96 380L104 290Z" fill={dark} />
          <path d="M174 276L150 334L164 380L204 380L196 290Z" fill={dark} opacity="0.85" />
          <path d="M126 276L116 300L132 306Z M174 276L184 300L168 306Z" fill={light} opacity="0.5" />
        </g>
      )
    case 'uniform':
      return (
        <g>
          <path d="M120 268H180V290H120Z" fill={dark} />
          <path d="M150 268V290" stroke="#000" strokeOpacity="0.5" strokeWidth="2" />
          <g fill={a}>{[312, 340, 368].map((y) => <circle key={y} cx="150" cy={y} r="5" />)}</g>
          <path d="M48 306L98 288L104 300L54 320Z M252 306L202 288L196 300L246 320Z" fill={dark} />
          <path d="M60 308L92 296M240 308L208 296" stroke={a} strokeWidth="3" />
        </g>
      )
    case 'coat':
      return (
        <g>
          <path d="M132 272L150 300L168 272L174 282L150 316L126 282Z" fill={a} />
          <path d="M118 274L150 318L132 380L84 380L92 300Z" fill={dark} />
          <path d="M182 274L150 318L168 380L216 380L208 300Z" fill={dark} opacity="0.85" />
          <path d="M118 274L96 300L120 316Z M182 274L204 300L180 316Z" fill={light} opacity="0.4" />
        </g>
      )
    case 'sweater':
      return (
        <g>
          <path d="M120 270C130 290 170 290 180 270L184 282C170 302 130 302 116 282Z" fill={a} />
          <g stroke="#000" strokeOpacity="0.16" strokeWidth="2">{[70, 100, 130, 170, 200, 230].map((x) => <path key={x} d={`M${x} 310V380`} />)}</g>
        </g>
      )
    case 'blouse':
      return (
        <g>
          <path d="M128 274L150 298L172 274L186 292L158 306L150 298L142 306L114 292Z" fill={light} />
          <circle cx="150" cy="310" r="6" fill={a} />
          <path d="M150 316V380" stroke="#000" strokeOpacity="0.2" strokeWidth="2" />
        </g>
      )
    case 'labcoat':
      return (
        <g>
          <path d="M132 276L150 318L168 276Z" fill={a} />
          <path d="M126 276L150 330L140 380L100 380L106 290Z" fill="#dcd8cc" />
          <path d="M174 276L150 330L160 380L200 380L194 290Z" fill="#bdb8ab" />
          <path d="M64 330H92V352H64Z" fill="#000" opacity="0.14" />
        </g>
      )
    case 'highneck':
      return (
        <g>
          <path d="M126 250H174V284H126Z" fill={light} />
          <path d="M126 256H174M126 264H174M126 272H174" stroke="#000" strokeOpacity="0.16" strokeWidth="1.6" />
          <circle cx="150" cy="296" r="8" fill={a} /><circle cx="150" cy="296" r="3.5" fill="#fff" opacity="0.5" />
          <path d="M40 330C46 300 74 290 96 290C82 304 78 330 80 380L30 380Z M260 330C254 300 226 290 204 290C218 304 222 330 220 380L270 380Z" fill={dark} opacity="0.5" />
        </g>
      )
    case 'shawl':
      return (
        <g>
          <path d="M34 380C54 312 118 284 150 304C182 284 246 312 266 380Z" fill={a} />
          <path d="M150 304L128 380M150 304L172 380M150 304L96 380M150 304L204 380" stroke="#000" strokeOpacity="0.18" strokeWidth="3" />
          <path d="M126 262H174V282C160 292 140 292 126 282Z" fill={dark} />
        </g>
      )
    case 'apron':
      return (
        <g>
          <path d="M128 274L150 296L172 274L182 288L150 310L118 288Z" fill={light} />
          <path d="M112 312H188V380H112Z" fill={a} />
          <path d="M112 312L126 280M188 312L174 280" stroke={a} strokeWidth="7" />
        </g>
      )
    case 'gansey':
      return (
        <g>
          <path d="M120 258H180V288C166 298 134 298 120 288Z" fill={light} />
          <path d="M120 266H180M120 274H180" stroke="#000" strokeOpacity="0.2" strokeWidth="2" />
          <g stroke="#000" strokeOpacity="0.22" strokeWidth="2.5" fill="none">
            {[110, 150, 190].map((x) => <path key={x} d={`M${x} 304q8 10 0 20t0 20t0 20t0 20`} />)}
            {[86, 130, 170, 214].map((x) => <path key={x} d={`M${x} 304V380`} strokeOpacity="0.12" />)}
          </g>
          <path d="M40 380C44 330 60 310 80 300" stroke={a} strokeWidth="3" fill="none" opacity="0.4" />
        </g>
      )
  }
}

function Hat({ spec }: { spec: PortraitSpec }) {
  const dark = shade(spec.cloth, -0.5)
  switch (spec.hat) {
    case 'homburg':
      return (
        <g>
          <path d="M98 104C96 60 122 42 150 47C178 42 204 60 202 104Z" fill={shade(spec.cloth, -0.25)} />
          <path d="M150 48Q146 66 150 86" stroke="#000" strokeOpacity="0.3" strokeWidth="3" fill="none" />
          <path d="M98 92H202V106H98Z" fill="#07080b" />
          <path d="M60 106C92 92 208 92 240 106C214 122 86 122 60 106Z" fill={dark} />
          <path d="M60 106C92 96 208 96 240 106" stroke="#fff" strokeOpacity="0.14" strokeWidth="2" fill="none" />
        </g>
      )
    case 'cap':
      return (
        <g>
          <path d="M90 112C86 74 118 58 150 58C182 58 214 74 210 112Z" fill={shade(spec.cloth, -0.2)} />
          <path d="M90 100H210V116H90Z" fill="#07080b" />
          <path d="M94 114C120 134 180 134 206 114C196 124 104 124 94 114Z" fill="#0c0d12" />
          <path d="M96 116C122 128 178 128 204 116" stroke="#fff" strokeOpacity="0.25" strokeWidth="2" fill="none" />
          <circle cx="150" cy="90" r="9" fill={spec.accent} /><circle cx="150" cy="90" r="4" fill={shade(spec.accent, -0.4)} />
        </g>
      )
    case 'beret':
      return <path d="M86 110C80 68 132 54 170 58C210 62 226 88 212 110C180 96 120 96 86 110Z" fill={spec.accent} />
    case 'scarf':
      return (
        <g>
          <path d="M86 152C80 84 220 84 214 152C210 118 190 98 150 98C110 98 90 118 86 152Z" fill={spec.accent} />
          <path d="M86 152C90 124 106 104 150 100" stroke="#fff" strokeOpacity="0.16" strokeWidth="3" fill="none" />
          <path d="M132 238L150 252L168 238L162 262L150 256L138 262Z" fill={shade(spec.accent, -0.2)} />
        </g>
      )
    default:
      return null
  }
}
