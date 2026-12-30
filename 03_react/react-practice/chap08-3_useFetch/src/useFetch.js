// TODO: url에서 데이터를 불러오는 커스텀 Hook을 만든다.
// 돌려주는 값: { data, loading, error }
//   data    받은 JSON 데이터(받기 전에는 null)
//   loading 요청 중이면 true
//   error   실패했을 때 Error 객체(성공하면 null)
// url이 바뀌거나 컴포넌트가 화면에서 사라지면 앞 요청을 취소한다.
function useFetch(url) {
  return { data: null, loading: false, error: null };
}

export default useFetch;
