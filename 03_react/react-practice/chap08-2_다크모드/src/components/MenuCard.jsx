import Badge from './Badge.jsx';

function MenuCard({ name, price }) {
  return (
    <p className="menu-card">
      {name} {price.toLocaleString()}원 <Badge text="추천" />
    </p>
  );
}

export default MenuCard;
