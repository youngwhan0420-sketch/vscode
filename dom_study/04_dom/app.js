let studentList = [];

function app() {
  // () 비어있으니 입력 없이 실행되는 함수
  const appInfo = {
    title: "React Component Study",
    date: new Data().toLocalDateString(),
    author: "김영환",
  };
  console.log("app함수 호출 리턴함");

  // 이 함수가 최종덕으로 돌려줄 결과를 의미한다.
  return `
  <div>
  <h1>제목: ${appInfo.title}</h1>
  <h2>작성일: ${appInfo.date}</h2>
  <h3>작성자: ${appInfo.author}</h3>
  ${studentRegister()}
  <ul class="student_list></ul>
  </div>
  `;
}
