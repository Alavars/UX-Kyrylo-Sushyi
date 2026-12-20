# Vzdialené čakanie v ambulancii — Implementovaný prototyp (React)

Interaktívny webový prototyp mobilnej aplikácie pre pacientov na sledovanie poradia v ambulancii na diaľku a bezstresové preplánovanie termínu pri nečakanom zdržaní lekára.

Prototyp bol implementovaný podľa finálneho digitálneho prototypu vo Figme (`v2 – Finálny prototyp`) pre 3. odovzdávku predmetu **Používateľské rozhrania a používateľský zážitok (UX)**.

---

## Inštalácia a spustenie projektu

Požiadavky: **Node.js** (odporúčaná verzia 18+) a **npm**.

1. Naklonujte repozitár a prejdite do priečinka projektu:
   ```bash
   git clone <URL_REPOZITARA>
   cd <PRIECINOK_PROJEKTU>
   ```

2. Nainštalujte závislosti:
   ```bash
   npm install
   ```

3. Spustite vývojový server:
   ```bash
   npm run dev
   ```
   Aplikácia bude dostupná na adrese zobrazenej v termináli (štandardne `http://localhost:5173`).

4. Overenie typov a produkčný build:
   ```bash
   npx tsc -b
   npm run build
   ```

---

## Videoprezentácia finálneho prototypu

- **Odkaz na video (YouTube – Unlisted, max. 3 min):** https://youtu.be/tUVZtOsXRO8
- Video obsahuje ukážku hlavného scenára (**PP01**: aktivácia vzdialeného čakania, live stav radu, mapa trasy, výzva na presun a potvrdenie príchodu), problémového scenára (**PP02**: upozornenie na zdržanie lekára, rýchly výber termínu alebo výber iného dňa, potvrdenie zmeny) a responzívneho správania na mobilnom aj desktopovom zobrazení.

---

## Implementované scenáre a štruktúra kódu

- **PP01 — Hlavný scenár:**
  1. `01 - Prehľad vyšetrenia` (`src/screens/OverviewScreen.tsx`) — prehľad detailov vyšetrenia, prepínač tichého režimu a aktivácia vzdialeného čakania.
  2. `02 - Live stav radu` (`src/screens/LiveQueueScreen.tsx`) — dynamické zobrazenie poradia, odhadovaného času vstupu, modálne okno s mapou trasy (`src/components/RouteMapModal.tsx`) a simulácia prechodov do PP01 a PP02.
  3. `03 - Výzva na presun` (`src/screens/CallToMoveScreen.tsx`) — pokojné upozornenie na presun pred dvere ambulancie s informáciou o tichom režime.
  4. `03b - Presun a potvrdenie príchodu` (`src/screens/OnTheWayScreen.tsx`) — potvrdenie príchodu pred dvere ambulancie (prechod zo stavu *Na ceste* do *Na mieste*).

- **PP02 — Problémový / neštandardný scenár (Meškanie lekára):**
  1. `04 - Upozornenie na zdržanie` (`src/screens/DelayAlertScreen.tsx`) — jasné zobrazenie posunu času (`10:05 → 11:10`, sklz `+65 min`) a možnosť buď počkať na nový čas, alebo zmeniť termín bez čakania.
  2. `05 - Rýchly výber termínu` & `05b - Výber iného dňa` (`src/screens/RescheduleScreen.tsx`) — výber jedného z 3 najbližších voľných termínov alebo neskoršieho dňa.
  3. `06 - Potvrdenie preplánovania` (`src/screens/ConfirmationScreen.tsx`) — potvrdenie zmeny s automatickým uvoľnením pôvodného miesta a návratom na aktualizovaný prehľad.

---

## Reflexia výsledku a zmien oproti digitálnemu prototypu

1. **Ktoré pôvodné rozhodnutie sa ukázalo ako nesprávne:**
   - Statické prechody medzi obrazovkami vo Figme neumožňovali zachovať kontext používateľa (napr. zapnutý/vypnutý *Tichý režim* alebo aktualizovaný čas termínu po preplánovaní či potvrdení čakania pri meškaní). V React implementácii bolo potrebné zaviesť zdieľaný stav aplikácie (`App.tsx`), aby zmena termínu alebo rozhodnutie *„Počkám na nový čas“* reálne upravili zobrazovaný čas na nasledujúcich obrazovkách.
2. **Ktorý problém zostal nevyriešený:**
   - Dáta o poradí, čase príchodu a voľných termínoch sú zatiaľ simulované lokálne (`src/data/appointment.ts`) bez napojenia na reálny ambulantný informačný systém a reálnu interaktívnu mapu (GPS navigáciu).
3. **Čo by som testoval alebo zmenil v ďalšej iterácii:**
   - V ďalšej iterácii by som otestoval prácu s reálnym časovačom odpočítavania poradia a push/vizuálnymi notifikáciami v prehliadači, ako aj prehľadnosť informácií pri viacerých súbežných vyšetreniach u rôznych lekárov.

---

## Deklarácia použitia generatívnej AI

Pri tvorbe tohto projektu bola použitá generatívna AI (asistent pre vývoj kódu) v súlade s pravidlami predmetu na:
- vygenerovanie počiatočnej štruktúry React + TypeScript projektu na základe exportovaného dizajnového kontextu z Figmy (Simple Design System),
- návrh modulárnych komponentov, CSS tokenov a prvkov prístupnosti (ARIA atribúty, fokus manažment modálneho okna, ovládanie klávesnicou),
- vypracovanie štruktúry dokumentácie `README.md`.

Všetky scenáre, texty rozhrania, dizajnové rozhodnutia a reflexia vychádzajú z vlastného UX návrhu a testovania digitálneho prototypu vo Figme.
