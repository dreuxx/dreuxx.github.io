import PropTypes from "prop-types";

// Medal counts as a unit strip: one square per medal, in Kaggle's medal colours.
// Decorative; the text next to it states the counts.
const order = ["gold", "silver", "bronze"];

const Tally = ({ counts }) => (
  <span className="tally" aria-hidden="true">
    {order.flatMap((kind) =>
      Array.from({ length: counts[kind] || 0 }, (_, i) => <span key={`${kind}${i}`} className={`tally-${kind}`} />),
    )}
  </span>
);

Tally.propTypes = {
  counts: PropTypes.shape({ gold: PropTypes.number, silver: PropTypes.number, bronze: PropTypes.number }).isRequired,
};

export default Tally;
