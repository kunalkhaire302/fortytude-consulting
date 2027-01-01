import { phases } from "@/content";
import { number } from "./shared";
export function Process({ full = false }) {
  return (
    <>
      <ol className="process">
        {phases.map(([name, body], i) => (
          <li key={name}>
            <span className="mono">{number(i)}</span>
            <h3>{full ? <a href={"#phase-" + i}>{name}</a> : name}</h3>
            <p>{body}</p>
          </li>
        ))}
      </ol>
      {full && (
        <div className="phases">
          {phases.map(([name, , client, team, result], i) => (
            <section key={name} id={"phase-" + i}>
              <h2>
                <span className="mono">{number(i)}</span>
                {name}
              </h2>
              <div>
                <h3>Your part</h3>
                <p>{client}</p>
                <h3>Engineering work</h3>
                <p>{team}</p>
                <h3>What you leave with</h3>
                <p>{result}</p>
              </div>
            </section>
          ))}
        </div>
      )}
    </>
  );
}
