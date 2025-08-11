function calculate(op) {
    let n1 = parseFloat(document.getElementById("num1").value);
    let n2 = parseFloat(document.getElementById("num2").value);
    let res = "";

    if (isNaN(n1) || isNaN(n2)) {
        res = "Enter numbers!";
    } else {
        if (op === "+") res = n1 + n2;
        if (op === "-") res = n1 - n2;
        if (op === "*") res = n1 * n2;
        if (op === "/") res = n2 !== 0 ? n1 / n2 : "Error";
    }
    document.getElementById("result").innerText = res;
}
