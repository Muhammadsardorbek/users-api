import "./main.css";
// import IMask from "imask";

// let  counter = 1

// setInterval(() => {
//     console.log(counter++);
// }, 1000);

// setTimeout(() => {
//     console.log(counter);
// }, 1000);

// type Data = {
//     name: string,
//     age: number,
//     city: string
// }

// const data: Data = {
//     name: "Max",
//     age: 27,
//     city: "New York"
// }

// const error: string = "❌ Xatolik yuz berdi"

// const newPromise =  new Promise((resolve, reject) => {
//     let success: boolean = false
//     if (!success) {
//         resolve(`✅ Promise muvaffaqqiyatli bajarildi ${JSON.stringify(data)}`)
//     } else {
//         reject(error)
//     }
// })

// newPromise
//     .then((result) => {
//         console.log(result);
//     })
//     .catch((error) => {
//         console.error(error);
//     })
//     .finally(() => {
//         console.log("Promise tugadi");
//     })

// type Data = {
//     name: string,
//     age: number,
//     city: string
// }

// const obj: Data = {
//     name: "Max",
//     age: 27,
//     city: "New York"
// }

// const data = JSON.stringify(obj)
// const parseData = JSON.parse(data)

// console.log(parseData);
// console.log(data);

const tbody: HTMLElement = document.querySelector("tbody")!;
const API: string = "https:jsonplaceholder.typicode.com/users"
const page2: HTMLDivElement = document.querySelector(".page-2")!
const table: HTMLTableElement = document.querySelector(".table")!
const back: HTMLButtonElement = document.querySelector("#back")!
const info: HTMLDivElement = document.querySelector(".info")!

type User = {
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
};

let users: any = [];

function fetchData(API: string): void {
  fetch(API)
  .then((res) => res.json())
  .then((data) => {
      users = data;
      users.forEach((user: User, idx: number) => {
        const tr: HTMLElement = document.createElement("tr");
        tr.innerHTML = `
              <td class="td">${idx + 1}</td>
              <td class="td">${user.name}</td>
              <td class="td">${user.username}</td>
              <td class="td">${user.email}</td>
              <td class="td">${user.phone}</td>
              <td class="td">${user.website}</td>
              <td id="show" class="td cursor-pointer">👁️</td>
              <td id="del" class="td cursor-pointer">❌</td>
              `;
        tbody.appendChild(tr);
      });
      const delBtns: HTMLElement[] = Array.from(document.querySelectorAll("#del"));
      const showBtns: NodeListOf<HTMLButtonElement> = document.querySelectorAll("#show")
      delBtns.forEach((delBtn: Element) => {
        delBtn.addEventListener("click", (e) => {
          const tr: any = delBtn.closest("tr");
          tbody.removeChild(tr);
        });
      });
      let user: any = []
      showBtns.forEach((btn: Element, idx: number) => {
        btn.addEventListener("click", (e) => {
          user = users[idx]
          table.classList.add("hidden")
          page2.classList.remove("hidden")
          info.innerHTML = `
          <h1>NAME:  ${user.name}</h1>
          <h1>USERNAME:  ${user.username}</h1>
          <h1>EMAIL:  ${user.email}</h1>
          <h1>PHONE:  ${user.phone}</h1>
          <h1>WEBSITE:  ${user.website}</h1>
          `
        })
      })
      back.addEventListener("click", (e) => {``
        page2.classList.add("hidden")
        table.classList.remove("hidden")
      })
  });

}

function init() {
  fetchData(API)
}
init()