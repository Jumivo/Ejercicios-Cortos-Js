// 1. Tipos de Variables

// Ejercicio 1.1
var nombre = "Juan";
console.log(nombre);

nombre = "Carlos";
console.log(nombre);

// Ejercicio 1.2
const apellido = "Victoria";

// Ejercicio 1.3
if (false) {
    let edad = 20;
}

// 2. Tipos de Datos

// Ejercicio 2.1
let texto = "Hola";
let numero = 10;
let booleano = true;
let nulo = null;
let indefinido = undefined;

console.log(typeof texto);
console.log(typeof numero);
console.log(typeof booleano);
console.log(typeof nulo);
console.log(typeof indefinido);

// Ejercicio 2.2
let persona = { nombre: "Juan", edad: 20 };
let hobbies = ["futbol", "videojuegos", "música"];

console.log(typeof persona);
console.log(typeof hobbies);

// 3. Conversión de Tipos

// Ejercicio 3.1
let numero1 = 10;
let numero2 = "5";

console.log(numero1 + numero2);
console.log(numero1 * numero2);

// Ejercicio 3.2
console.log(String(25));
console.log(Number("100"));

console.log(Boolean(""));
console.log(Boolean("hola"));

// 4. Operadores y Control

// Ejercicio 4.1
console.log(10 === "10");
console.log(10 == "10");

// Ejercicio 4.2
let num = 7;

if (num % 2 === 0) {
    console.log("Es par");
} else {
    console.log("Es impar");
}

// Ejercicio 4.3
for (let i = 1; i <= 5; i++) {
    console.log(i);
}

// Ejercicio 4.4
try {
    throw new Error("Este es un error.");
} catch (error) {
    console.log("Ocurrió un error:", error.message);
}

// 5. Funciones

// Ejercicio 5.1
function multiplicar(a, b) {
    return a * b;
}
console.log(multiplicar(2, 3));

// Ejercicio 5.2
const multiplicar2 = (a, b) => a * b;
console.log(multiplicar2(4, 5));

// Ejercicio 5.3
const saludar = () => "¡Hola a todos!";
console.log(saludar());

// 6. Scope

// Ejercicio 6.1
let global = "Soy global";

function prueba() {
    let local = "Soy local";
    console.log(global);
    console.log(local);
}

prueba();

console.log(global);

// Ejercicio 6.2
let coche = {
    marca: "Toyota",
    mostrarMarca: function () {
        console.log(this.marca);
    }
};

coche.mostrarMarca();

// 7. Arrays

// Ejercicio 7.1
let frutas = ["Manzana", "Banana"];
console.log(frutas);

frutas.push("Naranja");
console.log(frutas);

frutas.pop();
console.log(frutas);

// Ejercicio 7.2
let numeros = [1, 2, 3];

let dobles = numeros.map(n => n * 2);
console.log(dobles);

let mayores = numeros.filter(n => n > 1);
console.log(mayores);

// Ejercicio 7.3
frutas.forEach(fruta => console.log(fruta));

let encontrada = frutas.find(f => f === "Banana");
console.log(encontrada);

let indice = frutas.findIndex(f => f === "Manzana");
console.log(indice);

// 8. Objetos y Clases

// Ejercicio 8.1
let libro = {
    titulo: "1984",
    autor: "George Orwell",
    mostrarInfo: function () {
        console.log(this.titulo + " - " + this.autor);
    }
};

libro.mostrarInfo();

// Ejercicio 8.2
class Animal {
    constructor(nombre) {
        this.nombre = nombre;
    }

    saludar() {
        return "Hola, soy " + this.nombre;
    }
}

let animal1 = new Animal("Firulais");
console.log(animal1.saludar());

// Ejercicio 8.3
class Perro extends Animal {
    constructor(nombre, raza) {
        super(nombre);
        this.raza = raza;
    }
}

let perro1 = new Perro("Max", "Labrador");
console.log(perro1.saludar());