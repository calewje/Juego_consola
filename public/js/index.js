
/* 
let mivariable = 0;
mivariable = "2";

const datos = 100;
console.log(datos);

//constante  almacena una funcion flecha
// rapido de escribir   optimo
const mostrarAlerta = () =>{
    alert("funcion moderna");
}

mostrarAlerta();
const mostrarConsola = () =>{
    alert("consola");
}


mostrarConsola();

// al ser solo una instruccion se ahorran las llaves
//const saludar = () =>console.log("Hola");
//console ---> recibe cualquier valor solo los separas con una coma ,
//const saludar = nombre =>console.log("Hola" ,nombre); --> funcion optimisada
const saludar = nombre =>console.log("Hola" ,nombre);
saludar("karen");

const saludar = (nombre) =>{
    const edad = (datoEdad)=>{
        return datoEdad;
    }
    
    console.log("Hola" ,nombre,edad(100));
}
saludar("karen"); */

/*
    # Octener fecha actual #
    const fechaActual = new Date();
    let dia = date.getDate();
    let mes = date.getMonth() + 1;
    let year = date.getFullYear(); 
*/


// TAREA :
/*
 const dividir = (fecha)=>{
    
    let fechaNacimiento = fecha.split("-");
    const fechaActual = new Date();
    
    if(fechaNacimiento[1] <= fechaActual.getMonth()+1){
        if(fechaNacimiento[0]<=fechaActual.getDate()){
            let edad = fechaActual.getFullYear()-fechaNacimiento[2];
            console.log("Edad: ",edad);
        }else if(fechaNacimiento[0]>=fechaActual.getDate()){
            let edad = fechaActual.getFullYear()-fechaNacimiento[2] -1;
            console.log("Edad: ",edad);
        }
        
    }else if(fechaNacimiento[1]>=fechaActual.getMonth()+1 && fechaNacimiento[2]<fechaActual.getFullYear()){
        let edad = fechaActual.getFullYear()-fechaNacimiento[2]-1;
            console.log("Edad: ",edad);
    }else{
        console.log("Tiene menos que 12 meses");
    }

    //console.log(fechaNacimiento, day);
}

let fech= prompt("Ingresa tu fecha de nacimiento day-Month-year");

dividir(fech);

*/

 


//003  FUNCIONES CON PARAMETROS POR DEFECTO
/*      al no pasarle un dato 
        tomara por defecto el valor que le pongamos nosotros en los parametros de la funcion
        estos tambien respetaran el tipo de dato que necesitamos
        Pero si le pasamos datos por los parametros los tomara  
const saludar = (nombre = "anonimo", edad="sin edad") =>{
    console.log("Hola" ,nombre, edad);
}
saludar("china",20);
*/

//funciones de flechan con una sola linea
/*      se puede omitir la {}
        tambien los patametros () pero si no tiene un valor definido 
        => lo que siga despues de la linea lo regresa automaticamente
        se puede cerrar con ; o dejar sin el DE PREFERENCIA DEJAR EL ; 
*/

/* // Funcion si llevas parentecis 
const saludar = (nombre = "anonimo") => "HOLA " + nombre.toUpperCase();
console.log(saludar());

//ARREGLO
let arreglo = ["coca","pessi","jarito","mirinda"];
//creara una especie de arreglo
//  desestructuracion
//      permite dar espacio a cada dato ingresado

const [m1,m2,m3,m4] = arreglo;

console.log(arreglo[2]);
console.log(m3); */

// ARREGLO MAP
// map regresara un valor
// Similar a for witch
// solo se puede utilizar en arreglos NO en objetos
/* arreglo.map((marca, index)=>{
    console.log(index + ") La marca es: " + marca.toUpperCase());
})

let arreglo2 = arreglo.map((marca, index)=>{
    //console.log(index + ") La marca es: " + marca.toUpperCase());
    return marca.toUpperCase();
})
let arreglo3 = arreglo.map(marca=> marca.toUpperCase());
    //console.log(index + ") La marca es: " + marca.toUpperCase());
    


console.log(arreglo);
console.log(arreglo2);
console.log(arreglo3); */

//OBJETOS
//  llevan {}
//
/* const objeto = {
    // nombre de key
    "nombre":"china",
    "semestre":7,
    "carrera":"Sistemas",
    "horas":[1,2,3,4]
}; */

//desestructuracion
// debe llevar el nombre de la keys(variables) no importa el orden 
// puedes sacar las avriables que quieras 
//                                      esto aplica por que es un objeto
//let {nombre, semestre, carrera, horas, edad = 0} = objeto;
/* let [h1,h2,h3,h4] = horas;
console.log(h2);
console.log(edad);
console.log(nombre);
 */



//  ARREGLO DE OBJETOS
let datos_generales=[
    { 
    "nombre":"ana",
    "semestre":5,
    "carrera":"Sistemas",
    "horas":[1,2,3,4]
    },{
    
    "nombre":"jose",
    "semestre":7,
    "carrera":"Sistemas",
    "horas":[1,3,4]
    },{
    
    "nombre":"luis",
    "semestre":9,
    "carrera":"Sistemas",
    "horas":[2,3,4]
    },
];

const mostar_datos = () =>{
    datos_generales.map(({nombre, semestre, carrera, horas})=>{
        console.log(`
            Nombre, ${nombre}
            Semestre: ${semestre}
            Carrera: ${carrera}
            Horas: ${horas.map(horas =>`h:${(horas)}`   )};
            `);
        
        /* console.log("Nombre: ",nombre);
        console.log("Semestre: ",semestre);
        console.log("Carrera: ",carrera);
        console.log("Horas: ");
        horas.map(hora => console.log(hora)); */
        
    });
}
    
    /* const btnIngresar = document.getElementById("btn_ingresar");
    btnIngresar.addEventListener('click', function() {
        const nombre = document.getElementById("nombre");
        const semestre = parseInt(document.getElementById("semestre"));
        const carrera = document.getElementById("carrera");
        const horas = document.getElementById("horas").value.split(",").map(h => parseInt(h));
    
        const alumno = { nombre, semestre, carrera, horas };
        datos_generales.push(alumno);
    
        console.log(datos_generales);
        
    }); */


let btn1 =document.getElementById('btn_ingresar');

btn1.addEventListener("click", ()=>{
    const data={};
    let arreglo= document.getElementById("hora").value;
    data['nombre'] = document.getElementById("alumno").value;
    data['semestre'] = document.getElementById("semestre").value;
    data['carrera'] = document.getElementById("carrera").value;
    data['horas'] =  arreglo.split(",");

    datos_generales.push(data);
    mostar_datos();
});

let arreglo =[1,2,3,4];
console.log(arreglo);
// copiamos la dirrecion de memoria
// como desempaquetar un arreglo    ... o   enpaquetar
let arreglo2 = [...arreglo];
console.log("arreglo original ", arreglo);
console.log("arreglo copia ", arreglo2);
arreglo2.push(5);
arreglo.push(6);
console.log("arreglo original ", arreglo);
console.log("arreglo copia ", arreglo2);


///////
// argumentos multiples
// paraetros sprit y rest
/* 
let arreglos= [1,2,3,4];
let arreglos1= [5,6,7,8];
let arreglos2= [];

console.log(arreglos);
console.log(arreglos1);
arreglos2 =[...arreglos, ...arreglos1];
console.log(arreglos2); */

/*  
    ... -> modificadores
    puedes pasar cualquie cabtidad y lo convierte en un arreglo
    */
    const funcion_multiple_arg =(...dato)=>{
        let [dt1, dt2, dt3]= dato;
        console.log(dt1);
        console.log(dt2);
        console.log(dt3);
        //console.log(dato.map(dt=>dt));
        dato.map(dt=>console.log(dt));
    }
    // desenpaquetar arreglos
    funcion_multiple_arg(...["lo que sea",2,"sis"]);