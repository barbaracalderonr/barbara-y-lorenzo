// Pega este código en Extensiones > Apps Script de tu planilla de Google.
const COLS = ['Fecha', 'Invitado', 'Grupo', 'Viene', 'Personas', 'Cantidad', 'No vienen', 'Dieta', 'Alojamiento', 'Nota', 'Idioma'];
const KEYS = [null, 'invitado', 'grupo', 'viene', 'personas', 'cantidad', 'no_vienen', 'dieta', 'alojamiento', 'nota', 'idioma'];

function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) sheet.appendRow(COLS);
  const d = JSON.parse(e.postData.contents);
  sheet.appendRow(KEYS.map((k) => (k ? String(d[k] == null ? '' : d[k]).slice(0, 500) : new Date())));
  return ContentService.createTextOutput('ok');
}
