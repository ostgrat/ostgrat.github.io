---
title: "Eleven minutes to containment: a night in the SOC"
urlSlug: eleven-minutes-to-containment-a-night-in-the-soc
date: 2026-11-03
author: "Stefan Mayrhofer"
category: soc
excerpt: "At 2:47 a.m. the sensors report unusual logins at a machine builder. How an alert turned into a contained infection – minute by minute."
cover: /uploads/blog/elf-minuten-bis-zur-eindaemmung-eine-nacht-im-soc.svg
---

At 2:47 a.m. the sensors report unusual logins at a machine builder. How an alert became a contained infection – minute by minute.

## 2:47 a.m. – the alert

An account from accounting logs on to a server in production. The account is real, the password is correct, the login comes from the company's own network. For a firewall, nothing about it stands out. For our detection it does: this account has never been on a production server before, and it is the middle of the night.

## 2:49 a.m. – assess instead of forward

The analyst on duty checks the history. Two minutes earlier, the same laptop opened an Office document from an email; afterwards an unknown program starts and connects to a freshly registered domain. This is not a false alarm. From now on our playbook for an active attack runs.

## 2:53 a.m. – the call

We call the customer's emergency contact, the head of IT. He is awake after the second ring. We describe what we see in two sentences and get approval for the agreed immediate measures. That approval is set out in the contract beforehand – nobody likes to discuss responsibilities at three in the morning.

## 2:58 a.m. – contained

The laptop is isolated from the network via the endpoint software, the account is locked and the domain is blocked at the firewall. On the production server we secure the memory before anything is restarted. Eleven minutes after the first alert, the attacker can no longer do anything. Production keeps running.

## What happened next

In the morning our incident response team takes over. The analysis shows: the email came from a real, hijacked mailbox of a supplier. The attacker had not exfiltrated any data and had not yet loaded any encryption tools. The laptop is reinstalled, all of the account's passwords are changed, and the supplier is informed.

## What we take away

Three things made this night short: detection that knows the normal behaviour of every account, an emergency contact who really picks up, and immediate measures that were approved in advance. None of them is expensive. But all three have to be in place before the emergency.
