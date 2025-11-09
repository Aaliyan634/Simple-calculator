function add() {
    let add1 = document.getElementById("add1").value;
    let add2 = document.getElementById("add2").value;
    let sum = Number (add1) + Number (add2)
    document.getElementById("add").innerText = sum;
}
function sub(){
    let sub1 = document.getElementById("sub1").value;
    let sub2 = document.getElementById("sub2").value;
    let sum1 = Number (sub1) - Number (sub2);
    document.getElementById("sub").innerText = sum1;
}
function mul (){
    let mul1 = document.getElementById("mul1").value;
    let mul2 = document.getElementById("mul2").value;
    let sum3 = Number (mul1) * Number(mul2);
    document.getElementById("mul").innerText = sum3;
}
function div () {
    let div1 = document.getElementById("dev1").value;
    let div2 = document.getElementById("dev2").value;
    let sum4 = Number (div1) / Number (div2);
    document.getElementById("result").innerText = sum4;
}