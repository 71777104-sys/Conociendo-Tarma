"use strict";

/*=========================================================
                    QUIZ
=========================================================*/

let preguntaActual = null;

/*=========================================================
            INICIAR PREGUNTA
=========================================================*/

function iniciarPregunta(lugar){

    preguntaActual = App.preguntas.find(

        p => p.lugar === lugar.id

    );

    if(!preguntaActual){

        Swal.fire({

            icon:"info",

            title:"Sin preguntas",

            text:"Este lugar aún no tiene preguntas."

        });

        return;

    }

    document
        .getElementById("quiz")
        .classList.add("active");

    document
        .getElementById("question")
        .textContent =
        preguntaActual.pregunta;

    const answers = document.getElementById("answers");

    answers.innerHTML = "";

    preguntaActual.opciones.forEach((texto,indice)=>{

        const boton = document.createElement("button");

        boton.className="answer";

        boton.textContent=texto;

        boton.onclick=()=>{

            responderPregunta(indice);

        };

        answers.appendChild(boton);

    });

}
/*=========================================================
            RESPONDER
=========================================================*/

function responderPregunta(respuesta){

    document

        .getElementById("quiz")

        .classList.remove("active");

    const correcta =

        respuesta === preguntaActual.correcta;

    if(correcta){

        respuestaCorrecta();

    }

    else{

        respuestaIncorrecta();

    }

}
/*=========================================================
        RESPUESTA CORRECTA
=========================================================*/

function respuestaCorrecta(){

    reproducirCorrecto();

    lanzarConfeti();

    efectoCorrecto();

    Swal.fire({

        icon:"success",

        title:"¡Correcto!",

        text:"Excelente respuesta."

    });

    sumarPuntos();

    aumentarProgreso();

    actualizarHUD();

    completarLugar(

        App.lugarActual.id

    );

    guardarPartida();

    verificarFinal();

}
/*=========================================================
        RESPUESTA INCORRECTA
=========================================================*/

function respuestaIncorrecta(){

    reproducirIncorrecto();

    efectoError();

    Swal.fire({

        icon:"error",

        title:"Respuesta incorrecta",

        text:"Lee nuevamente la información e inténtalo otra vez."

    });

}
/*=========================================================
        CERRAR QUIZ
=========================================================*/

function cerrarQuiz(){

    document

        .getElementById("quiz")

        .classList.remove("active");

}
