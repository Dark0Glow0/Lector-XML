const input = document.getElementById("archivo");
const boton = document.getElementById("imprimir");

function leerDato(xml, etiqueta) {
    const elemento = xml.querySelector(etiqueta);
    return elemento.textContent;
}

function ponerDato(id, texto){
    const elemento = document.getElementById(id);
    elemento.textContent = texto;
}

function formatearFecha(texto){
    const partes = texto.split("-");
    return partes[2]+ "-"+ partes[1]+ "-"+ partes[0];
}

function leerProducto(xml, etiqueta){
    const productos = xml.querySelectorAll(etiqueta);
    let detalle = "";

    for(const producto of productos){
        const nombre = leerDato(producto, "NmbItem");
        const cantidad = leerDato(producto, "QtyItem");
        const monto = leerDato (producto, "MontoItem");

        detalle += nombre + " | " + cantidad + " | " + monto + "\n";
    }
    return detalle;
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
        agregarCelda(fila, leerDato(producto, "QtyItem"));
        agregarCelda(fila, formatearMonto(leerDato(producto, "MontoItem")));

        tabla.appendChild(fila);
    }
}

function formatearMonto(texto){
    const numero = Number(texto);
    return "$" + numero.toLocaleString("es-CL");
}

input.addEventListener("change", () => {
    const archivo = input.files[0];
    const lector = new FileReader();

    lector.onload =() => {
        const parser = new DOMParser();

        const xml = parser.parseFromString(lector.result, "text/xml");

        const folio = leerDato(xml, "Folio");
        const emisor = leerDato(xml, "RznSoc");
        const cliente = leerDato(xml, "RznSocRecep");
        const emision = leerDato(xml, "FchEmis");
        const vencimiento = leerDato(xml, "FchVenc");
        const neto = leerDato(xml, "MntNeto");
        const iva = leerDato(xml, "IVA");
        const total = leerDato(xml, "MntTotal");

        ponerDato("folio", folio);
        ponerDato("emisor", emisor);
        ponerDato("cliente", cliente);
        ponerDato("emision",formatearFecha(emision));
        ponerDato("vencimiento", formatearFecha(vencimiento));
        ponerDato("neto",formatearMonto(neto));
        ponerDato("iva", formatearMonto(iva));
        ponerDato("total", formatearMonto(total));

        ponerProductos(xml);
        boton.disabled = false;
    };

    lector.readAsText(archivo, "ISO-8859-1");
});


boton.addEventListener("click", () =>{
    window.print();
});