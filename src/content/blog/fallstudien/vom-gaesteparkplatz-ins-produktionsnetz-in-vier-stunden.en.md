---
title: "From the visitor car park to the production network in four hours"
urlSlug: from-visitor-car-park-to-production-network-in-four-hours
date: 2026-10-08
author: "Lena Hofbauer"
category: redteam
excerpt: "An anonymised engagement at a supplier: the three small gaps that together opened the way, and what the plant changed afterwards."
cover: /uploads/blog/vom-gaesteparkplatz-ins-produktionsnetz-in-vier-stunden.svg
industry: Automotive supplier
companySize: approx. 800 employees
duration: 2-week Red Team engagement
results:
  - value: 4 h
    label: from the guest Wi-Fi to the production network
  - value: "3"
    label: small gaps that together opened the way
  - value: 0
    label: routes into the production network at the retest
challenge: "Internally, the plant was considered well secured: separate networks, up-to-date firewalls, annual audits. Management wanted to know whether that would also stand up to a real attacker."
approach: "Our Red Team started on the visitor car park with no prior knowledge. Via the guest Wi-Fi, a forgotten maintenance access and a reused password, they worked their way step by step to the controller of a production line – without disrupting operations."
outcome: "All three gaps were closed within two weeks. At the retest, the team could no longer get beyond the guest Wi-Fi."
---

## The plant

The supplier manufactures at two sites for several large car makers. IT had invested a lot in recent years: separate networks for office and production, new firewalls, an annual audit without major findings. Management still wanted to know whether all of this would hold against an attacker who does not stick to the audit checklist.

## The three gaps

None of the three gaps was critical on its own. Only together did they open the way.

**The guest Wi-Fi** reached the car park and was separated from the company network – almost. A printer in the reception area was connected to both networks and could be reached via the guest Wi-Fi.

**A forgotten maintenance access** on that printer was still active with the factory default password. Through it, the team got into the office network.

**A reused password**: a service account in the office network used the same password as an account on an HMI computer in production. Four hours in, the team was at the controller of a production line. The test ended there, without changing a single value.

## What the plant changed

All three gaps were closed within two weeks: the printer is now connected to one network only, all maintenance accesses have their own passwords, and service accounts in production are separated from those in the office and managed centrally. In the retest, the team did not get past the guest Wi-Fi.

## What other plants can learn from this

Audits check whether measures exist. A red team checks whether they hold together. The most dangerous paths are often made of small things that no checklist catches: a device in two networks, a forgotten default password, a password used twice.
