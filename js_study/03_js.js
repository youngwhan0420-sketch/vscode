//객체
const student = {
  name: "김영환",
  age: 29,
};

console.log(student);
console.log(student.name); // 점표기법은 키 이름이 고정일 때 편함
console.log(student.age);
console.log(student["name"]); //대괄호는 키가 변수일 때 가능
console.log(student["age"]);

//const여도 내부 속성은 수정이 가능하다.
student["name"] = "배찬익";
student["age"] = 23;

student.name = "유노윤호";
student.age = 5;
student.address = "화성"; // student에 없던 속성이여서 새 속성이 추가됨

student.printName = () => {
  console.log("이름: ", student.name);
};
student.printName();

const loginButton = {
  text: "로그인",
  value: "로그인 되었음",
  onClick: () => {
    console.log(loginButton.value);
  },
};

loginButton.onClick();

const loginButtonKeys = Object.keys(loginButton);

const loginButtonValues = Object.values(loginButton);

const loginButtonEntries = Object.entries(loginButton);

for (let entry of loginButtonEntries) {
  const key = entry[0];
  const value = entry[1];
  console.log(entry, key, value);
}
