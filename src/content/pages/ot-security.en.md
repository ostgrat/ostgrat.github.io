---
title: OT-Security
seo:
  description: Protection for production networks according to IEC 62443 – segmented and secured, without downtime.
blocks:
- type: intro
  ansicht: /uploads/bloecke/start-intro.jpg
  theme: dunkel
  heading: Security for plants without downtime.
  subheading: OT security according to IEC 62443.
  ctaLabel: Book a consultation
  ctaLink: '#kontakt'
  video: /uploads/start/sv-ot.mp4
  poster: /uploads/start/sv-ot.jpg
  sideHeading: Protect controllers without stopping the line.
  sideText: Many plants cannot simply be updated. We make visible what talks in your production network, separate IT and OT cleanly and secure remote maintenance – in your maintenance windows.
  pointsLabel: Included
  points:
  - Inventory of all assets
  - Segmentation per IEC 62443
  - Secure remote maintenance
  - Monitoring via passive sensors
  - Work in maintenance windows
- type: warum
  ansicht: /uploads/bloecke/start-warum.jpg
  theme: hell
  variante: einfarbig
  anchor: befunde
  heading: What we find in almost every plant.
  cards:
  - icon: zugang
    label: Open remote maintenance
    text: Vendor routers reachable around the clock, often still with the default password.
    link: '#fernwartung'
  - icon: netzwerk
    label: Office and production in one network
    text: One click on a phishing mail in the office reaches all the way to the controller.
    link: '#netzwerksegmentierung'
  - icon: einstellen
    label: Legacy systems without updates
    text: Control rooms and HMIs on Windows XP or 7 that nobody is allowed to touch.
    link: '#produktionssicherheit'
  - icon: suche
    label: Unknown devices
    text: Nobody knows exactly what is connected to the production network and who it talks to.
    link: '#ot-check'
  - icon: anbinden
    label: Third-party laptops and USB sticks
    text: Service technicians plug their own devices straight into the plant.
    link: '#produktionssicherheit'
  - icon: ueberwachen
    label: No monitoring
    text: Unusual connections only get noticed once the line has stopped.
    link: /managed-soc/
  note: Sound familiar? The [OT-Check](#ot-check) shows in two weeks which of these are in your plant.
  ohneLinks: true
- type: nis2
  ansicht: /uploads/bloecke/start-nis2.jpg
  theme: hell
  bildSeite: rechts
  anchor: ot-check
  heading: Where plants are vulnerable.
  text: 'Attackers rarely go straight for the controller. They come in through the office network, remote maintenance or a technician''s laptop and move on from there. Our OT engineers know controllers and control rooms from the inside: in the OT-Check, a passive sensor shows within two weeks which paths exist in your plant, without touching production.'
  steps:
  - title: Entry points
    text: office network, remote maintenance, service providers.
  - title: Paths
    text: who talks to whom, all the way to the controller.
  - title: Risks
    text: ranked by impact on production.
  image: /img/industrie.jpg
  imageAlt: Production line in a factory hall
- type: nis2
  ansicht: /uploads/bloecke/start-nis2.jpg
  theme: hell
  bildSeite: links
  anchor: produktionssicherheit
  heading: Production security to
  headingAccent: IEC 62443.
  text: We protect controllers, HMIs and engineering stations, even when they cannot simply be updated – and monitor the production network via passive sensors.
  steps:
  - title: Hardening
    text: even for legacy systems without updates.
  - title: Monitoring
    text: passive, no impact on the plant.
  - title: IEC 62443
    text: as the common yardstick.
  image: /uploads/start/sv-ot.jpg
  imageAlt: Control unit of an industrial plant
- type: ablauf
  ansicht: /uploads/bloecke/start-ablauf.jpg
  theme: hell
  heading: From walkthrough
  headingAccent: to implementation.
  text: Every OT project starts in your plant. Decisions are made together with management, production and IT, and implemented in your maintenance windows.
  ctaLabel: Book a consultation
  ctaLink: '#kontakt'
  logos:
  - image: /uploads/start/cert-isa.png
    alt: ISA/IEC 62443 Cybersecurity Expert
    height: 38
  steps:
  - icon: suche
    title: Assessment
    text: We walk through your production, talk to maintenance and IT, and record every device and connection with a passive sensor.
  - icon: dokument
    title: Implementation plan
    text: 'The findings become a plan according to IEC 62443: zones, conduits and remote maintenance, each measure with its effort and impact on production.'
  - icon: gemeinsam
    title: Decision
    text: We go through the plan with management, production and IT. You decide what is implemented and in which order.
  - icon: werkzeug
    title: Implementation
    text: We carry out the measures in your maintenance windows, coordinated with vendors and integrators. Production keeps running.
- type: kacheln
  ansicht: /uploads/bloecke/start-kacheln.jpg
  theme: hell
  line1: Two building blocks
  line2: that are almost always missing.
  intro: 'We start with knowledge, not rebuilds: first we see what talks in your network, then we secure it step by step.'
  items:
  - anchor: netzwerksegmentierung
    image: /uploads/start/aufbauen.jpg
    imageAlt: Server racks with cabling in the half-light
    title: Network segmentation
    subtitle: Zones and conduits
    text: We separate IT and OT cleanly, divide the production network into zones and control every transition – so an attack does not reach the whole plant.
  - anchor: fernwartung
    image: /uploads/start/sv-ot.jpg
    imageAlt: Glass vials in a filling line
    title: Secure remote maintenance
    subtitle: Manufacturers and integrators
    text: Remote access for manufacturers runs through one central, logged access point with approval – instead of open routers in the plant.
- type: faq
  ansicht: /uploads/bloecke/start-faq.jpg
  theme: dunkel
  heading: What clients ask us first.
  boxText: Your question isn't here? Write to us directly – we reply within one working day.
  email: kontakt@ostgrat.at
  items:
  - question: Do we have to stop production?
    answer: No. The inventory runs passively, and we plan changes in your existing maintenance windows.
  - question: Do you work with our plant manufacturers?
    answer: Yes. We coordinate changes with manufacturers and integrators so warranty and support remain intact.
  - question: What does IEC 62443 actually bring?
    answer: A recognised structure for zones, transitions and security levels. That helps with NIS2, customer audits and insurers.
  - question: How long does the OT check take?
    answer: 'About two weeks: one day on site, then the passive sensor runs along in the network. We go through the report together a week later.'
  - question: What happens to plants that cannot be updated?
    answer: 'We protect them from the outside: their own network zone, controlled conduits and monitoring. The plant stays as it is and still does not become a way in.'
- type: insights
  ansicht: /uploads/bloecke/start-insights.jpg
  theme: dunkel
  kicker: News & insights from the SOC and Red Team
  heading: More on the topic.
  ctaLabel: View all posts
  count: 3
- type: kontakt
  ansicht: /uploads/bloecke/start-kontakt.jpg
  theme: dunkel
  heading: Book a consultation.
  sub: 30 minutes with someone from our team in Linz. No obligation and confidential.
  options:
  - label: Emergency hotline 24/7
    value: +43 732 000 001
    link: tel:+43732000001
    hot: true
  - label: Phone
    value: +43 732 000 000
    link: tel:+43732000000
    hot: false
  - label: Email
    value: kontakt@ostgrat.at
    link: mailto:kontakt@ostgrat.at
    hot: false
  - label: Office
    value: Hafenstraße 47, 4020 Linz
    link: ''
    hot: false
  - label: Encrypted
    value: Download PGP key
    link: '#'
    hot: false
  topics:
  - Managed SOC
  - Pentest & Red Teaming
  - Incident Response
  - OT security
  - NIS2 & ISO 27001
  - Not sure yet – we'll advise you
  sendLabel: Send request
  legal: We only use your details to respond to your request. Details in our [privacy policy](/datenschutz/).
---
