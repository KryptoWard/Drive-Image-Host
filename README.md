# Drive Image Host

![Google Apps Script](https://img.shields.io/badge/Google%20Apps%20Script-Active-blue?logo=google)
![HTML5](https://img.shields.io/badge/HTML5-Front--End-orange?logo=html5)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-yellow?logo=javascript)
![Google Drive API](https://img.shields.io/badge/Google%20Drive-Integration-success?logo=googledrive)
![License](https://img.shields.io/badge/License-MIT-lightgrey)

Application web permettant d’héberger des images sur **Google Drive** et d’obtenir automatiquement des **liens publics directs**.

---

## Présentation

**Drive Image Host** est une application légère construite avec **Google Apps Script** et **HTMLService**.  
Elle offre une interface web sécurisée pour envoyer, visualiser et supprimer des fichiers stockés dans un dossier Drive public.

Les fichiers sont uploadés via un encodage **Base64** et traités par un script côté serveur.  
Chaque image est partagée automatiquement en lecture seule, avec trois liens générés :  
- **Aperçu (view)**  
- **Téléchargement (download)**  
- **Lien Google Drive (web view)**

---

## Fonctionnalités principales

- Interface web responsive (HTML / CSS pur)
- Upload d’images sans serveur externe
- Stockage direct sur Google Drive
- Aperçu miniature avec fallback
- Boutons de copie rapide
- Suppression instantanée depuis l’interface

---

## Installation

1. Ouvrir [Google Apps Script](https://script.google.com).  
2. Créer un **nouveau projet**.  
3. Ajouter deux fichiers :
   - `Code.gs` (script serveur)
   - `Index` (interface HTML)
4. Créer un dossier Drive et copier son **ID**.
5. Renseigner cet ID dans la variable `FOLDER_ID` du script.
6. Déployer :
   - **Déployer → Nouveau déploiement → Type : Application Web**
   - Exécuter en tant que **vous-même**
   - Accès : **Toute personne disposant du lien**
7. Ouvrir l’URL `/exec` pour utiliser l’application.

---

## Stack technique

- **Google Apps Script** (backend, communication Drive)
- **HTML / CSS / JavaScript** (frontend)
- **Google Drive API** (stockage et liens)
- **HTMLService** (rendu de la page)

---

## Licence

Ce projet est distribué sous licence **MIT**.  
Voir le fichier [LICENSE](LICENSE) pour plus d’informations.

----

# Drive Image Host

![Google Apps Script](https://img.shields.io/badge/Google%20Apps%20Script-Active-blue?logo=google)
![HTML5](https://img.shields.io/badge/HTML5-Front--End-orange?logo=html5)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-yellow?logo=javascript)
![Google Drive API](https://img.shields.io/badge/Google%20Drive-Integration-success?logo=googledrive)
![License](https://img.shields.io/badge/License-MIT-lightgrey)

A lightweight web application for hosting images on **Google Drive** and retrieving **public direct links** automatically.

---

## Overview

**Drive Image Host** is a minimal web app built with **Google Apps Script** and **HTMLService**.  
It provides a secure interface to upload, preview, and delete files directly stored in a shared Google Drive folder.

Files are uploaded through **Base64 encoding**, handled server-side, and automatically shared as public (view-only).  
For each file, three URLs are generated:
- **View** (direct preview)
- **Download**
- **Google Drive view link**

---

## Features

- Responsive web UI (pure HTML / CSS)
- Image uploads without any external server
- Direct storage in Google Drive
- Thumbnails with fallback
- Quick copy buttons
- Instant deletion from UI

---

## Setup

1. Open [Google Apps Script](https://script.google.com).  
2. Create a **new project**.  
3. Add:
   - `Code.gs` (server-side)
   - `Index` (HTML interface)
4. Create a Google Drive folder and copy its **ID**.  
5. Paste it in the `FOLDER_ID` variable.  
6. Deploy as:
   - **New deployment → Web App**
   - Run as: **Me**
   - Access: **Anyone with the link**
7. Open the `/exec` URL to use the app.

---

## Tech Stack

- **Google Apps Script** (backend, Drive integration)
- **HTML / CSS / JavaScript** (frontend)
- **Google Drive API**
- **HTMLService**

---

## License

Distributed under the **MIT License**.  
See the [LICENSE](LICENSE) file for details.
