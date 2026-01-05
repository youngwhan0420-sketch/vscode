const student = {
    name: "김영환",
    age: 29,
    address: "울산광역시",
    phone: "010-1234-5678",
};

const {name, address } = student;
console.log(name, address)

//REST문법 
// other는 구조분해의 마지막에 와야한다.남은 속성들로 새 객체를 만드는 것
const {age, phone, ...other } = student;
console.log(age)
console.log(phone)
console.log(other)

const numbers = [1, 2, 3, 4]
const [n1, n2, ....ns] = numbers;
console.log(n1, n2, ns)

// Spread문법
// 기존 객체의 모든 속성을 새로운 객체에 복사하거나, 새로운 속성을 추가할 때 사용
const newStudent = {
    ...student,
    gender: "남",
}
console.log(newStudent)

const newNumbers = [...numbers, 5, 6]
console.log(newStudent)

let names = []

function addName(name) {
    names = [...names. name]
}

let obj = {
    data1: "data1",
    data2: "data2",
}


function addProps(props) {
    obj = {
        ...obj,
        ...props
    }
}
addProps({data3: "data3", data4: "data4", data5: "data5"})
console.log(obj)


const book = {
    title: "해리포터",
    author: "J.K롤링",
    publish: 1997,
}

console.log(book.title)
console.log(book["author"])

book.getAge =() => {
    const currentYear = new Date().getFullYear();
    return currentYear - book.publisherYear;
};

console.log(book.getAge())

book.genre = "판타지";
book.publishYear = 2000;

console.log(book)

//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

const products = [
    { id: 1, name: "노트북", price: 1200000, category: "전자제품" },
    { id: 2, name: "티셔츠", price: 25000, category: "의류" },
    { id: 3, name: "모니터", price: 300000, category: "전자제품" },
    { id: 4, name: "청바지", price: 50000, category: "의류" },
    { id: 5, name: "마우스", price: 15000, category: "전자제품" },
];
//1. 50000원 이상인 제품만 필터링해서 expensiveProducts 배열에 넣고 출력
const expensiveProducts = products.filter((product) => product.price >= 50000);
console.log(expensiveProducts);
//2. products배열에서 각 제품의 이름과 가격만 포함하는 productNamesAndPrices배열 만들기
//map
// [{name: "노트북", price: 1200000}, {}...]
const productNamesAndPrices = products.map((product) => ({
    name: product.name,
    price: product.price,
}));
console.log(productNamesAndPrices);
//3. products배열에서 category가 전자제품인 제품만 선택해서 각 제품의 이름과 가격을
//10%할인한 discountProducts배열을 만드세요
const discountProducts = products
    .filter((product) => product.category === "전자제품")
    .map((product) => ({
        name: product.name,
        price: product.price * 0.9,
    }));
console.log(discountProducts);

const useState = (data) => {
    const dataState = {
        data: data,
        setData: (d) => {
            console.log(d, "데이터 set")
        }
    }
    return [dataState.data, dataState.setData]
}
