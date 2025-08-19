let num = prompt(" Uch xonali son kirit: ");
num = Number(num);

let yuzlik = Math.floor(num / 100);
let onlik = Math.floor(num % 100);

sum = onlik * 10 + yuzlik;
alert("yigindi: " + sum);