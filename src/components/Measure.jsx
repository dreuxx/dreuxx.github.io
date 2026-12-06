import PropTypes from "prop-types";

// One measurement, drawn to scale. Every bar in a figure shares one scale that starts at zero
// (the rule on the left of the bar column). The table carries the numbers for screen readers;
// the bars are a picture of the same numbers, so they are hidden from assistive technology.
const Measure = ({ m }) => {
  const max = Math.max(...m.groups.flatMap((g) => g.rows.map((r) => r.value)));
  return (
    <figure className="measure">
      <table>
        <caption>
          <span className="m-head">
            <span className="m-title">{m.title}</span>
            {m.change && <span className="m-change">{m.change}</span>}
          </span>
          {m.cond && <span className="m-cond">{m.cond}</span>}
        </caption>
        <colgroup>
          <col className="m-col-label" />
          <col />
          <col className="m-col-value" />
        </colgroup>
        {m.groups.map((g, gi) => (
          <tbody key={gi}>
            {g.label && (
              <tr className="m-group">
                <th scope="rowgroup" colSpan={3}>
                  <span className="m-group-in">
                    <span>{g.label}</span>
                    {g.change && <span className="m-change">{g.change}</span>}
                  </span>
                </th>
              </tr>
            )}
            {g.rows.map((r) => (
              <tr key={r.label} className={`m-row m-${r.kind}${r.value === 0 ? " is-zero" : ""}`}>
                <th scope="row">{r.label}</th>
                <td className="m-bar" aria-hidden="true">
                  <span className="bar" style={{ "--w": r.value / max }} />
                </td>
                <td className="m-value">{r.text}</td>
              </tr>
            ))}
          </tbody>
        ))}
      </table>
      {m.note && <figcaption className="m-note">{m.note}</figcaption>}
    </figure>
  );
};

const row = PropTypes.shape({
  label: PropTypes.string.isRequired,
  value: PropTypes.number.isRequired,
  text: PropTypes.string.isRequired,
  kind: PropTypes.oneOf(["base", "result", "fail", "stopped-base", "stopped", "neutral"]).isRequired,
});

const measureShape = PropTypes.shape({
  title: PropTypes.string.isRequired,
  cond: PropTypes.string,
  change: PropTypes.string,
  note: PropTypes.string,
  groups: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string,
      change: PropTypes.string,
      rows: PropTypes.arrayOf(row).isRequired,
    }),
  ).isRequired,
});

Measure.propTypes = { m: measureShape.isRequired };

export default Measure;
