import { createElement, Fragment } from "react";

type Props = {
  as?: "h1" | "h2" | "h3" | "p";
  text: string;
  className?: string;
  id?: string;
};

// Splits a heading into word masks; components/Motion.tsx animates them in.
export default function Kinetic({ as = "h2", text, className, id }: Props) {
  const words = text.split(" ");
  return createElement(
    as,
    { className, id, "data-kinetic": "", "aria-label": text },
    words.map((w, i) => (
      <Fragment key={i}>
        <span className="kw" aria-hidden="true">
          <span>{w}</span>
        </span>
        {i < words.length - 1 ? " " : null}
      </Fragment>
    )),
  );
}
