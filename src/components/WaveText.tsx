import { wavePath } from "./Wave";

/** A line of words set along the logo's wave. Static, so the photo strip below is the only thing moving. */
export default function WaveText({ words }: { words: string[] }) {
  const text = Array(3).fill(words.join("  ~  ")).join("  ~  ");
  return (
    <svg className="wavetext" viewBox="0 0 1600 150" preserveAspectRatio="xMinYMid slice" aria-hidden="true">
      <path id="wt-path" d={wavePath(4000, 400, 40, 78)} fill="none" />
      <path className="wavetext__line" d={wavePath(1700, 400, 40, 104)} />
      <text>
        <textPath href="#wt-path" startOffset="24">
          {text}
        </textPath>
      </text>
    </svg>
  );
}
