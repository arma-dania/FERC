# Website om hybrid intelligens og FERC – indholdsoversigt

8. december 2026 · Arne Madsen

Fase 1 af 5: indholdet. Visualisering, design og byggeri kommer først, når oversigten er godkendt. Den levende version ligger som Claude-dokument: https://claude.ai/artifact/1duCASNP9m12XL4LtVYSFR

## Formål, målgruppe og opbygning

- **Formål:** Et samlet sted, der forklarer hybrid intelligens og FERC og viser, hvordan modellen bruges i økonomiundervisningen på EA Dania.
- **Målgruppe:** Kolleger og andre undervisere. Studerende er ikke med i denne version.
- **Opbygning:** Flere sider med en fast menu øverst, én side pr. afsnit nedenfor.
- **Sprog:** dansk, med de engelske fasenavne (Frame, Explore, Refine, Commit) bevaret.
- **Drift:** Koden ligger i dette GitHub-repo, og siden udgives via Netlify.

## Sider i menuen

### 1. Forside – "AI forudsiger, mennesket dømmer"

- Kort budskab: spørgsmålet er ikke, om studerende bruger AI, men hvem der rammesætter, vurderer og beslutter.
- De fire faser i én linje og en tydelig vej videre: "Forstå FERC", "Brug FERC i undervisningen", "Værktøjer fra Aarhus Universitet".

### 2. Hvad er hybrid intelligens?

- Komplementaritet mellem forudsigelse (maskinen) og dømmekraft (mennesket).
- Forudsigelsespunkter og dømmekraftpunkter i en opgave.
- Forfatterskabsdrift: hvordan mål, kriterier og stopbeslutning glider over til AI'en ved enkeltspørgsmål.
- Modenhedsmodellen (niveau 0–4), der måler forfatterskab, ikke hvor meget AI der bruges.

### 3. FERC-modellen

- **Frame:** problem, målgruppe og kriterier, før der genereres noget.
- **Explore:** flere reelt forskellige alternativer.
- **Refine:** sammenlign, vælg hvad der betyder noget, og omskriv briefen til næste runde. Explore og Refine er en løkke.
- **Commit:** endeligt valg med skriftlig begrundelse og ansvar.
- To-alternativ-reglen: aldrig kritik af ét svar alene.
- Hvornår FERC ikke passer: rene faktaopslag og videnstilegnelse.
- Udvidelser fra AU-siden: "Fake FERC", "Double FERC" (én cyklus til problemet, én til løsningen) og Human Review Horizon (opdel opgaven i bidder, man kan overskue).

### 4. Eksempel: underviserens udvikling med AI

- Eksemplet følger en underviser, der bruger AI til at udvikle sin egen undervisning, ikke en studerende.
- **Over tid:** underviserens vej op gennem AU's modenhedsmodel (niveau 0–4), fra at bruge AI til enkeltspørgsmål til at have rammen, vurderingen og beslutningen i egen hånd.
- **Én konkret cyklus:** underviseren bruger FERC til at designe en undervisningsaktivitet, fx COVID-casen om dansk BNP.
    - Frame: læringsmål, og hvad de studerende skal kunne vurdere.
    - Explore: AI foreslår mindst to forskellige aktivitetsdesigns.
    - Refine: designs holdes op mod læringsmål og bedømmelse, og kriterierne skærpes til næste runde.
    - Commit: underviseren vælger et design og skriver begrundelsen ned.
- Kandidat til siden med den interaktive visualisering (drøftes i fase 2).

### 5. FERC i undervisningen på MØK

- Oversigt over forløbene: Varemarkedet og Keynes, Regnskabsanalyse (Living Flowers), SWOT/TOWS og Tema 2, Marketingbudget (Brewhouse), Udenrigsøkonomi-hjemmesiden.
- Tre øvelsestyper: fejlbehæftet bot, virtuelle interessenter, iterativt bot-design.
- Læringsmål og bedømmelse: find "forudsigelsestunge" mål, omformulér dem til dømmeadfærd, bedøm processen (fx en obligatorisk Commit-begrundelse).
- Kobling til AI Play Shop og de FERC-videreudviklede prompts.

### 6. Værktøjer og ressourcer fra Aarhus Universitet

Se afsnittet nedenfor med det, der er bekræftet.

### 7. Teoretisk forankring

- Dewey (undersøgelsescyklussen), Zimmerman (selvreguleret læring), Vygotsky (stillads, der aftrappes), Klafki og Biesta (dannelse), Biggs (sammenhæng mellem mål, aktivitet og bedømmelse).

### 8. Grænser og faldgruber

- Forfatterskab kan efterlignes: tomme prompts med FERC-sprog fik høje scorer i chatbot-studiet.
- FERC passer til løsningsorienterede opgaver.
- Grundlaget er nyt, og casene dokumenterer designvalg, ikke målt læringsudbytte.

### 9. Kilder

- Sherson m.fl. (2026), FERC-paperet, NordiCHI 2026 Adjunct, doi 10.1145/3821402.3830141.
- Design science-studiet af FERC, doi 10.3233/FAIA260554.
- HI Education Manifesto, offentlig PDF dateret 20. november 2026.
- FERC-Bot-studiet på hi-infinity.ai.

## Værktøjer fra Aarhus Universitet, som kan linkes til

Tjekket på Center for Hybrid Intelligences sider (hi-infinity.ai og mgmt.au.dk) 8. december 2026.

| Ressource | Hvad det er | Kan linkes direkte? |
| --- | --- | --- |
| [FERC-siden](https://hi-infinity.ai/ferc/) | Modellen, eksempler, papers og downloads | Ja |
| [FERC-paperet (PDF)](https://hi-infinity.ai/wp-content/uploads/2026/11/3821402.3830141-6.pdf) | Den fulde artikel | Ja |
| FERC-Bot | Chatbot, der scorer hver fase og forklarer scoren (samarbejdets kvalitet, ikke svarets) | Kun en [demovideo](https://public.3.basecamp.com/p/ExQEV9KB7hRPaCmjv7EdJrPj); ingen offentlig adgang fundet |
| FERC Workshop Studio | Foreslår fem øvelser ud fra et firmanavn og guider gennem én på ca. 15 minutter | Kun en [demovideo](https://public.3.basecamp.com/p/dDXHwt7MmrbVaH6uUkCM4Kic) |
| [HI Education Manifesto](https://hi-infinity.ai/hybrid-intelligence-in-education/) ([PDF](https://hi-infinity.ai/wp-content/uploads/2026/11/2026-11-20-HI-education-Manifesto.pdf)) | Forudsigelses- og dømmekraftpunkter, modenhedsmodel, øvelsesformater, læringsmål | Ja |
| [HI Design Playbook](https://hi-infinity.ai/the-hi-design-playbook/) | Designprincipper for hybrid intelligens | Ja |
| [4P Framework](https://hi-infinity.ai/4p-framework/), [GenAI Stack](https://hi-infinity.ai/genai-stack/), [Environmental toolbox](https://hi-infinity.ai/environmental-toolbox/) | Andre rammeværker fra centret | Ja |
| [Events og kurser](https://hi-infinity.ai/events/) | Workshops og træning, også i FERC | Ja |
| Undervisningschatbot-infrastruktur | GDPR-sikker platform, hvor undervisere laver bots med QR-link; nævnt i en [AU-nyhed](https://cc.au.dk/clai/news/artikel/center-for-hybrid-intelligence-facilitates-teaching-chatbot-workshop-for-au-lecturers) | Nej, intern for AU. Kontakt chi@mgmt.au.dk |

FERC-siden nævner også et kommende FERC-modul i et "AI-kørekort" sammen med Center for IT in Development. Det er ikke udkommet endnu.

## Beslutninger og åbne spørgsmål

Besluttet 8. december 2026: kun undervisere som målgruppe, flere sider med menu, eksemplet tager udgangspunkt i underviserens udvikling med AI, studenterafsnittet er taget ud, og koden ligger i repoet arma-dania/FERC og udgives via Netlify.

- [ ] Er der afsnit, der skal fjernes eller tilføjes, før vi går til visualiseringen?
