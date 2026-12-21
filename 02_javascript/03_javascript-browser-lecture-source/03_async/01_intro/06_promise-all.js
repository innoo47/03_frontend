/* 여러 비동기 작업을 동시에 기다리기 (Node.js로 실행: node 06_promise-all.js) */
function prepare(menuName, ms) {
  return new Promise(resolve => {
    setTimeout(() => {
      console.log(`${menuName} 완료`);
      resolve(menuName);
    }, ms);
  });
}

// 걸린 시간을 100ms 단위로 반올림한다.
const elapsed = start => Math.round((Date.now() - start) / 100) * 100;

// 1. 하나씩 기다리기 : 앞 작업이 끝나야 다음 작업을 시작한다. 시간이 모두 더해진다.
async function oneByOne() {
  const start = Date.now();
  const a = await prepare('열무김치라떼', 300);
  const b = await prepare('우럭스무디', 100);
  const c = await prepare('홍어마카롱', 200);
  console.log(`하나씩: ${a}, ${b}, ${c}`);
  console.log(`걸린 시간: 약 ${elapsed(start)}ms`);
}

// 2. 동시에 기다리기 : 세 작업을 한꺼번에 시작하고, 모두 끝날 때까지 기다린다.
//    가장 오래 걸리는 작업만큼만 걸린다. 결과 배열은 끝난 순서가 아니라 넘긴 순서이다.
async function together() {
  const start = Date.now();
  const results = await Promise.all([
    prepare('열무김치라떼', 300),
    prepare('우럭스무디', 100),
    prepare('홍어마카롱', 200),
  ]);
  console.log(`동시에: ${results.join(', ')}`);
  console.log(`걸린 시간: 약 ${elapsed(start)}ms`);
}

// 3. 하나라도 실패하면 Promise.all은 바로 실패한다.
//    Promise.allSettled는 모두 끝날 때까지 기다리고 작업마다 성공·실패를 알려 준다.
async function withFailure() {
  const soldOut = Promise.reject(new Error('앙버터김치찜은(는) 지금 주문할 수 없습니다.'));
  try {
    await Promise.all([prepare('생갈치쉐이크', 100), soldOut]);
  } catch (e) {
    console.log(`Promise.all 실패: ${e.message}`);
  }

  const settled = await Promise.allSettled([prepare('생갈치쉐이크', 100), soldOut]);
  for (const r of settled) {
    console.log(r.status === 'fulfilled' ? `성공: ${r.value}` : `실패: ${r.reason.message}`);
  }
}

async function main() {
  await oneByOne();
  console.log('---');
  await together();
  console.log('---');
  await withFailure();
}

main();
