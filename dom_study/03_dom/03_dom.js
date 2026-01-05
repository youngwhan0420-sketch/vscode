const addBtn = document.querySelector("#add_btn");

let count = 1;

addBtn.onclick = () => {
  const nameInput = document.querySelector("#input_name");
  const ageInput = document.querySelector("#input_age");
  const addressInput = document.querySelector("#input_address");

  const nameValue = nameInput.value; // 입력칸에 사용자가 입력한 글자
  const ageValue = ageInput.value; // 나이입력칸에 적힌 값을 저장한다.
  const addressValue = addressInput.value;

  if (nameValue === "" || ageValue === "" || addressValue === "") {
    alert("빈칸을 채워주세요");
    return;
  }

  const tbody = document.querySelector("#t_tbody");

  tbody.innerHTML += `
    <tr>
        <td>${count++}</td> 
        <td>${nameValue}</td>
        <td>${ageValue}</td>
        <td>${addressValue}</td>
    </tr>
`;
  // count는 처음에 1이니 다음에 2가 들어간다.

  // 입력칸을 빈칸으로 만든다.
  nameInput.value = "";
  ageInput.value = "";
  addressInput.value = "";
};
