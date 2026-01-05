const inputButtom = document.querySelector(".input_button");

// inputButton을 클릭 헀을때 실행할 동작
inputButton.onclick = () => {
  //클릭하면 {}를 실행
  const input = document.querySelector(".inputs");
  const ul = document.querySelector(".data_list");

  if (input.value === "") {
    alert("빈칸이야");
    return;
  }
};

ul.innerHTML += `<li>${input.value}</li>`;
// += 기존 내용에다가 뒤에 추가해라, = 는 기존목록 날아가고 새것만 남는다.
// 그러니 사용자가 입력한 글을 문자열 안에 끼워넣는 문법
// 정리하면 html ul안에 <li>입력한 문자열</li>가 끼워진다.

input.value = "";
// 입력하고나서 빈칸으로 만들어둔다.
