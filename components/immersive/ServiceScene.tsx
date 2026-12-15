import type { CSSProperties } from 'react';
import styles from './immersive.module.css';

const scenes = {
  web: [['01 / DESIGN','Responsive interfaces','◇'],['02 / BUILD','Application architecture','▤'],['03 / LAUNCH','Conversion experience','↗']],
  ai: [['01 / INPUT','Capture & qualify','↓'],['02 / LOGIC','Intelligent workflows','✳'],['03 / OUTPUT','Connected systems','→']],
  seo: [['01 / AUDIT','Technical foundation','⌕'],['02 / DISCOVER','Local search presence','◎'],['03 / MEASURE','Organic visibility','↗']],
  ads: [['01 / STRATEGY','Campaign structure','◎'],['02 / TRACK','Conversion events','▥'],['03 / OPTIMIZE','Budget and reporting','↗']],
} as const;
export default function ServiceScene({variant}:{variant:keyof typeof scenes}){
  return <div className={styles.serviceScene} aria-hidden="true">
    <div className={styles.scenePlanes}>{scenes[variant].map(([label,title,icon],i)=>
      <div key={label} className={styles.scenePlane} style={{'--layer-depth':`${(2-i)*20}px`} as CSSProperties}>
        <i>{icon}</i><div><small>{label}</small>{title}</div>
      </div>
    )}</div>
  </div>;
}
