// Clase base
class Animal {
  constructor(nombre) {
    this.nombre = nombre;
  }

  hablar() {
    return `${this.nombre} hace un sonido.`;
  }
}

// Clases hijas
class Perro extends Animal {
  hablar() {
    return `${this.nombre} dice: ¡Guau!`;
  }
}

class Gato extends Animal {
  hablar() {
    return `${this.nombre} dice: ¡Miau!`;
  }
}

// Clases independientes
class Moto {
  constructor(marca, modelo) {
    this.marca = marca;
    this.modelo = modelo;
  }

  encender() {
    return `La moto ${this.marca} ${this.modelo} está encendida.`;
  }
}

class Guitarra {
  constructor(marca, tipo) {
    this.marca = marca;
    this.tipo = tipo;
  }

  tocar() {
    return `Tocando la guitarra ${this.marca} (${this.tipo}).`;
  }
}

class Televisor {
  constructor(marca, pulgadas) {
    this.marca = marca;
    this.pulgadas = pulgadas;
  }

  encender() {
    return `El televisor ${this.marca} de ${this.pulgadas}" está encendido.`;
  }
}

// Funciones para los botones
function mostrarResultado(texto) {
  document.getElementById("resultado").innerHTML = `<p>${texto}</p>`;
}

function accionPerro() {
  const perro = new Perro("Firulais");
  mostrarResultado(perro.hablar());
}

function accionGato() {
  const gato = new Gato("Michi");
  mostrarResultado(gato.hablar());
}

function accionMoto() {
  const moto = new Moto("Yamaha", "MT-07");
  mostrarResultado(moto.encender());
}

function accionGuitarra() {
  const guitarra = new Guitarra("Fender", "eléctrica");
  mostrarResultado(guitarra.tocar());
}

function accionTelevisor() {
  const tv = new Televisor("Samsung", 55);
  mostrarResultado(tv.encender());
}
