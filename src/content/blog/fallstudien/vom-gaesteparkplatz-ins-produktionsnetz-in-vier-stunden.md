---
title: "Vom Gästeparkplatz ins Produktionsnetz in vier Stunden"
date: 2026-10-08
author: "Lena Hofbauer"
category: redteam
excerpt: "Ein anonymisierter Einsatz bei einem Zulieferer: welche drei kleinen Lücken zusammen den Weg geöffnet haben und was das Werk danach geändert hat."
cover: /uploads/blog/vom-gaesteparkplatz-ins-produktionsnetz-in-vier-stunden.svg
industry: Automobilzulieferer
companySize: ca. 800 Mitarbeitende
duration: 2 Wochen Red-Team-Einsatz
results:
  - value: 4 h
    label: vom Gäste-WLAN bis ins Produktionsnetz
  - value: "3"
    label: kleine Lücken, die zusammen den Weg geöffnet haben
  - value: 0
    label: Wege ins Produktionsnetz beim Nachtest
challenge: "Das Werk galt intern als gut abgesichert: getrennte Netze, aktuelle Firewalls, jährliche Audits. Die Geschäftsführung wollte wissen, ob das auch einem echten Angreifer standhält."
approach: "Unser Red Team startete ohne Vorwissen auf dem Gästeparkplatz. Über das Gäste-WLAN, einen vergessenen Wartungszugang und ein wiederverwendetes Passwort ging es Schritt für Schritt bis zur Steuerung einer Fertigungslinie – ohne den Betrieb zu stören."
outcome: "Alle drei Lücken wurden innerhalb von zwei Wochen geschlossen. Beim Nachtest kam das Team nicht mehr über das Gäste-WLAN hinaus."
---

## Das Werk

Der Zulieferer fertigt an zwei Standorten für mehrere große Autohersteller. Die IT hatte in den letzten Jahren viel investiert: getrennte Netze für Büro und Produktion, neue Firewalls, ein jährliches Audit ohne größere Befunde. Die Geschäftsführung wollte trotzdem wissen, ob das alles auch gegen einen Angreifer hält, der sich nicht an den Prüfkatalog hält.

## Die drei Lücken

Keine der drei Lücken war für sich genommen kritisch. Erst zusammen öffneten sie den Weg.

**Das Gäste-WLAN** reichte bis auf den Parkplatz und war vom Firmennetz getrennt – fast. Ein Drucker im Empfangsbereich hing in beiden Netzen und ließ sich über das Gäste-WLAN erreichen.

**Ein vergessener Wartungszugang** auf diesem Drucker war noch mit dem Werkskennwort aktiv. Darüber kam das Team ins Büronetz.

**Ein wiederverwendetes Passwort**: Ein Servicekonto im Büronetz nutzte dasselbe Kennwort wie ein Konto auf einem Bedienrechner in der Fertigung. Damit war das Team nach vier Stunden an der Steuerung einer Fertigungslinie. Dort endete der Test, ohne einen einzigen Wert zu verändern.

## Was das Werk geändert hat

Innerhalb von zwei Wochen wurden alle drei Lücken geschlossen: Der Drucker hängt nur noch in einem Netz, alle Wartungszugänge haben eigene Kennwörter, und Servicekonten in der Produktion sind von denen im Büro getrennt und werden zentral verwaltet. Beim Nachtest kam das Team nicht mehr über das Gäste-WLAN hinaus.

## Was andere Werke daraus lernen können

Audits prüfen, ob Maßnahmen vorhanden sind. Ein Red Team prüft, ob sie zusammen halten. Die gefährlichsten Wege bestehen oft aus Kleinigkeiten, die in keiner Checkliste auffallen: ein Gerät in zwei Netzen, ein vergessenes Standardkennwort, ein Passwort, das zweimal verwendet wird.
