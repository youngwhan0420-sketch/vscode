// 비구조 할당(구조 분해)
// 배열이나 객체의 속성을 해체하여 개별 변수에 할당하는 문법

const student = {
  name: "김영환",
  age: 29,
  address: "울산광역시",
};

// const studentName = student.name
// const studentAge = student.age

// const {name: studentName, age: studentAge, address: studentAddress} = student;
// console.log(studentName)
// console.log(studentAge)
// console.log(studentAddress)

const { name, age, address } = student;

function printInfo(studentObj) {
  console.log(studentObj.name);
  console.log(studentObj.age);
  console.log(studentObj.address);
}
printInfo(student);

function printInfo({ name: studentName, age, address }) {
  console.log(studentName);
  console.log(age);
  console.log(address);
}
printInfo(studnet);

const s1 = {
  name: "김영환",
  age: 29,
};

const s2 = {
  name: "박윤호",
  age: 25,
};
// 서로 다은 객체지만 속성명이 같아서 충돌이 일어날 수 있다. 그럴땐 이렇게 바꿔준다.
const { name: n1, age: a1 } = s1;
const { name: n2, age: a2 } = s2;

const numbers = [1, 2, 3, 4, 5];
const [num1, num2, num3] = numbers;
console.log(num1);
console.log(num2);
console.log(num3);
