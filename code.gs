/** 
 * ===== Drive Image Host — Base64 Version (reliable) =====
 * Version: 1.0.0
 * 
 * FR: Hébergeur d'images via Google Drive. Upload en Base64, listing, suppression.
 * EN: Image host on Google Drive. Base64 upload, list, soft-delete.
 *
 * ⚠️ FR: Remplace FOLDER_ID par l'ID de ton dossier Drive (destination des images).
 * ⚠️ EN: Replace FOLDER_ID with your Drive folder ID (upload destination).
 */

const FOLDER_ID = "TON_ID_ICI"; // FR: ID du dossier Drive | EN: Drive folder ID

/** 
 * FR: Types MIME autorisés (images uniquement).
 * EN: Allowed MIME types (images only).
 */
const ALLOWED_MIME = new Set([
  'image/png', 'image/jpeg', 'image/gif', 'image/webp', 'image/svg+xml', 'image/bmp'
]);

/**
 * doGet
 * FR: Sert la page HTML principale (fichier 'Index'), et autorise l'usage de google.script.run dans un iframe.
 * EN: Serves the main HTML page ('Index') and allows google.script.run inside an iframe.
 */
function doGet(e) {
  return HtmlService.createTemplateFromFile('Index')
    .evaluate()
    .setTitle('Drive Image Host')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/**
 * uploadBase64
 * FR: Reçoit un nom, un type MIME et un contenu Base64; crée le fichier dans Drive et le rend accessible via lien.
 * EN: Receives a name, MIME type, and Base64 payload; creates the file in Drive and makes it link-accessible.
 *
 * @param {string} name   FR: nom de fichier d'origine | EN: original filename
 * @param {string} mime   FR: type MIME | EN: MIME type
 * @param {string} base64 FR: données Base64 (sans préfixe data:) | EN: Base64 data (no data: prefix)
 * @return {{ok:boolean, error?:string, file?:Object}}
 */
function uploadBase64(name, mime, base64) {
  // FR: Vérification du type MIME
  // EN: Validate MIME type
  if (!ALLOWED_MIME.has(mime)) {
    return { ok: false, error: 'Type de fichier non autorisé: ' + mime };
  }

  // FR: Décodage Base64 -> Blob Drive
  // EN: Decode Base64 -> Drive Blob
  const decoded = Utilities.base64Decode(base64);
  const safeName = `${Date.now()}_${String(name || 'image')}`; // FR: nom horodaté | EN: timestamped name
  const blob = Utilities.newBlob(decoded, mime, safeName);

  // FR: Création du fichier dans le dossier cible + partage "toute personne avec le lien" (lecture)
  // EN: Create file in target folder + share "anyone with the link" (view)
  const folder = DriveApp.getFolderById(FOLDER_ID);
  const file = folder.createFile(blob);
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);

  // FR: Retourne des métadonnées prêtes à l'emploi (liens direct view / download)
  // EN: Return handy metadata (direct view / download links)
  return { ok: true, file: fileInfo_(file) };
}

/**
 * listFiles
 * FR: Liste tous les fichiers du dossier, force le partage en lecture, tri décroissant par date de création.
 * EN: Lists all files in the folder, ensures link-sharing, sorts by created date (desc).
 *
 * @return {{ok:boolean, files:Object[]}}
 */
function listFiles() {
  const folder = DriveApp.getFolderById(FOLDER_ID);
  const it = folder.getFiles();
  const out = [];

  while (it.hasNext()) {
    const f = it.next();
    // FR: Tente d'appliquer le partage (ignore les erreurs)
    // EN: Try to enforce sharing (ignore errors)
    try { 
      f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); 
    } catch (e) {}

    out.push(fileInfo_(f));
  }

  // FR: Tri par date de création (récent d'abord)
  // EN: Sort by creation date (most recent first)
  out.sort((a, b) => b.createdMs - a.createdMs);

  return { ok: true, files: out };
}

/**
 * deleteFile
 * FR: Met un fichier dans la corbeille (suppression "douce"). 
 * EN: Moves a file to trash (soft delete).
 *
 * @param {string} id FR: ID du fichier Drive | EN: Drive file ID
 * @return {{ok:boolean, error?:string}}
 */
function deleteFile(id) {
  try {
    DriveApp.getFileById(id).setTrashed(true);
    return { ok: true };
  } catch (err) {
    return { ok: false, error: (err && err.message) || 'Unknown error' };
  }
}

/**
 * fileInfo_
 * FR: Construit un objet de métadonnées facile à consommer côté client (dates en ms, liens utiles).
 * EN: Builds a client-friendly metadata object (ms timestamps, handy links).
 *
 * @param {GoogleAppsScript.Drive.File} file
 * @return {{
 *   id:string, name:string, size:number, mimeType:string, createdMs:number,
 *   webView:string, directView:string, directDownload:string
 * }}
 */
function fileInfo_(file) {
  const id = file.getId();
  const created = file.getDateCreated();

  return {
    id: String(id),
    name: String(file.getName() || ''),
    size: Number(file.getSize() || 0),
    mimeType: String(file.getMimeType() || ''),
    createdMs: created ? created.getTime() : 0,

    // FR: Lien d'aperçu Drive (interface Drive)
    // EN: Drive preview link (Drive UI)
    webView: `https://drive.google.com/file/d/${id}/view`,

    // FR: Lien direct "view" (utile pour <img src="">)
    // EN: Direct "view" link (works well in <img src="">)
    directView: `https://drive.google.com/uc?export=view&id=${id}`,

    // FR: Lien direct "download" (téléchargement)
    // EN: Direct "download" link
    directDownload: `https://drive.google.com/uc?export=download&id=${id}`
  };
}

/**
 * include
 * FR: Permet d'inclure un fichier HTML (partials) dans un template côté serveur.
 * EN: Includes an HTML file (partials) into a server-side template.
 *
 * @param {string} filename FR: nom du fichier HTML | EN: HTML filename
 * @return {string} FR/EN: contenu HTML
 */
function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}
