import { Process } from "@/components/Process";
import { meta } from "@/meta";
export const metadata = meta(
  "/approach/",
  "Approach",
  "Explore a proposed engagement from discovery to deployment. See how your team and Fortytude could build and test a dispatch planner together.",
);
export default function Approach() {
  return (
    <div className="wrap processPage">
      <div className="prologue">
        <h1>
          Working <em>together.</em>
        </h1>
        <p className="lead">
          A proposed engagement in five phases. Follow a dispatch team as they turn a scheduling conflict
          into a working planner.
        </p>
      </div>
      <Process />
    </div>
  );
}
