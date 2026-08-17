
// Store income
let income = 0;

// Store all expenses
let expenses = [];


// Get HTML elements
const incomeInput = document.getElementById("income");
const setIncomeBtn = document.getElementById("setIncomeBtn");

const expenseName = document.getElementById("expenseName");
const expenseAmount = document.getElementById("expenseAmount");
const category = document.getElementById("category");

const addExpenseBtn = document.getElementById("addExpenseBtn");

const totalIncome = document.getElementById("totalIncome");
const totalExpense = document.getElementById("totalExpense");
const savings = document.getElementById("savings");

const expenseTableBody =
    document.getElementById("expenseTableBody");

const emptyMessage =
    document.getElementById("emptyMessage");

const categoryContainer =
    document.getElementById("categoryContainer");


// Set income
setIncomeBtn.addEventListener("click", function () {

    const enteredIncome = Number(incomeInput.value);

    if (enteredIncome <= 0) {
        alert("Please enter a valid income.");
        return;
    }

    income = enteredIncome;

    updateSummary();
});


// Add expense
addExpenseBtn.addEventListener("click", function () {

    const name = expenseName.value.trim();
    const amount = Number(expenseAmount.value);
    const selectedCategory = category.value;


    // Validation
    if (name === "") {
        alert("Please enter the expense name.");
        return;
    }

    if (amount <= 0) {
        alert("Please enter a valid amount.");
        return;
    }

    if (selectedCategory === "") {
        alert("Please select a category.");
        return;
    }


    // Create expense object
    const expense = {
        name: name,
        amount: amount,
        category: selectedCategory
    };


    // Add expense to array
    expenses.push(expense);


    // Clear inputs
    expenseName.value = "";
    expenseAmount.value = "";
    category.value = "";


    // Update application
    displayExpenses();
    updateSummary();
    displayCategories();

});


// Calculate total expenses
function calculateTotalExpenses() {

    let total = 0;

    for (let i = 0; i < expenses.length; i++) {

        total += expenses[i].amount;

    }

    return total;
}


// Update summary
function updateSummary() {

    const total = calculateTotalExpenses();

    const savedAmount = income - total;


    totalIncome.textContent =
        "₹" + income.toFixed(2);

    totalExpense.textContent =
        "₹" + total.toFixed(2);

    savings.textContent =
        "₹" + savedAmount.toFixed(2);
}


// Display expenses
function displayExpenses() {

    expenseTableBody.innerHTML = "";


    if (expenses.length === 0) {

        emptyMessage.style.display = "block";

        return;
    }


    emptyMessage.style.display = "none";


    for (let i = 0; i < expenses.length; i++) {

        const expense = expenses[i];

        const row = document.createElement("tr");


        row.innerHTML = `
            <td>${expense.name}</td>

            <td>${expense.category}</td>

            <td>₹${expense.amount.toFixed(2)}</td>

            <td>
                <button
                    class="delete-btn"
                    onclick="deleteExpense(${i})">
                    Delete
                </button>
            </td>
        `;


        expenseTableBody.appendChild(row);
    }
}


// Delete expense
function deleteExpense(index) {

    expenses.splice(index, 1);

    displayExpenses();
    updateSummary();
    displayCategories();
}


// Display category-wise expenses
function displayCategories() {

    const categoryTotals = {};


    // Calculate totals for each category
    for (let i = 0; i < expenses.length; i++) {

        const expense = expenses[i];


        if (categoryTotals[expense.category]) {

            categoryTotals[expense.category] +=
                expense.amount;

        } else {

            categoryTotals[expense.category] =
                expense.amount;
        }
    }


    categoryContainer.innerHTML = "";


    // Display categories
    for (const categoryName in categoryTotals) {

        const card =
            document.createElement("div");

        card.className = "category-card";


        card.innerHTML = `
            <h3>${categoryName}</h3>
            <p>₹${categoryTotals[categoryName].toFixed(2)}</p>
        `;


        categoryContainer.appendChild(card);
    }
}
