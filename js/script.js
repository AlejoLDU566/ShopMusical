// MUSICAL STORE
// SCRIPT PRINCIPAL
// ======================================================


// ======================================================
// CONFIGURACIÓN
// ======================================================

// Escribe tu número de WhatsApp
// Sin el signo +

const numeroWhatsApp = "593999856118";



// ======================================================
// BASE DE DATOS DE PRODUCTOS
// ======================================================

const productos = [

{
    nombre:"Yamaha C40",
    categoria:"Guitarras",
    precio:180,
    stock:"Agotado",
    descripcion:"Guitarra clásica ideal para estudiantes.",
    imagen:"img/c40.png"
},

{
    nombre:"Shure SM58",
    categoria:"Micrófonos",
    precio:120,
    stock:"Disponible",
    descripcion:"Micrófono dinámico profesional.",
    imagen:"img/sm58.png"
},

{
    nombre:"Brazo expandible",
    categoria:"Percusion",
    precio:45,
    stock:"Última unidad",
    descripcion:"Soporte expandible de platillo",
    imagen:"img/brazo.png"
},

{
    nombre:"Cabina Acustica",
    categoria:"Micrófonos",
    precio:35,
    stock:"Agotado",
    descripcion:"Cabina de audio para estudio",
    imagen:"img/cabina.png"
},

{
    nombre:"Baquetas 7A",
    categoria:"Percusión",
    precio:15,
    stock:"Disponible",
    descripcion:"Baquetas profesionales grabadas a laser",
    imagen:"img/baqueta.png"
},

{
    nombre:"Fuente de poder",
    categoria:"Guitarras",
    precio:30,
    stock:"Agotado",
    descripcion:"Fuente de poder para pedales de guitarra",
    imagen:"img/fuente.png"
},

{
    nombre:"Pedal Overdrive",
    categoria:"Guitarras",
    precio:25,
    stock:"Agotado",
    descripcion:"Pedal para estudio y escenario.",
    imagen:"img/over.png"
},

{
    nombre:"Pedal Chorus",
    categoria:"Guitarras",
    precio:25,
    stock:"Disponible",
    descripcion:"Excelente calidad de sonido",
    imagen:"img/choru.png"
},

{
    nombre:"Clamp Doble",
    categoria:"Percusion",
    precio:40,
    stock:"Agotado",
    descripcion:"Ideal para expandir el setup.",
    imagen:"img/clamp2ble.png"
},

{
    nombre:"Cuerdas Ernie Ball",
    categoria:"Guitarras",
    precio:10,
    stock:"Disponible",
    descripcion:"Cuerdas para guitarra eléctrica.",
    imagen:"img/cmor.png"
},

{
    nombre:"Cuerdas Ernie Ball",
    categoria:"Guitarras",
    precio:10,
    stock:"Última unidad",
    descripcion:"Cuerdas para guitarra eléctrica.",
    imagen:"img/cver.png"
},

{
    nombre:"Clamp Triple",
    categoria:"Percusion",
    precio:30,
    stock:"Agotado",
    descripcion:"Ideal para bateristas multifaceticos.",
    imagen:"img/clamp3ple.png"
},


];



// ======================================================
// CONTENEDOR DE PRODUCTOS
// ======================================================

const contenedor = document.querySelector(".contenedor-productos");



// ======================================================
// DIBUJAR PRODUCTOS
// ======================================================

function mostrarProductos(lista){

    contenedor.innerHTML="";

if(lista.length === 1){

    contenedor.classList.add("un-solo-producto");

}else{

    contenedor.classList.remove("un-solo-producto");

}

    lista.forEach(producto=>{

        let claseStock="";

        if(producto.stock==="Disponible"){

            claseStock="disponible";

        }

        else if(producto.stock==="Última unidad"){

            claseStock="ultima-unidad";

        }

        else{

            claseStock="agotado";

        }

        const tarjeta=document.createElement("div");

        tarjeta.classList.add("tarjeta");

        tarjeta.innerHTML=`

            <img class="imagen-producto" src="${producto.imagen}" alt="${producto.nombre}">

            <div class="contenido">

                <h3>${producto.nombre}</h3>

                <p class="precio">$${producto.precio}</p>

                <span class="stock ${claseStock}">
                    ${producto.stock}
                </span>

                <p class="descripcion">
                    ${producto.descripcion}
                </p>

                <button
                    class="btn-whatsapp"
                    onclick="solicitarProducto('${producto.nombre}')">

                    Solicitar detalles

                </button>

            </div>

        `;

        contenedor.appendChild(tarjeta);

    });

}



// ======================================================
// MOSTRAR PRODUCTOS AL CARGAR
// ======================================================

mostrarProductos(productos);

// ======================================================
// MODAL DE IMÁGENES
// ======================================================

const modal = document.getElementById("modalImagen");
const imagenGrande = document.getElementById("imagenGrande");
const cerrar = document.querySelector(".cerrar");

let zoom = 1;
let moviendo = false;

let inicioX = 0;
let inicioY = 0;

let posicionX = 0;
let posicionY = 0;

// Abrir imagen al hacer clic
document.addEventListener("click", function(e){

    if(e.target.classList.contains("imagen-producto")){

        modal.style.display = "flex";

        imagenGrande.src = e.target.src;

        zoom = 1;
        posicionX = 0;
    posicionY = 0;

    imagenGrande.style.transform =
    "translate(0px,0px) scale(1)";

        imagenGrande.style.transform = "scale(1)";
        imagenGrande.style.transformOrigin = "center center";
    }

});




// Cerrar con la X
cerrar.onclick = function(){

    modal.style.display = "none";

};

// Cerrar al hacer clic fuera de la imagen
modal.onclick = function(e){

    if(e.target === modal){

        modal.style.display = "none";

    }

};

// Cerrar con la tecla ESC
document.addEventListener("keydown", function(e){

    if(e.key === "Escape"){

        modal.style.display = "none";

    }

});

// =============================================
// ZOOM CON LA RUEDA DEL MOUSE
// =============================================

imagenGrande.addEventListener("wheel", function(e){

    e.preventDefault();

    if(e.deltaY < 0){

        zoom += 0.2;

    }else{

        zoom -= 0.2;

    }

    // Limitar el zoom
    if(zoom < 1){

        zoom = 1;

    }

    if(zoom > 5){

        zoom = 5;

    }

    imagenGrande.style.transform =
    `translate(${posicionX}px, ${posicionY}px) scale(${zoom})`;

    imagenGrande.style.cursor = zoom > 1 ? "grab" : "zoom-in";

});

// ======================================================
// WHATSAPP
// ======================================================

function solicitarProducto(nombre){

    const mensaje=
`Hola Tienda
Estoy interesado en:
${nombre}
¿Podría brindarme más información?`;

    const url=
`https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;

    window.open(url,"_blank");

}



// ======================================================
// BUSCADOR
// ======================================================

buscador.addEventListener("keyup",(e)=>{

    const texto = buscador.value.toLowerCase();

    const resultado = productos.filter(producto=>

        producto.nombre.toLowerCase().includes(texto) ||

        producto.descripcion.toLowerCase().includes(texto) ||

        producto.categoria.toLowerCase().includes(texto)

    );

    mostrarProductos(resultado);

    // Si presiona Enter, baja a los resultados
    if(e.key === "Enter"){

    setTimeout(()=>{

        const primeraTarjeta = document.querySelector(".tarjeta");

        if(primeraTarjeta){

            window.scrollTo({

                top: primeraTarjeta.offsetTop - 120,
                behavior: "smooth"

            });

        }

    },100);

}

});



// ======================================================
// FILTROS
// ======================================================

const botones = document.querySelectorAll(".categorias button");

botones.forEach(boton => {

    boton.addEventListener("click", () => {

        botones.forEach(btn => btn.classList.remove("activo"));

        boton.classList.add("activo");

        const categoria = boton.textContent;

        if(categoria === "Todos"){

            mostrarProductos(productos);

        }else{

            const filtrados = productos.filter(producto =>
                producto.categoria === categoria
            );

            mostrarProductos(filtrados);

        }

        // Espera a que el navegador dibuje las tarjetas y luego baja
        setTimeout(() => {

            const titulo = document.getElementById("productos");

            window.scrollTo({
                top: titulo.offsetTop - 20,
                behavior: "smooth"
            });

        }, 50);

    });

});
// =============================================
// ARRASTRAR LA IMAGEN
// =============================================

imagenGrande.addEventListener("mousedown", function(e){

    if(zoom <= 1) return;

    moviendo = true;

    inicioX = e.clientX - posicionX;
    inicioY = e.clientY - posicionY;

    imagenGrande.style.cursor = "grabbing";

});

document.addEventListener("mousemove", function(e){

    if(!moviendo) return;

    posicionX = e.clientX - inicioX;
    posicionY = e.clientY - inicioY;

    imagenGrande.style.transform =
        `translate(${posicionX}px, ${posicionY}px) scale(${zoom})`;

});

document.addEventListener("mouseup", function(){

    moviendo = false;

    imagenGrande.style.cursor = zoom > 1 ? "grab" : "zoom-in";

});

// =============================================
// DOBLE CLIC PARA RESTABLECER EL ZOOM
// =============================================

imagenGrande.addEventListener("dblclick", function(){

    zoom = 1;

    posicionX = 0;
    posicionY = 0;

    imagenGrande.style.transform =
        "translate(0px,0px) scale(1)";

    imagenGrande.style.cursor = "zoom-in";

});
// ======================================================
// MENSAJE EN CONSOLA
// ======================================================

console.log("✅ Musical Store iniciada correctamente");