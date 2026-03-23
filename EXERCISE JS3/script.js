let numbers = [];

function insertNumber() {
    let input = document.getElementById("numberInput").value;

    if (input === "") return;

    let num = Number(input);
    numbers.push(num);

    displayNumbers();
    document.getElementById("numberInput").value = "";
}

function deleteAll() {
    numbers = [];
    displayNumbers();
}

function displayNumbers() {
    document.getElementById("numbersList").textContent = numbers.join(", ");

    if (numbers.length === 0) {
        document.getElementById("sum").textContent = "";
        document.getElementById("highest").textContent = "";
        document.getElementById("lowest").textContent = "";
        return;
    }

    let sum = numbers.reduce((a, b) => a + b, 0);
    let highest = Math.max(...numbers);
    let lowest = Math.min(...numbers);

    document.getElementById("sum").textContent = sum;
    document.getElementById("highest").textContent = highest;
    document.getElementById("lowest").textContent = lowest;
}