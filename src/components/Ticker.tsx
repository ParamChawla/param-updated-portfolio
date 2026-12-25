import {tickerSkills} from '../data/content';

export function Ticker() {
  return (
    <div className="ticker">
      <div className="ticker-move" aria-hidden="true">
        {[0, 1].map((copy) => (
          <div className="ticker-group" key={copy}>
            {tickerSkills.map((skill) => (
              <span className="ticker-item" key={`${copy}-${skill}`}>
                {skill}
                <span className="ticker-star">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
      <ul className="sr-only">
        {tickerSkills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </div>
  );
}
