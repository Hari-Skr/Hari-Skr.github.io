// All coordinates stay centered on the graph's original connection points.
const outlines = {
  profile: 'M-212 -254 H212 Q242 -254 257 -228 L372 -26 Q386 0 372 26 L257 228 Q242 254 212 254 H-212 Q-242 254 -257 228 L-372 26 Q-386 0 -372 -26 L-257 -228 Q-242 -254 -212 -254Z',
  learning: 'M-36 -80 H36 Q80 -80 80 -36 V36 Q80 80 36 80 H-36 Q-80 80 -80 36 V-36 Q-80 -80 -36 -80Z',
  creative: 'M-20 -78 Q0 -98 20 -78 L78 -20 Q98 0 78 20 L20 78 Q0 98 -20 78 L-78 20 Q-98 0 -78 -20Z',
  career: 'M-31 -94 H31 Q42 -94 50 -86 L86 -50 Q94 -42 94 -31 V31 Q94 42 86 50 L50 86 Q42 94 31 94 H-31 Q-42 94 -50 86 L-86 50 Q-94 42 -94 31 V-31 Q-94 -42 -86 -50 L-50 -86 Q-42 -94 -31 -94Z',
  quests: 'M-14 -88 Q0 -96 14 -88 L70 -56 Q84 -48 84 -32 V32 Q84 48 70 56 L14 88 Q0 96 -14 88 L-70 56 Q-84 48 -84 32 V-32 Q-84 -48 -70 -56Z',
}

export default function AtlasNodeShape({kind}) {
  const profile = kind === 'profile'
  const path = outlines[kind]
  return <svg className="node-frame" aria-hidden="true"
    viewBox={profile ? '-380 -270 760 540' : '-90 -90 180 180'}>
    {profile && <defs>
      <linearGradient id="profile-surface" x2="0" y2="1">
        <stop stopColor="var(--profile-top)"/>
        <stop offset="1" stopColor="var(--panel)"/>
      </linearGradient>
    </defs>}
    <path className="node-buffer" d={path}/>
    <path className="node-face" d={path} fill={profile?'url(#profile-surface)':'var(--node-surface)'}/>
    {profile && <g fill="var(--mint)">
      <circle cx="-379" cy="0" r="7"/><circle cx="379" cy="0" r="7"/>
      <circle cy="254" r="7"/>
    </g>}
  </svg>
}
