---
title: "Outlook vulnerability actively exploited: install the November updates now"
urlSlug: outlook-vulnerability-actively-exploited-install-november-updates
date: 2026-11-11
author: "Lena Hofbauer"
excerpt: "Microsoft has closed a spoofing vulnerability in Outlook that is already being exploited (CVE-2026-124194). At the same time, a zero-day in Chrome is circulating. What you should do today."
cover: /uploads/blog/outlook-luecke-wird-aktiv-ausgenutzt-november-updates-jetzt.svg
cve: CVE-2026-124194
severity: hoch
affected:
  - Microsoft Outlook (Microsoft 365 Apps, Outlook 2021 and 2024)
  - Google Chrome before the latest security update
actions:
  - Install Microsoft's November updates on all clients
  - Restart Chrome on all devices so the update takes effect
  - Warn employees about emails with spoofed senders
  - Call the emergency hotline immediately if you notice suspicious logins
---

Microsoft has closed an already exploited spoofing vulnerability in Outlook. Attackers can use it to make emails look as if they come from a known sender.

## What happened

With the November updates, Microsoft closes a vulnerability in Outlook that lets attackers manipulate how the sender is displayed. The email comes from outside, but Outlook shows a familiar name and a known address. The vulnerability was already used in targeted attacks before the update. At the same time, a vulnerability in Google Chrome is circulating for which an exploit already exists as well.

## Who is affected

Affected are the Outlook versions from Microsoft 365 Apps as well as Outlook 2021 and 2024 without the November updates. For Chrome, all installations that have not yet been restarted are affected: Chrome downloads the update automatically, but it only takes effect after the browser restarts.

## How to recognise an attack

The attacks observed so far follow a pattern: an email apparently from management or a supplier asks for an urgent payment, a changed bank account or a login on a linked page. Watch out for unusual time pressure and for links whose target does not match the displayed address. If in doubt, call the sender on a known number.

## What we recommend to our customers

Install the updates today, not in the next maintenance window. Check in your device management whether the updates have really arrived everywhere – especially on laptops that are not in the office right now. Inform your staff briefly and concretely, without jargon. Customers of our managed SOC don't need to do anything else: we have already added detection for these attacks and will get in touch as soon as we see something.
