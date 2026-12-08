---
title: "Elf Minuten bis zur Eindämmung: eine Nacht im SOC"
date: 2026-11-03
author: "Stefan Mayrhofer"
category: soc
excerpt: "Um 2:47 Uhr melden die Sensoren ungewöhnliche Anmeldungen bei einem Maschinenbauer. Wie aus einem Alarm eine eingedämmte Infektion wurde – Minute für Minute."
cover: /uploads/blog/elf-minuten-bis-zur-eindaemmung-eine-nacht-im-soc.svg
---

Um 2:47 Uhr melden die Sensoren ungewöhnliche Anmeldungen bei einem Maschinenbauer. Wie aus einem Alarm eine eingedämmte Infektion wurde – Minute für Minute.

## 2:47 Uhr – der Alarm

Ein Konto aus der Buchhaltung meldet sich an einem Server in der Fertigung an. Das Konto ist echt, das Passwort stimmt, die Anmeldung kommt aus dem eigenen Netz. Für eine Firewall ist daran nichts auffällig. Für unsere Erkennung schon: Dieses Konto war nie zuvor auf einem Fertigungsserver, und es ist mitten in der Nacht.

## 2:49 Uhr – einordnen statt weiterleiten

Die Analystin im Dienst prüft den Verlauf. Zwei Minuten vorher hat derselbe Laptop ein Office-Dokument aus einer E-Mail geöffnet, danach startet ein unbekanntes Programm und baut eine Verbindung zu einer frisch registrierten Domain auf. Das ist kein Fehlalarm. Ab jetzt läuft unser Playbook für einen aktiven Angriff.

## 2:53 Uhr – der Anruf

Wir rufen den Notfallkontakt des Kunden an, den IT-Leiter. Er ist nach dem zweiten Klingeln wach. Wir beschreiben in zwei Sätzen, was wir sehen, und holen uns die Freigabe für die vereinbarten Sofortmaßnahmen. Diese Freigabe ist vorher im Vertrag festgelegt – um drei Uhr nachts diskutiert niemand gern Zuständigkeiten.

## 2:58 Uhr – eingedämmt

Der Laptop wird über die Endpoint-Software vom Netz isoliert, das Konto gesperrt, die Domain an der Firewall blockiert. Auf dem Fertigungsserver sichern wir den Arbeitsspeicher, bevor irgendetwas neu gestartet wird. Elf Minuten nach dem ersten Alarm kann der Angreifer nichts mehr tun. Die Produktion läuft weiter.

## Was danach passierte

Am Morgen übernimmt unser Incident-Response-Team. Die Auswertung zeigt: Die E-Mail kam von einem echten, gekaperten Postfach eines Lieferanten. Der Angreifer hatte keine Daten abgezogen und noch keine Werkzeuge für eine Verschlüsselung nachgeladen. Der Laptop wird neu aufgesetzt, alle Passwörter des Kontos werden getauscht, und der Lieferant wird informiert.

## Was wir daraus mitnehmen

Drei Dinge haben diese Nacht kurz gemacht: eine Erkennung, die das normale Verhalten jedes Kontos kennt, ein Notfallkontakt, der wirklich abhebt, und Sofortmaßnahmen, die vorab freigegeben waren. Keines davon ist teuer. Alle drei müssen aber vor dem Ernstfall stehen.
