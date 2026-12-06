import { useEffect, useState } from 'react';
import { createCardArt } from './cardArt';

// Builds the artwork for every card once, so switching cards is instant.
export default function useCardArt(specs) {
  const [arts, setArts] = useState(null);

  useEffect(() => {
    let alive = true;
    Promise.all(specs.map(spec => createCardArt(spec).catch(() => createCardArt({ numeral: spec.numeral })))).then(
      result => alive && setArts(result)
    );
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return arts;
}
