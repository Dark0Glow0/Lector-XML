const input = document.getElementById("archivo");
const salida = document.getElementById("salida");

function leerDato(xml, etiqueta) {
    const elemento = xml.querySelector(etiqueta);
    return elemento.textContent;
}

function ponerDato(id, texto){
    const elemento = document.getElementById(id);
    elemento.textContent = texto;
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

input.addEventListener("change", () => {
    const archivo = input.files[0];
    const lector = new FileReader();

    lector.onload =() => {
        const parser = new DOMParser();

        const xml = parser.parseFromString(lector.result, "text/xml");

        const folio = leerDato(xml, "Folio");
        const emisor = leerDato(xml, "RznSoc");
        const cliente = leerDato(xml, "RznSocRecep");
        const vencimiento = leerDato(xml, "FchVenc");
        const neto = leerDato(xml, "MntNeto");
        const iva = leerDato(xml, "IVA");
        const total = leerDato(xml, "MntTotal");

        const detalle = leerProducto(xml, "Detalle");

        ponerDato("folio", folio);
        ponerDato("emisor", emisor);
        ponerDato("cliente", cliente);
        ponerDato("vencimiento", vencimiento);
        ponerDato("neto",neto);
        ponerDato("iva", iva);
        ponerDato("total", total);

        salida.textContent = detalle;
    };

    lector.readAsText(archivo, "ISO-8859-1");
});