/* ==========================================
   CAVPROPIEDADES
   MAIN.JS - BLOQUE 1
========================================== */

/* ==========================================
   MENU RESPONSIVE
========================================== */

const menuBtn = document.getElementById("menuBtn");
const nav = document.querySelector(".nav");

if (menuBtn) {

    menuBtn.addEventListener("click", () => {

        nav.classList.toggle("active");

    });

}

/* ==========================================
   BASE DE DATOS DE PROPIEDADES
========================================== */

const propiedades = [

{
    id:1,
    titulo:"Departamento Santa Elisa 460",
    tipo:"arriendo",
    precio:120,
    dormitorios:2,
    banos:1,
    metros:"33 m²",
    direccion:"Santa Elisa 460",
    descripcion:"A 3 cuadras del metro Lo Ovalle.",
    imagenes:[
        "../img/depto1/cocina.jpg",
        "../img/depto1/baño.jpg",
        "../img/depto1/pieza.jpg",
        "../img/depto1/oficina.jpg"
    ]
},

{
    id:2,
    titulo:"Departamento Centro Premium",
    tipo:"arriendo",
    precio:95,
    dormitorios:1,
    banos:1,
    metros:"50 m²",
    direccion:"Av. Ricardo Lyon 1874, Providencia",
    descripcion:"Ideal para ejecutivos y estudiantes.",
    imagenes:[
        "../img/depto2/1.jpg",
        "../img/depto2/2.jpg",
        "../img/depto2/3.jpg",
        "../img/depto2/4.jpg"
    ]
},

{
    id:3,
    titulo:"Departamento Familiar",
    tipo:"venta",
    precio:155,
    dormitorios:3,
    banos:2,
    metros:"110 m²",
    direccion:"Av. Ricardo Lyon 1874, Providencia",
    descripcion:"Amplio y cómodo para toda la familia.",
    imagenes:[
        "../img/depto3/1.jpg",
        "../img/depto3/2.jpg",
        "../img/depto3/3.jpg",
        "../img/depto3/4.jpg"
    ]
},

{
    id:4,
    titulo:"Penthouse Premium",
    tipo:"venta",
    precio:350,
    dormitorios:4,
    banos:3,
    metros:"220 m²",
    direccion:"Av. Ricardo Lyon 1874, Providencia",
    descripcion:"Penthouse de lujo con vista panorámica.",
    imagenes:[
        "../img/depto4/1.jpg",
        "../img/depto4/2.jpg",
        "../img/depto4/3.jpg",
        "../img/depto4/4.jpg"
    ]
},

{
    id:5,
    titulo:"Departamento Jardín",
    tipo:"arriendo",
    precio:132,
    dormitorios:2,
    banos:2,
    metros:"82 m²",
    direccion:"Av. Ricardo Lyon 1874, Providencia",
    descripcion:"Hermoso departamento con patio privado.",
    imagenes:[
        "../img/depto5/1.jpg",
        "../img/depto5/2.jpg",
        "../img/depto5/3.jpg",
        "../img/depto5/4.jpg"
    ]
},

{
    id:6,
    titulo:"Departamento Vista Cordillera",
    tipo:"venta",
    precio:178,
    dormitorios:3,
    banos:2,
    metros:"105 m²",
    direccion:"Av. Ricardo Lyon 1874, Providencia",
    descripcion:"Vista privilegiada a la cordillera.",
    imagenes:[
        "../img/depto6/1.jpg",
        "../img/depto6/2.jpg",
        "../img/depto6/3.jpg",
        "../img/depto6/4.jpg"
    ]
},

{
    id:7,
    titulo:"Departamento Ejecutivo",
    tipo:"arriendo",
    precio:105,
    dormitorios:2,
    banos:2,
    metros:"70 m²",
    direccion:"Av. Ricardo Lyon 1874, Providencia",
    descripcion:"Excelente conectividad y ubicación.",
    imagenes:[
        "../img/depto7/1.jpg",
        "../img/depto7/2.jpg",
        "../img/depto7/3.jpg",
        "../img/depto7/4.jpg"
    ]
},

{
    id:8,
    titulo:"Departamento Alto Estándar",
    tipo:"venta",
    precio:240,
    dormitorios:4,
    banos:3,
    metros:"180 m²",
    direccion:"Av. Ricardo Lyon 1874, Providencia",
    descripcion:"Terminaciones premium.",
    imagenes:[
        "../img/depto8/1.jpg",
        "../img/depto8/2.jpg",
        "../img/depto8/3.jpg",
        "../img/depto8/4.jpg"
    ]
},

{
    id:9,
    titulo:"Departamento Inversión",
    tipo:"venta",
    precio:89,
    dormitorios:1,
    banos:1,
    metros:"45 m²",
    direccion:"Av. Ricardo Lyon 1874, Providencia",
    descripcion:"Excelente oportunidad de inversión.",
    imagenes:[
        "../img/depto9/1.jpg",
        "../img/depto9/2.jpg",
        "../img/depto9/3.jpg",
        "../img/depto9/4.jpg"
    ]
},

{
    id:10,
    titulo:"Departamento Vista Mar",
    tipo:"venta",
    precio:210,
    dormitorios:3,
    banos:2,
    metros:"120 m²",
    direccion:"Av. Ricardo Lyon 1874, Providencia",
    descripcion:"Vista espectacular.",
    imagenes:[
        "../img/depto10/1.jpg",
        "../img/depto10/2.jpg",
        "../img/depto10/3.jpg",
        "../img/depto10/4.jpg"
    ]
},

{
    id:11,
    titulo:"Loft Urbano",
    tipo:"arriendo",
    precio:98,
    dormitorios:1,
    banos:1,
    metros:"55 m²",
    direccion:"Av. Ricardo Lyon 1874, Providencia",
    descripcion:"Diseño moderno estilo loft.",
    imagenes:[
        "../img/depto11/1.jpg",
        "../img/depto11/2.jpg",
        "../img/depto11/3.jpg",
        "../img/depto11/4.jpg"
    ]
},

{
    id:12,
    titulo:"Departamento Familiar Plus",
    tipo:"venta",
    precio:168,
    dormitorios:3,
    banos:2,
    metros:"115 m²",
    direccion:"Av. Ricardo Lyon 1874, Providencia",
    descripcion:"Amplios espacios interiores.",
    imagenes:[
        "../img/depto12/1.jpg",
        "../img/depto12/2.jpg",
        "../img/depto12/3.jpg",
        "../img/depto12/4.jpg"
    ]
},

{
    id:13,
    titulo:"Departamento Terraza Premium",
    tipo:"venta",
    precio:198,
    dormitorios:3,
    banos:2,
    metros:"130 m²",
    direccion:"Av. Ricardo Lyon 1874, Providencia",
    descripcion:"Gran terraza privada.",
    imagenes:[
        "../img/depto13/1.jpg",
        "../img/depto13/2.jpg",
        "../img/depto13/3.jpg",
        "../img/depto13/4.jpg"
    ]
},

{
    id:14,
    titulo:"Departamento Nuevo Horizonte",
    tipo:"arriendo",
    precio:145,
    dormitorios:2,
    banos:2,
    metros:"90 m²",
    direccion:"Av. Ricardo Lyon 1874, Providencia",
    descripcion:"Proyecto moderno.",
    imagenes:[
        "../img/depto14/1.jpg",
        "../img/depto14/2.jpg",
        "../img/depto14/3.jpg",
        "../img/depto14/4.jpg"
    ]
},

{
    id:15,
    titulo:"Departamento Panorámico",
    tipo:"venta",
    precio:260,
    dormitorios:4,
    banos:3,
    metros:"190 m²",
    direccion:"Av. Ricardo Lyon 1874, Providencia",
    descripcion:"Vista panorámica única.",
    imagenes:[
        "../img/depto15/1.jpg",
        "../img/depto15/2.jpg",
        "../img/depto15/3.jpg",
        "../img/depto15/4.jpg"
    ]
},

{
    id:16,
    titulo:"Departamento Premium Gold",
    tipo:"venta",
    precio:300,
    dormitorios:4,
    banos:4,
    metros:"240 m²",
    direccion:"Av. Ricardo Lyon 1874, Providencia",
    descripcion:"Máximo nivel de lujo.",
    imagenes:[
        "../img/depto1/1.jpg",
        "../img/depto16/2.jpg",
        "../img/depto16/3.jpg",
        "..7img/depto16/4.jpg"
    ]
}

];

/* ==========================================
   CONTENEDOR PROPIEDADES
========================================== */

const contenedor =
document.getElementById("contenedorPropiedades");

/* ==========================================
   MOSTRAR PROPIEDADES
========================================== */

function mostrarPropiedades(lista){

    if(!contenedor) return;

    contenedor.innerHTML = "";

    lista.forEach(propiedad=>{

        contenedor.innerHTML += `

        <article class="property-card">

            <img src="${propiedad.imagenes[0]}" alt="${propiedad.titulo}">

            <div class="property-content">

                <span class="badge ${propiedad.tipo}">
                    ${propiedad.tipo.toUpperCase()}
                </span>

                <h3>${propiedad.titulo}</h3>

                <p>${propiedad.dormitorios} Dormitorios</p>

                <p>${propiedad.banos} Baños</p>

                <p>${propiedad.metros}</p>

                <p>$${propiedad.precio} MM</p>

                <a href="propiedad.html?id=${propiedad.id}">
                    Ver Detalles →
                </a>

            </div>

        </article>

        `;

    });

}

if(contenedor){

    mostrarPropiedades(propiedades);

}

/* ==========================================
   FILTROS PROPIEDADES
========================================== */

const filtroOperacion =
document.getElementById("filtroOperacion");

const filtroDormitorios =
document.getElementById("filtroDormitorios");

const filtroPrecio =
document.getElementById("filtroPrecio");

const busqueda =
document.getElementById("busqueda");

function aplicarFiltros(){

    let resultado = propiedades;

    if(filtroOperacion &&
       filtroOperacion.value !== "todos"){

        resultado = resultado.filter(
            propiedad =>
            propiedad.tipo === filtroOperacion.value
        );

    }

    if(filtroDormitorios &&
       filtroDormitorios.value !== "todos"){

        resultado = resultado.filter(
            propiedad =>
            propiedad.dormitorios ==
            filtroDormitorios.value
        );

    }

    if(filtroPrecio &&
       filtroPrecio.value !== "todos"){

        resultado = resultado.filter(
            propiedad =>
            propiedad.precio <=
            parseInt(filtroPrecio.value)
        );

    }

    if(busqueda &&
       busqueda.value.trim() !== ""){

        resultado = resultado.filter(
            propiedad =>
            propiedad.titulo
            .toLowerCase()
            .includes(
                busqueda.value.toLowerCase()
            )
        );

    }

    mostrarPropiedades(resultado);

}

if(filtroOperacion){

    filtroOperacion.addEventListener(
        "change",
        aplicarFiltros
    );

    filtroDormitorios.addEventListener(
        "change",
        aplicarFiltros
    );

    filtroPrecio.addEventListener(
        "change",
        aplicarFiltros
    );

    busqueda.addEventListener(
        "input",
        aplicarFiltros
    );

}

/* ==========================================
   DETALLE DE PROPIEDAD
========================================== */

const detallePropiedad =
document.getElementById("detallePropiedad");

let propiedadActual = null;
let imagenActual = 0;

if(detallePropiedad){

    const params =
    new URLSearchParams(
        window.location.search
    );

    const id =
    parseInt(
        params.get("id")
    );

    propiedadActual =
    propiedades.find(
        propiedad =>
        propiedad.id === id
    );

    if(propiedadActual){

        detallePropiedad.innerHTML = `

        <section class="detalle-header">

            <h1>
                ${propiedadActual.titulo}
            </h1>

            <button
            class="favorito-btn"
            onclick="guardarFavorito(${propiedadActual.id})">

            ❤️ Guardar Favorito

            </button>

        </section>

        <div class="carousel">

            <button
            class="prev"
            onclick="cambiarSlide(-1)">

            ❮

            </button>

            <img
            id="imagenActiva"
            src="${propiedadActual.imagenes[0]}"
            class="imagen-principal">

            <button
            class="next"
            onclick="cambiarSlide(1)">

            ❯

            </button>

        </div>

        <div class="miniaturas">

            ${propiedadActual.imagenes.map(
                (img,index)=>`

                <img
                src="${img}"
                class="thumb"
                onclick="mostrarImagen(${index})">

            `
            ).join("")}

        </div>

        <section class="detalle-info">

            <h2>
                $${propiedadActual.precio} MM
            </h2>

            <p>
                ${propiedadActual.descripcion}
            </p>

            <ul>

                <li>
                    🛏 ${propiedadActual.dormitorios}
                    Dormitorios
                </li>

                <li>
                    🚿 ${propiedadActual.banos}
                    Baños
                </li>

                <li>
                    📐 ${propiedadActual.metros}
                </li>

                <li>
                    📍 ${propiedadActual.direccion}
                </li>

            </ul>

        </section>

        <section class="detalle-botones">

            <a
            class="btn-primary"
            target="_blank"
            href="https://wa.me/56991389889?text=Hola,%20me%20interesa%20${encodeURIComponent(propiedadActual.titulo)}">

            Consultar por WhatsApp

            </a>

            <a
            class="btn-primary"
            target="_blank"
            href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(propiedadActual.direccion)}">

            Ver en Google Maps

            </a>

        </section>

        <section class="mapa-propiedad">

            <iframe
            src="https://maps.google.com/maps?q=${encodeURIComponent(propiedadActual.direccion)}&t=&z=15&ie=UTF8&iwloc=&output=embed"
            loading="lazy">

            </iframe>

        </section>

        <section class="consulta-propiedad">

            <h2>
                Solicitar Información
            </h2>

            <form id="formPropiedad">

                <input
                type="text"
                id="nombreProp"
                placeholder="Nombre"
                required>

                <input
                type="tel"
                id="telefonoProp"
                placeholder="Teléfono"
                required>

                <textarea
                id="mensajeProp"
                placeholder="Consulta"
                required></textarea>

                <button type="submit">

                    Enviar Consulta

                </button>

            </form>

        </section>

        `;

    }

}

/* ==========================================
   CARRUSEL DE IMAGENES
========================================== */

function mostrarImagen(index){

    if(!propiedadActual) return;

    imagenActual = index;

    const imagen =
    document.getElementById("imagenActiva");

    if(imagen){

        imagen.src =
        propiedadActual.imagenes[index];

    }

}

function cambiarSlide(direccion){

    if(!propiedadActual) return;

    imagenActual += direccion;

    if(imagenActual < 0){

        imagenActual =
        propiedadActual.imagenes.length - 1;

    }

    if(
        imagenActual >=
        propiedadActual.imagenes.length
    ){

        imagenActual = 0;

    }

    mostrarImagen(imagenActual);

}

/* ==========================================
   FAVORITOS (LOCAL STORAGE)
========================================== */

function guardarFavorito(id){

    let favoritos =
    JSON.parse(
        localStorage.getItem("favoritos")
    ) || [];

    if(!favoritos.includes(id)){

        favoritos.push(id);

        localStorage.setItem(
            "favoritos",
            JSON.stringify(favoritos)
        );

        alert("✅ Propiedad agregada a favoritos");

    }else{

        alert("⚠️ Esta propiedad ya está en favoritos");

    }

}

function obtenerFavoritos(){

    return JSON.parse(
        localStorage.getItem("favoritos")
    ) || [];

}

/* ==========================================
   PROPIEDADES RELACIONADAS
========================================== */

if(detallePropiedad && propiedadActual){

    const relacionadas =
    propiedades
    .filter(
        propiedad =>
        propiedad.id !== propiedadActual.id
    )
    .slice(0,3);

    detallePropiedad.innerHTML += `

    <section class="relacionadas">

        <h2>
            Propiedades Relacionadas
        </h2>

        <div class="cards-grid">

            ${relacionadas.map(propiedad => `

                <article class="property-card">

                    <img
                    src="${propiedad.imagenes[0]}"
                    alt="${propiedad.titulo}">

                    <div class="property-content">

                        <h3>
                            ${propiedad.titulo}
                        </h3>

                        <p>
                            ${propiedad.dormitorios}
                            Dormitorios
                        </p>

                        <p>
                            $${propiedad.precio} MM
                        </p>

                        <a href="propiedad.html?id=${propiedad.id}">
                            Ver Detalles →
                        </a>

                    </div>

                </article>

            `).join("")}

        </div>

    </section>

    `;

}

/* ==========================================
   FORMULARIO PROPIEDAD
========================================== */

document.addEventListener("submit", function(e){

    if(e.target.id === "formPropiedad"){

        e.preventDefault();

        const nombre =
        document.getElementById("nombreProp").value;

        const telefono =
        document.getElementById("telefonoProp").value;

        const mensaje =
        document.getElementById("mensajeProp").value;

        const texto =

`Hola, me interesa una propiedad de CavPropiedades.

Nombre: ${nombre}

Teléfono: ${telefono}

Consulta:
${mensaje}`;

        window.open(
        `https://wa.me/56991389889?text=${encodeURIComponent(texto)}`
        );

    }

});

/* ==========================================
   FORMULARIO CONTACTO
========================================== */

const formularioContacto =
document.getElementById("formularioContacto");

if(formularioContacto){

    formularioContacto.addEventListener(
        "submit",
        function(e){

            e.preventDefault();

            const nombre =
            document.getElementById("nombre").value;

            const correo =
            document.getElementById("correo").value;

            const telefono =
            document.getElementById("telefono").value;

            const mensaje =
            document.getElementById("mensaje").value;

            const texto =

`Hola, soy ${nombre}

Correo: ${correo}

Teléfono: ${telefono}

Mensaje:

${mensaje}`;

            window.open(
            `https://wa.me/56991389889?text=${encodeURIComponent(texto)}`
            );

        }
    );

}

/* ==========================================
   LIGHTBOX DE IMAGENES
========================================== */

document.addEventListener("click", function(e){

    if(
        e.target.classList.contains("thumb") ||
        e.target.classList.contains("imagen-principal")
    ){

        const lightbox =
        document.createElement("div");

        lightbox.className =
        "lightbox";

        lightbox.innerHTML = `

        <span class="cerrar-lightbox">
            ✕
        </span>

        <img
        src="${e.target.src}"
        class="lightbox-img">

        `;

        document.body.appendChild(lightbox);

        lightbox.addEventListener(
            "click",
            ()=>{

                lightbox.remove();

            }
        );

    }

});

/* ==========================================
   ANIMACIONES SCROLL
========================================== */

const elementosAnimados =
document.querySelectorAll(
".property-card, .blog-card, .proceso-card"
);

const observador =
new IntersectionObserver(

(entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add(
                "visible"
            );

        }

    });

},
{
    threshold:0.2
}

);

elementosAnimados.forEach(elemento=>{

    observador.observe(elemento);

});

/* ==========================================
   TESTIMONIOS AUTOMATICOS
========================================== */

const testimonios =
document.querySelectorAll(".testimonial");

let testimonialActual = 0;

if(testimonios.length > 0){

    testimonios.forEach((item,index)=>{

        if(index !== 0){

            item.style.display = "none";

        }

    });

    setInterval(()=>{

        testimonios[testimonialActual]
        .style.display = "none";

        testimonialActual++;

        if(
            testimonialActual >=
            testimonios.length
        ){

            testimonialActual = 0;

        }

        testimonios[testimonialActual]
        .style.display = "block";

    },5000);

}

/* ==========================================
   BOTON VOLVER ARRIBA
========================================== */

const btnTop =
document.getElementById("btnTop");

if(btnTop){

    window.addEventListener("scroll",()=>{

        if(window.scrollY > 500){

            btnTop.classList.add("show");

        }else{

            btnTop.classList.remove("show");

        }

    });

    btnTop.addEventListener("click",()=>{

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    });

}

/* ==========================================
   FIN MAIN.JS
========================================== */