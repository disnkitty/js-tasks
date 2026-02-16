function outer() {
  let x = 0;
  return function inner() {
    x++;
    return x;
  };
}
const inc = outer()
console.log(inc());
console.log(inc());
console.log(inc());