let num = prompt(" Uch xonali son kirit: ");
num = Number(num);

let birlik = (num%10);
let onlik = Math.floor((num%100)/10);


alert("Result1: " + birlik  + "\nResult2: " + onlik);