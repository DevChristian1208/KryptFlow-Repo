<p align="center">
  <img src="public/Logo.svg" alt="Cryptflow Logo" width="72">
</p>

<h1 align="center">Cryptflow</h1>

<p align="center">
  Ende-zu-Ende-verschlüsselter Team-Chat mit Servern, Channels und Direktnachrichten –<br>
  gebaut mit Next.js, React und Firebase.
</p>

> **Lernprojekt:** Cryptflow ist ein privates Lern- und Portfolio-Projekt und **kein kommerzielles Produkt**. Es gibt keine Bezahlfunktionen, keine Werbung und kein Tracking.

## Live ausprobieren

**[kryptflow.christianseidel-developer.de](https://kryptflow.christianseidel-developer.de)**

Ganz ohne Registrierung: Auf der Startseite **„Gäste-Login“** wählen, Namen und Avatar festlegen – fertig. Als Gast kannst du dich im öffentlichen HomeServer umsehen und im Gäste-Channel schreiben. Eigene Server, Direktnachrichten und alle weiteren Funktionen gibt es mit einem kostenlosen Konto.

## Screenshots

<img src="docs/screenshots/channel.png" alt="Channel mit verschlüsseltem Bild-Anhang und Umfrage" width="100%">

<p>
  <img src="docs/screenshots/dm.png" alt="Ende-zu-Ende-verschlüsselte Direktnachricht" width="74%">
  <img src="docs/screenshots/mobile.png" alt="Mobile Ansicht" width="21%">
</p>

## Funktionen

- **Server & Channels** – Rollen (Owner, Admin, Mitglied), Einladungslinks, eingeschränkte und Ankündigungs-Channels
- **Nachrichten** – Threads, Reaktionen, Umfragen, @Erwähnungen, Bearbeiten mit Verlauf, Anheften und Speichern
- **Direktnachrichten & Freunde** – Freundschaftsanfragen, Nutzersuche, Blockieren und Melden
- **Dateien** – verschlüsselte Bild- und Dateianhänge, Link-Vorschau
- **Konto & Sicherheit** – Gäste-Zugang, Sitzungsverwaltung, Sicherheitsprotokoll, Konto selbst löschen
- **Oberfläche** – Hell- und Dunkelmodus, mobile Ansicht

## Verschlüsselung

Nachrichten, Reaktionen und Dateien werden direkt im Browser mit AES-256-GCM verschlüsselt; die Schlüssel tauschen die Geräte per ECDH (P-256) aus, und jede Nachricht ist zusätzlich mit ECDSA signiert. Der Server (Firebase) speichert nur verschlüsselte Daten und kann die Inhalte nicht lesen – einzige bewusste Ausnahme sind Channels, die ausdrücklich für Gäste geöffnet sind.

## Tech-Stack

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Firebase (Authentication, Realtime Database, Storage) · Web Crypto API · Vercel

## Lokal starten

```bash
npm install
npm run dev
```

Voraussetzung ist ein eigenes Firebase-Projekt. Dessen Konfiguration gehört als `NEXT_PUBLIC_FIREBASE_*`-Variablen in eine `.env.local` (`API_KEY`, `AUTH_DOMAIN`, `DATABASE_URL`, `PROJECT_ID`, `STORAGE_BUCKET`, `MESSAGING_SENDER_ID`, `APP_ID`). Die Sicherheitsregeln liegen in `database.rules.json` und `storage.rules` und werden mit `firebase deploy --only database,storage` veröffentlicht.

## Rechtliches

[Impressum](https://kryptflow.christianseidel-developer.de/ImpressumundDatenschutz/LegalNotice) · [Datenschutzerklärung](https://kryptflow.christianseidel-developer.de/ImpressumundDatenschutz/PrivacyPolicy)

---

Entwickelt von Christian Seidel.
