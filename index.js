let one = document.getElementById("one");
let two = document.getElementById("two");
let output = document.getElementById("output");

function doAdd(){
    let result = Number(one.value) + Number(two.value);
    showResult(result);
}

function doSub() {
    let result = Number(one.value) - Number(two.value);
    showResult(result);
}

function doMul() {
    let result = Number(one.value) * Number(two.value);
    showResult(result);
}

function doDiv() {
    let result = Number(one.value) / Number(two.value);
    showResult(result);
}

// power using a for() loop only
function power() {
    let base = Number(one.value);
    let exp = Number(two.value);
    let result = 1;

    if (exp >= 0) {
        for (let i = 0; i < exp; i++) {
            result = result * base;
        }
    } else {
        // handle negative exponents: 1 / (base^exp)
        for (let i = 0; i < -exp; i++) {
            result = result * base;
        }
        result = 1 / result;
    }
    showResult(result);
}

function clearAll() {
    one.value = "";
    two.value = "";
    output.innerHTML = "";
}

// helper to display result, with red if negative
function showResult(result) {
    output.innerHTML = String(result);
    if (result < 0) {
        document.getElementById("output").style.color = "red";
    } else {
        document.getElementById("output").style.color = "black";
    }
}