import { Fragment } from "react";

/**
 * Renders serializable rich-text segments (see content/schemas/richtext.schema.json):
 *   [{ text, color?, bold?, italic?, lineBreakAfter? }]
 * Segments without styling render as plain text nodes so existing DOM output is unchanged.
 */
export default function RichText({ segments = [] }) {
  return segments.map((seg, i) => {
    let node = seg.text;
    if (seg.bold) node = <strong>{node}</strong>;
    if (seg.italic) node = <em>{node}</em>;
    if (seg.color) node = <span style={{ color: seg.color }}>{node}</span>;
    return (
      <Fragment key={i}>
        {node}
        {seg.lineBreakAfter && <br />}
      </Fragment>
    );
  });
}
