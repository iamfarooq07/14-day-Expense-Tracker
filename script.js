const inputFrom = document.getElementById("form");
const inputText = document.getElementById("text");
const inputNumber = document.getElementById("number");
const addList = document.getElementById("list");

const incomeBox = document.getElementById("incomeBox");
const expenseBox = document.getElementById("expenseBox");
const balanceBox = document.getElementById("balanceBox");

let income = [];
let expance = [];

inputFrom.addEventListener("submit", (e) => {
  e.preventDefault();

  const textVal = inputText.value;
  const numberVal = parseInt(inputNumber.value);

  if (!textVal || isNaN(numberVal)) {
    alert("Please enter valid title and number!");
    return;
  }

  const li = document.createElement("li");
  li.innerHTML = `<div
          class="w-full bg-gray-600 rounded-2xl text-2xl p-3 mb-4 text-white flex justify-between"
        >
          <span>${textVal}</span>
          <span>Rs. ${numberVal}</span>
        </div>`;

  addList.appendChild(li);

  inputText.value = "";
  inputNumber.value = "";

  if (numberVal > 0) {
    income.push(numberVal);
  } else {
    expance.push(numberVal);
  }

  // calculate totals
  const totalIncome = income.reduce((acc, val) => acc + val, 0);
  const totalExpense = expance.reduce((acc, val) => acc + val, 0);
  const totalBalance = totalIncome + totalExpense;

  // update UI
  incomeBox.textContent = `Rs. ${totalIncome}`;
  expenseBox.textContent = `Rs. ${Math.abs(totalExpense)}`;
  balanceBox.textContent = `Rs. ${totalBalance}`;
});
