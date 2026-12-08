---
title: "Downtime is not a patch plan"
urlSlug: downtime-is-not-a-patch-plan
date: 2026-09-24
author: "Stefan Mayrhofer"
category: ot
excerpt: "Many controllers can't simply be updated. How segmentation, monitoring and clean remote maintenance protect them anyway."
cover: /uploads/blog/stillstand-ist-kein-patch-plan.svg
---

Many controllers can't simply be updated. How segmentation, monitoring and clean remote maintenance protect them anyway.

## Why patching on the shop floor is different

In the office the rule is: install the update, restart, done. In production it is rarely that simple. An update for a controller often needs the machine builder's approval, and some HMI computers still run Windows 7 because the software knows nothing else. And every restart means downtime. The result: vulnerabilities stay open for years. The good news: you can protect a plant without touching it all the time.

## Segmentation: zones and conduits

The most effective measure is to separate the plant from the rest of the network. The IEC 62443 standard describes zones and conduits for this: areas with the same protection needs form a zone, and between zones it is defined exactly who may talk to whom. That way, a click on a phishing email in the office can no longer reach the controller.

## Monitoring that does not disturb the plant

Many controllers cannot cope with active scans. That is why we only listen in production: a sensor receives a copy of the traffic via a mirror port and learns what is normal. If an HMI suddenly talks to a controller it never had anything to do with, or someone rewrites parameters, it is noticed immediately – without sending a single packet to the plant.

## Remote maintenance without open doors

In almost every plant we find remote maintenance routers that are reachable around the clock. A central access point is better: the vendor logs in to a jump server with multi-factor authentication, access is only enabled for the agreed time window, and every session is recorded. That way the plant always knows who is working on which machine.

## Patch when it fits

Updates don't disappear, they become plannable. We collect the open vulnerabilities, rate them by their actual risk in your plant and schedule them for the next maintenance windows. Whatever remains open until then is covered by segmentation and monitoring. Downtime is not a patch plan – but a patch plan doesn't need downtime either.
