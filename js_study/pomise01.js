// promise는 기본적으로 자바스크립트의 비동기처리에 사용되는 객체이다.
// promise는 지금 당장 결과는 없지만, 나중에 결과를 받을 거라는 약속을 하는 개념이다.
// 서버에서 데이터를 가져오면 시간이 걸리니 Promise로 가져오면 알려준다고 약속하는거다.
// promise객체는 현재상태인 state와 결과인 result 속성을 가지고 있다.

// Promise의 상태에는 => 3가지가 있다.

// 1. 대기(pending) :초기상태, 비동기 작업이 아직 완료되지 않은 상태
// result: undefined

// 2. 여행(fulfilled) :비동기 작업이 성공적으로 완료된 상태
// result: 성공적으로 완료된 결과값이 result에 들어간다.

// 3. 거부(rejected) : 비동기 작업이 실패한 상태
// result: 실패한 이유(에러 객체)가 result에 들어간다.

// promise의 인자로 함수를 전달 => excutor를 전달
// Promise 객체를 만드는 순간 동시에 execute함수가 즉시 실행

// resolve => 비동기 작업이성공했을 때 호출하는 함수, 상태가 fulfilled로 확정
// reject => 비동기 작업이 실패했을 때 호출하는 함수, 상태가 rejected로 확정

// 자바스크립트에서는 setTimeout, fetch, DB호출 같은 작업 결과가
// 바로 나오지 않기 때문에 나중에 결과가 오면 그때 처리한다는 약속(Promise)를
// 만들어두고 성공하면.then(), 실패하면 catch(), 상관없이 finally()실행 이 흐름으로

// getData함수: 나중에 데이터 오면 주고 아니면 에러를 주는 Promise를 만들어 돌려줌
function getData() {
  const promise = new Promise((resolve, reject) => {
    // Promise가 자동으러 넣어주는 두개의 함수(resolve, reject)

    setTimeout(() => {
      // const data = { name: "이동윤" }; 이게 있으면 data가 실제 값이 되어서 성공으로 갈 가능성이 크다.
      const data = null; // null이 값이 없음을 의미해서 if에서 실패로 간다.

      if (data) {
        // data가 존재하니?
        console.log("비동기 작업 성공"); // data가 존재하면 찍힌다.
        resolve(data); // 성공 처리 버튼, 실행되면 Promise 상태가 .then()으로 data가 전달되지만 데이터가
        // 참일 경우 실행되기 때문에 지금은 실행되지 않는다.
      } else {
        // 데이터가 존재하지 않을 경우 여기로 온다.
        reject(new Error("네트워크 문제가 발생함")); // 실패 처리 버튼
        // new Error에러객체를 하나 만들어 reject에 넣어주면 Promise는 rejected상태가 되고 .catch()로 넘어간다.
      }
    }, 2000);
  });
  return promise;
}

const promise = getData();
// pending상태

promise
  // 성공하면 then()실행
  .then((data) => {
    // resolve(data)로 넘긴 값이 여기 data로 들어온다.
    console.log("작업 성공 후 이행 상태", data);
  })
  // 실패하면 catch()실행
  .catch((error) => {
    // console.log(error);
    console.log("멋드러지게 에러 처리함");
  })
  // 성공/실패 상관없이 마지막에 .finally()실행
  .finally(() => {
    console.log("마무리 작업");
  });
