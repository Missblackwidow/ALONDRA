const imagenes = document.querySelectorAll(".hero-img");

let indiceActual = 0;

function cambiarImagen() {
    //Ocultamos la imagen actual
    imagenes[indiceActual].classList.remove("activa");

    //Pasamos a la siguiente imagen
    indiceActual++;

    //Calculamos el indice de la siguiente imagen
    if (indiceActual >= imagenes.length) {
        indiceActual = 0;
    }

    //Mostramos la siguiente imagen
    imagenes[indiceActual].classList.add("activa");
}

setInterval(cambiarImagen, 5000);
