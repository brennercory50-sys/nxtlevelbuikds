import Link from 'next/link';
import Image from 'next/image';
import { getProject } from '@/app/work/projects';
import styles from './immersive/immersive.module.css';

// Real project captures beside the headline. Desktop only: on phones the first
// screen stays headline, quote, call and founder; the work section follows.
export default function HeroWork() {
  const screening = getProject('next-level-screening');
  const detailing = getProject('next-level-detailing');
  if (!screening?.image || !detailing?.image) return null;
  return (
    <figure className={styles.heroWork}>
      <div className="relative aspect-[6/5] [perspective:1100px]">
        <div className="absolute left-0 top-[8%] w-[85%] overflow-hidden rounded-xl border border-[#8998ac] bg-[#151b25] p-1.5 shadow-[0_24px_55px_rgba(0,0,0,0.65)] [transform:rotateY(-9deg)_rotateX(5deg)]">
          <div className="px-2 py-2 text-[10px] tracking-[0.14em] text-slate-300">{screening.title.toUpperCase()}</div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-md bg-[#10151d]">
            <Image fill src={screening.image} alt={`${screening.title} website homepage`} sizes="(max-width: 900px) 1px, 560px" className="object-cover object-top" />
          </div>
        </div>
        <div className="absolute bottom-[2%] right-0 w-[30%] overflow-hidden rounded-[1.2rem] border-2 border-[#aab5c4] bg-[#11161f] p-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.85)] [transform:rotateY(-11deg)_rotateX(4deg)]">
          <div className="relative aspect-[9/16] overflow-hidden rounded-[0.85rem] bg-black">
            <Image fill src={detailing.image} alt={`${detailing.title} website homepage`} sizes="(max-width: 900px) 1px, 200px" className="object-cover object-top" />
          </div>
        </div>
      </div>
      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/20 pt-2 text-xs font-semibold text-slate-200">
        <span>Real sites I built</span>
        <Link href="/work" className="inline-flex min-h-[44px] items-center text-[#a7caff] hover:underline">See the work →</Link>
      </figcaption>
    </figure>
  );
}
