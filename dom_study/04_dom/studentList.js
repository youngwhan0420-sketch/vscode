// 삭제하고 싶은 학생의 id를 받아서 처리하겠다.
function handleDeleteOnclick(studentId) {
  if (!confirm("정말 삭제하시겠습니까? ")) {
    return;
  }
  //실제 삭제를 한다.
  studentList = studentList.filter((student) => student.id !== studentId);
  // filter은 조건을 만족하는 것만 남겨서 새배열을 만들어주는 함수다.
  // 그러니 목록의 학생을 한명씩 꺼내서 student라고 부르고 학생의 id가 삭제하려는 id와 다른 것만 남겨라
  // 결과적으로 삭제하려는 id가 studentId인 학생만 제외하고 나머지 학생들만남은 새배열이 만들어진다.
  loadStudentList();
}

// 학생 목록을 화면에 그려주는 함수
function loadStudentList() {
  const studentListHtml = studentList
    .map((student) => {
      // -는 보기 좋게 구분하기 위해 사용
      const text = `${student.id}.${student.name}(${student.age} - ${student.address})`;

      // return은 map에서 학생을 어떤 결과로 바꿀지 돌려주는 부분
      return `
    <li>
    ${text}
    <button onclick="handleDeleteOnclick(${student.id})">삭제</button>
    </li>`;
    })
    .join("");

  const studentListUl = document.querySelector(".student_list");

  studentListUl.innerHTML = studentListHtml;
}
