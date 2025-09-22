

const mostrar_alerta = () =>{
    alert("Mensaje desde alerta");

}

const mostrar_consola = ()=>{
    console.log("mensaje desde consoña")
}

let vidaPj1 = 1000;
let vidaPj2 = 1000;

const da_pj1 = () => {
  let ataque1 = prompt("Pj1 vida: " + vidaPj1 + "\n Escoge un ataque \n Ataques: primero, segundo, tercero ");
  let dano = 0;

  if (ataque1 === "primero") {
    dano = 300;
  } else if (ataque1 === "segundo") {
    dano = 450;
  } else if (ataque1 === "tercero") {
    dano = 560;
  } else {
    alert("No existe ataque");
    return vidaPj2; 
  }

  vidaPj2 = Math.max(vidaPj2 - dano, 0); 
  console.log("Vida de Pj2: ", vidaPj2);
  return vidaPj2;
};

const da_pj2 = () => {
  let ataque2 = prompt("Pj2 vida: " + vidaPj2 + "\n Escoge un ataque \n Ataques: primero, segundo, tercero ");
  let dano = 0;

  if (ataque2 === "primero") {
    dano = 300;
  } else if (ataque2 === "segundo") {
    dano = 450;
  } else if (ataque2 === "tercero") {
    dano = 560;
  } else {
    alert("No existe ataque");
    return vidaPj1;
  }

  vidaPj1 = Math.max(vidaPj1 - dano, 0);
  console.log("Vida de Pj1: ", vidaPj1);
  return vidaPj1;
};

const juego = () => {
  while (vidaPj1 > 0 && vidaPj2 > 0) {
    da_pj1();
    if (vidaPj2 <= 0) {
      alert("Pj2 ha sido derrotado");
      break;
    }
    da_pj2();
    if (vidaPj1 <= 0) {
      alert("Pj1 ha sido derrotado");
      break;
    }
  }
};

export{mostrar_alerta,mostrar_consola, juego};
