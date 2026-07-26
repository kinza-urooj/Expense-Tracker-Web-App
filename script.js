// =========================
// Expense Tracker
// =========================

const title = document.getElementById("title");
const amount = document.getElementById("amount");
const category = document.getElementById("category");
const date = document.getElementById("date");
const note = document.getElementById("note");

const addBtn = document.getElementById("addBtn");
const expenseList = document.getElementById("expenseList");

const total = document.getElementById("total");
const count = document.getElementById("count");

const search = document.getElementById("search");

const themeBtn = document.getElementById("themeBtn");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

let editIndex = -1;

// =========================
// Save
// =========================

function saveData() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

// =========================
// Render Table
// =========================

function displayExpenses() {

    expenseList.innerHTML = "";

    let totalAmount = 0;

    expenses.forEach((expense, index) => {

        totalAmount += Number(expense.amount);

        expenseList.innerHTML += `

        <tr>

            <td>${expense.title}</td>

            <td>$${expense.amount}</td>

            <td>${expense.category}</td>

            <td>${expense.date}</td>

            <td>${expense.note}</td>

            <td>

                <button class="edit" onclick="editExpense(${index})">
                Edit
                </button>

                <button class="delete" onclick="deleteExpense(${index})">
                Delete
                </button>

            </td>

        </tr>

        `;

    });

    total.innerHTML = "$" + totalAmount.toFixed(2);
    count.innerHTML = expenses.length;

    saveData();

}

displayExpenses();

// =========================
// Add / Update
// =========================

addBtn.addEventListener("click", () => {

    if (
        title.value === "" ||
        amount.value === "" ||
        category.value === "" ||
        date.value === ""
    ) {

        alert("Please fill all required fields.");
        return;

    }

    const expense = {

        title: title.value,
        amount: amount.value,
        category: category.value,
        date: date.value,
        note: note.value

    };

    if (editIndex === -1) {

        expenses.push(expense);

    } else {

        expenses[editIndex] = expense;

        editIndex = -1;

        addBtn.innerHTML = "Add Expense";

    }

    clearFields();

    displayExpenses();

});

// =========================
// Edit
// =========================

function editExpense(index) {

    const e = expenses[index];

    title.value = e.title;
    amount.value = e.amount;
    category.value = e.category;
    date.value = e.date;
    note.value = e.note;

    editIndex = index;

    addBtn.innerHTML = "Update Expense";

}

// =========================
// Delete
// =========================

function deleteExpense(index) {

    if (confirm("Delete this expense?")) {

        expenses.splice(index, 1);

        displayExpenses();

    }

}

// =========================
// Search
// =========================

search.addEventListener("keyup", function () {

    let value = this.value.toLowerCase();

    let rows = expenseList.querySelectorAll("tr");

    rows.forEach(row => {

        row.style.display = row.innerText.toLowerCase().includes(value)
            ? ""
            : "none";

    });

});


function clearFields() {

    title.value = "";
    amount.value = "";
    category.value = "";
    date.value = "";
    note.value = "";

}



themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        themeBtn.innerHTML = "☀️";

    } else {

        themeBtn.innerHTML = "🌙";

    }

});
