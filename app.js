"use strict";

/*=========================================================
                CONOCIENDO TARMA
                APP PRINCIPAL
=========================================================*/

/*=========================================================
                ESTADO GLOBAL
=========================================================*/

const App={

    map:null,

    lugares:[],

    personajes:[],

    preguntas:[],

    fechas:[],

    curiosidades:[],

    marcadorActual:null,

    lugarActual:null,

    score:0,

    progreso:0,

    tiempo:0,

    intervalo:null,

    juegoFinalizado:false

};
/*=========================================================
                INICIO
=========================================================*/

document.addEventListener(

    "DOMContentLoaded",

    iniciarAplicacion

);

async function iniciarAplicacion(){

    try{

        await cargarDatos();

        inicializarMapa();

        crearMarcadores();

        cargarPartida();

        restaurarMarcadores();

        actualizarHUD();

        iniciarCronometro();

    }

    catch(error){

        console.error(error);

        Swal.fire({

            icon:"error",

            title:"Error",

            text:error.message

        });

    }

    finally{

        ocultarLoader();

    }

}
/*=========================================================
            CARGAR JSON
=========================================================*/

async function cargarDatos(){

    const archivos=[

        "data/lugares.json",

        "data/personajes.json",

        "data/preguntas.json",

        "data/fechas.json",

        "data/curiosidades.json"

    ];

    const respuestas=await Promise.all(

        archivos.map(

            ruta=>fetch(ruta)

        )

    );

    respuestas.forEach(r=>{

        if(!r.ok){

            throw new Error(

                "No se pudo cargar "+r.url

            );

        }

    });

    App.lugares=

        await respuestas[0].json();

    App.personajes=

        await respuestas[1].json();

    App.preguntas=

        await respuestas[2].json();

    App.fechas=

        await respuestas[3].json();

    App.curiosidades=

        await respuestas[4].json();

}
/*=========================================================
            LOADER
=========================================================*/

function ocultarLoader(){

    const loader=

        document.getElementById("loader");

    loader.style.opacity="0";

    setTimeout(()=>{

        loader.style.display="none";

    },500);

}
/*=========================================================
                HUD
=========================================================*/

function actualizarHUD(){

    document.getElementById(

        "score"

    ).textContent=

        App.score;

    document.getElementById(

        "progress"

    ).textContent=

        App.progreso+

        "/"+

        App.lugares.length;

}
/*=========================================================
            FINALIZAR JUEGO
=========================================================*/

function verificarFinal(){

    if(

        App.progreso<

        App.lugares.length

    ){

        return;

    }

    App.juegoFinalizado=true;

    detenerCronometro();

    mostrarTiempoFinal();

    reproducirVictoria();

    celebrarFinal();

    detenerMusica();

    document

    .getElementById(

        "finish"

    )

    .classList.add(

        "active"

    );

    document

    .getElementById(

        "finalScore"

    )

    .textContent=

        App.score;

}
/*=========================================================
            REINICIAR
=========================================================*/

document

.getElementById(

"restart"

)

.addEventListener(

"click",

()=>{

    reiniciarJuego();

});