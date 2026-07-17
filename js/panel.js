"use strict";

/*=========================================================
                    PANEL LATERAL
=========================================================*/

const panel = document.getElementById("panel");

const btnCerrar = document.getElementById("closePanel");

/*=========================================================
                ABRIR PANEL
=========================================================*/

function abrirPanel(lugar){

    panel.classList.add("active");

    document.getElementById("streetName").textContent =
        lugar.nombre;

    document.getElementById("streetImage").src =
        lugar.imagen;

    document.getElementById("streetLocation").textContent =
        lugar.ubicacion;

    document.getElementById("streetHistory").textContent =
        lugar.historia;

    document.getElementById("streetRepresents").textContent =
        lugar.representa;

    document.getElementById("streetWhy").textContent =
        lugar.porque;

    document.getElementById("streetMessage").textContent =
        lugar.mensaje;

    cargarPersonaje(lugar.personaje);

    cargarFechas(lugar.id);

    cargarCuriosidad(lugar.id);

    cargarAudio(lugar.audio);

    cargarVideo(lugar.video);

    document.getElementById("startQuiz").onclick = () => {

        iniciarPregunta(lugar);

    };

}

/*=========================================================
                CERRAR PANEL
=========================================================*/

btnCerrar.addEventListener("click", cerrarPanel);

function cerrarPanel(){

    panel.classList.remove("active");
    efectoPanel();

}

/*=========================================================
                PERSONAJE
=========================================================*/

function cargarPersonaje(id){

    const personaje = App.personajes.find(

        p => p.id === id

    );

    if(!personaje) return;

    document.getElementById("characterImage").src =
        personaje.imagen;

    document.getElementById("characterName").textContent =
        personaje.nombre;

    document.getElementById("characterBio").textContent =
        personaje.descripcion;

}

/*=========================================================
                FECHAS IMPORTANTES
=========================================================*/

function cargarFechas(idLugar){

    const lista = document.getElementById("importantDates");

    lista.innerHTML = "";

    const fechas = App.fechas.filter(

        f => f.lugar === idLugar

    );

    fechas.forEach(fecha => {

        const li = document.createElement("li");

        li.textContent =
            fecha.fecha + " - " + fecha.evento;

        lista.appendChild(li);

    });

}

/*=========================================================
                CURIOSIDAD
=========================================================*/

function cargarCuriosidad(idLugar){

    const curiosidad = App.curiosidades.find(

        c => c.lugar === idLugar

    );

    document.getElementById("curiosity").textContent =

        curiosidad ?

        curiosidad.texto :

        "Sin información.";

}

/*=========================================================
                AUDIO
=========================================================*/

function cargarAudio(ruta){

    const audio = document.getElementById("audioPlayer");

    audio.src = ruta;

    audio.load();

}

/*=========================================================
                VIDEO
=========================================================*/

function cargarVideo(ruta){

    const boton = document.getElementById("videoButton");

    boton.href = ruta;

    boton.target = "_blank";

    boton.rel = "noopener";
}

/*=========================================================
            ACTUALIZAR PANEL
=========================================================*/

function actualizarPanel(){

    if(App.lugarActual){

        abrirPanel(

            App.lugarActual

        );

    }

}