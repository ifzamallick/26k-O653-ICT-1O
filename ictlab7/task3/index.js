function checkScope() {
  if (true) {
    var x = "I am var";
    let y = "I am let";
  }

  console.log(x);
}

checkScope();

console.log(hoistedVar);
var hoistedVar = 100;

let hoistedLet = 200;
console.log(hoistedLet);