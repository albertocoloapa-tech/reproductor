
const canciones = [

{

nombre:"The Desolate Hope",

video:"video1.mp4",

gif:"gif1.gif",

info:"basada en el juego creado por scott cawthon"

},

{

nombre:"FNAF 10 ANIVERSARY",

video:"video2.mp4",

gif:"gif2.gif",

info:"remix por los 10 años"

},

{

nombre:"Freezer",

video:"video3.mp4",

gif:"gif3.gif",

info:"cancion usada en la pelicula la ressureccion de freezer"

},

{

nombre:"Creative control",

video:"video4.mp4",

gif:"gif4.gif",

info:"cancion usada en puzzle control"

},

{

nombre:"MI corazon encantado",

video:"video5.mp4",

gif:"gif5.gif",

info:"openning del dragon ball gt"

}

];

function irCancion(num){

document.getElementById("transicion").style.display = "block";

setTimeout(()=>{

window.location.href =
"reproductor.html?cancion=" + num;

},1000);

}

const parametros =
new URLSearchParams(window.location.search);

const numero =
parametros.get("cancion");

if(numero){

const cancion =
canciones[numero - 1];

document.getElementById("nombre").innerHTML =
cancion.nombre;

document.getElementById("info").innerHTML =
cancion.info;

document.getElementById("gif").src =
cancion.gif;

const video =
document.getElementById("video");

const estado =
document.getElementById("estado");

video.src = cancion.video;

video.addEventListener("canplay", function(){

estado.innerHTML =
" Video cargado";

});

document.getElementById("descargar").href =
cancion.video;

}