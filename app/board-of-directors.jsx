"use client";

import { useId, useRef, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";

export default function BoardOfDirectors({ directors }) {
  const id = useId();
  const [active, setActive] = useState(0);
  const roster = useRef(null);

  function handleKeys(event) {
    let next;

    switch (event.key) {
      case "ArrowDown":
        next = (active + 1) % directors.length;
        break;
      case "ArrowUp":
        next = (active - 1 + directors.length) % directors.length;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = directors.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    setActive(next);
    roster.current.children[next].focus();
  }

  return (
    <section className="board" aria-labelledby="board-title">
      <h3 id="board-title">Board of Directors</h3>
      <div className="board-layout">
        <div className="board-roster" ref={roster} role="tablist" aria-labelledby="board-title" aria-orientation="vertical" onKeyDown={handleKeys}>
          {directors.map((director, index) => (
            <button
              key={director.name}
              type="button"
              role="tab"
              id={`${id}-tab-${index}`}
              aria-controls={`${id}-profile-${index}`}
              aria-selected={active === index}
              tabIndex={active === index ? 0 : -1}
              onClick={() => setActive(index)}
            >
              {director.name}
              <ArrowRight size={16} strokeWidth={1.7} aria-hidden="true" />
            </button>
          ))}
        </div>
        <div className="board-profiles">
          {directors.map((director, index) => (
            <div
              className="board-profile"
              key={director.name}
              id={`${id}-profile-${index}`}
              role="tabpanel"
              aria-labelledby={`${id}-tab-${index}`}
              hidden={active !== index}
              tabIndex={0}
            >
              <div className="board-profile-copy">
                <h4>{director.name}</h4>
                <p>{director.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="board-roster board-mobile-roster">
        {directors.map((director) => (
          <details key={director.name} name={`${id}-mobile-directors`}>
            <summary>
              {director.name}
              <ChevronDown size={17} strokeWidth={1.7} aria-hidden="true" />
            </summary>
            <p>{director.bio}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
