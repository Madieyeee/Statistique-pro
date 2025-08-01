const SHEET_NAME = 'Rapports';
const HEADER_BG_COLOR = '#4a86e8'; // Bleu
const HEADER_FONT_COLOR = '#ffffff'; // Blanc

/**
 * Point d'entrée principal pour les requêtes web.
 * @param {object} e - L'objet événement de Google Apps Script.
 */
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = getOrCreateSheet(SHEET_NAME);

    // Si la feuille est vide, on ajoute les en-têtes formatés
    if (sheet.getLastRow() === 0) {
      const headers = createHeaders(data);
      sheet.appendRow(headers);
      sheet.getRange(1, 1, 1, headers.length)
           .setFontWeight('bold')
           .setBackground(HEADER_BG_COLOR)
           .setFontColor(HEADER_FONT_COLOR)
           .setHorizontalAlignment('center');
      sheet.setFrozenRows(1);
    }

    // On transforme les données JSON en une ligne de tableau plat
    const rowData = flattenData(data);
    sheet.appendRow(rowData);
    sheet.autoResizeColumns(1, createHeaders(data).length);

    return ContentService.createTextOutput(JSON.stringify({ status: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    Logger.log('Erreur: ' + error.toString() + ' Stack: ' + error.stack);
    return ContentService.createTextOutput(JSON.stringify({ status: 'error', message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Récupère la feuille de calcul cible. La crée si elle n'existe pas.
 */
function getOrCreateSheet(sheetName) {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(sheetName);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(sheetName);
  }
  return sheet;
}

/**
 * Crée une liste d'en-têtes de colonnes organisée.
 */
function createHeaders(data) {
    let headers = [
        'Date de soumission', 'Colonie (Entité)', 'Nom du Site', 'Région', 'Directeur',
        'Période du', 'Période au', 'Observation',
        'Total Participants', 'Total Bénéficiaires', 'Total Personnel Pédagogique', 'Total Personnel Technique',
        'Bénéficiaires (M)', 'Bénéficiaires (F)', 'Personnel (M)', 'Personnel (F)',
    ];
    data.repartition_age.forEach(item => headers.push(`Âge ${item.age} (G)`, `Âge ${item.age} (F)`));
    data.personnel_pedagogique.forEach(item => headers.push(`${item.role} (Péd. H)`, `${item.role} (Péd. F)`));
    data.personnel_technique.forEach(item => headers.push(`${item.role} (Tech. H)`, `${item.role} (Tech. F)`));
    return headers;
}

/**
 * Aplatit l'objet de données JSON en un tableau simple.
 */
function flattenData(data) {
    let row = [
        new Date(), data['nom-centre'], data['nom-site'], data.region, data['directeur-ce'],
        data['periode-debut'], data['periode-fin'], data.observation,
        data.participants_total_general, 
        (parseInt(data['ben-m']) || 0) + (parseInt(data['ben-f']) || 0),
        data.pedagogical_total_general,
        data.technical_total_general,
        data['ben-m'], data['ben-f'],
        data['pers-m'], data['pers-f'],
    ];
    data.repartition_age.forEach(item => row.push(item.garcons, item.filles));
    data.personnel_pedagogique.forEach(item => row.push(item.hommes, item.femmes));
    data.personnel_technique.forEach(item => row.push(item.hommes, item.femmes));
    return row;
}
