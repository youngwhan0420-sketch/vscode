// 1.fetch란 서버로 요청을 보내서 데이터를 받아오는 함수이다.
// 예를 들어 게시글 목록, 로그인 요청, 상품 목록 주세요 같은걸 서버에 물어볼 때 쓴다.

// 페이지 로딩시 실행되는 부분
window.onload = async () => {
  //async를 붙여서 이 함수 안에서 await fetch()를 쓸 수 있다.
  listContainer.innerHTML = "<div>로딩중...</div>";
  const response = await fetch(API_URL); // API_URL로 HTTP요청을 보낸다.
  // await떄문에 서버 응답이 올 때까지 기다렸다가, 응답 객체를 response에 담는다.
  if (!response.ok) {
    // response.ok는 HTTP상태가 정상이면 true
    alert("서버에 문제가 발생했습니다.");
    return;
  }

  const data = await response.json(); //응답 body를 JSON으로 변환한다.

  postCount.innerText = data.length; // 게시글 개수(배열 길이)를 화면에 표시한다.

  //표를 HTML문자열로 만들어서 #body_container안에 넣는 작업.
  listContainer.innerHTML = `
    <table>
    <tbody>
    ${data
      .map((post) => {
        return `
        <tr>
        <td>${post.id}</td>
        <td id="post_td" onclick="postClick(${post.id})">${post.title}</td>
        <td>${post.userId}</td>
        </tr>`;
      })
      .join("")}
    </tbody>
    </table>
  `;
};

// 제목 클릭 시 실행
async function postClick(postId) {
  const API_URL = `http://jsonplaceholder.typicode.com/posts/${postId}`;

  const response = await fetch(API_URL);
  if (!response.ok) {
    alert("서버에 문제가 발생했습니다.");
    return;
  }

  const data = await response.json();

  postIdDiv.innerText = `게시물ID:${data.id}`;
  userIdDiv.innerText = `유저ID:${data.userId}`;
  postTitle.innerText = data.title;
  contentBox.innerText = data.body;

  const startPosition = parseInt(getComputedStyle(body).left);
  const targetPosition = startPosition - 1920; // 목표 위치
  const duration = 100; // 전환 시간
  const interval = 10;

  let currentTime = 0;

  function move() {
    currentTime += interval;

    const progress = Math.min(currentTime / duration, 1);

    const currentPosition =
      startPosition + (targetPosition - startPosition) * progress;
    body.style.left = currentPosition + "px";

    if (progress < 1) {
      setTimeout(move, interval);
    }
  }
  move();
}
