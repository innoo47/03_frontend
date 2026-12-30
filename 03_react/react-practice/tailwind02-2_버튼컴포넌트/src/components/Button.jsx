// TODO: variant에 따라 바탕색 클래스를 바꾼다. 'primary'는 파란색, 'danger'는 빨간색이다.
// TODO: 버튼이 비활성(disabled)이면 variant와 관계없이 회색 바탕, 회색 글자, 금지 커서가 보이게 한다.
function Button({ variant = 'primary', children, ...rest }) {
  return (
    <button type="button" className="rounded-md px-4 py-2 font-semibold text-white" {...rest}>
      {children}
    </button>
  );
}

export default Button;
