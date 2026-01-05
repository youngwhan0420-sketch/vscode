//배열
const arr1 = [];
const arr2 = new Array();

//push: 배열의 끝에 요소를 추가
arr1.push(10);
arr1.push(20);
arr1.push(30);
console.log(arr1);

arr2.push(10);
arr2.push(20);
arr2.push(30);
console.log(arr2);

console.log(arr1 === arr2);

const json1 = JSON.stringify(arr1);
const json2 = JSON.stringify(arr2);
//JSON.stringify(arr1)는 배열인 arr1을 문자열 형태로 변환한다.

console.log(json1 === json2);

const arr3 = JSON.parse(json1);
//JSON.parse(json1)는 현재 문자열 형태인 json1을 다시 배열로 복구 시킨다.

const names = ["김영환", "배찬익", "유노윤호"];
names.push("심재원");

//요소 제거 (배열의 요소중에 마지막 요소) 이후 제거된 요소를 반환
//pop
console.log(names.pop());

// 요소 수정/삽입/제거 => splice(삽입될 인덱스, 제거할 개수, 추가할 요소..)
names.splice(1, 0, "정희원");

names[0] = "빠니찬익";
console.log(names);

// 요소찾기  => 주어진 조건 함수를 만족하는 배열의 첫번 째 요소를 반환함
const findFx = (str) => str === "알았다.";
const foundName = names.find(findFx);

console.log(foundName);

console.log(names.find((name) => name === "s2희원2s"));

const students = [
  { name: "배찬익", age: 23 },
  { name: "박윤호", age: 6 },
  { name: "정희원", age: 15 },
  { name: "심재원", age: 18 },
];

// find: 조건에 맞는 것 1개만 찾기 위함
console.log(
  students.find((student) => student.name === "박윤호" && student.age === 6)
);

//include: ===로 값을 비교한다. 결과는 boolean으로 출력
console.log(names.includes("바니찬익"));

const numbers = [1, 2, 3, 4, 5];
// filter: 조건에 맞는것 전부 모아서 새로운 배열로 반환한다.
console.log(numbers.filter((n) => n & (2 === 0)));

// map: 모든 배열의 요소를 꺼내서 조건에 맞춰서 바꾼다음 새 배열을 만든다.
console.log(numbers.map((n) => n * 10));

console.log(
  student.map((student) => {
    if (student.age === 18) {
      return {
        name: student.name,
      };
    }
    return student;
  })
);
