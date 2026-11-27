(function () {
    /** @type {HTMLInputElement | null} */
    const input = /** @type {HTMLInputElement} */ (document.getElementById("filtroInventario"));
    /** @type {NodeListOf<HTMLElement>} */
    const filas = /** @type {NodeListOf<HTMLElement>} */ (document.querySelectorAll("#tablaInventario tbody tr.fila-producto"));
    const contador = document.getElementById("contadorFilas");

    if (!input || !filas.length) return;

    input.addEventListener("input", function () {
        const termino = input.value.trim().toLowerCase();
        let visibles = 0;

        filas.forEach(function (fila) {
            const celdaNombre = fila.querySelector(".col-nombre");
            const celdaDesc = fila.querySelector(".col-desc");
            const nombre = celdaNombre && celdaNombre.textContent ? celdaNombre.textContent.toLowerCase() : "";
            const desc = celdaDesc && celdaDesc.textContent ? celdaDesc.textContent.toLowerCase() : "";
            const coincide = nombre.indexOf(termino) !== -1 || desc.indexOf(termino) !== -1;
            fila.style.display = coincide ? "" : "none";
            if (coincide) visibles++;
        });

        if (contador) contador.textContent = String(visibles);
    });
})();
