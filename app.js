var cantidad = parseInt(prompt("Ingrese la cantidad de palabras: "));

let list = [];

for (let i = 0; i < cantidad; i++) {
    let contador = i + 1;
    var palabra = prompt("Ingrese palabra número " + contador + ": ");
    list.push(palabra);
}

const contarVocales = (palabra) => {
    const vocales = 'aeiouáéíóú'; 
    let cantidadVocales = 0;

    for (const letra of palabra.toLowerCase()) {
        if (vocales.includes(letra)) {
            cantidadVocales++;
        }
    }
    return cantidadVocales;
};

const palabraNueva = list.join(" ");
const vocales = contarVocales(palabraNueva);

console.log("La cantidad total de vocales en las palabras ingresadas es: " + vocales);

document.getElementById("resultado").innerHTML =
    "La cantidad total de vocales en las palabras ingresadas es: " + vocales;
