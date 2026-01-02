var miVariable = 10; // variable global

// function miFuncion() {
//   var miVariable = 5; // declarando "nueva" variable local
//   console.log(miVariable);
// }
// // miFuncion();

// console.log(miVariable);
// miFuncion();
// console.log(miVariable);

function miFuncion() {
  miVariable = 5; // asignarle un nuevo valor
  console.log(miVariable);
}

console.log(miVariable);
miFuncion();
console.log(miVariable);
