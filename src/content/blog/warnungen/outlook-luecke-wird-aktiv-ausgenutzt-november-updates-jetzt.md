---
title: "Outlook-Lücke wird aktiv ausgenutzt: November-Updates jetzt einspielen"
date: 2026-11-11
author: "Lena Hofbauer"
excerpt: "Microsoft hat eine bereits ausgenutzte Spoofing-Lücke in Outlook geschlossen (CVE-2026-124194). Parallel ist eine Zero-Day-Lücke in Chrome im Umlauf. Was Sie heute tun sollten."
cover: /uploads/blog/outlook-luecke-wird-aktiv-ausgenutzt-november-updates-jetzt.svg
cve: CVE-2026-124194
severity: hoch
affected:
  - Microsoft Outlook (Microsoft 365 Apps, Outlook 2021 und 2024)
  - Google Chrome vor dem aktuellen Sicherheitsupdate
actions:
  - November-Updates von Microsoft auf allen Clients einspielen
  - Chrome auf allen Geräten neu starten, damit das Update greift
  - Mitarbeitende vor E-Mails mit gefälschtem Absender warnen
  - Bei verdächtigen Anmeldungen sofort die Notfall-Hotline anrufen
---

Microsoft hat eine bereits ausgenutzte Spoofing-Lücke in Outlook geschlossen. Angreifer können damit E-Mails so aussehen lassen, als kämen sie von einem bekannten Absender.

## Was passiert ist

Mit den November-Updates schließt Microsoft eine Lücke in Outlook, über die Angreifer die Anzeige des Absenders manipulieren können. Die E-Mail kommt von außen, Outlook zeigt aber einen vertrauten Namen und eine bekannte Adresse an. Die Lücke wurde vor dem Update bereits in gezielten Angriffen genutzt. Parallel ist eine Lücke in Google Chrome im Umlauf, für die es ebenfalls bereits einen Angriff gibt.

## Wer betroffen ist

Betroffen sind die Outlook-Versionen aus Microsoft 365 Apps sowie Outlook 2021 und 2024 ohne die November-Updates. Bei Chrome sind alle Installationen betroffen, die noch nicht neu gestartet wurden: Chrome lädt das Update zwar automatisch, wirksam wird es aber erst nach dem Neustart des Browsers.

## Woran Sie einen Angriff erkennen

Die bisher beobachteten Angriffe folgen einem Muster: Eine E-Mail scheinbar von der Geschäftsführung oder einem Lieferanten bittet um eine dringende Zahlung, eine geänderte Bankverbindung oder die Anmeldung auf einer verlinkten Seite. Achten Sie auf ungewöhnlichen Zeitdruck und auf Links, deren Ziel nicht zur angezeigten Adresse passt. Im Zweifel rufen Sie den Absender unter einer bekannten Nummer an.

## Was wir unseren Kunden empfehlen

Spielen Sie die Updates heute ein, nicht im nächsten Wartungsfenster. Prüfen Sie in Ihrer Geräteverwaltung, ob die Updates wirklich überall angekommen sind – besonders auf Laptops, die gerade nicht im Büro sind. Informieren Sie Ihre Mitarbeitenden kurz und konkret, ohne Fachbegriffe. Kunden unseres Managed SOC müssen nichts weiter tun: Wir haben die Erkennung für diese Angriffe bereits ergänzt und melden uns, sobald wir etwas sehen.
