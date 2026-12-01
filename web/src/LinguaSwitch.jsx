import { useEffect, useState } from 'react';
import { lingua, onLingua, scegliLingua } from './i18n.js';

/** IT | EN: the whole interface in Italian or English. */
export function LinguaSwitch({ className = '' }) {
  const [l, setL] = useState(lingua);
  useEffect(() => onLingua(setL), []);
  return (
    <div className={`lingua ${className}`} role="group" aria-label="Lingua / Language">
      {['it', 'en'].map((x) => (
        <button key={x} className={l === x ? 'on' : ''} aria-pressed={l === x} onClick={() => scegliLingua(x)} lang={x}>
          {x.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
