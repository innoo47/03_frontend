import { badgeStyle } from '../theme.js';

// TODO: 배지도 테마를 따라야 한다. 지금은 늘 밝은 색이다.
function Badge({ text }) {
  return (
    <span className="badge" style={badgeStyle(false)}>
      {text}
    </span>
  );
}

export default Badge;
