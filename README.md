# FarmacoSicuro

**Follows the medicine you're waiting for, finds where your illness is studied, and warns you before you buy medicine from an illegal seller.**
A website for computers and a web app for phones, for patients and families in Italy, built on official open data. Nothing about you leaves your device. All the code in this repository was written on 1 December 2026, during the hackathon.

**Website:** https://nimakhodarahmi1998.github.io/farmacosicuro/ (on a computer: the website; on a phone: the web app)

Beautiful Hack 2026 · Hackathon 1 «Cure più veloci e sicure» · MAXXI, Rome, 1 December 2026

<br>

## Team
| | |
|---|---|
| Nima Khodarahmi | the website for computers, the public web app, publishing |
| Claudia Napolitano | the treatment's journey, the assistant and the clinical trial map: content and rules |
| Lorenzo Matrullo | the protection: how shops and ads are judged, the demo shops, AIFA reports |
| Daniyar | the web app and the story walkthrough |
| Rodrigo | visual design |

<br>

## The Problem
- In Italy the health service usually starts paying for a new medicine **about 393 days after Europe approves it** (EFPIA Patients W.A.I.T. Indicator 2025). Patients and families wait without knowing where the medicine is, or where their illness is studied.
- Meanwhile many people buy medicines online and **most illegal ads are not recognised as illegal**. In Italy prescription medicines can never be sold online, and only sellers on the Ministry of Health's list may sell the others.

## What It Does
| | |
|---|---|
| **Your Treatment** | Where a new medicine is, from the studies to your doctor: eight official stops in plain words, the days since Europe approved it, Italy's usual wait, and what to ask your doctor meanwhile |
| **Clinical Trials** | Where your illness is studied, Italy first, from the public registries (CTIS and ClinicalTrials.gov), with a ready message for your doctor with each study's code |
| **Ask** | Questions answered from official sources, with the source. Safety first: an emergency gets 112; doses, diagnoses, eligibility and buying online go to the doctor, the pharmacist or AIFA |
| **Buy Safely** | Checks a shop or an ad against the Ministry of Health's list of authorised sellers, explains why a seller is illegal, and prepares the report to AIFA. In this web version the protection runs on made-up demo shops |

## Impact
- **Accessible to everyone:** no install needed on the website, plain language, large readable layout, works with screen readers and reduced motion.
- **Beside the doctor and the pharmacist, never instead:** it never diagnoses, never says «this study is for you», never names a brand, a company or a price.
- **Private by design:** no account, no server, no tracking. Only an illness's English name goes to the public registries; a location shared to find a pharmacy stays on the device.

## Technology
- **Web (`web/`):** React and Vite, MapLibre; one codebase for the website (computers, from 1024 px) and the web app (phones); static files on GitHub Pages. Details in [`web/README.md`](web/README.md)
- **Open data (`data/`, all official):** AIFA authorised medicines (CC BY 4.0), the Ministry of Health's authorised online sellers and registers of pharmacies and hospital wards (IODL 2.0), EMA authorised medicines, Orphanet nomenclature (CC BY 4.0), EFPIA W.A.I.T. 2025 for the usual wait; CTIS and ClinicalTrials.gov asked live
- **Demo shops (`demo/`):** made-up shop and ad pages on `.example` addresses, for the protection demo
- **Data note:** the medicine on the treatment card is sample data («esempiomab»), declared as such
- **Next:** a native iPhone app that reads the screen in any app and warns in the Dynamic Island

## Run It
```sh
cd web && npm install && npm run dev     # http://localhost:5173  (?app: phone app on a computer, ?frame: iPhone frame)
```

## Licence
[PolyForm Noncommercial 1.0.0](LICENSE): free for any non-commercial use.
