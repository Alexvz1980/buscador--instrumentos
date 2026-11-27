/*
 * IDs de Google Drive de los PDF del Instrument Index.
 *
 * Formato:  "NOMBRE DEL ARCHIVO SIN .PDF": "ID_DEL_ARCHIVO",
 *   - La clave puede ser el número que ve el usuario (p. ej. "113-ISO-001")
 *     o el nombre real del PDF (p. ej. "044-DG-IC03-0003 Rev 0").
 *   - No importan mayúsculas/minúsculas ni si incluye ".pdf".
 *   - En el valor puedes pegar solo el ID o el enlace completo de Drive.
 *   - Un documento sin ID muestra el aviso "Documento en la nube (ID pendiente)".
 *
 * Cómo obtener TODOS los IDs de una vez (sin copiarlos a mano):
 *   1. Abre https://script.google.com -> Nuevo proyecto.
 *   2. Pega esta función, cambia CARPETA_ID por el ID de la carpeta "docs" en Drive y ejecútala.
 *   3. Se crea un archivo "drive_ids.js" en tu Drive: descárgalo y reemplaza este archivo con él.
 *
 *   function listarIds() {
 *     const CARPETA_ID = "PEGA_AQUI_EL_ID_DE_LA_CARPETA_DOCS";
 *     const out = {};
 *     (function recorrer(carpeta) {
 *       const archivos = carpeta.getFiles();
 *       while (archivos.hasNext()) {
 *         const f = archivos.next();
 *         if (/\.pdf$/i.test(f.getName())) out[f.getName().replace(/\.pdf$/i, "").trim()] = f.getId();
 *       }
 *       const subs = carpeta.getFolders();
 *       while (subs.hasNext()) recorrer(subs.next());
 *     })(DriveApp.getFolderById(CARPETA_ID));
 *     DriveApp.createFile("drive_ids.js", "window.DRIVE_IDS = " + JSON.stringify(out, null, 2) + ";\n");
 *     Logger.log(Object.keys(out).length + " PDF encontrados");
 *   }
 *
 *   Nota: los archivos de Drive deben estar compartidos como
 *   "Cualquier persona con el enlace" para que se abran desde la página.
 */
window.DRIVE_IDS = {
  // "113-ISO-001": "1AbCdEfGhIjKlMnOpQrStUvWxYz",
};
