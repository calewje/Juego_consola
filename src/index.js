// Programación orientado a objetos
// progamacion dura ->valores definidos
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

// nombre puro para exportar por defecto
import Main  from "./Main.js";
// nombre por llaves para mostrar un metodo especifico
import { juego,mostrar_consola} from "./Metodos.js";

class Persona extends Main {
    #nombre;
    #apellido;
    #edad;
    #sexo;

    // propiedades --> variables creadas dentro de clases
    //metodos
    //constructor -> funcion --> inicialización de constructor
    constructor(nombre, apellido, edad, sexo){
        // this -> propiedad -> apunta a la clase en general -> algo que ya existe enla clase
        super();
        this.#nombre = nombre;
        this.#apellido = apellido;
        this.#edad = edad;
        this.#sexo = sexo;
    }

    setmostrar(nombre, apellido, edad, sexo){
        this.#nombre = nombre;
        this.#apellido = apellido;
        this.#edad = edad;
        this.#sexo = sexo;
    }

    getmostrar(){
        
        return this.#nombre;
    }
    
    mostrar(){
        //comstrara el contenido
        //                  se sigue utilizando this
        console.log(`   
                        Nombre: ${this.#nombre}, 
                        Apellido: ${this.#apellido}, 
                        Edad: ${this.#edad}, 
                        Sexo: ${this.#sexo}`);
        this.#saludar();
    }

    // para hacer un metodo privado solo coloca #
    // solo se utilizan dentro de la clase
    #saludar(){
        console.log("Hola");
    }


}

let persona1 = new Persona("yo","lol",20,"F");

//instancia de clases
persona1.mostrar();
persona1.setmostrar("test","test1",10,"M");
persona1.mostrar();

persona1.mostrar_info();
//mostrar_alerta();
mostrar_consola();
juego();

//let validacion = true;
//let valor = validacion ? validacion == 1 ? "hola" : "adios";
//console.log(valor);


/* 
let objeto = new Main();
objeto.mostrar_info(); */

//encapsulamiento -> oculatar el codigo, proteger el codigo




