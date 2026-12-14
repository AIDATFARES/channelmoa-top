import Image from 'next/image';
import { posterRows } from '@/data/content';

/**
 * Two rows of small posters drifting sideways in an endless loop (row one to
 * the left, row two to the right). Each row is rendered twice so the loop is
 * seamless and the copy is hidden from assistive tech. Hover pauses the band;
 * prefers-reduced-motion makes each row a plain scrollable strip (see cm.css).
 */
export default function PosterStrip() {
  return (
    <div className="pstrip" role="region" aria-label="A sample of the movies and series in the VOD library">
      {posterRows.map((row, r) => (
        <div key={r} className={`pstrip__row pstrip__row--${r % 2 ? 'right' : 'left'}`}>
          <ul className="pstrip__track">
            {[0, 1].map((copy) =>
              row.map((src, i) => (
                <li key={`${copy}-${src}`} className="pstrip__item" aria-hidden={copy ? true : undefined}>
                  <Image src={src} alt={copy ? '' : `ChannelMoa VOD library poster ${r * row.length + i + 1}`} width={120} height={180} sizes="120px" loading="lazy" unoptimized />
                </li>
              )),
            )}
          </ul>
        </div>
      ))}
    </div>
  );
}
