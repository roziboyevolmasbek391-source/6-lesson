let num = prompt(" Uch xonali son kirit: ");
num = Number(num);

let yuzlik = Math.floor(num / 10);
let birlik = Math.floor(num % 10);

sum = birlik * 100 + yuzlik;
alert("yigindi: " + sum);