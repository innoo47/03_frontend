import { themeStyle } from '../theme.js';
import MenuCard from './MenuCard.jsx';

function Content({ isDark }) {
  return (
    <main style={themeStyle(isDark)}>
      <MenuCard name="열무김치라떼" price={4500} />
      <MenuCard name="우럭스무디" price={5000} />
    </main>
  );
}

export default Content;
