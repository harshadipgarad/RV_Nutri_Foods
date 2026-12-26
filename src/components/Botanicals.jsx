import React from 'react';

// Decorative line art: turmeric leaves and an abstract molecular lattice.
export const LeafArt = ({ className }) => (
  <svg className={className} viewBox="0 0 200 320" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" aria-hidden="true">
    <path d="M100 318C98 250 100 200 108 150" />
    <path d="M108 150C60 128 52 62 118 4c46 62 36 122-10 146Z" />
    <path d="M108 150c2-48 4-96 10-146M109 120c-14-10-25-24-31-40M111 92c-11-9-19-20-24-32M113 66c-7-6-12-13-16-22M110 122c13-12 21-26 25-42M112 93c10-9 17-21 20-34M114 66c6-6 11-14 14-23" />
    <path d="M101 235C56 232 22 202 12 144c52 6 86 36 89 91ZM101 235C82 205 54 176 30 162" />
    <path d="M100 262c38-6 66-34 78-86-46 8-74 36-78 86ZM100 262c16-30 36-52 60-68" />
  </svg>
);

const hex = (x, y, r = 26) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i - Math.PI / 2;
    return [x + r * Math.cos(a), y + r * Math.sin(a)];
  });

const cells = [[60, 60], [105, 60], [82, 99], [150, 138], [195, 138], [172, 177]];

export const MoleculeArt = ({ className }) => (
  <svg className={className} viewBox="0 0 260 240" fill="none" stroke="currentColor" strokeWidth="1.1" aria-hidden="true">
    {cells.map(([x, y]) => (
      <g key={`${x}-${y}`}>
        <polygon points={hex(x, y).map((p) => p.join(',')).join(' ')} />
        <circle cx={hex(x, y)[0][0]} cy={hex(x, y)[0][1]} r="3.5" fill="currentColor" />
      </g>
    ))}
    <path d="M105 86l22 26M195 112l28-22M60 34L40 14M172 203v24" />
    {[[127, 112], [223, 90], [40, 14], [172, 227]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="5" />)}
  </svg>
);
