'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './experience.module.css';

const capabilities = [
  { title: 'Digital experiences', label: '01 / WEB', detail: 'Custom websites built around clear messaging, usability and customer action.', href: '/services/web-design', accent: '#86c6ff' },
  { title: 'Intelligent automation', label: '02 / AI', detail: 'Connect business workflows, qualify inquiries and reduce repetitive work.', href: '/services/ai-automation', accent: '#a6f1d4' },
  { title: 'Growth systems', label: '03 / GROWTH', detail: 'Combine search visibility, advertising and conversion-focused landing pages.', href: '/services/seo', accent: '#c8b4ff' },
];

export default function ExperienceLab() {
  const [active, setActive] = useState(0);
  const item = capabilities[active];
  return (
    <main className={styles.lab}>
      <div className={styles.shell}>
        <p className={styles.eyebrow}>NXT LEVEL BUILDS / EXPERIENCE LAB / CONCEPT 01</p>
        <div className={styles.grid}>
          <section aria-labelledby="lab-heading">
            <h1 id="lab-heading" className={styles.heading}>Build beyond<br /><span>the expected.</span></h1>
            <p className={styles.intro}>Digital experiences, intelligent systems and growth infrastructure for ambitious businesses.</p>
            <div className={styles.options} aria-label="Explore capabilities">
              {capabilities.map((cap, index) => (
                <button key={cap.label} type="button" aria-pressed={active === index} onClick={() => setActive(index)} className={styles.option}>
                  <span>{cap.label}</span>{cap.title}
                </button>
              ))}
            </div>
            <div className={styles.detail} aria-live="polite">
              <p>{item.detail}</p>
              <Link href={item.href}>Explore service <span aria-hidden="true">↗</span></Link>
            </div>
            <Link href="/contact" className={styles.cta}>Start your project <span aria-hidden="true">↗</span></Link>
          </section>
          <div className={styles.stage} aria-hidden="true">
            <div className={styles.orbit} />
            <div className={styles.stack}>
              {capabilities.map((cap, index) => (
                <div key={cap.label} className={styles.plane} data-active={active === index} style={{ borderColor: cap.accent }}>
                  <span style={{ color: cap.accent }}>{cap.label}</span>
                  <strong>{cap.title}</strong>
                  <div className={styles.lines}><i /><i /><i /></div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <p className={styles.note}>Interactive concept preview · CSS 3D · not the production homepage.</p>
      </div>
    </main>
  );
}
