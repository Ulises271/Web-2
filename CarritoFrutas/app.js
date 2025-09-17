const frutas = [];
const fruta = prompt("¿Quieres agregar una fruta a tu carrito?");
frutas.push(fruta);
while (confirm("¿Quieres agregar otra fruta?")) {
  const fruta = prompt("¿Qué otra fruta quieres agregar?");
  frutas.push(fruta);
}
console.log("frutas en su carrito ");
for (let fruta of frutas) {
  console.log(fruta);
}