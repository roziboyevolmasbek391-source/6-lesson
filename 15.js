let num = prompt(" Uch xonali son kirit: ");
num = Number(num);

let yuzlik = Math.floor(num / 100);
let onlik = Math.floor((num % 100) / 10);
let birlik = (num % 10);

sum = onlik * 100 + yuzlik * 10 + birlik;
alert("yigindi: " + sum);