alert("Esto es javaScript");

document.write("Cabecera del <br> documento <br>");
alert("Esto va en la 1ª linea, \n y esto va en la 2ª linea");

var edad = 17;
var saludo = "Tengo 17 años";
var esEstudiante = true;
document.write(saludo, "<br>");

var precioProducto =15;
var cantidadComprada =3;
var costeTotal = precioProducto * cantidadComprada;
var resumen="El coste total de su compra es: " + costeTotal + "euros.";
document.write(resumen);

var nombreUsuario = prompt("Por favor, introduce tu nombre:");
var mensajeBienvenida= " <br> Bienvenido/a a mí web,  " + nombreUsuario;
document.write(mensajeBienvenida);

var numeroAleatorio = Math.round(Math.random() * 10);
var resultadoTextual= "<br> El número aleatorio generado es: " + numeroAleatorio;
document.write(resultadoTextual);

var edadUsuario = parseInt(prompt("Dime tu edad:"));
if (edadUsuario >= 18) {
 document.write("<br> Acceso concedido: Eres mayor de edad.<br>");
} else {
 document.write("<br> Acceso denegado: Eres menor de edad.<br>");
} 

var contador= 1;
while(contador <= 10) {
  document.write("Elemento número " + contador + "<br>");
  contador = contador + 1;
}

function ejecutarMensaje() {
  alert("¡Estupendo! El botón ha ejecutado la función correctamente.");
}

function escribe() {
  var textoIngresado= document.getElementsByName("cuadro1")[0].value;
document.write("<br>Has indicado que tu asignatura favorita es: " +  textoIngresado);
}
