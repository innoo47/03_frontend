// 검색 입력 지연 처리
// 지금은 글자를 하나 입력할 때마다 검색한다. (#count의 숫자가 입력한 글자 수만큼 늘어난다)
// 1. 입력이 300ms 동안 멈췄을 때 마지막 검색어(앞뒤 공백 제외)로 한 번만 검색한다.
// 2. 검색어가 빈 글자이면 search를 부르지 않고 render(menus)로 모든 메뉴를 그린다. 이때 바로 앞 검색어도 비운다.
// 3. 바로 앞에 검색한 검색어와 같으면 다시 검색하지 않는다.
// menus, render, search는 고치지 않는다. input 핸들러와 그 핸들러가 쓰는 변수만 더하거나 고친다.

const menus = [
  "열무김치라떼",
  "우럭스무디",
  "생갈치쉐이크",
  "생마늘샐러드",
  "민트미역국",
  "코다리마늘빵",
  "흑마늘아메리카노",
  "돌미나리백설기",
];
let searchCount = 0;

// 메뉴 이름 배열을 #result에 그린다.
function render(list) {
  document.querySelector("#result").replaceChildren(
    ...list.map((name) => {
      const $li = document.createElement("li");
      $li.textContent = name;
      return $li;
    }),
  );
}

// 검색어가 든 메뉴만 그리고, 검색한 횟수를 쓴다. (서버에 요청하는 무거운 일이라고 가정한다)
function search(word) {
  searchCount++;
  document.querySelector("#count").textContent = `검색 ${searchCount}번`;
  render(menus.filter((name) => name.includes(word)));
}

// TODO: 아래 핸들러를 고쳐 위 1~3을 처리한다.
let timerId = null;
let lastword = ``;

document.querySelector("#search").addEventListener("input", (e) => {
  //   search(e.target.value.trim());
  clearTimeout(timerId);
  const word = e.target.value.trim();
  timerId = setTimeout(() => {
    if (word === ``) {
      lastword = ``;
      render(menus);
      return;
    }

    if (word === lastword) return;

    lastword = word;
    search(word);
  }, 300);
});

render(menus);
