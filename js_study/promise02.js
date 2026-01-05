// promise chaining
// promise chaining은 비동기 작업을 순서대로 이어서 실행하기 위해, then을 사슬처럼 계속 붙여 나가는 방식이야

function getData(num) {
  // 성공과 실패를 구분하기 위한 값으로 num을 넣는다.
  const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
      // 예약을 건다.
      const data = { name: "김영환" }; // 2초뒤에 받아온 데이터라고 가정하는 객체
      if (num !== 1) {
        // num이 1이 아니면 성공 1이면 실패
        console.log("비동기 작업 성공");
        resolve(data); //성공 상태로 .then((data) => ..) 쪽으로 data를 전달한다.
      } else {
        //  num === 1일 때 실패 분기
        reject(new Error("네트워크 문제가 발생함")); // .catch((error) =>...)쪽으로 data 전달한다.
      }
    }, 2000);
  });
  return promise; // 함수 바깥으로 돌려줘서 getData()를 호출하면 2초뒤 성공/실패가 결정되는 약속을 받는다.
}

const promise = getData();
// 1. 2초 타이머 시작
// 2. 2초 지나면 num !== 1이므로 성공

// 1. 첫번 째 체이닝
promise
  .then((data) => {
    // 맨 처음 promise가 성공하면 이 then이 실행된다.
    console.log("첫번째 비동기 완료", data);
    return getData();
  })
  .then((data) => {
    // 두번쨰 then이 끝나야 실행된다.
    console.log("두 번째 비동기 완료", data);
  });

// 2. 두번 째 체이닝
promise
  .then(() => getData(1)) //num === 1이기 때문에 실패
  // 2, 3, 4번쨰의 .then()은  첫번째 .then()이 실패했기 때문에 실행되지 않고 catch로 바로간다.
  .then(() => getData(2))
  .then(() => getData(3))
  .then((data) => console.log(data))

  .catch((error) => console.log(error.message));

// 3. 세번째 체이닝
promise
  .then((data) => {
    console.log(data); // {name:"김영환"} 출력
    return "hello";
    //값을 리턴하면 promise의 resolve에 해당 값이 전달됨
  })
  .then((data) => {
    console.log(data); // "hello" 출력
  });

// 체이닝에서 중요한 규칙 : return
// then안에서 return하는 값에 따라 단계가 달라진다.
// 1. Promise를 return하면 기다렸다가 다음 then
// 2. 일반 값을 return하면 즉시 다음 then으로 전달한다.
// 3. reuturn을 안하면 다음 then에는 undefined가 뜬다.

// 정리
// Promise chaining은 then이 새 Promise를 반환한다는 성질을 이용해서,
// 비동기 작업을 순서대로 연결하는 패턴입니다.
