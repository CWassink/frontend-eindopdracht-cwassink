# DagKompas – Frontend (React)

- GitHub: https://github.com/CWassink/frontend-eindopdracht-cwassink
- Backend: https://github.com/CWassink/backend-eindopdracht-cwassink
## Inhoudsopgave
1. Inleiding
2. Benodigdheden
3. Projectstructuur en gebruikte technieken
4. Installatie en configuratie
5. De applicatie starten
6. Testen
7. Testgebruikers en rollen
8. Voorbeeldpictogrammen

## 1. Inleiding

DagKompas is een applicatie bedoeld voor kinderen/cliënten die een visueel overzicht nodig
hebben om dagelijkse bezigheden op te breken in kleinere stukjes. Hierdoor zijn taken behapbaar
en makkelijker zelfstandig uit te voeren.

Deze repository bevat de React-frontend van DagKompas. De web-API (backend) van DagKompas staat in een andere repository
https://github.com/CWassink/backend-eindopdracht-cwassink

Als verzorger kun je:

- Dagschema's aanmaken met taken en subtaken.

- Pictogrammen uploaden die het visuele aspect van de taak versterken.

- Dagschema downloaden als PDF en deze uitprinten, mocht het kind/cliënt niet met een applicatie
  kunnen/mogen omgaan.

- Kinderen/cliënten toevoegen en de voortgang bijhouden van de taken, zo kan je hulp aanbieden
  wanneer dat nodig lijkt.


Als kind/cliënt kun je:

- Dagschema bekijken, zo is er zicht op wat er die dag van je verwacht wordt.

- Individuele taken openen waar het pictogram te zien is.
  Na het afvinken van de subtaken kan er gedrukt worden op de knop "Taak klaar!" waarna
  er kort confetti in beeld komt met een tekst "Goed gedaan!".


Inloggen gebeurt via Keycloak, daar worden eveneens de rollen gekoppeld.


## 2. Benodigdheden

Zorg ervoor dat de volgende onderdelen geïnstalleerd zijn en actief draaien voordat je de frontend opstart:

* **Node.js (versie 24.19.0 of hoger):** Nodig om de JavaScript-omgeving en ontwikkelserver te draaien. Controleer je geïnstalleerde versie via `node -v` in de terminal.
* **npm:** De package manager om alle projectafhankelijkheden te installeren (wordt standaard meegeleverd met Node.js).
* **Draaiende backend & Keycloak:** Zowel de Spring Boot-backend (poort `8080`) als Keycloak (poort `9090`) moeten actief zijn voordat je de frontend gebruikt. *(Zie de README van de backend voor de installatie- en opstartinstructies.)*

## 3. Projectstructuur en gebruikte technieken

```
frontend-eindopdracht-cwassink/
├── public/                  # Statische bestanden die direct toegankelijk zijn (zoals het favicon)
├── src/
│   ├── assets/              # Screenshots voor de startpagina (dagschema, overzicht, taakscherm)
│   ├── components/          # Herbruikbare UI-onderdelen (zoals knoppen, taakkaarten, navigatiebalk)
│   ├── constants/           # Vaste waarden: adres van de backend (config.js), dagdelen en taakstatussen
│   ├── context/             # React Context voor globale state, zoals authenticatie en ingelogde gebruiker
│   ├── helpers/             # Hulpfuncties en custom hooks: API-verzoeken (api.js, useFetch), taakacties (useTaskActions), Keycloak-koppeling, PDF downloaden, pictogrammen ophalen, foutmeldingen en confetti
│   ├── pages/               # De pagina's van de applicatie (startpagina, overzicht, dagschema, taakpagina en schema aanmaken)
│   ├── App.jsx              # Hoofdcomponent met de routing en algemene paginastructuur
│   ├── index.css            # Globale CSS-styling en variabelen voor de gehele applicatie
│   └── main.jsx             # Startpunt van de React-applicatie dat de app koppelt aan de DOM
├── voorbeeldpictogrammen/   # Voorbeeldafbeeldingen om te testen met het uploaden van pictogrammen
├── index.html               # HTML-basissjabloon waarin de React-applicatie wordt geladen
└── package.json             # Projectconfiguratie met alle npm-dependencies en build/start-scripts
```

### Gebruikte technieken

* **React:** JavaScript-bibliotheek voor het opbouwen van de gebruikersinterface met herbruikbare componenten.
* **Vite:** Snelle build-tool en ontwikkelserver voor het lokaal draaien en bundelen van de frontend.
* **React Router:** Verzorgt de navigatie en routing tussen de verschillende pagina's van de applicatie.
* **React Context:** Beheert de globale authenticatiestatus en ingelogde gebruikersgegevens door de hele app.
* **Axios:** Verstuurt HTTP-verzoeken naar de Spring Boot-backend, waarbij het token in de header wordt meegestuurd.
* **keycloak-js:** Koppelt de frontend aan Keycloak voor inloggen, uitloggen en tokenbeheer.
* **canvas-confetti:** Toont een feestelijke confetti-animatie wanneer een cliënt een taak afrondt.
* **Eigen CSS met Flexbox:** Zorgt voor een responsive en overzichtelijke lay-out zonder externe CSS-frameworks.

## 4. Installatie en configuratie

1. **Code ophalen**
   Pak het aangeleverde zip-bestand uit, of clone de repository via de terminal:
   ```bash
   git clone https://github.com/CWassink/frontend-eindopdracht-cwassink.git
   ```

2. **Navigeer naar de projectmap**
   Ga in de terminal naar de hoofdmap van het project:
   ```bash
   cd frontend-eindopdracht-cwassink
   ```
   > **Tip:** heb je het project als zip gedownload, dan heet de map `frontend-eindopdracht-cwassink-main` (soms staat die map na het uitpakken dubbel genest). Je kunt ook in de Verkenner de map openen, `cmd` in de adresbalk typen en op Enter drukken.
3. **Pakketten installeren**
   Installeer alle benodigde dependencies met het volgende commando:
   ```bash
   npm install
   ```
   > **Wat doet dit?** `npm` leest het bestand `package.json` en installeert alle benodigde pakketten (zoals React, Axios en `keycloak-js`) in de map `node_modules`. Deze map staat niet in de repository omdat hij erg groot is.

4. **Geen client-secret nodig**
   De frontend maakt gebruik van de Keycloak-client `DagKompas-frontend`. Dit is een **public client**: omdat een browser geen geheimen veilig kan bewaren, heeft deze client geen secret. Je hoeft voor de frontend dus geen omgevingsvariabele in te stellen.

5. **Adressen aanpassen (optioneel)**
   Draait jouw backend of Keycloak op een andere poort dan standaard? Pas dan de instellingen aan in de volgende bestanden:
    * **`src/constants/config.js`:** Het adres van de backend (standaard `http://localhost:8080`).
    * **`src/helpers/keycloak-js.js`:** Het adres van Keycloak (standaard `http://localhost:9090`), de realm (`DagKompas`) en de client (`DagKompas-frontend`).

## 5. De applicatie starten

1. **Controleer de volgorde**
   Zorg ervoor dat **PostgreSQL**, **Keycloak** en de **Spring Boot-backend** al actief zijn voordat je de frontend opstart. *(Zie de [backend-README](https://github.com/CWassink/backend-eindopdracht-cwassink) voor de exacte opstartstappen.)*

2. **Start de ontwikkelserver**
   Voer in de hoofdmap van het frontend-project het volgende commando uit:
   ```
   npm run dev
   ```
   Open daarna `http://localhost:5173` in je browser.

   > **Waarom poort 5173 belangrijk is:** Keycloak stuurt je na het inloggen alleen terug naar dit adres, en de backend accepteert vanwege CORS-beveiliging uitsluitend verzoeken vanaf `http://localhost:5173`. Is poort `5173` al bezet? Dan kiest Vite automatisch een andere poort (zoals `5174`), waardoor het inloggen niet werkt. Sluit in dat geval eerst het programma dat poort `5173` gebruikt en start de frontend opnieuw.

3. **Applicatie stoppen**
   Druk in de terminal op `Ctrl + C` om de ontwikkelserver te stoppen.


## 6. Testen

### 6.1 Geautomatiseerde tests
De geautomatiseerde unit- en integratietests zijn ondergebracht in de backend. *(Zie hoofdstuk 6 van de [backend-README](https://github.com/CWassink/backend-eindopdracht-cwassink) voor meer informatie en instructies.)*

### 6.2 Handmatig testen
De frontend is handmatig getest door de volledige gebruikersflow te doorlopen met beide rollen (`CAREGIVER` en `CLIENT`). Hierbij zijn de volgende onderdelen gecontroleerd:
* In- en uitloggen via Keycloak
* Een nieuw kind toevoegen (als verzorger)
* Een dagschema en taken aanmaken inclusief het uploaden van een pictogram
* Subtaken afvinken en taken afronden (als cliënt)
* Voortgang bekijken en een PDF van het dagschema downloaden
* Toegang tot beveiligde routes (omleiden bij ontbrekende rechten of niet-ingelogde status)

### 6.3 Performance & kwaliteit (Lighthouse)
Om een realistische **Google Lighthouse**-meting uit te voeren op de geoptimaliseerde productie-build, voer je de volgende stappen uit:

1. **Bouw en start de preview-versie:**
   ```bash
   npm run build
   npm run preview
   ```
2. Open het adres dat in de terminal verschijnt (standaard `http://localhost:4173`) in Google Chrome.
3. Open **Chrome DevTools** (`F12` of rechtermuisknop → *Inspecteren*), ga naar het tabblad **Lighthouse** en start de analyse.

> **Let op:** Omdat de preview-server op poort `4173` draait in plaats van `5173`, werkt het inloggen via Keycloak hier niet. Test daarom de openbare startpagina.

**Behaalde Lighthouse-scores (startpagina):**
* **Prestaties (Performance):** 93
* **Toegankelijkheid (Accessibility):** 93
* **Praktische tips (Best Practices):** 96
* **SEO:** 92

## 7. Testgebruikers en rollen
De onderstaande testaccounts zijn opgenomen in de Keycloak realm-export (`DagKompas-realm.json`) en gekoppeld aan de testdata in `data.sql` van de backend:

Alle testgebruikers hebben het wachtwoord: `wachtwoord`

| Gebruikersnaam | Naam   | Rol |
| :--- |:-------| :--- |
| `caregiver1` | Pietje  | `CAREGIVER` |
| `client1` | Marie  | `CLIENT` |
| `client2` | Kees   | `CLIENT` |

### Rechten per rol

* Iemand die zich registreert, krijgt automatisch de rol "Caregiver". Kinderen maak je aan via de app, met Kind toevoegen.
* **CAREGIVER:** Mag kinderen toevoegen, dagschema's en taken aanmaken, pictogrammen uploaden, voortgang bekijken en een PDF van het schema downloaden.
* **CLIENT:** Mag het eigen dagschema bekijken, subtaken afvinken en taken afronden.

## 8. Voorbeeldpictogrammen
In de map `voorbeeldpictogrammen` staan afbeeldingen om te uploaden bij Schema aanmaken. De pictogrammen komen van de website https://arasaac.org/ .
Pictogrammen: Sergio Palao. Herkomst: ARASAAC (https://arasaac.org). Licentie: CC (BY-NC-SA). Eigendom: Regering van Aragón (Spanje).