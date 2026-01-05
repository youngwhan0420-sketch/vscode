window.onload = () => {
  console.log("리소스 온로드 됨");
  const root = document.querySelector("#root");

  render(root); // root위치에 화면을 그려달라는 뜻

  console.log("렌더링 완료");
};

function render(targetElement) {
  targetElement.innerHTML = app();
  // app함수를 호출 해서 <div>...</div>문자열을 targetElement의 내부 HTML을
  // app() 이만든 문자열로 교체해서 넣는것이다.( = ) 때문에

  // 결론은 #root안에 app()이 만든 제목/작성일/작성자 등이 표시 된다.
}
