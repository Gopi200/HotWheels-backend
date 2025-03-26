# Title
Als gebruiker wil ik kunnen inloggen zodat ik toegang krijg tot afgeschermde delen van het systeem zoals de user-profile-page.

## Acceptatiecriteria

- c1: alleen geregisteerde gebruikers kunnen inloggen
- c2: een gebruiker hoeft zich niet meer in te loggen voor N X (N is een getal en X kan zijn minuten, uren, dagen, jaren) maar maakt gebruik van een token om zich te identificeren.
- c3: alleen email en een password worden geaccepteerd als input
- c4: wanneer het registeren-deel van de website nog niet klaar is, dan mag gebruik worden gemaakt van tijdelijk data structuur voor user
- c5: is de gebruiker ingelogd, dan wordt de optie voor inloggen vervangen met de optie om naar de profile-page te gaan
- c6: wanneer de gebruiker niet kan inloggen moet de gebruiker doorverwezen worden naar een account-recover-page
- c7: wanneer het systeem de gebruiker niet kan inloggen voor de 4de keer door het falen vanuit de back end, dan moet de gebruiker contact op kunnen nemen


## Eisen

- f1: de inlog-page heeft twee invoervelden en een submit knop
- f2: wanneer een fout optreedt moet de gebruiker geinformeerd worden via een boodschap op het scherm
- f3: een password bestaat uit minimaal 9 characters, heeft minimaal 1 cijfer en 1 van de volgende characters: !@#$%
- f4: er is altijd de optie om naar de account-recover-page en sign-up-page te gaan

## Happy Path

Voorwaarden om te beginnen aan dit path:
- v1: De gebruiker heeft een geregisteerd account.
- v2: 

Uitkomsten van de happy path:
- u1: er is een login token zodat de gebruiker niet zelf hoeft in te loggen
- u2: de gebruiker wordt doorverwezen naar de beginpagina

1. De gebruiker geeft zijn intentie om in te loggen

    1.a. Het systeem geeft het inlogformulier

2. De gebruiker vult zijn email in

3. De gebruiker vult zijn password in

4. De gebruiker levert het inlogformulier in
    4.a. Het systeem checkt de ingevulde gegevens
    4.a.3. De gegevens kloppen
        4.a.3.1. Het systeem verstuurt de gegevens naar het back end systeem
            4.a.3.1.a. Het systeem ontvangt een token van het back end systeem
            4.a.3.1.b. Het systeem slaat de token op
            4.a.3.1.c. Het systeem toont de welkom-page

## Unhappy Path
    
4.a.1. Het email klopt niet
    4.a.1.1. het systeem geeft een foutmelding terug aan de gebruiker
    4.a.2.2. de gebruiker gaat terug naar stap 2.

4.a.2. Het password klopt niet
    4.a.2.1. het systeem geeft een foutmelding terug aan de gebruiker
    4.a.2.2. de gebruiker gaat terug naar stap 3.

4.a.3.2. Het systeem verstuurt de gegevens naar het back end systeem
    4.a.3.2.a.1 Het systeem ontvangt een reactie dat de gebruiker niet bestaat van het systeem
    4.a.3.2.a.2 Het systeem toont de gebruiker dat de gebruikers informatie niet bekent is
    4.a.3.2.a.3 de gebruiker gaat terug naar stap 2.

4.a.3.2. Het systeem verstuurt de gegevens naar het back end systeem
    4.a.3.2.b.1 Het systeem ontvangt een reactie dat er een fout is opgetreden in de back end
    4.a.3.2.b.2 Het systeem toont de gebruiker dat de gebruiker nogmaals moet inloggen
    4.a.3.2.b.3 Het systeem toont de gebruiker dat de gebruiker contact moet opnemen
    4.a.3.2.b.4 de gebruiker gaat terug naar stap 2.
        
## Test
> Hier komen de tests te staan die moeten worden uitgevoerd. Doel: vertel wat je waarom test hierin; Type tests: "unit-, integration-, e2e test"; input bij de test, afhankelijk van type; verwacht resultaat/output.

| Test nummer | Doel | Type test | Test input | Resultaat test |
| ------ | ------ | ------ | ------ |  ------ |
| 1 | ... | ... | ... | ... |
| 2 | ... | ... | ... | ... |

## Constraints
> Constraints zijn de zaken die vast staan en/of worden vastgesteld door de opdrachtgever of PO. Benoem deze in de wiki. Denk aan de taal, frameworks, middlewere, etc.


## Bronnen
> Benoem hier alle bronnen die je hebt gebruikt voor dit issue. Denk aan uitleg van functionaliteit, artikelen die oplossing bied voor problemen, bronvermelding van afbeeldingen, etc.
