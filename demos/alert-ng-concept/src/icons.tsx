// Line icons drawn for this site. Calm and simple: no graphic or violent imagery.
const P: Record<string, string> = {
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
  users: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M16 3.5a4 4 0 0 1 0 7.5M18 14a6 6 0 0 1 4 7',
  split: 'M4 12h6M14 6l6 0M14 18h6M10 12c2 0 2-6 4-6M10 12c2 0 2 6 4 6',
  eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  bell: 'M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 0 0 4 0',
  pin: 'M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  network: 'M12 7a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM5 22a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM19 22a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM12 7v5M12 12l-5.5 5.5M12 12l5.5 5.5',
  bag: 'M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2M12 12v3M12 18h.01',
  userx: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M17 8l4 4M21 8l-4 4',
  triangle: 'M12 3 2 20h20zM12 10v4M12 17h.01',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM12 9v4M12 16h.01',
  fingerprint: 'M7 11a5 5 0 0 1 10 0v2M12 11v4c0 2.5-1 4.5-2.5 6M4 15c.6-1 1-2.4 1-4a7 7 0 0 1 14 0c0 2 0 4-.5 6M9 20c1-1.5 1.5-3 1.5-5v-4a1.5 1.5 0 0 1 3 0v2',
  siren: 'M7 18v-6a5 5 0 0 1 10 0v6M5 21h14v-3H5zM12 3V1.5M4.5 6 3.5 5M19.5 6l1-1M2 11h1.5M20.5 11H22',
  check: 'M5 12.5 10 17 19 7',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  down: 'M12 5v14M6 13l6 6 6-6',
  plus: 'M12 5v14M5 12h14',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6 6 18',
  lock: 'M6 11h12v10H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3',
  mail: 'M3 6h18v12H3zM3 7l9 6 9-6',
}

export function Icon({name, className = 'h-5 w-5', strokeWidth = 1.7}: {name: string; className?: string; strokeWidth?: number}) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={P[name]} />
    </svg>
  )
}

/* ALERT NG mark: a red point with signal arcs. Placeholder until the client sends a logo. */
export function Mark({className = 'h-8 w-8'}: {className?: string}) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect x="25" y="25" width="14" height="14" fill="#ffd43b" />
      <path d="M20 20a17 17 0 0 0 0 24M44 20a17 17 0 0 1 0 24" stroke="currentColor" strokeWidth="4.5" fill="none" strokeLinecap="round" />
      <path d="M11 11a29 29 0 0 0 0 42M53 11a29 29 0 0 1 0 42" stroke="currentColor" strokeOpacity=".45" strokeWidth="4.5" fill="none" strokeLinecap="round" />
    </svg>
  )
}
