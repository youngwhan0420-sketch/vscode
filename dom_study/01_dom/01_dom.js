// 이러면 title1에는 h1객체 태그가 들어간다.
const title1 = document.getElementById("title");

console.log(title1);
console.log({ title1 }); // 객체 형태로 찍어서 콘솔에서 변수명을 보기가 편함

// class로 가져오기, class가 title인 요소들을 전부 가져온다.
const titles = document.getElementsByClassName("title");
console.log(titles);

// 태그명으로 가져오기, h3태그를 전부 가져온다.
const h3 = document.getElementsByTagName("h3");
console.log(h3);

// div가져오기
const d1 = document.getElementById("d1");
const d2 = document.getElementById("d2");
console.log({ d1 });

// 한개만 반환
const title2 = document.querySelector("#title");
// 해당하는 전부를 반환
const titles2 = document.querySelectorAll(".title");

// div1에 d1 요소를 담음
// const div1 = document.querySelector("#d1")

// div1요소의 내부에서 찾아라
// const div2 = div1.qeurySelector("#d2")

// #d1의 직계자식중 #d2를 찾아서 div2에 담아라
const div2 = document.querySelector("#d1 > #d2");
console.log(div2);

// p태그 문장들을 HTML로 변환해서 div2에 새로고침하기
div2.innerHTML = "<p>innerHtml입니당</p>";
// div2.innerText = "<p>innerHTML입니다<p>"

const students = [
  { name: "박윤호", age: 25, address: "김해" },
  { name: "배찬익", age: 23, address: "대연동" },
  { name: "정희원", age: 31, address: "사직동" },
];

const tbody = document.querySelector(".student_table > tbody");

const trs = students.map((student, index) => {
  // 표에 번호칸을 넣기 위해 index를 넣어준다.
  // map은 student의 요소를 하나씩 꺼내서 콜백함수를 실행한다.
  return `
    <tr> 
        <td>${index + 1}</td>  
        <td>${student.name}</td>
        <td>${student.age}</td>
        <td>${student.address}</td>
    <tr>`;
});
// ${...}는 ``으로 만든 문자열에서만 사용 가능

//그럼 student객체를 map으로 한개씩 꺼내서
// 1, 박윤호, 25, 김해
// 2, 배찬익, 23, 대연동
// 3, 정희원, 31, 사직동
// 이런식으로 새배열을 만들어서 리턴해서 trs에 담는다.

tbody.innerHTML = trs.join(""); // join은 배열의 문자열을 하나로 이어 붙이는 함수
// ""은 사이에 아무것도 끼우지말고 붙이라는 뜻이다. 즉, 한 덩어리 문자열로 만든다.
// join("")을 하는 이유는 innerHTML에는 문자열 하나를 넣어야 하는데
// trs는 배열이니까 문자열로 바꾸기 위해 join("")을 해준다.

const tdList = document.querySelectorAll("td");
// forEach는 목록을 처음부터 끝까지 하나씩 꺼내면서 반복실행하는 기능
tdList.forEach((td) => (td.style = "border: 1px solid black"));
// tdList안에 있는 모든 td를 하나씩 꺼내서, 각각의 td에 검은색 실선 테두리를 1px로 설정해라는 뜻

const studentTable = document.querySelector(".student_table");
studentTable.id = "table_id"; // id를 이 문자열로 바꾸겠다.
studentTable.classList.remove("student"); // student클래스를 제거
studentTable.classList.add("student_class"); // class목록에 student_class를 추가해라
