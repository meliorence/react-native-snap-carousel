import PropTypes from 'prop-types';

// Replaces ViewPropTypes.style, which react-native removed in 0.74 (and View.propTypes in 0.71+)
export const stylePropType = PropTypes.oneOfType([PropTypes.object, PropTypes.array, PropTypes.number]);
