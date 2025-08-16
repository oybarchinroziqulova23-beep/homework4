let qiymat = prompt("Qiymat kiriting:");

if (qiymat === null || qiymat==" "){
  console.log("Hech qanday qiymat kiritilmadi.");
} 
else if (!isNaN(qiymat) && qiymat!=" ") {
  console.log("Bu raqam (number).");
} 
else {
  console.log("Bu matn (string).");
}