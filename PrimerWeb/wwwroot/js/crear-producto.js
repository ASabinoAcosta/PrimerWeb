(function () {
    /** @type {HTMLInputElement | null} */
    const nombre = /** @type {HTMLInputElement} */ (document.getElementById("inputNombre"));
    /** @type {HTMLTextAreaElement | null} */
    const desc = /** @type {HTMLTextAreaElement} */ (document.getElementById("inputDesc"));
    /** @type {HTMLInputElement | null} */
    const cant = /** @type {HTMLInputElement} */ (document.getElementById("inputCantidad"));
    /** @type {HTMLInputElement | null} */
    const precio = /** @type {HTMLInputElement} */ (document.getElementById("inputPrecio"));

    const pNombre = document.getElementById("previewNombre");
    const pDesc = document.getElementById("previewDesc");
    const pCant = document.getElementById("previewCantidad");
    const pPrecio = document.getElementById("previewPrecio");
    const pTotal = document.getElementById("previewTotal");

    function actualizar() {
        const c = parseInt(cant && cant.value ? cant.value : "0", 10) || 0;
        const pr = parseFloat(precio && precio.value ? precio.value : "0") || 0;
        const tot = c * pr;

        if (pNombre) pNombre.textContent = (nombre && nombre.value.trim()) ? nombre.value.trim() : "Nombre del producto";
        if (pDesc) pDesc.textContent = (desc && desc.value.trim()) ? desc.value.trim() : "La descripción aparecerá aquí al escribir.";
        if (pCant) pCant.textContent = String(c);
        if (pPrecio) pPrecio.textContent = "$" + pr.toFixed(2);
        if (pTotal) pTotal.textContent = "$" + tot.toFixed(2);
    }

    [nombre, desc, cant, precio].forEach(function (el) {
        if (el) el.addEventListener("input", actualizar);
    });
    actualizar();
})();