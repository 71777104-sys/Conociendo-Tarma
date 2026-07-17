"use strict";

/*=========================================================
                MAPA
=========================================================*/

const iconoRojo = new L.Icon({
    iconUrl: "img/iconos/marker-red.png",
    shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",

    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

const iconoAmarillo = new L.Icon({
    iconUrl: "img/iconos/marker-yellow.png",
    shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",

    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

const iconoVerde = new L.Icon({
    iconUrl: "img/iconos/marker-green.png",
    shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",

    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

/*=========================================================
                INICIALIZAR MAPA
=========================================================*/

function inicializarMapa(){

    App.map = L.map("map",{

        zoomControl:true,

        minZoom:16,

        maxZoom:20

    });

    App.map.setView(

        [-11.4189,-75.6897],

        17

    );

    L.tileLayer(

        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",

        {

            attribution:"© OpenStreetMap"

        }

    ).addTo(App.map);

}

/*=========================================================
                MARCADORES
=========================================================*/

function crearMarcadores(){

    App.lugares.forEach(lugar=>{

        const marker=L.marker(

            [

                lugar.lat,

                lugar.lng

            ],

            {

                icon:iconoRojo

            }

        ).addTo(App.map);

        marker.bindTooltip(

            lugar.nombre,

            {

                direction:"top",

                offset:[0,-20]

            }

        );

        marker.on(

            "click",

            ()=>{

                App.lugarActual=lugar;

                App.marcadorActual=marker;

                marker.setIcon(

                    iconoAmarillo

                );

                abrirPanel(

                    lugar

                );

            }

        );

        lugar.marker=marker;

    });

}

/*=========================================================
        MARCADOR COMPLETADO
=========================================================*/

function completarLugar(id){

    const lugar=

        App.lugares.find(

            l=>l.id===id

        );

    if(!lugar){

        return;

    }

    if(lugar.marker){

        lugar.marker.setIcon(

            iconoVerde

        );

    }

    lugar.visitado=true;

}

/*=========================================================
            CENTRAR MAPA
=========================================================*/

function irLugar(id){

    const lugar=

        App.lugares.find(

            l=>l.id===id

        );

    if(!lugar){

        return;

    }

    App.map.flyTo(

        [

            lugar.lat,

            lugar.lng

        ],

        18,

        {

            duration:1.4

        }

    );

}

/*=========================================================
            DESBLOQUEAR MAPA
=========================================================*/

function desbloquearMapa(){

    App.map.dragging.enable();

    App.map.scrollWheelZoom.enable();

    App.map.doubleClickZoom.enable();

}

/*=========================================================
            BLOQUEAR MAPA
=========================================================*/

function bloquearMapa(){

    App.map.dragging.disable();

    App.map.scrollWheelZoom.disable();

    App.map.doubleClickZoom.disable();

}