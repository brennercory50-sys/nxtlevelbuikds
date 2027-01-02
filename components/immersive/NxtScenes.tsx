'use client';

import { useState, useRef, type PointerEvent } from 'react';
import dynamic from 'next/dynamic';
import { useScrollDepth } from './useScrollDepth';
const RealtimeScene = dynamic(() => import('./RealtimeScene'), { ssr: false });
import Link from 'next/link';
import Image from 'next/image';
import styles from './immersive.module.css';

// A bounded vector wordmark is independent of fonts, 3D CSS and GPU support.
const wordmark = 'M22 100V20H43L79 66V20H101V100H80L44 54V100Z M116 20H141L158 43L176 20H201L171 60L203 100H177L158 76L140 100H114L145 60Z M211 20H294V40H263V100H242V40H211Z';
export function ChromeHero() {
  const stage = useRef<HTMLDivElement>(null);
  function move(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    stage.current?.style.setProperty('--rx', `${-y * 15}deg`);
    stage.current?.style.setProperty('--ry', `${x * 22}deg`);
  }
  function reset() {
    stage.current?.style.setProperty('--rx', '0deg');
    stage.current?.style.setProperty('--ry', '0deg');
  }
  return (
    <div className={styles.chromeStage} onPointerMove={move} onPointerLeave={reset} aria-hidden="true">
      <div className={styles.halo} />
      <div className={styles.stageGrid} />
      <div className={styles.lightBeam} />
      <div className={styles.platformRim} />
      <div className={styles.platformCore} />
      <RealtimeScene variant="chrome" />
      <div className={styles.orbit} />
      <div className={styles.orbitTwo} />
      <div className={styles.pedestal} />
      <div className={styles.logoScene} ref={stage}>
        <div className={styles.chromeWord}>
          <svg className={styles.vectorMark} viewBox="0 0 320 132" width="320" height="132" focusable="false">
            <defs>
              <linearGradient id="nxt-mobile-chrome" x1="0%" y1="0%" x2="18%" y2="100%">
                <stop stopColor="#ffffff"/><stop offset=".16" stopColor="#bac5d1"/><stop offset=".34" stopColor="#535d69"/><stop offset=".47" stopColor="#172432"/><stop offset=".49" stopColor="#f7fbff"/><stop offset=".65" stopColor="#c3ced8"/><stop offset=".83" stopColor="#718da9"/><stop offset="1" stopColor="#293744"/>
              </linearGradient>
              <linearGradient id="nxt-mobile-edge" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#8ad1ff"/><stop offset=".55" stopColor="#315d94"/><stop offset="1" stopColor="#142b4e"/></linearGradient>
            </defs>
            <g transform="translate(2 0)">
              {[12,9,6,3].map(z=><path key={z} d={wordmark} transform={`translate(${z} ${z})`} fill="url(#nxt-mobile-edge)" stroke="#173357" strokeWidth="1.2"/>)}
              <path d={wordmark} fill="url(#nxt-mobile-chrome)" stroke="#c9e8ff" strokeWidth="1.4"/>
            </g>
          </svg>
        </div>
        <div className={styles.logoCaption}>LEVEL BUILDS</div>
      </div>
      <div className={styles.stageIndex}><span>01</span><i/> <span>NXT SIGNATURE</span></div>
      <span className={styles.stageLabel}>DESIGN / INTELLIGENCE / GROWTH</span>
    </div>
  );
}

const modes = [
  { name: 'Capture leads', description: 'Capture inquiries and route them to the right person.', nodes: ['Website', 'Inquiry', 'CRM', 'Follow-up'] },
  { name: 'Automate workflows', description: 'Connect tools to reduce repeated data entry and manual tasks.', nodes: ['Trigger', 'Rules', 'AI', 'Action'] },
  { name: 'Connect systems', description: 'Bring approved business tools together in one streamlined workflow.', nodes: ['Forms', 'Calendar', 'Email', 'Dashboard'] },
];
const points = Array.from({ length: 32 }, (_, i) => {
  const phi = Math.acos(1 - 2 * (i + .5) / 32);
  const theta = i * Math.PI * (3 - Math.sqrt(5));
  return { x: 160 + 106 * Math.sin(phi) * Math.cos(theta), y: 160 + 106 * Math.cos(phi), z: Math.sin(phi) * Math.sin(theta) };
});
export function IntelligenceSphere() {
  const [active, setActive] = useState(0);
  const mode = modes[active];
  return (
    <section className={styles.aiSection} aria-labelledby="nxt-ai-heading">
      <div className={`container-site ${styles.aiGrid}`}>
        <div className={styles.sphereStage} aria-hidden="true">
          <RealtimeScene variant="network" />
          <svg viewBox="0 0 320 320" className={styles.sphere} fill="none">
            <defs><radialGradient id="nxt-sphere-glow"><stop stopColor="#1677ff" stopOpacity=".5"/><stop offset="1" stopColor="#071427" stopOpacity=".12"/></radialGradient></defs>
            <circle cx="160" cy="160" r="107" fill="url(#nxt-sphere-glow)" stroke="#4d9bff" strokeWidth="1"/>
            {[.3,.62,1].map(n => <ellipse key={n} cx="160" cy="160" rx={106*n} ry="106" stroke="#79c6ff" strokeOpacity=".4"/>)}
            {[.3,.62].map(n => <ellipse key={n} cx="160" cy="160" rx="106" ry={106*n} stroke="#79c6ff" strokeOpacity=".4"/>)}
            {points.map((p,i) => <line key={i} x1={p.x} y1={p.y} x2={points[(i+5)%points.length].x} y2={points[(i+5)%points.length].y} stroke="#419bff" strokeOpacity={p.z > 0 ? .55 : .14}/>)}
            {points.map((p,i) => <circle key={i} cx={p.x} cy={p.y} r={p.z > 0 ? 2.7 : 1.4} fill="#b9eaff" opacity={p.z > 0 ? 1 : .45}/>)}
          </svg>
          <div className={styles.sphereOrbit}/>
          <div className={styles.nodeGrid}>{mode.nodes.map(n => <span key={n}>{n}</span>)}</div>
        </div>
        <div>
          <p className={styles.kicker}>NXT INTELLIGENCE</p>
          <h2 id="nxt-ai-heading" className={styles.sceneHeading}>Make your systems <span>work together.</span></h2>
          <p className={styles.subtle}>Explore examples of workflows we can design for your business.</p>
          <div className={styles.modeButtons} aria-label="Workflow examples">
            {modes.map((m,i) => <button key={m.name} type="button" aria-pressed={active===i} onClick={()=>setActive(i)}>{m.name}</button>)}
          </div>
          <p className={styles.modeDetail} aria-live="polite">{mode.description}</p>
          <Link href="/services/ai-automation" className={styles.sceneLink}>Explore AI automation →</Link>
          <Link href="/coaster" prefetch={false} className={styles.sceneLink}>Find ideas for your business →</Link>
        </div>
      </div>
    </section>
  );
}

type ShowcaseProject = { slug:string; title:string; image?:string; industry:string; previewDevice?:'desktop'|'phone'; result?:string; desc?:string };
export function DeviceShowcase({ projects }: { projects:ShowcaseProject[] }) {
  const [active, setActive] = useState(0);
  const project = projects[active];
  const depth = useScrollDepth();
  if (!project) return null;
  return (
    <div className={styles.showroom}>
      <div ref={depth} className={styles.deviceStage} data-preview-device={project.previewDevice ?? 'desktop'}>
        <div className={styles.devicePlatform} aria-hidden="true"/>
        <div className={styles.deviceHalo} aria-hidden="true"/>
        <div className={styles.deviceFloor} aria-hidden="true"/>
        {project.previewDevice==='phone' ? (
          <div className={styles.featurePhone}>
            <div className={styles.phoneNotch} aria-hidden="true"/>
            <div className={styles.phoneScreen}>{project.image && <Image key={project.slug} src={project.image} alt={project.title+' archived mobile homepage'} fill sizes="240px" className={styles.screenImage}/>}</div>
          </div>
        ) : (
          <div className={styles.laptop}>
            <div className={styles.screen}>{project.image && <Image key={project.slug} src={project.image} alt={project.title+' archived desktop homepage'} fill sizes="(max-width: 700px) 80vw, 560px" className={styles.screenImage}/>}</div>
            <div className={styles.keyboard} aria-hidden="true"><div className={styles.keys}/><div className={styles.trackpad}/></div>
          </div>
        )}
        <div className={styles.previewLabel}>{project.previewDevice==='phone'?'MOBILE':'DESKTOP'} / PROJECT CAPTURE</div>
      </div>
      <div className={styles.showroomInfo}>
        <p className={styles.kicker}>PROJECT SHOWCASE</p>
        <h3 aria-live="polite">{project.title}</h3>
        <p className={styles.subtle}>{project.industry} · {project.result ?? 'Website project'}</p>
        <p className={styles.projectDescription}>{project.desc}</p>
        <p className={styles.previewNote}>Archived project screenshot in an illustrative device frame.</p>
        <div className={`${styles.modeButtons} ${styles.projectChoices}`} role="group" aria-label="Choose a project">
          {projects.map((p,i)=><button key={p.slug} type="button" aria-pressed={active===i} onClick={()=>setActive(i)}>{p.title}</button>)}
        </div>
        <Link href={`/work/${project.slug}`} className={styles.sceneLink}>View project →</Link>
      </div>
    </div>
  );
}
