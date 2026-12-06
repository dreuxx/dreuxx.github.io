import PropTypes from "prop-types";

// A small marker for the medal. It is decorative: the text next to it always names the medal.
const Medal = ({ kind }) => <span className={`medal medal-${kind}`} aria-hidden="true" />;

Medal.propTypes = {
  kind: PropTypes.oneOf(["gold", "silver", "bronze", "master"]).isRequired,
};

export default Medal;
