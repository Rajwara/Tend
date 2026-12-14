import { Fragment } from "react";

/** Splits text into word spans; the scroll effect lights them up one by one. */
function Words({ text }: { text: string }) {
  const parts = text.split(/(\s+)/).filter(Boolean);
  return (
    <>
      {parts.map((w, i) => (/^\s+$/.test(w) ? <Fragment key={i}> </Fragment> : <span className="w" key={i}>{w}</span>))}
    </>
  );
}

const Pill = ({ n }: { n: number }) => <img src={`/images/pill-${n}.png`} alt="" className="pill-img" loading="lazy" />;

export function Statement() {
  return (
    <p className="statement">
      <span className="line">
        <Words text="Good health rarely comes from one big change." />
      </span>
      <span className="line">
        <Words text="It comes from small habits, " />
        <Pill n={1} />
        <Words text=" real ingredients" />
      </span>
      <span className="line">
        <Pill n={2} />
        <Words text=" and a routine " />
        <Pill n={3} />
        <Words text=" you can keep." />
      </span>
    </p>
  );
}
