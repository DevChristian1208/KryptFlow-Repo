"use client";

import Image from "next/image";
import Link from "next/link";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-[var(--background)] relative overflow-x-hidden">
      <div className="px-4 pt-6">
        <div className="absolute top-6 left-6 flex items-center gap-2">
          <Image src="/Logo.svg" alt="Logo" width={30} height={30} />
          <span className="text-lg font-semibold text-[var(--foreground)]">
            Cryptflow
          </span>
        </div>

        <div className="absolute top-6 right-6 text-sm text-[var(--foreground-secondary)] flex flex-col items-end">
          <span className="hidden sm:block">Neu bei Cryptflow?</span>
          <Link
            href="/Newuser"
            className="text-[var(--accent)] font-medium hover:underline"
          >
            Konto erstellen
          </Link>
        </div>
      </div>

      <main className="px-4 pb-16 pt-24">
        <div className="card-surface mx-auto w-full max-w-3xl p-6 sm:p-8 text-[var(--foreground)]">
          <header className="mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-[var(--foreground)]">
              Datenschutzerklärung
            </h1>
            <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
              Stand: Dezember 2026
            </p>
            <p className="mt-3 text-sm text-[var(--foreground)]">
              <strong>
                Cryptflow ist ein privates, nicht-kommerzielles Lern- und
                Portfolio-Projekt.
              </strong>{" "}
              Es gibt keine Bezahlfunktionen, keine Werbung, kein Tracking und
              keine Weitergabe von Daten zu Werbe- oder Analysezwecken.
            </p>
            <p className="mt-3 text-xs text-[var(--foreground-secondary)]">
              Hinweis: Diese Information dient der Transparenz nach Art. 12 ff.
              DSGVO und ersetzt keine individuelle Rechtsberatung.
            </p>
          </header>

          <nav aria-label="Inhaltsverzeichnis" className="mb-8">
            <ul className="list-disc pl-6 space-y-1 text-sm sm:text-base text-[var(--foreground-secondary)]">
              <li>
                <a className="hover:underline" href="#verantwortlicher">
                  1. Verantwortlicher
                </a>
              </li>
              <li>
                <a className="hover:underline" href="#arten">
                  2. Kategorien personenbezogener Daten
                </a>
              </li>
              <li>
                <a className="hover:underline" href="#gast-vs-registriert">
                  3. Gast-Nutzung im Vergleich zum registrierten Konto
                </a>
              </li>
              <li>
                <a className="hover:underline" href="#zwecke-rechtsgrundlagen">
                  4. Zwecke &amp; Rechtsgrundlagen
                </a>
              </li>
              <li>
                <a className="hover:underline" href="#hosting-logs">
                  5. Hosting &amp; Server-Logs
                </a>
              </li>
              <li>
                <a className="hover:underline" href="#firebase">
                  6. Firebase (Authentication, Realtime Database, Storage &amp;
                  App Check)
                </a>
              </li>
              <li>
                <a className="hover:underline" href="#linkvorschau">
                  7. Server-seitige Linkvorschau bei geteilten Links
                </a>
              </li>
              <li>
                <a className="hover:underline" href="#cookies">
                  8. Cookies &amp; lokale Speicher
                </a>
              </li>
              <li>
                <a className="hover:underline" href="#empfaenger-drittländer">
                  9. Empfänger &amp; Drittlandübermittlung
                </a>
              </li>
              <li>
                <a className="hover:underline" href="#speicherdauer">
                  10. Speicherdauer
                </a>
              </li>
              <li>
                <a className="hover:underline" href="#rechte">
                  11. Deine Rechte
                </a>
              </li>
              <li>
                <a className="hover:underline" href="#widerruf-widerspruch">
                  12. Widerruf &amp; Widerspruch
                </a>
              </li>
              <li>
                <a className="hover:underline" href="#minderjaehrige">
                  13. Minderjährige
                </a>
              </li>
              <li>
                <a className="hover:underline" href="#aenderungen">
                  14. Änderungen dieser Erklärung
                </a>
              </li>
              <li>
                <a className="hover:underline" href="#kontakt">
                  15. Kontakt
                </a>
              </li>
            </ul>
          </nav>

          <section className="prose prose-gray max-w-none prose-headings:scroll-mt-24">
            <h2 id="verantwortlicher">1. Verantwortlicher</h2>
            <p>
              Christian Seidel
              <br />
              Am Hang 4, 95152 Selbitz, Deutschland
              <br />
              E-Mail:{" "}
              <a
                className="text-[var(--accent)] hover:underline"
                href="mailto:christian.pressig@web.de"
              >
                christian.pressig@web.de
              </a>
            </p>

            <h2 id="arten">2. Kategorien personenbezogener Daten</h2>
            <ul>
              <li>
                Stammdaten (z. B. Anzeigename, Benutzername, E-Mail-Adresse,
                Profilbild)
              </li>
              <li>
                Nutzungs-/Protokolldaten (z. B. Zeitpunkt der
                Registrierung/Anmeldung, technische Log-Einträge,
                Online-/Präsenzstatus)
              </li>
              <li>
                Chat-Inhalte (Nachrichten, Reaktionen, Datei-Anhänge sowie
                Metadaten wie Zeitstempel und Kanal-/Kontaktzuordnung).
                Nachrichten in regulären Channels und Direktnachrichten werden
                Ende-zu-Ende-verschlüsselt gespeichert und sind für uns als
                Betreiber nicht einsehbar. Eine Ausnahme bilden Nachrichten in
                Channels, die ausdrücklich für Gäste geöffnet sind – diese
                werden aus technischen Gründen unverschlüsselt gespeichert
                (Details siehe Abschnitt 3).
              </li>
              <li>Kommunikationsdaten (bei Kontaktaufnahme per E-Mail)</li>
            </ul>

            <h2 id="gast-vs-registriert">
              3. Gast-Nutzung im Vergleich zum registrierten Konto
            </h2>
            <p>
              Cryptflow unterscheidet zwischen einer anonymen Gast-Nutzung und
              einem vollständig registrierten Konto. Welche Daten dabei
              jeweils gespeichert werden, unterscheidet sich deutlich:
            </p>
            <h3>Als Gast</h3>
            <ul>
              <li>
                Für die Gast-Anmeldung werden weder Name noch E-Mail-Adresse
                noch Passwort abgefragt. Die Anmeldung erfolgt anonym über
                Firebase Authentication und erzeugt lediglich eine zufällige,
                technische Kennung ohne Bezug zu deiner echten Identität.
              </li>
              <li>
                Gespeichert werden dein frei gewählter Anzeigename, ein
                ausgewähltes oder hochgeladenes Profilbild sowie dein
                Online-Status.
              </li>
              <li>
                Nachrichten, die du als Gast in einem dafür freigegebenen
                Channel (&bdquo;Gäste dürfen schreiben&ldquo;) schreibst, werden{" "}
                <strong>nicht Ende-zu-Ende-verschlüsselt</strong>, sondern im
                Klartext gespeichert und sind für andere Mitglieder dieses
                Channels einsehbar. Grund dafür ist, dass eine sichere
                kryptografische Schlüsselverteilung an anonyme, jederzeit neu
                entstehende Gast-Konten ohne eigene Server-Infrastruktur
                technisch nicht zuverlässig umsetzbar ist.
              </li>
              <li>
                Gast-Konten haben keinen Zugriff auf Direktnachrichten, das
                Freundschaftssystem oder auf regulär verschlüsselte Channels.
              </li>
              <li>
                Ein Gast-Zugang ist für eine einmalige, zeitlich begrenzte
                Nutzung vorgesehen. Du kannst dein Gast-Konto jederzeit
                eigenständig über die Konto-Einstellungen dauerhaft löschen.
              </li>
            </ul>
            <h3>Als registrierter Nutzer</h3>
            <ul>
              <li>
                Gespeichert werden deine E-Mail-Adresse (für Login und z. B.
                Passwort-Reset), dein Anzeigename, dein Benutzername (darüber
                finden dich andere in der Nutzersuche) sowie ein Profilbild.
                Deine E-Mail-Adresse ist für andere Nutzer nicht sichtbar. Dein
                Passwort wird ausschließlich von Firebase Authentication
                verwaltet und liegt uns zu keinem Zeitpunkt im Klartext vor.
              </li>
              <li>
                Für andere angemeldete Nutzer sichtbar sind dein Anzeigename,
                Benutzername und Profilbild, freiwillige Profilangaben
                (Status-Text, Social Links) sowie dein Online-Status.
              </li>
              <li>
                Nachrichten in regulären Channels und Direktnachrichten sind
                Ende-zu-Ende-verschlüsselt (siehe oben). Postest du als
                registrierter Nutzer selbst in einem für Gäste geöffneten
                Channel, gilt dort dieselbe unverschlüsselte Speicherung wie
                bei Gästen.
              </li>
              <li>
                Zusätzlich gespeichert werden: Informationen zu aktiven
                Sitzungen/Geräten, sicherheitsrelevante Protokolleinträge (z.
                B. Login, Passwortänderung, Aktivierung der
                Zwei-Faktor-Authentifizierung – jeweils mit Zeitpunkt und
                Browser-Kennung), Freundeslisten und blockierte Kontakte, von
                dir abgegebene Meldungen über andere Nutzer sowie von dir
                gespeicherte Nachrichten (für dich erneut verschlüsselt).
              </li>
              <li>
                Du kannst dein Konto jederzeit selbst löschen (Einstellungen →
                Konto löschen). Dabei werden dein Profil, deine
                Verschlüsselungs-Schlüssel samt Schlüssel-Sicherung, deine
                Mitgliedschaften, Sitzungen, Sicherheitsprotokolle,
                Freundschaften und gespeicherten Nachrichten dauerhaft
                entfernt. Bereits gesendete Nachrichten bleiben für die anderen
                Teilnehmer der jeweiligen Unterhaltung sichtbar; abgegebene
                Meldungen bleiben zur Bearbeitung von Missbrauch erhalten.
              </li>
            </ul>

            <h2 id="zwecke-rechtsgrundlagen">
              4. Zwecke &amp; Rechtsgrundlagen
            </h2>
            <ul>
              <li>
                <strong>Registrierung &amp; Login:</strong> Einrichtung und
                Verwaltung deines Kontos, Authentifizierung, Sitzungsverwaltung.
                <br />
                <em>Rechtsgrundlage:</em> Art. 6 Abs. 1 lit. b DSGVO.
              </li>
              <li>
                <strong>Sicherheit &amp; Missbrauchsvermeidung:</strong> z. B.
                Fehleranalyse, Betrugsprävention, Rate Limiting.
                <br />
                <em>Rechtsgrundlage:</em> Art. 6 Abs. 1 lit. f DSGVO.
              </li>
              <li>
                <strong>Chat-Funktion:</strong> Speicherung und Zustellung von
                Nachrichten, Reaktionen, Thread-Antworten und Datei-Anhängen
                zwischen den von dir gewählten Channels/Kontakten sowie Anzeige
                deines Online-Status gegenüber anderen Nutzern.
                <br />
                <em>Rechtsgrundlage:</em> Art. 6 Abs. 1 lit. b DSGVO.
              </li>
              <li>
                <strong>Kontaktanfragen:</strong> Beantwortung deiner Anfragen.
                <br />
                <em>Rechtsgrundlage:</em> Art. 6 Abs. 1 lit. b DSGVO.
              </li>
            </ul>
            <p>
              <strong>Pflicht zur Bereitstellung:</strong> Für die Registrierung
              eines vollständigen Kontos sind E-Mail-Adresse, Anzeigename und
              Benutzername erforderlich; ohne sie ist keine Registrierung
              möglich. Alternativ kannst du Cryptflow ohne Angabe von E-Mail
              oder Klarnamen im eingeschränkten Gast-Modus nutzen (siehe
              Abschnitt 3). Ein eigenes Profilbild (statt eines vorgegebenen
              Avatars), Status-Text und Social Links sind freiwillig.
            </p>
            <p>
              <strong>Automatisierte Entscheidungsfindung:</strong> Es findet
              keine automatisierte Entscheidungsfindung einschließlich
              Profiling im Sinne von Art. 22 DSGVO statt.
            </p>

            <h2 id="hosting-logs">5. Hosting &amp; Server-Logs</h2>
            <p>
              Diese Anwendung wird über <strong>Vercel</strong> (Vercel Inc.
              bzw. deren Konzerngesellschaften, USA) gehostet und
              ausgeliefert. Beim Aufruf der Website verarbeitet Vercel als
              Hosting-Provider automatisch Server-Logdaten (z. B. IP-Adresse,
              Datum/Uhrzeit, User-Agent, aufgerufene URL, Referrer). Diese
              Daten sind für den technischen Betrieb und die Sicherheit
              erforderlich und werden regelmäßig kurzfristig gespeichert.
              Nähere Informationen findest du in der Datenschutzerklärung von
              Vercel.
              <br />
              <a
                className="text-[var(--accent)] hover:underline"
                href="https://vercel.com/legal/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
              >
                vercel.com/legal/privacy-policy
              </a>
              <br />
              <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. f DSGVO.
            </p>

            <h2 id="firebase">
              6. Firebase (Authentication, Realtime Database, Storage &amp; App
              Check)
            </h2>
            <p>
              Wir nutzen <strong>Firebase</strong> Dienste der Google Ireland
              Limited, Gordon House, Barrow Street, Dublin 4, Irland.
              Eingesetzte Komponenten umfassen insbesondere{" "}
              <em>Firebase Authentication</em>
              (E-Mail/Passwort-Login sowie anonyme Gast-Anmeldung), die{" "}
              <em>Firebase Realtime Database</em> zur Speicherung
              projektbezogener Daten (z. B. Profilname, Chat-Inhalte,
              Online-Status) sowie <em>Firebase Storage</em> zum Speichern von
              eigenen Profil- und Server-Bildern sowie von Datei-Anhängen.
              Datei-Anhänge werden vor dem Hochladen in deinem Browser
              verschlüsselt und liegen in Storage nur verschlüsselt unter einem
              zufälligen Dateinamen.
            </p>
            <p>
              Dabei können personenbezogene Daten wie E-Mail-Adresse, technische
              Metadaten und IP-Adresse verarbeitet werden. Firebase kann zur
              Erbringung der Dienste Unterauftragsverarbeiter einsetzen und
              Daten in Drittländer (insb. USA) übertragen. Nähere Informationen
              findest du in den Firebase-Datenschutzhinweisen.
              <br />
              <a
                className="text-[var(--accent)] hover:underline"
                href="https://firebase.google.com/support/privacy"
                target="_blank"
                rel="noopener noreferrer"
              >
                firebase.google.com/support/privacy
              </a>
            </p>
            <p>
              <strong>Rechtsgrundlagen (Authentication, Realtime Database,
              Storage):</strong> Art. 6 Abs. 1 lit. b DSGVO
              (Nutzung/Registrierung), sowie Art. 6 Abs. 1 lit. f
              DSGVO (Betrieb &amp; Sicherheit).
            </p>
            <p>
              Analyse- oder Reichweitendienste wie Firebase Analytics bzw.
              Google Analytics werden <strong>nicht</strong> eingesetzt.
            </p>
            <h3>Firebase App Check</h3>
            <p>
              Die Anwendung ist technisch dafür vorbereitet, sich mit{" "}
              <em>Firebase App Check</em> und dem Anbieter{" "}
              <em>reCAPTCHA v3</em> der Google Ireland Limited vor Missbrauch
              (z. B. automatisierten Zugriffen) zu schützen.{" "}
              <strong>Derzeit ist App Check nicht aktiviert</strong>; es werden
              keine reCAPTCHA-Skripte geladen. Wird es aktiviert, lädt dein
              Browser ein Skript von Google, das Signale zur Unterscheidung von
              Mensch und Bot (z. B. Interaktionsverhalten, technische
              Gerätemerkmale) verarbeitet.
              <br />
              <strong>Rechtsgrundlage (bei Aktivierung):</strong> Art. 6 Abs. 1
              lit. f DSGVO (berechtigtes Interesse am Schutz vor Missbrauch).
            </p>

            <h2 id="linkvorschau">
              7. Server-seitige Linkvorschau bei geteilten Links
            </h2>
            <p>
              Wenn du in einer Nachricht einen Link zu einer externen Website
              postest, ruft <strong>unser eigener Server</strong> (nicht dein
              Browser) diese URL einmalig auf, um Titel, Beschreibung und ein
              Vorschaubild für die Linkvorschau abzurufen. Dabei wird nur die
              URL selbst übermittelt, nicht der übrige Nachrichteninhalt, und
              die anfragende IP-Adresse ist die unseres Servers, nicht deine
              eigene. Die Funktion steht nur angemeldeten Nutzern zur
              Verfügung. Je nach verlinkter Website können dabei dennoch
              serverseitige Zugriffsdaten (z. B. in deren Logdateien)
              entstehen, auf die wir keinen Einfluss haben.
              <br />
              <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. f DSGVO
              (Darstellung geteilter Inhalte auf Wunsch des Nutzers).
            </p>

            <h2 id="cookies">8. Cookies &amp; lokale Speicher</h2>
            <ul>
              <li>
                <strong>Technisch notwendiger lokaler Speicher:</strong> Für
                Login-Sitzungen verwendet die Firebase-Auth-SDK selbst
                lokalen Speicher (IndexedDB/localStorage) zur
                Sitzungsverwaltung. Zusätzlich speichert die Anwendung selbst
                lokal auf deinem Gerät: eine zufällige Sitzungs-/Geräte-Kennung
                zur Verwaltung aktiver Sitzungen/Geräte (siehe Abschnitt 3),
                deine Theme-Einstellung (hell/dunkel) sowie
                UI-Layout-Einstellungen (z. B. die Breite der Kanalleiste).
                Im Rahmen des Registrierungsflusses bzw. beim Öffnen eines
                Einladungslinks werden außerdem vorübergehend dein
                eingegebener Anzeigename/E-Mail bzw. der Einladungscode lokal
                zwischengespeichert, um den nächsten Schritt zu erleichtern.
                Du kannst all dies im Browser jederzeit löschen. Cookies zu
                Analyse- oder Werbezwecken werden nicht gesetzt.
                <br />
                <em>Rechtsgrundlage:</em> § 25 Abs. 2 Nr. 2 TDDDG
                (Telekommunikation-Digitale-Dienste-Datenschutz-Gesetz), Art. 6
                Abs. 1 lit. f DSGVO.
              </li>
              <li>
                <strong>Schlüsselmaterial für die Verschlüsselung:</strong>{" "}
                Für die Ende-zu-Ende-Verschlüsselung erzeugt dein Browser ein
                eigenes Schlüsselpaar und speichert den privaten Teil lokal in
                der IndexedDB deines Geräts; dort werden auch bereits
                entschlüsselte Direktnachrichten zwischengespeichert. Damit du
                dich auf weiteren Geräten anmelden kannst, liegt zusätzlich eine
                Sicherung deiner privaten Schlüssel in der Datenbank –
                verschlüsselt mit einem aus deinem Passwort abgeleiteten
                Schlüssel (PBKDF2, AES-256-GCM). Ohne dein Passwort ist diese
                Sicherung für uns als Betreiber nicht entschlüsselbar.
                <br />
                <em>Rechtsgrundlage:</em> Art. 6 Abs. 1 lit. b DSGVO
                (Bereitstellung der Chat-Funktion).
              </li>
            </ul>

            <h2 id="empfaenger-drittländer">
              9. Empfänger &amp; Drittlandübermittlung
            </h2>
            <p>
              Empfänger deiner Daten sind – im Rahmen der Auftragsverarbeitung –
              insbesondere die Google Ireland Limited (Firebase) sowie Vercel
              Inc. bzw. deren
              Konzerngesellschaften (Hosting), jeweils ggf. zzgl. deren
              Unterauftragsverarbeiter. Eine Übermittlung in Drittländer (insb.
              USA) kann stattfinden. Dabei kommen geeignete Garantien (z. B.
              Standardvertragsklauseln, ergänzende Maßnahmen) zum Einsatz.
              Soweit anwendbar, kann auch eine Übermittlung auf Basis eines
              Angemessenheitsbeschlusses erfolgen. Details findest du in den
              Informationen von Google/Firebase bzw. von Vercel.
            </p>

            <h2 id="speicherdauer">10. Speicherdauer</h2>
            <p>
              Wir verarbeiten personenbezogene Daten nur so lange, wie es für
              die genannten Zwecke erforderlich ist. Kontodaten bleiben
              grundsätzlich bis zur Löschung deines Accounts gespeichert.
              Gesetzliche Aufbewahrungspflichten bleiben unberührt.
              Protokolldaten werden in der Regel kurzfristig gelöscht.
            </p>

            <h2 id="rechte">11. Deine Rechte</h2>
            <ul>
              <li>Auskunft (Art. 15 DSGVO)</li>
              <li>Berichtigung (Art. 16 DSGVO)</li>
              <li>Löschung (Art. 17 DSGVO)</li>
              <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
              <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
              <li>Widerspruch (Art. 21 DSGVO)</li>
              <li>Beschwerde bei einer Aufsichtsbehörde (Art. 77 DSGVO)</li>
            </ul>
            <p>
              Zur Ausübung deiner Rechte kannst du dich jederzeit an die oben
              genannte Kontaktadresse wenden. Dein Konto kannst du zudem
              direkt in der Anwendung selbst löschen (Einstellungen → Konto
              löschen); was dabei entfernt wird, steht in Abschnitt 3.
            </p>

            <h2 id="widerruf-widerspruch">12. Widerruf &amp; Widerspruch</h2>
            <p>
              Erteilte Einwilligungen kannst du jederzeit mit Wirkung für die
              Zukunft widerrufen. Soweit wir Daten auf Grundlage von Art. 6 Abs.
              1 lit. f DSGVO verarbeiten, kannst du aus Gründen, die sich aus
              deiner besonderen Situation ergeben, Widerspruch einlegen.
            </p>

            <h2 id="minderjaehrige">13. Minderjährige</h2>
            <p>
              Dieses Angebot richtet sich nicht an Kinder unter 16 Jahren.
              Sofern du jünger bist, nutze Cryptflow bitte nur mit Zustimmung
              deiner Erziehungsberechtigten.
            </p>

            <h2 id="aenderungen">14. Änderungen dieser Erklärung</h2>
            <p>
              Wir passen diese Datenschutzerklärung bei Bedarf an, z. B. wenn
              sich Funktionen oder Rechtslagen ändern. Die jeweils aktuelle
              Fassung ist hier abrufbar. Das Aktualisierungsdatum findest du
              oben.
            </p>

            <h2 id="kontakt">15. Kontakt</h2>
            <p>
              Bei Fragen zum Datenschutz oder zur Geltendmachung deiner Rechte:
              <br />
              E-Mail:&nbsp;
              <a
                className="text-[var(--accent)] hover:underline"
                href="mailto:christian.pressig@web.de"
              >
                christian.pressig@web.de
              </a>
            </p>
          </section>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/Login" className="btn-primary text-sm sm:text-base">
              Zur Startseite
            </Link>
            <Link
              href="/ImpressumundDatenschutz/LegalNotice"
              className="btn-secondary text-sm sm:text-base"
            >
              Zum Impressum
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
