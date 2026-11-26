import type { ProjectVisual } from '@/content/projects';

export function ArchitectureDiagram({ kind }: { kind: ProjectVisual }) {
  return (
    <figure className="diagram">
      {Array.isArray(kind) ? (
        <svg viewBox="0 0 480 166" role="img" aria-label={'Conceptual flow from ' + kind.join(' through ')}>
          <path className="connector signal" d="M149 83h32m119 0h31" />
          <path className="connector" d="m174 78 6 5-6 5m150-10 6 5-6 5" />
          <g className="node">{[15, 181, 331].map((x, i) => <rect key={x} x={x} y="57" width={i === 1 ? 119 : 134} height="52" rx="8" />)}</g>
          <g className="diagram-text diagram-small" textAnchor="middle">{kind.map((label, i) => <text key={label} x={[82, 240, 398][i]} y="88">{label}</text>)}</g>
        </svg>
      ) : kind === 'lms' ? (
        <svg viewBox="0 0 480 166" role="img" aria-label="Conceptual LMS request flow from DNS to an EC2 application, with connections to S3 and PostgreSQL">
          <path className="connector signal" d="M117 83h45m156 0h35V46h19m-19 37v37h19" />
          <circle cx="353" cy="83" r="3" className="junction" />
          <g className="node"><rect x="31" y="62" width="86" height="42" rx="7" /><rect x="162" y="52" width="156" height="62" rx="7" /><rect x="372" y="25" width="83" height="42" rx="7" /><rect x="372" y="99" width="83" height="42" rx="7" /></g>
          <g className="diagram-text" textAnchor="middle"><text x="74" y="88">DNS</text><text x="240" y="79">EC2</text><text x="240" y="98" className="diagram-small">Django · Nginx</text><text x="414" y="51">S3</text><text x="414" y="125">Postgres</text></g>
        </svg>
      ) : kind === 'network' ? (
        <svg viewBox="0 0 480 166" role="img" aria-label="Conceptual research network showing a controller and a test device with an observation path to Wireshark">
          <path className="connector signal" d="M140 55h200m-100 0v52" />
          <circle cx="240" cy="55" r="3" className="junction" />
          <g className="node"><rect x="26" y="34" width="114" height="42" rx="7"/><rect x="340" y="34" width="114" height="42" rx="7"/><rect x="164" y="107" width="152" height="37" rx="7"/></g>
          <g className="diagram-text" textAnchor="middle"><text x="83" y="60">Controller</text><text x="397" y="60">Test device</text><text x="240" y="130">Packet analysis</text></g>
        </svg>
      ) : (
        <svg viewBox="0 0 480 166" role="img" aria-label="Illustrative CareerOS application board with Applied, Interview and Offer columns">
          <rect x="44" y="15" width="392" height="136" rx="8" className="node" />
          <path className="connector" d="M44 39h392M125 39v112" />
          <g className="junction"><circle cx="58" cy="27" r="2" /><circle cx="67" cy="27" r="2" /><circle cx="76" cy="27" r="2" /></g>
          <g className="diagram-text diagram-small"><text x="55" y="58">CareerOS</text><text x="146" y="61">Applied</text><text x="246" y="61">Interview</text><text x="351" y="61">Offer</text></g>
          <g className="board-card"><rect x="55" y="67" width="57" height="13" rx="3" /><rect x="145" y="72" width="83" height="23" rx="4" /><rect x="145" y="103" width="83" height="23" rx="4" /><rect x="245" y="72" width="83" height="23" rx="4" /><rect x="245" y="103" width="83" height="23" rx="4" /><rect x="345" y="72" width="72" height="23" rx="4" /></g>
          <path className="connector" d="M155 81h38m-38 6h24m-24 25h48m-48 6h19m81-37h48m-48 6h30m-30 25h36m-36 6h28m73-37h42m-42 6h20M58 91h35m-35 10h25" />
        </svg>
      )}
      <figcaption>{kind === 'board' ? 'Conceptual interface' : 'Conceptual architecture'}</figcaption>
    </figure>
  );
}
