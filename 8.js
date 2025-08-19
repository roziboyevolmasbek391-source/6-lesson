let num = prompt(" ikki xonali son kirit: ");
num = Number(num);

let onlik = Math.floor(num/10);
let birlik = (num%10);
let sum = birlik * 10  + onlik;
alert("yigindi: " + sum);