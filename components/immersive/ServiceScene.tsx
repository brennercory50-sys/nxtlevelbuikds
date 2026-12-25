'use client';

import { useState } from 'react';
import styles from './immersive.module.css';

const details = {
  web: { index:'01', name:'Digital experience', stages:['Design','Build','Launch'] },
  ai: { index:'02', name:'Connected workflows', stages:['Capture','Process','Respond'] },
  seo: { index:'03', name:'Local discoverability', stages:['Audit','Discover','Measure'] },
  ads: { index:'04', name:'Campaign architecture', stages:['Search','Track','Optimize'] },
} as const;

const explanations = {
  web: ['Plan the page structure, visual identity and customer journey.', 'Create responsive pages, accessible controls and tested contact forms.', 'Check devices, performance and the agreed launch checklist.'],
  ai: ['Receive a sample website inquiry or an approved business trigger.', 'Validate the information and apply workflow rules before routing it.', 'Prepare the appropriate CRM update or follow-up for the business.'],
  seo: ['Review site structure, local search presence and technical issues.', 'Match relevant service pages to customer search intent.', 'Track search visibility and qualified inquiries using actual reporting data.'],
  ads: ['Identify relevant customer searches and exclusions.', 'Connect the search intent to a focused landing page and conversion tracking.', 'Review verified conversion data before adjusting campaigns.'],
} as const;

export default function ServiceScene({variant}:{variant:keyof typeof details}){
  const detail=details[variant];
  const [step,setStep]=useState(0);
  return <figure className={styles.serviceStage} data-service-scene={variant} aria-label={detail.name+' — illustrative concept, not live results'}>
    <div className={styles.serviceFloor} aria-hidden="true"/>
    <div className={styles.instrumentPanel} data-demo-step={step}>
      <div className={styles.instrumentHeader}><span>NXT / {detail.index}</span><span>DESIGN CONCEPT</span></div>
      <svg viewBox="0 0 320 168" className={styles.instrumentArt} fill="none" focusable="false" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
        {variant==='web' && <>
          <rect x="17" y="12" width="240" height="133" rx="10" fill="#0b1423" stroke="#89b9e9" strokeWidth="2"/>
          <path d="M17 34h240" stroke="#5277a3"/><circle cx="30" cy="23" r="3" fill="#89b9e9"/><circle cx="41" cy="23" r="3" fill="#557ba6"/>
          <rect x="28" y="46" width="218" height="46" rx="4" fill="#193a60"/>
          <rect x="38" y="56" width="82" height="7" rx="3" fill="#e0edfa"/><rect x="38" y="70" width="61" height="4" rx="2" fill="#799cbd"/>
          <path d="m165 83 20-20 14 13 13-19 25 26" stroke="#9bd2ff" strokeWidth="2"/>
          {[28,101,174].map(x=><rect key={x} x={x} y="103" width="64" height="30" rx="4" fill="#25425f" stroke="#577ba0"/>)}
          <rect x="220" y="62" width="81" height="101" rx="11" fill="#0b1423" stroke="#d2eaff" strokeWidth="2"/>
          <rect x="228" y="76" width="65" height="30" rx="4" fill="#2e5c86"/><rect x="228" y="113" width="65" height="6" rx="2" fill="#9bbad8"/><rect x="228" y="126" width="65" height="19" rx="4" fill="#25425f"/>
        </>}
        {variant==='ai' && <>
          <g stroke="#65a8eb" strokeWidth="1.5"><path d="M77 36H112Q124 36 124 48V84H145M77 132H112Q124 132 124 120V84M197 84H217Q229 84 229 72V36H247M217 84Q229 84 229 96V132H247"/><circle cx="172" cy="84" r="53" strokeDasharray="3 6" opacity=".6"/></g>
          {[[9,12,'Inquiry'],[9,108,'Website'],[242,12,'CRM'],[242,108,'Reply']].map(([x,y,label])=><g key={String(label)}><rect x={Number(x)} y={Number(y)} width="68" height="48" rx="8" fill="#18324c" stroke="#6796c5"/><circle cx={Number(x)+34} cy={Number(y)+13} r="4" fill="#9fd8ff"/><text x={Number(x)+34} y={Number(y)+33} fill="#d5e6f7" textAnchor="middle" fontSize="10">{label}</text></g>)}
          <rect x="142" y="54" width="60" height="60" rx="13" fill="#254e79" stroke="#c2e4ff" strokeWidth="2"/>
          <path d="m172 66 5 12 12 6-12 5-5 13-5-13-12-5 12-6Z" fill="#dbf2ff"/><circle cx="172" cy="84" r="42" stroke="#88c7ff" strokeOpacity=".4"/>
        </>}
        {variant==='seo' && <>
          <rect x="9" y="8" width="302" height="152" rx="12" fill="#0c1b2c" stroke="#4f7ea7"/>
          <g stroke="#355673" strokeWidth="8"><path d="m25 9 38 151M123 9l-22 151M221 9l20 151M9 46l302 27M9 115l302-15"/></g>
          <g stroke="#9fc8e6" strokeWidth="1" opacity=".6"><path d="m25 9 38 151M123 9l-22 151M221 9l20 151M9 46l302 27M9 115l302-15"/></g>
          <circle cx="174" cy="80" r="54" fill="#3389e6" fillOpacity=".12" stroke="#68b7ff" strokeDasharray="4 5"/><circle cx="174" cy="80" r="34" stroke="#80cfff" opacity=".7"/>
          {[[75,54],[242,113],[122,124]].map(([x,y])=><circle key={x} cx={x} cy={y} r="6" fill="#9dcdf4"/>)}
          <path d="M174 102s-19-24-19-35a19 19 0 0 1 38 0c0 11-19 35-19 35Z" fill="#3d99ff" stroke="#bce4ff" strokeWidth="1.5"/><circle cx="174" cy="67" r="6" fill="#ecf8ff"/>
          <rect x="20" y="17" width="128" height="22" rx="5" fill="#142c43" stroke="#698eb1"/><text x="30" y="31" fontSize="10" fill="#d0e5f7">LOCAL SEARCH MAP</text>
        </>}
        {variant==='ads' && <>
          <rect x="12" y="14" width="296" height="140" rx="10" fill="#0a1727" stroke="#547da6"/>
          <path d="M31 46h258M31 83h258M31 120h258" stroke="#28435c" strokeDasharray="3 4"/>
          <path d="M33 39h254l-46 35H79Z" fill="#1a426e" stroke="#82b7e5"/><path d="M79 82h162l-34 29h-94Z" fill="#285f94" stroke="#9ccdf6"/><path d="M113 119h94l-28 25h-38Z" fill="#377fbd" stroke="#c0e7ff"/>
          <text x="160" y="59" textAnchor="middle" fill="#d7eaff" fontSize="11">SEARCH INTENT</text><text x="160" y="100" textAnchor="middle" fill="#e2f0ff" fontSize="10">LANDING PAGE</text><text x="160" y="135" textAnchor="middle" fill="#fff" fontSize="10">LEAD</text>
        </>}
      </svg>
      <div className={styles.instrumentFooter} role="group" aria-label={detail.name+" stages"}>{detail.stages.map((s,i)=><button key={s} type="button" aria-pressed={step===i} onClick={()=>setStep(i)}><b>0{i+1}</b> {s}</button>)}</div>
      <div className={styles.demoDetail} aria-live="polite"><strong>{detail.stages[step]}</strong><p>{explanations[variant][step]}</p></div>
    </div>
    <figcaption className={styles.instrumentCaption}>{detail.name} <span> / concept visualization</span></figcaption>
  </figure>;
}
