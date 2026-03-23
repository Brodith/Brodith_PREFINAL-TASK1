function generateFullName() {
    let first = document.getElementById("firstName").value;
    let middle = document.getElementById("middleName").value;
    let last = document.getElementById("lastName").value;

    let full = first + " " + middle + " " + last;
    document.getElementById("fullName").textContent = full;
}

function clearNames() {
    document.getElementById("firstName").value = "";
    document.getElementById("middleName").value = "";
    document.getElementById("lastName").value = "";
    document.getElementById("fullName").textContent = "";
}