const resultado = document.getElementById("resultado");
const input = document.getElementById("archivo");
const boton = document.getElementById("imprimir");

function leerDato(xml, etiqueta) {
    const elemento = xml.querySelector(etiqueta);

    if (elemento === null){
        return "";
    }
    return elemento.textContent;
}

function ponerDato(id, texto){
    const elemento = document.getElementById(id);
    elemento.textContent = texto;
}

function formatearFecha(texto){
    const partes = texto.split("-");

    if (texto === ""){
        return "-";
    }
    return partes[2]+ "-"+ partes[1]+ "-"+ partes[0];
}

function formatearCantidad(cantidad, unidad) {
    if (cantidad === "") {
        return "-";
    }

    const numero = Number(cantidad);
    return numero.toLocaleString("es-CL") + " " + unidad;
}

function agregarCelda(fila, texto){
    const celda = document.createElement("td");
    celda.textContent = texto;
    fila.appendChild(celda);
}

function ponerProductos(xml){
    const tabla = document.getElementById("productos");
    tabla.textContent = "";

    for(const producto of xml.querySelectorAll("Detalle")){
        const fila = document.createElement("tr");

        agregarCelda(fila, leerDato(producto, "NmbItem"));
        agregarCelda(fila, formatearMonto(leerDato(producto, "PrcItem"))); 
        agregarCelda(fila, formatearCantidad(leerDato(producto, "QtyItem"), leerDato(producto,"UnmdItem")));
        agregarCelda(fila, formatearMonto(leerDato(producto, "MontoItem")));

        tabla.appendChild(fila);
    }
}

function formatearMonto(texto){
    const numero = Number(texto);

    if (texto === ""){
        return "-";
    }
    return "$" + numero.toLocaleString("es-CL");
}

input.addEventListener("change", () => {
    const archivo = input.files[0];
    const lector = new FileReader();

    lector.onload =() => {
        const parser = new DOMParser();

        const xml = parser.parseFromString(lector.result, "text/xml");

        const emisor = leerDato(xml, "RznSoc");
        const giro = leerDato(xml, "GiroEmis");
        const direccion = leerDato(xml, "DirOrigen");

        const folio = leerDato(xml, "Folio");
        const rutEmisor = leerDato(xml, "RUTEmisor");

        const cliente = leerDato(xml, "RznSocRecep");
        const rutCliente = leerDato(xml, "RUTRecep");
        const giroRecep = leerDato(xml, "GiroRecep");
        const direccionRecep = leerDato(xml, "DirRecep");
        const direccionComunaRecep = leerDato(xml, "CmnaRecep");
        const emision = leerDato(xml, "FchEmis");
        const formaDePago = leerDato(xml, "TermPagoGlosa");
        const vencimiento = leerDato(xml, "FchVenc");

        const neto = leerDato(xml, "MntNeto");
        const iva = leerDato(xml, "IVA");
        const total = leerDato(xml, "MntTotal");

        ponerDato("emisor", emisor);
        ponerDato("giro", giro);
        ponerDato("direccion", direccion.replace("CONT:", ""));

        ponerDato("folio", folio);
        ponerDato("rut", rutEmisor);

        ponerDato("cliente", cliente.replace("- PEÑALOLEN -", ""));
        ponerDato("rutCliente", rutCliente);
        ponerDato("giroRecep", giroRecep);
        ponerDato("direccionCliente", direccionRecep + ", "+ direccionComunaRecep);
        ponerDato("emision",formatearFecha(emision));
        ponerDato("formaDePago", formaDePago);
        ponerDato("vencimiento", formatearFecha(vencimiento));

        ponerDato("neto",formatearMonto(neto));
        ponerDato("iva", formatearMonto(iva));
        ponerDato("total", formatearMonto(total));

        ponerProductos(xml);
        resultado.hidden = false;
    };

    lector.readAsText(archivo, "ISO-8859-1");
});


boton.addEventListener("click", () =>{
    window.print();
});