// 로그린 -> 장바구니 담기 -> 결제 를 Promise chanining

// 실패시 사용자 이름없음 에러객체 전달
// 1초 뒤 로그인 성공/실패
function login(username) {
  return new Promise((resolve, reject) => {
    // Promise를 만들어서 바로 반환한다.
    setTimeout(() => {
      if (username) {
        console.log("작업성공");
        resolve(username); // Promise를 성공 상태로 만든다. .then에 username을 전달
      } else {
        //username이 없을 경우 실패로 처리한다. 그럼 => .catch로 간다.
        reject(new Error("사용자 이름 없음"));
      }
    }, 1000); // 전체가 1초후에 실행되고, Promise는 성공/실패로 결정된다.
  });
}

// 1초 뒤 상품 담기 성공/실패
function addToCart(product) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (product) {
        // product있으면 성공
        console.log("상품 에러 없음");
        resolve(product);
      } else {
        reject(new Error("상품 없음"));
      }
    }, 1000);
  });
}

// 1초 뒤 결제 성공/실패
function checkout(cardNumber, product) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (cardNumber && product) {
        console.log("결제 완료");
        resolve({ cardNumber, product });
      } else {
        reject(new Error("카드번호 또는 제품없음"));
      }
    }, 1000);
  });
}

// 정리
// 바로 리턴하는 이유는 비동기 작업의 결과를 지금 당장 값으로
// 줄 수 없기 때문에, 나중에 결과를 주겠다는 약속을 즉시 호출자에게 돌려주기 위해서이다.
// 변수에 담는 방식을 쓰는 이유는
// 1. 반환 전에 로그/상태 변경을 하고 싶을 때
