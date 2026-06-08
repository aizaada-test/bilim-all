// 3D cartoon-style SVG illustrations — Bilim All brand palette

const S = { width: '100%', height: '100%', display: 'block' }

// ─── TEAM MEMBER AVATARS ──────────────────────────────────────────────────────

export function TeamMember0() {
  // Aidana — founder, female, dark long hair, blue outfit
  return (
    <svg viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg" style={S}>
      <defs>
        <linearGradient id="a0bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e4f4ff"/><stop offset="100%" stopColor="#aad6f5"/>
        </linearGradient>
        <radialGradient id="a0sk" cx="42%" cy="32%" r="62%">
          <stop offset="0%" stopColor="#fce0b8"/><stop offset="100%" stopColor="#d8925a"/>
        </radialGradient>
        <radialGradient id="a0hr" cx="50%" cy="20%" r="70%">
          <stop offset="0%" stopColor="#3d2010"/><stop offset="100%" stopColor="#110500"/>
        </radialGradient>
      </defs>
      <rect width="200" height="240" rx="20" fill="url(#a0bg)"/>
      {/* body */}
      <ellipse cx="100" cy="230" rx="90" ry="50" fill="#2b8fd6"/>
      <path d="M 20 240 Q 100 195 180 240" fill="#2b8fd6"/>
      {/* collar */}
      <path d="M 86 173 L 76 192 L 100 190 L 124 192 L 114 173 L 100 182 Z" fill="#1f6fb0"/>
      {/* neck */}
      <rect x="86" y="155" width="28" height="38" rx="8" fill="url(#a0sk)"/>
      {/* hair back */}
      <path d="M 44 100 Q 37 155 42 195 Q 50 210 62 205 Q 55 175 52 145 Q 49 115 44 100Z" fill="url(#a0hr)"/>
      <path d="M 156 100 Q 163 155 158 195 Q 150 210 138 205 Q 145 175 148 145 Q 151 115 156 100Z" fill="url(#a0hr)"/>
      {/* head */}
      <ellipse cx="100" cy="114" rx="57" ry="63" fill="url(#a0sk)"/>
      {/* hair top */}
      <path d="M 43 95 Q 48 50 100 42 Q 152 50 157 95 Q 148 68 100 62 Q 52 68 43 95Z" fill="url(#a0hr)"/>
      {/* ears */}
      <ellipse cx="43" cy="118" rx="7" ry="9" fill="url(#a0sk)"/>
      <ellipse cx="157" cy="118" rx="7" ry="9" fill="url(#a0sk)"/>
      <circle cx="43" cy="125" r="4" fill="#f5c030"/>
      <circle cx="157" cy="125" r="4" fill="#f5c030"/>
      {/* eyes */}
      <ellipse cx="80" cy="112" rx="13" ry="14" fill="white"/>
      <ellipse cx="120" cy="112" rx="13" ry="14" fill="white"/>
      <circle cx="82" cy="113" r="9" fill="#3d1a08"/>
      <circle cx="122" cy="113" r="9" fill="#3d1a08"/>
      <circle cx="82" cy="113" r="5" fill="#0a0400"/>
      <circle cx="122" cy="113" r="5" fill="#0a0400"/>
      <circle cx="78" cy="109" r="3" fill="white"/>
      <circle cx="118" cy="109" r="3" fill="white"/>
      {/* brows */}
      <path d="M 68 96 Q 80 89 92 96" stroke="#1a0a00" strokeWidth="3" fill="none" strokeLinecap="round"/>
      <path d="M 108 96 Q 120 89 132 96" stroke="#1a0a00" strokeWidth="3" fill="none" strokeLinecap="round"/>
      {/* nose */}
      <path d="M 96 127 Q 100 133 104 127" stroke="rgba(140,70,20,.35)" strokeWidth="2" fill="none" strokeLinecap="round"/>
      {/* smile */}
      <path d="M 84 142 Q 100 157 116 142" stroke="#c05840" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
      {/* blush */}
      <ellipse cx="67" cy="130" rx="13" ry="8" fill="rgba(255,110,90,.22)"/>
      <ellipse cx="133" cy="130" rx="13" ry="8" fill="rgba(255,110,90,.22)"/>
    </svg>
  )
}

export function TeamMember1() {
  // Bekzat — grants specialist, male, short dark hair, green outfit
  return (
    <svg viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg" style={S}>
      <defs>
        <linearGradient id="a1bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e8f8f2"/><stop offset="100%" stopColor="#a8dfc8"/>
        </linearGradient>
        <radialGradient id="a1sk" cx="42%" cy="32%" r="62%">
          <stop offset="0%" stopColor="#f8d4a0"/><stop offset="100%" stopColor="#cc8045"/>
        </radialGradient>
      </defs>
      <rect width="200" height="240" rx="20" fill="url(#a1bg)"/>
      {/* body */}
      <ellipse cx="100" cy="230" rx="90" ry="50" fill="#2a9a6a"/>
      <path d="M 20 240 Q 100 195 180 240" fill="#2a9a6a"/>
      <path d="M 86 173 L 76 192 L 100 190 L 124 192 L 114 173 L 100 182 Z" fill="#1d7a52"/>
      {/* neck */}
      <rect x="86" y="155" width="28" height="38" rx="8" fill="url(#a1sk)"/>
      {/* head */}
      <ellipse cx="100" cy="114" rx="57" ry="62" fill="url(#a1sk)"/>
      {/* ears */}
      <ellipse cx="43" cy="118" rx="7" ry="9" fill="url(#a1sk)"/>
      <ellipse cx="157" cy="118" rx="7" ry="9" fill="url(#a1sk)"/>
      {/* short hair */}
      <path d="M 43 100 Q 46 52 100 44 Q 154 52 157 100 Q 148 70 100 64 Q 52 70 43 100Z" fill="#1a0a00"/>
      <path d="M 43 100 Q 43 82 55 75" stroke="#1a0a00" strokeWidth="8" fill="none" strokeLinecap="round"/>
      <path d="M 157 100 Q 157 82 145 75" stroke="#1a0a00" strokeWidth="8" fill="none" strokeLinecap="round"/>
      {/* eyes */}
      <ellipse cx="80" cy="112" rx="12" ry="13" fill="white"/>
      <ellipse cx="120" cy="112" rx="12" ry="13" fill="white"/>
      <circle cx="82" cy="113" r="8.5" fill="#2a1a08"/>
      <circle cx="122" cy="113" r="8.5" fill="#2a1a08"/>
      <circle cx="82" cy="113" r="4.5" fill="#0a0400"/>
      <circle cx="122" cy="113" r="4.5" fill="#0a0400"/>
      <circle cx="79" cy="109" r="2.8" fill="white"/>
      <circle cx="119" cy="109" r="2.8" fill="white"/>
      {/* brows — straighter for male */}
      <path d="M 69 97 L 91 95" stroke="#1a0a00" strokeWidth="3" fill="none" strokeLinecap="round"/>
      <path d="M 109 95 L 131 97" stroke="#1a0a00" strokeWidth="3" fill="none" strokeLinecap="round"/>
      {/* nose */}
      <path d="M 96 128 Q 100 136 104 128" stroke="rgba(130,60,10,.3)" strokeWidth="2" fill="none" strokeLinecap="round"/>
      {/* slight smile */}
      <path d="M 86 143 Q 100 155 114 143" stroke="#b05030" strokeWidth="3" fill="none" strokeLinecap="round"/>
      {/* blush subtle */}
      <ellipse cx="68" cy="130" rx="11" ry="7" fill="rgba(255,100,80,.18)"/>
      <ellipse cx="132" cy="130" rx="11" ry="7" fill="rgba(255,100,80,.18)"/>
    </svg>
  )
}

export function TeamMember2() {
  // Cholpon — language coach, female, bun hair, purple outfit
  return (
    <svg viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg" style={S}>
      <defs>
        <linearGradient id="a2bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f4eeff"/><stop offset="100%" stopColor="#cdb8f0"/>
        </linearGradient>
        <radialGradient id="a2sk" cx="42%" cy="32%" r="62%">
          <stop offset="0%" stopColor="#fde8c8"/><stop offset="100%" stopColor="#e0a070"/>
        </radialGradient>
      </defs>
      <rect width="200" height="240" rx="20" fill="url(#a2bg)"/>
      {/* body */}
      <ellipse cx="100" cy="230" rx="90" ry="50" fill="#8b5cf6"/>
      <path d="M 20 240 Q 100 195 180 240" fill="#8b5cf6"/>
      <path d="M 86 173 L 76 192 L 100 190 L 124 192 L 114 173 L 100 182 Z" fill="#6d28d9"/>
      {/* neck */}
      <rect x="86" y="155" width="28" height="38" rx="8" fill="url(#a2sk)"/>
      {/* hair base */}
      <path d="M 44 100 Q 47 55 100 48 Q 153 55 156 100 Q 148 72 100 66 Q 52 72 44 100Z" fill="#1a0a00"/>
      {/* head */}
      <ellipse cx="100" cy="114" rx="57" ry="62" fill="url(#a2sk)"/>
      {/* bun */}
      <circle cx="100" cy="50" r="22" fill="#1a0a00"/>
      <circle cx="100" cy="50" r="10" fill="#2a1010"/>
      {/* bun wrap */}
      <path d="M 78 50 Q 100 38 122 50" stroke="#3d2010" strokeWidth="3" fill="none"/>
      {/* hair sides */}
      <path d="M 44 90 Q 44 114 48 130 Q 52 145 58 145 Q 52 128 50 108 Q 48 95 44 90Z" fill="#1a0a00"/>
      <path d="M 156 90 Q 156 114 152 130 Q 148 145 142 145 Q 148 128 150 108 Q 152 95 156 90Z" fill="#1a0a00"/>
      {/* ears */}
      <ellipse cx="43" cy="118" rx="7" ry="9" fill="url(#a2sk)"/>
      <ellipse cx="157" cy="118" rx="7" ry="9" fill="url(#a2sk)"/>
      {/* stud earrings */}
      <circle cx="43" cy="120" r="5" fill="#a78bfa"/>
      <circle cx="157" cy="120" r="5" fill="#a78bfa"/>
      {/* eyes */}
      <ellipse cx="80" cy="112" rx="13" ry="14" fill="white"/>
      <ellipse cx="120" cy="112" rx="13" ry="14" fill="white"/>
      <circle cx="82" cy="113" r="9" fill="#2a1a08"/>
      <circle cx="122" cy="113" r="9" fill="#2a1a08"/>
      <circle cx="82" cy="113" r="5" fill="#0a0400"/>
      <circle cx="122" cy="113" r="5" fill="#0a0400"/>
      <circle cx="78" cy="109" r="3" fill="white"/>
      <circle cx="118" cy="109" r="3" fill="white"/>
      {/* brows — slight arch */}
      <path d="M 68 95 Q 80 88 92 95" stroke="#1a0a00" strokeWidth="3" fill="none" strokeLinecap="round"/>
      <path d="M 108 95 Q 120 88 132 95" stroke="#1a0a00" strokeWidth="3" fill="none" strokeLinecap="round"/>
      {/* nose */}
      <path d="M 96 126 Q 100 133 104 126" stroke="rgba(140,70,20,.3)" strokeWidth="2" fill="none" strokeLinecap="round"/>
      {/* big smile */}
      <path d="M 82 142 Q 100 160 118 142" stroke="#c05840" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
      {/* blush */}
      <ellipse cx="66" cy="130" rx="14" ry="9" fill="rgba(255,120,100,.28)"/>
      <ellipse cx="134" cy="130" rx="14" ry="9" fill="rgba(255,120,100,.28)"/>
    </svg>
  )
}

export function TeamMember3() {
  // Daniyar — visa specialist, male, black hair, orange/warm outfit
  return (
    <svg viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg" style={S}>
      <defs>
        <linearGradient id="a3bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff4e8"/><stop offset="100%" stopColor="#f4c888"/>
        </linearGradient>
        <radialGradient id="a3sk" cx="42%" cy="32%" r="62%">
          <stop offset="0%" stopColor="#e8b078"/><stop offset="100%" stopColor="#a86030"/>
        </radialGradient>
      </defs>
      <rect width="200" height="240" rx="20" fill="url(#a3bg)"/>
      {/* body */}
      <ellipse cx="100" cy="230" rx="90" ry="50" fill="#e07820"/>
      <path d="M 20 240 Q 100 195 180 240" fill="#e07820"/>
      <path d="M 86 173 L 76 192 L 100 190 L 124 192 L 114 173 L 100 182 Z" fill="#b85a10"/>
      {/* neck */}
      <rect x="86" y="155" width="28" height="38" rx="8" fill="url(#a3sk)"/>
      {/* head */}
      <ellipse cx="100" cy="114" rx="57" ry="62" fill="url(#a3sk)"/>
      {/* ears */}
      <ellipse cx="43" cy="118" rx="7" ry="9" fill="url(#a3sk)"/>
      <ellipse cx="157" cy="118" rx="7" ry="9" fill="url(#a3sk)"/>
      {/* short hair */}
      <path d="M 43 104 Q 46 52 100 44 Q 154 52 157 104 Q 148 72 100 65 Q 52 72 43 104Z" fill="#0a0505"/>
      {/* side burns */}
      <path d="M 43 104 Q 43 122 46 135 Q 50 140 55 136 Q 50 125 48 110Z" fill="#0a0505"/>
      <path d="M 157 104 Q 157 122 154 135 Q 150 140 145 136 Q 150 125 152 110Z" fill="#0a0505"/>
      {/* eyes */}
      <ellipse cx="80" cy="112" rx="12" ry="13" fill="white"/>
      <ellipse cx="120" cy="112" rx="12" ry="13" fill="white"/>
      <circle cx="82" cy="113" r="8.5" fill="#1a0808"/>
      <circle cx="122" cy="113" r="8.5" fill="#1a0808"/>
      <circle cx="82" cy="113" r="4.5" fill="#050100"/>
      <circle cx="122" cy="113" r="4.5" fill="#050100"/>
      <circle cx="79" cy="109" r="2.8" fill="white"/>
      <circle cx="119" cy="109" r="2.8" fill="white"/>
      {/* brows */}
      <path d="M 69 96 L 91 94" stroke="#0a0505" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
      <path d="M 109 94 L 131 96" stroke="#0a0505" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
      {/* nose */}
      <circle cx="100" cy="128" r="4" fill="rgba(100,40,0,.25)"/>
      <path d="M 94 128 Q 100 136 106 128" stroke="rgba(100,40,0,.3)" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      {/* confident smile */}
      <path d="M 85 143 Q 100 156 115 143" stroke="#a04020" strokeWidth="3" fill="none" strokeLinecap="round"/>
      {/* blush minimal */}
      <ellipse cx="68" cy="130" rx="10" ry="6" fill="rgba(200,80,40,.2)"/>
      <ellipse cx="132" cy="130" rx="10" ry="6" fill="rgba(200,80,40,.2)"/>
    </svg>
  )
}

// ─── TESTIMONIAL MINI-AVATARS ─────────────────────────────────────────────────

export function Testimonial0() {
  // Aiperi S. — female, dark hair
  return (
    <svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" style={S}>
      <defs>
        <radialGradient id="t0bg" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#cfeafe"/><stop offset="100%" stopColor="#7cc3f2"/>
        </radialGradient>
        <radialGradient id="t0sk" cx="42%" cy="36%" r="62%">
          <stop offset="0%" stopColor="#fcd8a8"/><stop offset="100%" stopColor="#d48848"/>
        </radialGradient>
        <clipPath id="t0c"><circle cx="30" cy="30" r="30"/></clipPath>
      </defs>
      <circle cx="30" cy="30" r="30" fill="url(#t0bg)"/>
      <g clipPath="url(#t0c)">
        {/* body */}
        <ellipse cx="30" cy="68" rx="28" ry="20" fill="#2b8fd6"/>
        {/* neck */}
        <rect x="25" y="45" width="10" height="18" rx="4" fill="url(#t0sk)"/>
        {/* head */}
        <ellipse cx="30" cy="32" rx="18" ry="20" fill="url(#t0sk)"/>
        {/* hair */}
        <path d="M 12 28 Q 13 12 30 10 Q 47 12 48 28 Q 44 18 30 16 Q 16 18 12 28Z" fill="#1a0a00"/>
        <path d="M 12 28 Q 10 36 11 44 Q 14 50 18 48 Q 15 42 14 34Z" fill="#1a0a00"/>
        <path d="M 48 28 Q 50 36 49 44 Q 46 50 42 48 Q 45 42 46 34Z" fill="#1a0a00"/>
        {/* eyes */}
        <ellipse cx="23" cy="31" rx="4" ry="4.5" fill="white"/>
        <ellipse cx="37" cy="31" rx="4" ry="4.5" fill="white"/>
        <circle cx="24" cy="31" r="2.8" fill="#2a1008"/>
        <circle cx="38" cy="31" r="2.8" fill="#2a1008"/>
        <circle cx="23" cy="30" r="1.2" fill="white"/>
        <circle cx="37" cy="30" r="1.2" fill="white"/>
        {/* smile */}
        <path d="M 24 40 Q 30 45 36 40" stroke="#b05030" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
      </g>
    </svg>
  )
}

export function Testimonial1() {
  // Dastan K. — male, dark hair
  return (
    <svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" style={S}>
      <defs>
        <radialGradient id="t1bg" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#dff4ec"/><stop offset="100%" stopColor="#5ec4a0"/>
        </radialGradient>
        <radialGradient id="t1sk" cx="42%" cy="36%" r="62%">
          <stop offset="0%" stopColor="#f4c890"/><stop offset="100%" stopColor="#c87840"/>
        </radialGradient>
        <clipPath id="t1c"><circle cx="30" cy="30" r="30"/></clipPath>
      </defs>
      <circle cx="30" cy="30" r="30" fill="url(#t1bg)"/>
      <g clipPath="url(#t1c)">
        <ellipse cx="30" cy="68" rx="28" ry="20" fill="#2a9a6a"/>
        <rect x="25" y="45" width="10" height="18" rx="4" fill="url(#t1sk)"/>
        <ellipse cx="30" cy="32" rx="18" ry="20" fill="url(#t1sk)"/>
        {/* short hair */}
        <path d="M 12 28 Q 13 12 30 10 Q 47 12 48 28 Q 44 18 30 16 Q 16 18 12 28Z" fill="#0a0505"/>
        <path d="M 12 28 Q 12 24 15 20 Q 18 17 12 28Z" fill="#0a0505"/>
        <path d="M 48 28 Q 48 24 45 20 Q 42 17 48 28Z" fill="#0a0505"/>
        {/* eyes */}
        <ellipse cx="23" cy="31" rx="4" ry="4.5" fill="white"/>
        <ellipse cx="37" cy="31" rx="4" ry="4.5" fill="white"/>
        <circle cx="24" cy="31" r="2.8" fill="#1a0808"/>
        <circle cx="38" cy="31" r="2.8" fill="#1a0808"/>
        <circle cx="23" cy="30" r="1.2" fill="white"/>
        <circle cx="37" cy="30" r="1.2" fill="white"/>
        <path d="M 24 40 Q 30 45 36 40" stroke="#a04020" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
      </g>
    </svg>
  )
}

export function Testimonial2() {
  // Nurzat A. — female, lighter hair
  return (
    <svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" style={S}>
      <defs>
        <radialGradient id="t2bg" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#f0e8ff"/><stop offset="100%" stopColor="#b090e8"/>
        </radialGradient>
        <radialGradient id="t2sk" cx="42%" cy="36%" r="62%">
          <stop offset="0%" stopColor="#fce8c8"/><stop offset="100%" stopColor="#e0a878"/>
        </radialGradient>
        <clipPath id="t2c"><circle cx="30" cy="30" r="30"/></clipPath>
      </defs>
      <circle cx="30" cy="30" r="30" fill="url(#t2bg)"/>
      <g clipPath="url(#t2c)">
        <ellipse cx="30" cy="68" rx="28" ry="20" fill="#8b5cf6"/>
        <rect x="25" y="45" width="10" height="18" rx="4" fill="url(#t2sk)"/>
        <ellipse cx="30" cy="32" rx="18" ry="20" fill="url(#t2sk)"/>
        {/* wavy hair */}
        <path d="M 12 28 Q 14 12 30 10 Q 46 12 48 28 Q 44 18 30 16 Q 16 18 12 28Z" fill="#4a2818"/>
        <path d="M 12 28 Q 9 38 10 46 Q 13 52 18 50 Q 14 44 13 35Z" fill="#4a2818"/>
        <path d="M 48 28 Q 51 38 50 46 Q 47 52 42 50 Q 46 44 47 35Z" fill="#4a2818"/>
        {/* eyes */}
        <ellipse cx="23" cy="31" rx="4" ry="4.5" fill="white"/>
        <ellipse cx="37" cy="31" rx="4" ry="4.5" fill="white"/>
        <circle cx="24" cy="31" r="2.8" fill="#2a1808"/>
        <circle cx="38" cy="31" r="2.8" fill="#2a1808"/>
        <circle cx="23" cy="30" r="1.2" fill="white"/>
        <circle cx="37" cy="30" r="1.2" fill="white"/>
        {/* bigger smile */}
        <path d="M 23 40 Q 30 46 37 40" stroke="#b05030" strokeWidth="2" fill="none" strokeLinecap="round"/>
        {/* blush */}
        <ellipse cx="18" cy="37" rx="5" ry="3" fill="rgba(255,130,110,.3)"/>
        <ellipse cx="42" cy="37" rx="5" ry="3" fill="rgba(255,130,110,.3)"/>
      </g>
    </svg>
  )
}

// ─── ABOUT PAGE — STUDENT + GLOBE SCENE ──────────────────────────────────────

export function StudentGlobeScene() {
  return (
    <svg viewBox="0 0 440 340" xmlns="http://www.w3.org/2000/svg" style={S}>
      <defs>
        <linearGradient id="sgs-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e8f6ff"/><stop offset="100%" stopColor="#b8dff5"/>
        </linearGradient>
        <radialGradient id="sgs-globe" cx="38%" cy="32%" r="65%">
          <stop offset="0%" stopColor="#7cc3f2"/><stop offset="60%" stopColor="#2b8fd6"/><stop offset="100%" stopColor="#155fa0"/>
        </radialGradient>
        <radialGradient id="sgs-sun" cx="40%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#ffe080"/><stop offset="100%" stopColor="#f5a820"/>
        </radialGradient>
        <radialGradient id="sgs-sk" cx="42%" cy="32%" r="62%">
          <stop offset="0%" stopColor="#fcd8a8"/><stop offset="100%" stopColor="#d48848"/>
        </radialGradient>
      </defs>

      {/* sky background */}
      <rect width="440" height="340" rx="24" fill="url(#sgs-bg)"/>

      {/* clouds */}
      <ellipse cx="60" cy="50" rx="45" ry="22" fill="rgba(255,255,255,.9)"/>
      <ellipse cx="90" cy="42" rx="35" ry="20" fill="rgba(255,255,255,.9)"/>
      <ellipse cx="40" cy="52" rx="28" ry="16" fill="rgba(255,255,255,.9)"/>

      <ellipse cx="360" cy="70" rx="40" ry="19" fill="rgba(255,255,255,.85)"/>
      <ellipse cx="385" cy="62" rx="30" ry="17" fill="rgba(255,255,255,.85)"/>

      {/* sun top-right */}
      <circle cx="400" cy="40" r="28" fill="url(#sgs-sun)"/>
      <circle cx="400" cy="40" r="22" fill="rgba(255,225,80,.4)"/>

      {/* ground */}
      <ellipse cx="220" cy="325" rx="220" ry="40" fill="rgba(180,220,255,.5)"/>
      <rect x="0" y="300" width="440" height="40" rx="0" fill="rgba(200,235,255,.4)"/>

      {/* desk / table */}
      <rect x="60" y="268" width="200" height="14" rx="7" fill="#c8a878"/>
      <rect x="80" y="282" width="12" height="40" rx="4" fill="#b89060"/>
      <rect x="230" y="282" width="12" height="40" rx="4" fill="#b89060"/>

      {/* laptop on desk */}
      <rect x="90" y="238" width="110" height="72" rx="6" fill="#2b8fd6"/>
      <rect x="94" y="242" width="102" height="64" rx="4" fill="#1a1a2e"/>
      {/* screen content */}
      <rect x="98" y="246" width="94" height="56" rx="3" fill="#0f1535"/>
      <rect x="102" y="250" width="60" height="6" rx="2" fill="#7cc3f2"/>
      <rect x="102" y="260" width="80" height="4" rx="2" fill="rgba(255,255,255,.3)"/>
      <rect x="102" y="268" width="70" height="4" rx="2" fill="rgba(255,255,255,.2)"/>
      <rect x="102" y="276" width="50" height="4" rx="2" fill="rgba(255,255,255,.2)"/>
      {/* keyboard */}
      <rect x="88" y="268" width="114" height="8" rx="2" fill="#3a3a5a"/>

      {/* student figure - sitting */}
      {/* body */}
      <ellipse cx="145" cy="245" rx="32" ry="28" fill="#2b8fd6"/>
      {/* arms */}
      <path d="M 115 240 Q 100 255 105 270" stroke="#2b8fd6" strokeWidth="16" fill="none" strokeLinecap="round"/>
      <path d="M 175 240 Q 190 255 185 270" stroke="#2b8fd6" strokeWidth="16" fill="none" strokeLinecap="round"/>
      {/* neck */}
      <rect x="137" y="208" width="16" height="22" rx="6" fill="url(#sgs-sk)"/>
      {/* head */}
      <ellipse cx="145" cy="193" rx="30" ry="34" fill="url(#sgs-sk)"/>
      {/* hair */}
      <path d="M 115 186 Q 118 158 145 152 Q 172 158 175 186 Q 166 165 145 161 Q 124 165 115 186Z" fill="#1a0a00"/>
      {/* face */}
      <ellipse cx="136" cy="193" rx="6.5" ry="7" fill="white"/>
      <ellipse cx="154" cy="193" rx="6.5" ry="7" fill="white"/>
      <circle cx="137" cy="194" r="4.5" fill="#2a1008"/>
      <circle cx="155" cy="194" r="4.5" fill="#2a1008"/>
      <circle cx="136" cy="191" r="1.8" fill="white"/>
      <circle cx="154" cy="191" r="1.8" fill="white"/>
      <path d="M 138 207 Q 145 213 152 207" stroke="#b05030" strokeWidth="2.5" fill="none" strokeLinecap="round"/>

      {/* 3D GLOBE — right side */}
      {/* shadow */}
      <ellipse cx="330" cy="305" rx="70" ry="18" fill="rgba(0,60,120,.18)"/>
      {/* globe body */}
      <circle cx="330" cy="195" r="100" fill="url(#sgs-globe)"/>
      {/* continents */}
      <path d="M 265 165 Q 275 148 295 152 Q 315 156 318 170 Q 310 185 290 182 Q 272 178 265 165Z" fill="#3ab88a" opacity="0.88"/>
      <path d="M 328 155 Q 348 143 372 150 Q 388 160 382 178 Q 368 190 348 186 Q 330 180 328 165Z" fill="#3ab88a" opacity="0.88"/>
      <path d="M 280 195 Q 295 185 315 190 Q 330 198 326 215 Q 312 225 296 218 Q 281 208 280 195Z" fill="#3ab88a" opacity="0.88"/>
      <path d="M 345 205 Q 360 195 380 202 Q 390 212 384 226 Q 370 235 355 228 Z" fill="#3ab88a" opacity="0.88"/>
      <path d="M 270 225 Q 280 220 295 225 Q 302 235 294 244 Q 281 248 272 240 Z" fill="#3ab88a" opacity="0.8"/>
      {/* grid lines */}
      <circle cx="330" cy="195" r="100" fill="none" stroke="rgba(255,255,255,.15)" strokeWidth="1.5"/>
      <ellipse cx="330" cy="195" rx="100" ry="30" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="1"/>
      <ellipse cx="330" cy="195" rx="100" ry="65" fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="1"/>
      <path d="M 330 95 L 330 295" stroke="rgba(255,255,255,.1)" strokeWidth="1"/>
      <path d="M 258 145 Q 330 168 402 145" stroke="rgba(255,255,255,.1)" strokeWidth="1" fill="none"/>
      <path d="M 238 195 Q 330 218 422 195" stroke="rgba(255,255,255,.12)" strokeWidth="1" fill="none"/>
      {/* highlight */}
      <ellipse cx="300" cy="160" rx="36" ry="26" fill="rgba(255,255,255,.25)"/>
      <ellipse cx="290" cy="152" rx="18" ry="12" fill="rgba(255,255,255,.18)"/>

      {/* orbit ring */}
      <ellipse cx="330" cy="195" rx="125" ry="35" fill="none" stroke="rgba(43,143,214,.5)" strokeWidth="2.5" strokeDasharray="8 5" transform="rotate(-18 330 195)"/>

      {/* floating elements */}
      {/* graduation cap */}
      <g transform="translate(50 120) rotate(-15)">
        <rect x="0" y="8" width="38" height="9" rx="3" fill="#1a1a2e"/>
        <polygon points="19,0 38,12 19,18 0,12" fill="#2b2b4a"/>
        <rect x="35" y="8" width="3" height="18" rx="1" fill="#1a1a2e"/>
        <circle cx="38" cy="26" r="5" fill="#f5a820"/>
      </g>

      {/* book top-left */}
      <g transform="translate(20 170) rotate(12)">
        <rect x="0" y="0" width="38" height="50" rx="3" fill="#e07820"/>
        <rect x="3" y="3" width="32" height="44" rx="2" fill="#f5a050"/>
        <rect x="6" y="10" width="22" height="3" rx="1" fill="rgba(255,255,255,.7)"/>
        <rect x="6" y="17" width="18" height="2" rx="1" fill="rgba(255,255,255,.5)"/>
        <rect x="6" y="23" width="20" height="2" rx="1" fill="rgba(255,255,255,.5)"/>
      </g>

      {/* diploma ribbon */}
      <g transform="translate(380 150) rotate(-8)">
        <rect x="0" y="0" width="42" height="32" rx="4" fill="#fef3c7"/>
        <rect x="4" y="6" width="24" height="3" rx="1" fill="#d4a820"/>
        <rect x="4" y="13" width="34" height="2" rx="1" fill="rgba(0,0,0,.2)"/>
        <rect x="4" y="19" width="28" height="2" rx="1" fill="rgba(0,0,0,.15)"/>
        <circle cx="36" cy="8" r="6" fill="#f5a820"/>
        <circle cx="36" cy="8" r="3.5" fill="#ffd060"/>
      </g>

      {/* sparkles */}
      {[[200, 80], [38, 260], [400, 240], [410, 110]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <path d="M0-8L1.5-1.5L8 0L1.5 1.5L0 8L-1.5 1.5L-8 0L-1.5-1.5Z" fill="#f5a820" opacity="0.85" transform={`scale(${0.7 + i * 0.15})`}/>
        </g>
      ))}
    </svg>
  )
}

// ─── PROGRAMS PAGE — GRADUATION SCENE ─────────────────────────────────────────

export function GradScene() {
  return (
    <svg viewBox="0 0 440 380" xmlns="http://www.w3.org/2000/svg" style={S}>
      <defs>
        <linearGradient id="gs-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0f1535"/><stop offset="100%" stopColor="#1a3a70"/>
        </linearGradient>
        <radialGradient id="gs-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(124,195,242,.25)"/><stop offset="100%" stopColor="rgba(124,195,242,0)"/>
        </radialGradient>
      </defs>
      <rect width="440" height="380" rx="24" fill="url(#gs-bg)"/>
      {/* glow */}
      <ellipse cx="220" cy="200" rx="200" ry="180" fill="url(#gs-glow)"/>

      {/* podium */}
      <rect x="120" y="300" width="200" height="50" rx="10" fill="#1f6fb0"/>
      <rect x="140" y="285" width="160" height="20" rx="6" fill="#2b8fd6"/>
      <rect x="160" y="272" width="120" height="16" rx="5" fill="#7cc3f2"/>

      {/* diploma scroll */}
      <g transform="translate(155 190)">
        <rect x="0" y="0" width="130" height="96" rx="10" fill="#fef3c7"/>
        <rect x="8" y="12" width="114" height="5" rx="2" fill="#d4a820"/>
        <rect x="8" y="24" width="90" height="3" rx="1" fill="rgba(0,0,0,.2)"/>
        <rect x="8" y="32" width="100" height="3" rx="1" fill="rgba(0,0,0,.15)"/>
        <rect x="8" y="40" width="80" height="3" rx="1" fill="rgba(0,0,0,.15)"/>
        <rect x="8" y="52" width="95" height="3" rx="1" fill="rgba(0,0,0,.12)"/>
        <rect x="8" y="60" width="70" height="3" rx="1" fill="rgba(0,0,0,.12)"/>
        <circle cx="65" cy="80" r="14" fill="#f5a820"/>
        <circle cx="65" cy="80" r="10" fill="#ffd060"/>
        <path d="M 58 80 L 63 86 L 73 74" stroke="#a06000" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        {/* ribbon */}
        <path d="M -8 48 Q 0 42 0 0 L -12 0 Q -8 42 -8 48Z" fill="#c83030"/>
        <path d="M 138 48 Q 130 42 130 0 L 142 0 Q 138 42 138 48Z" fill="#c83030"/>
        <ellipse cx="-6" cy="0" rx="8" ry="6" fill="#e04040"/>
        <ellipse cx="136" cy="0" rx="8" ry="6" fill="#e04040"/>
      </g>

      {/* graduation cap - large central */}
      <g transform="translate(160 80)">
        <rect x="-10" y="35" width="140" height="22" rx="8" fill="#1a1a2e"/>
        <polygon points="60,0 120,36 60,52 0,36" fill="#2b2b4a"/>
        <polygon points="60,0 120,36 60,52 0,36" fill="none" stroke="rgba(255,255,255,.2)" strokeWidth="1"/>
        {/* tassel */}
        <rect x="116" y="36" width="4" height="35" rx="2" fill="#f5a820"/>
        <circle cx="118" cy="72" r="10" fill="#f5a820"/>
        <line x1="115" y1="80" x2="110" y2="100" stroke="#f5a820" strokeWidth="2.5"/>
        <line x1="118" y1="82" x2="118" y2="104" stroke="#f5a820" strokeWidth="2.5"/>
        <line x1="121" y1="80" x2="126" y2="100" stroke="#f5a820" strokeWidth="2.5"/>
      </g>

      {/* stars / confetti */}
      {[
        [50, 80, '#f5a820'], [380, 100, '#7cc3f2'], [30, 200, '#3ab88a'],
        [400, 220, '#f5a820'], [70, 310, '#7cc3f2'], [390, 310, '#3ab88a'],
        [200, 50, '#f5a820'], [320, 55, '#c0a0ff'],
      ].map(([x, y, c], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <path d="M0-10L1.8-1.8L10 0L1.8 1.8L0 10L-1.8 1.8L-10 0L-1.8-1.8Z" fill={c} opacity="0.9" transform={`scale(${0.6 + (i % 3) * 0.2}) rotate(${i * 22})`}/>
        </g>
      ))}

      {/* confetti dots */}
      {[
        [100, 140, '#7cc3f2'], [340, 155, '#3ab88a'], [160, 355, '#f5a820'],
        [280, 360, '#c0a0ff'], [415, 175, '#f5a820'], [25, 155, '#3ab88a'],
      ].map(([x, y, c], i) => (
        <circle key={i} cx={x} cy={y} r={4 + (i % 3)} fill={c} opacity="0.7"/>
      ))}

      {/* flying papers */}
      <g transform="translate(32 250) rotate(-20)">
        <rect x="0" y="0" width="40" height="52" rx="3" fill="rgba(255,255,255,.12)"/>
        <rect x="5" y="8" width="25" height="3" rx="1" fill="rgba(255,255,255,.3)"/>
        <rect x="5" y="15" width="20" height="2" rx="1" fill="rgba(255,255,255,.2)"/>
        <rect x="5" y="21" width="22" height="2" rx="1" fill="rgba(255,255,255,.2)"/>
      </g>
      <g transform="translate(365 255) rotate(15)">
        <rect x="0" y="0" width="40" height="52" rx="3" fill="rgba(255,255,255,.1)"/>
        <rect x="5" y="8" width="25" height="3" rx="1" fill="rgba(255,255,255,.25)"/>
        <rect x="5" y="15" width="20" height="2" rx="1" fill="rgba(255,255,255,.18)"/>
      </g>
    </svg>
  )
}

// ─── OFFICE / MAP ILLUSTRATION ────────────────────────────────────────────────

export function OfficeScene() {
  return (
    <svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg" style={S}>
      <defs>
        <linearGradient id="os-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e8f5ff"/><stop offset="100%" stopColor="#cce8fa"/>
        </linearGradient>
      </defs>
      <rect width="400" height="180" rx="16" fill="url(#os-bg)"/>

      {/* road */}
      <rect x="0" y="130" width="400" height="50" rx="0" fill="#d8e8f0"/>
      <rect x="0" y="128" width="400" height="6" fill="#b8d0e0"/>
      {/* road markings */}
      {[30, 90, 150, 210, 270, 330].map((x) => (
        <rect key={x} x={x} y="148" width="32" height="5" rx="2" fill="rgba(255,255,255,.7)"/>
      ))}

      {/* building main */}
      <rect x="140" y="40" width="120" height="92" rx="8" fill="#2b8fd6"/>
      <rect x="144" y="44" width="112" height="88" rx="6" fill="#3a9fea"/>
      {/* windows */}
      {[0,1,2].map((row) =>
        [0,1,2].map((col) => (
          <rect key={`${row}-${col}`} x={158 + col * 32} y={56 + row * 22} width="18" height="14" rx="3" fill={row === 2 && col === 1 ? '#ffd060' : 'rgba(255,255,255,.7)'}/>
        ))
      )}
      {/* door */}
      <rect x="185" y="104" width="30" height="28" rx="4" fill="#1f6fb0"/>
      <circle cx="212" cy="118" r="3" fill="#ffd060"/>
      {/* roof detail */}
      <rect x="135" y="35" width="130" height="12" rx="6" fill="#1f6fb0"/>
      <rect x="155" y="26" width="90" height="14" rx="5" fill="#2b8fd6"/>
      {/* sign */}
      <rect x="158" y="76" width="84" height="18" rx="4" fill="#1f6fb0"/>
      <rect x="160" y="78" width="80" height="14" rx="3" fill="rgba(255,255,255,.15)"/>

      {/* left building */}
      <rect x="48" y="70" width="78" height="62" rx="6" fill="#7cc3f2"/>
      <rect x="52" y="74" width="70" height="58" rx="4" fill="#8ed0f8"/>
      {[0,1].map((row) => [0,1].map((col) => (
        <rect key={`l${row}${col}`} x={60 + col * 30} y={82 + row * 22} width="18" height="14" rx="3" fill="rgba(255,255,255,.65)"/>
      )))}
      <rect x="48" y="66" width="78" height="10" rx="4" fill="#5ab0e8"/>

      {/* right building */}
      <rect x="274" y="58" width="88" height="74" rx="6" fill="#5ab0e8"/>
      <rect x="278" y="62" width="80" height="70" rx="4" fill="#6cc0f0"/>
      {[0,1,2].map((row) => [0,1].map((col) => (
        <rect key={`r${row}${col}`} x={286 + col * 34} y={70 + row * 18} width="20" height="12" rx="3" fill="rgba(255,255,255,.6)"/>
      )))}
      <rect x="274" y="52" width="88" height="12" rx="4" fill="#3a98d8"/>

      {/* trees */}
      <circle cx="108" cy="120" r="16" fill="#3ab88a"/>
      <circle cx="97" cy="126" r="12" fill="#2da87a"/>
      <rect x="104" y="132" width="8" height="14" rx="3" fill="#8b5e2c"/>

      <circle cx="292" cy="118" r="18" fill="#3ab88a"/>
      <circle cx="306" cy="124" r="13" fill="#2da87a"/>
      <rect x="296" y="132" width="8" height="14" rx="3" fill="#8b5e2c"/>

      {/* map pin / location marker */}
      <path d="M 200 10 Q 200 -5 212 -5 Q 224 -5 224 10 Q 224 22 212 32 Q 200 22 200 10 Z" fill="#e03a3a" transform="translate(0 0)"/>
      <circle cx="212" cy="10" r="7" fill="white" transform="translate(0 0)"/>
      <circle cx="212" cy="10" r="3.5" fill="#e03a3a" transform="translate(0 0)"/>
    </svg>
  )
}
