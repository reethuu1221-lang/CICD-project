
function calculate() {
    let a = Number(document.getElementById("n1").value);
    let b = Number(document.getElementById("n2").value);

    let sum = a + b;

    document.getElementById("result").innerHTML =
        "Result: " + sum;
}
