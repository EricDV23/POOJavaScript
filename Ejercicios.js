//NIVEL 1:
console.log("--- Nivel 1 ---");
const auto = {
    marca: "Toyota",
    modelo: "Corolla",
    arrancar: function() {
        return `El ${this.marca} ${this.modelo} ha arrancado.`;
    }
};

console.log(auto.marca); 
console.log(auto.arrancar());


//NIVEL 2:
console.log("\n--- Nivel 2 ---");
function Persona(nombre, edad) {
    this.nombre = nombre;
    this.edad = edad;
    this.saludar = function() {
        return `Hola, mi nombre es ${this.nombre} y tengo ${this.edad} años.`;
    };
}

const persona1 = new Persona("Eric", 26);
const persona2 = new Persona("Bruno", 23);

console.log(persona1.saludar());
console.log(persona2.saludar());


//NIVEL 3:
console.log("\n--- Nivel 3 ---");
Persona.prototype.caminar = function() {
    return `${this.nombre} está caminando...`;
};

console.log(persona1.caminar()); 
console.log(persona2.caminar());


//NIVEL 4:
console.log("\n--- Nivel 4 ---");
class Animal {
    constructor(nombre) {
        this.nombre = nombre;
    }

    hacerSonido() {
        return `${this.nombre} hace un sonido genérico.`;
    }
}

class Perro extends Animal {
    constructor(nombre, raza) {
        super(nombre);
        this.raza = raza;
    }

    hacerSonido() {
        return `${this.nombre} (un ${this.raza}) dice: ¡Guau!`;
    }
}

const miPerro = new Perro("Raika", "Pitbull");
console.log(miPerro.hacerSonido());


//NIVEL 5:
class CuentaBancaria {
    #saldo; 

    constructor(saldoInicial) {
        this.#saldo = saldoInicial;
    }

    depositar(monto) {
        if (monto > 0) {
            this.#saldo += monto;
            console.log(`Depósito exitoso de $${monto}.`);
        } else {
            console.log("El monto a depositar debe ser positivo.");
        }
    }

    retirar(monto) {
        if (monto > this.#saldo) {
            console.log("Fondos insuficientes para realizar el retiro.");
        } else if (monto <= 0) {
            console.log("El monto a retirar debe ser mayor a cero.");
        } else {
            this.#saldo -= monto;
            console.log(`Retiro exitoso de $${monto}.`);
        }
    }

    verSaldo() {
        return `Saldo disponible: $${this.#saldo}`;
    }
}

const miCuenta = new CuentaBancaria(1000);
console.log(miCuenta.verSaldo());
miCuenta.depositar(500);
miCuenta.retirar(300);
console.log(miCuenta.verSaldo()); 

console.log(miCuenta.saldo); 