import type { ReactNode } from 'react';
import { FaAws } from 'react-icons/fa6';
import { SiDjango, SiLinux, SiNginx, SiPostgresql } from 'react-icons/si';
import type { ProjectVisual } from '@/content/projects';

type Box = { x: number; y: number; w: number; h: number; lines: string[] };

function box(x: number, y: number, label: string): Box {
  const lines = label.split('|');
  return { x, y, lines, w: Math.max(70, Math.max(...lines.map(line => line.length)) * 10 + 24), h: lines.length * 21 + 20 };
}

function Node({ x, y, w, h, lines }: Box) {
  return <g data-diagram-node="">
    <rect className="node" x={x - w / 2} y={y - h / 2} width={w} height={h} rx="8" />
    <text className="visual-label" x={x} y={y - (lines.length - 1) * 10.5} textAnchor="middle" dominantBaseline="middle">
      {lines.map((line, index) => <tspan key={line} x={x} dy={index ? 21 : 0}>{line}</tspan>)}
    </text>
  </g>;
}

function Arrow({ from, to }: { from: Box; to: Box }) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const boundary = (n: Box) => Math.min(n.w / (2 * Math.abs(dx)), n.h / (2 * Math.abs(dy)));
  const start = boundary(from);
  const end = 1 - boundary(to);
  const length = Math.hypot(dx, dy);
  const a = start + 4 / length;
  const b = end - 5 / length;
  if (b <= a) return null;
  const x = from.x + dx * b;
  const y = from.y + dy * b;
  return <g className="connector"><path className="signal" d={`M${from.x + dx * a} ${from.y + dy * a}L${x} ${y}`} /><path d="M-7 -4L0 0l-7 4" transform={`translate(${x} ${y}) rotate(${Math.atan2(dy, dx) * 180 / Math.PI})`} /></g>;
}

function IconAt({ x, y, children }: { x: number; y: number; children: ReactNode }) {
  return <g className="visual-icon" aria-hidden="true" transform={`translate(${x} ${y})`}>{children}</g>;
}

function Caption({ x, y, children }: { x: number; y: number; children: ReactNode }) {
  return <text x={x} y={y} className="visual-label" textAnchor="middle">{children}</text>;
}

const scenes: Record<ProjectVisual, { alt: string; caption: string; art: () => ReactNode }> = {
  lms: {
    alt: 'AWS and Linux EC2 host running Nginx, Gunicorn and Django, with S3 and PostgreSQL',
    caption: 'Documented components · conceptual topology',
    art: () => {
      const app = box(230, 88, 'Nginx|Gunicorn|Django');
      const s3 = box(389, 52, 'S3');
      const db = box(389, 132, 'PostgreSQL');
      return <>
        <rect className="visual-panel" x="28" y="26" width="282" height="132" rx="13"/>
        <IconAt x={45} y={57}><FaAws aria-hidden="true" size={29}/></IconAt>
        <IconAt x={92} y={57}><SiLinux aria-hidden="true" size={24}/></IconAt>
        <Caption x={96} y={118}>Linux EC2</Caption>
        <Arrow from={app} to={s3}/><Arrow from={app} to={db}/>
        <Node {...app}/><Node {...s3}/><Node {...db}/>
        <IconAt x={212} y={138}><SiNginx aria-hidden="true" size={14}/></IconAt><IconAt x={235} y={138}><SiDjango aria-hidden="true" size={14}/></IconAt>
        <IconAt x={382} y={159}><SiPostgresql aria-hidden="true" size={15}/></IconAt>
      </>;
    },
  },
  board: {
    alt: 'Illustrative CareerOS Kanban board with Applied, Interview and Offer columns',
    caption: 'Conceptual product preview · sample workflow',
    art: () => <>
      <rect className="visual-panel" x="42" y="18" width="376" height="150" rx="12"/>
      <path className="connector" d="M42 48h376M130 48v120"/>
      <g className="junction"><circle cx="57" cy="33" r="2.5"/><circle cx="67" cy="33" r="2.5"/><circle cx="77" cy="33" r="2.5"/></g>
      <Caption x={85} y={72}>CareerOS</Caption>
      <path className="connector" d="M60 91h53m-53 13h35m-35 13h44"/>
      {['Applied','Interview','Offer'].map((label,i)=><g key={label}>
        <Caption x={178+i*94} y={73}>{label}</Caption>
        {[0,1].slice(0,i===2?1:2).map(row=><g key={row} transform={`translate(${139+i*94} ${86+row*32})`}>
          <rect className="visual-accent" width="78" height="23" rx="4"/><path className="connector" d="M9 9h47m-47 6h26"/>
        </g>)}
      </g>)}
    </>,
  },
  campus: {
    alt: 'Campus assistant interface connected to Flask, Gemini, PostgreSQL and campus monitoring',
    caption: 'Conceptual system architecture',
    art: () => {
      const api=box(257,92,'Flask');
      const ai=box(380,47,'Gemini');const db=box(375,136,'PostgreSQL');
      return <><rect className="visual-panel" x="21" y="28" width="163" height="132" rx="11"/>
        <Caption x={103} y={56}>Campus UI</Caption>
        <path className="connector" d="M40 72h122"/>
        <rect className="visual-accent" x="40" y="86" width="97" height="15" rx="4"/><rect className="visual-accent" x="69" y="109" width="93" height="15" rx="4"/>
        <Caption x={104} y={146}>Monitoring</Caption>
        <Arrow from={{x:102,y:92,w:164,h:130,lines:[]}} to={api}/><Arrow from={api} to={ai}/><Arrow from={api} to={db}/>
        <Node {...api}/><Node {...ai}/><Node {...db}/>
      </>;
    },
  },
  firewall: {
    alt: 'A Flask rule-management panel with a shield representing Linux UFW',
    caption: 'Conceptual security workflow',
    art: () => <>
      <rect className="visual-panel" x="34" y="27" width="214" height="133" rx="11"/>
      <Caption x={141} y={56}>Firewall rules</Caption>
      {[75,100,125].map((y,i)=><g key={y}><rect className="visual-accent" x="55" y={y} width="170" height="16" rx="4"/><path className="connector" d={`M75 ${y+8}h${54+i*15}`}/><circle className="junction" cx="66" cy={y+8} r="2.5"/></g>)}
      <path className="connector signal" d="M254 94h42m-6-5 6 5-6 5"/>
      <path className="visual-accent" d="M360 37q24 13 48 13v39q0 36-48 62-48-26-48-62V50q24 0 48-13Z"/>
      <path className="connector" d="m346 88 10 10 19-23"/>
      <Caption x={360} y={127}>Linux UFW</Caption>
    </>,
  },
  routing: {
    alt: 'Illustrative vehicle routes feeding a regression model and route outcome prediction',
    caption: 'Conceptual research diagram · no measured results',
    art: () => {
      const model=box(291,68,'Regression');
      const result=box(348,136,'Outcome|prediction');
      return <><rect className="visual-panel" x="25" y="21" width="180" height="143" rx="11"/>
        <path className="connector" opacity=".45" d="M45 59h140m-140 28h140m-140 28h140M60 41v105m39-105v105m38-105v105m39-105v105"/>
        <path className="visual-route" d="M52 124 82 54 129 72 170 46M52 124l54 16 37-37 31 25"/>
        <g className="junction">{[[52,124],[82,54],[129,72],[170,46],[106,140],[143,103],[174,128]].map(([x,y])=><circle key={x} cx={x} cy={y} r="4"/>)}</g>
        <Arrow from={{x:115,y:68,w:180,h:70,lines:[]}} to={model}/><Arrow from={model} to={result}/>
        <Node {...model}/><Node {...result}/></>;
    },
  },
  network: {
    alt: 'Conceptual research network showing a controller, drone and Wireshark traffic inspection',
    caption: 'Conceptual network inspection',
    art: () => <>
      <path className="connector signal" d="M125 64h189M228 64v47"/>
      <IconAt x={53} y={35}><rect className="visual-accent" width="66" height="44" rx="8"/><path d="M15 21h21m-11-10v21m23-15h4m-4 12h4"/></IconAt>
      <Caption x={86} y={101}>Controller</Caption>
      <IconAt x={329} y={44}><path d="M0 0h22m28 0h22M0 36h22m28 0h22M12 4l19 10m29-10L41 14M12 32l19-10m29 10L41 22"/><rect className="visual-accent" x="27" y="10" width="18" height="16" rx="4"/></IconAt>
      <Caption x={365} y={101}>Drone</Caption>
      <rect className="visual-panel" x="155" y="116" width="147" height="51" rx="8"/>
      <path className="connector" d="M174 135h11l7-7 8 12 8-9 7 4h68"/>
      <Caption x={228} y={161}>Wireshark</Caption>
    </>,
  },
  planetary: {
    alt: 'Conceptual asteroid data feeding a TensorFlow prediction model and Flask interface',
    caption: 'Conceptual scientific workflow',
    art: () => {
      const model=box(290,56,'TensorFlow|model');
      const ui=box(354,137,'Flask|interface');
      return <>
        <ellipse className="visual-orbit" cx="104" cy="83" rx="74" ry="23" transform="rotate(-27 104 83)"/>
        <path className="visual-accent" d="m88 58 27-7 24 20-9 27-31 10-22-21Z"/>
        <path className="connector" d="m88 58 13 19 29 21m-29-21 14-26m-14 26-24 10"/>
        <Caption x={104} y={145}>Asteroid data</Caption>
        <Arrow from={{x:112,y:62,w:135,h:50,lines:[]}} to={model}/><Arrow from={model} to={ui}/>
        <Node {...model}/><Node {...ui}/>
      </>;
    },
  },
  talent: {
    alt: 'Conceptual TalentIQ dashboard showing résumé processing and candidate analysis without personal records',
    caption: 'Conceptual product preview · no candidate records',
    art: () => <>
      <rect className="visual-panel" x="28" y="20" width="404" height="147" rx="11"/>
      <path className="connector" d="M28 51h404M168 51v116"/>
      <Caption x={230} y={42}>TalentIQ</Caption>
      <path className="visual-accent" d="M67 69h48l18 18v56H67Z"/>
      <path className="connector" d="M115 69v18h18m-53 12h38m-38 11h38m-38 11h27"/>
      <Caption x={100} y={159}>Résumé</Caption>
      <Caption x={300} y={75}>Flask processing</Caption>
      <Caption x={300} y={100}>Candidate analysis</Caption>
      {[113,129,145].map(y=><g key={y}><rect className="visual-accent" x="194" y={y} width="209" height="10" rx="4"/><path className="connector" d={`M207 ${y+5}h49m22 0h74`}/></g>)}
    </>,
  },
  leaf: {
    alt: 'Leaf image passed to a TensorFlow CNN, with a predicted class shown in a Flask interface',
    caption: 'Conceptual inference workflow',
    art: () => {
      const model=box(218,91,'TensorFlow|CNN');const prediction=box(370,91,'Predicted|class');
      return <>
        <rect className="visual-panel" x="21" y="38" width="113" height="108" rx="11"/>
        <path className="visual-leaf" d="M52 106q-10-38 60-45-1 65-55 57l-16 13m14-13 41-38m-23 20 1-18"/>
        <Caption x={78} y={164}>Leaf image</Caption>
        <Arrow from={{x:77,y:91,w:114,h:108,lines:[]}} to={model}/><Arrow from={model} to={prediction}/>
        <Node {...model}/><Node {...prediction}/>
      </>;
    },
  },
  learning: {
    alt: 'Conceptual Edu-Morph learning screen with an adaptive logic loop returning a learning view',
    caption: 'Conceptual adaptive learning interface',
    art: () => <>
      <rect className="visual-panel" x="26" y="30" width="240" height="132" rx="11"/>
      <Caption x={146} y={59}>Edu-Morph</Caption>
      <path className="connector" d="M26 72h240M57 94h125m-125 13h93m-93 13h106"/>
      <rect className="visual-accent" x="57" y="132" width="72" height="16" rx="4"/>
      <path className="connector signal" d="M273 82h53m0 49h-52m6-5-7 5 7 5"/>
      <path className="visual-accent" d="M376 52 425 76v48l-49 24-49-24V76Z"/>
      <Caption x={376} y={98}>Adaptive</Caption><Caption x={376} y={120}>logic</Caption>
    </>,
  },
  home: {
    alt: 'Conceptual smart home with a connected device, home network and home workflow',
    caption: 'Conceptual IoT layout · hardware model unspecified',
    art: () => <>
      <path className="visual-panel" d="M164 80 230 30l66 50v79H164Z"/>
      <path className="connector" d="M143 90 230 22l87 68M209 159v-36h42v36"/>
      <path className="visual-route" d="M203 90q27-24 54 0m-44 10q17-15 34 0m-25 10q8-7 16 0"/>
      <Caption x={230} y={181}>Home network</Caption>
      <rect className="visual-accent" x="32" y="66" width="95" height="56" rx="10"/>
      <path className="connector signal" d="M133 94h24m145 0h27"/>
      <path className="connector" d="M53 93h53m-53 10h32"/>
      <Caption x={80} y={146}>Connected</Caption><Caption x={80} y={166}>device</Caption>
      <rect className="visual-accent" x="336" y="66" width="90" height="56" rx="10"/><path className="connector" d="m359 93 9 9 16-17m7 8h18"/>
      <Caption x={380} y={146}>Home</Caption><Caption x={380} y={166}>workflow</Caption>
    </>,
  },
  matrix: {
    alt: 'An example sparse matrix mapped to Java linked-list entries without IPL results or statistics',
    caption: 'Conceptual data structure · illustrative cells',
    art: () => <>
      {[0,1,2,3,4].flatMap(row=>[0,1,2,3,4].map(col=><rect key={row*5+col} className={(row+col*3)%7===0?'visual-accent':'visual-panel'} x={35+col*23} y={33+row*23} width="20" height="20" rx="2"/>))}
      <Caption x={91} y={170}>Sparse matrix</Caption>
      <path className="connector signal" d="M158 90h44m-7-5 7 5-7 5"/>
      {[211,285,359].map((x,i)=><g key={x}><rect className="visual-accent" x={x} y="65" width="58" height="50" rx="6"/><path className="connector" d={`M${x+39} 65v50m-30-25h20`}/>{i<2&&<path className="connector" d={`M${x+58} 90h14m-5-4 5 4-5 4`}/>}</g>)}
      <Caption x={313} y={147}>Java linked list</Caption>
    </>,
  },
};

export function ArchitectureDiagram({ kind }: { kind: ProjectVisual }) {
  const scene = scenes[kind];
  return <figure className="diagram" data-visual={kind}>
    <svg viewBox="0 0 460 190" role="img" aria-label={scene.alt}>{scene.art()}</svg>
    <figcaption>{scene.caption}</figcaption>
  </figure>;
}
