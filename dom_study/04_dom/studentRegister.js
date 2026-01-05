// 입력값을 임시로 담아둘 객체
let studentInputValue = {
  id: 0,
  name: "",
  age: "",
  address: "",
};

// 입력할 때마다 값이 바뀌도록 하는 함수
function handleRegisterOnkeyup(e) {
  // 키보드를 눌렀다 땔 때 실행될 함수

  // 기존 studentInputValue를 새 객체로 다시 만들어서 통째로 교체한다.
  // 깔끔하게 업데이트할 때 자주 쓴다.
  studentInputValue = {
    ...studentInputValue, // 스프레드 문법
    [e.target.name]: e.target.value, // e.target 보통 input을 가리킨다.
    // []는 객체의 키인 age, name, address를 고정으로 쓰는게 아니라 지금 이벤트가
    // 발생한 input의 name값으로 동적으로 결정하겠다는 문법이다.
    // name 입력칸이면 → [ "name" ]: 입력값 → name: 입력값
  };
}

// 등록 버튼이 눌렀을 때 실행되는 함수
const handleRegisterOnclick = () => {
  const newStudent = {
    ...studentInputValue,
    id: studentList.length + 1, // 아이디를 새로 정한다.
  };

  // 기존 배열에 newStudent를 붙여서 새 배열을 만든다.
  studentList = [...studentList, newStudent];

  loadStudentList(); // 호출해서 목록을 다시 그리기를 한다.
};

// 등록 UI(입력창 + 등록버튼)를 만들어서 돌려주는 함수
function studentRegister() {
  return `
    <div> 
    ${studentRegisterInput({
      type: "text",
      name: "name",
      onkeyup: "handleRegusterOnkeyup",
    })}
    ${studentRegisterInput({
      type: "text",
      name: "age",
      onkeyup: "handleRegisterOnkeyup",
    })}
    ${studentRegusterInput({
      type: "text",
      name: "address",
      onkeyup: "handleRegisterOnkeyup",
    })}
    <div>
    <button onClick = "handleRegisterOnclick()">등록</button>
    </div>
    </div>
    
    `;
}
