// tone마다 붙일 색 클래스를 객체에 모아 둔다. 클래스 이름은 끝까지 다 적는다.
const toneClasses = {
  success: 'bg-green-100 text-green-800',
  warning: 'bg-yellow-100 text-yellow-800',
  neutral: 'bg-gray-100 text-gray-700',
};

function Badge({ tone = 'neutral', children }) {
  return <span className={`rounded-full px-3 py-1 text-sm font-medium ${toneClasses[tone]}`}>{children}</span>;
}

export default Badge;
