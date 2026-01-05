// 입력창 하나 만들어 주는 HTML문자열을 반환하는 함수
function studentRegisterInput({ type, name, onkeyup }) {
  return `
    <div>
    <input type='${type}' name=${name}' onkeyup='${onkeyup}(event)' />
    </div>
    `;
}
