/* Radar · Observación — configuración del envío a SharePoint.
   Los cinco datos están puestos (21/11/2026). Ninguno es secreto: identifican la app, no dan acceso.
   Si se vacía clientId, la app sigue funcionando: se observa sin cuenta y se entrega el archivo. */
window.RADAR_CONFIG = {
  clientId: "ea9ca7be-b424-41b7-9753-a2ba7bd6cf1b", // registro «Radar · Observación» en Entra
  tenantId: "39888d6f-ff6f-45f6-8c86-25f964518d79", // Id de directorio (inquilino) de la RFEH
  siteHost: "365rfeh.sharepoint.com", // sitio HOCKEY ESPAÑA AR · DATOS Y SEGUIMIENTO
  sitePath: "/sites/HockeyEspanaAR-Datos",
  listName: "RadarObservacion",       // nombre interno de la lista «Radar · Observación»
  scopes: ["Sites.ReadWrite.All"],    // permiso delegado: cada uno escribe lo que SharePoint le permita
  listNamePruebas: "RadarObservacionPruebas", // «Radar · Observación · PRUEBAS»: adonde escribe el modo de pruebas
  listaNotas: "RadarNotas",                   // «Radar · Notas»: notas rápidas
  listaNotasPruebas: "RadarNotasPruebas",     // «Radar · Notas · PRUEBAS»
  listaDeportistas: "Deportistas",            // lista maestra: ID RFEH (HE-D-00001), usuario de Kitman, federación
  listaTests: "TestsFisicos",                 // «Tests físicos»: la lee la foto interna (foto.html)
  enviarNombres: true,                // el nombre solo viaja si el deportista no tiene ID RFEH; false = nunca
  // Archivo para Kitman: columna clave, sufijo de las columnas y roles que entran en la media
  kitman: { clave: "KUserName", sufijo: " - Import", roles: ["Seleccionador/a", "Asistente"] }
};
