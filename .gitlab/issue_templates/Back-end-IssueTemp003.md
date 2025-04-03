# Title
Als gebruiker wil ik kunnen inloggen zodat ik toegang krijg tot afgeschermde delen van het systeem zoals de user-profile-page.

## Acceptatiecriteria

- c1: alleen geregisteerde gebruikers kunnen inloggen
- c2: een client hoeft een gebruiker niet meer in te loggen voor N X (N is een getal en X kan zijn minuten, uren, dagen, jaren) maar maakt gebruik van een token om zich te identificeren.
- c3: alleen email en een password worden geaccepteerd als input
- c4: wanneer het registeren-deel van de website nog niet klaar is, dan mag gebruik worden gemaakt van tijdelijk data structuur voor user
- c6: wanneer de gebruiker niet kan inloggen moet de client hiervan op de hoogte worden gesteld
- c7: wanneer het systeem de gebruiker niet kan inloggen voor de 4de keer moet de client hiervan op de hoogte worden gesteld


## Eisen

- f1: vanuit de client worden het password en email van de gebruiker opgestuurd
- f2: wanneer een fout optreedt moet de client geinformeerd worden via de correct http-status
- f3: een password bestaat uit minimaal 9 characters, heeft minimaal 1 cijfer en 1 van de volgende characters: !@#$%
- f4: er mag alleen een correct geformuleerd emailadres worden verstuurd
- f5: de logincounter per client wordt op 0 gezet na 30 minuten na de laatste poging om in te loggen

## Happy Path

Voorwaarden om te beginnen aan dit path:  
- v1: De gebruiker heeft een geregisteerd account.  
- v2: De client heeft toegang tot internet.  

Uitkomsten van de happy path:  
- u1: er is een login token zodat de client de gebruiker daarmee kan inloggen  

1. De client geeft zijn intentie om de gebruiker in te loggen  
&emsp;1.a. De client verstuurt de login gegevens van de gebruiker.   
&emsp;1.b. Het systeem registeert dat de client inlogd.   
&emsp;&emsp;1.b.1 Het systeem verhoogt de counter voor de client.   
&emsp;&emsp;1.b.2 Het systeem checkt of de counter lager is dan 4.   
&emsp;&emsp;1.b.3 Het systeem checkt of de counter een reset moet krijgen, f5.   
&emsp;1.c. Het systeem controlleert of het emailadres klopt zoals aangegeven bij f4.   
&emsp;1.d. Het systeem controlleert of het wachtwoord klopt zoals aangegeven bij f3.   
&emsp;1.e. Het systeem controlleert of dit een bekende gebruiker is.   
&emsp;&emsp;1.e.1 Het systeem haalt de hash op met het emailadres.   
&emsp;&emsp;1.e.2 Het systeem hasht het ingestuurde wachtwoord.   
&emsp;&emsp;1.e.3 Het systeem check of de hash overeenkomt met de hash van het ingestuurde wachtwoord.   
&emsp;1.f. Het systeem verwijdert de huidige token van de gebruiker.   
&emsp;1.g. Het systeem genereerd een token voor de client om de gebruiker mee in te loggen.   
&emsp;1.h. Het systeem slaat de token met vervaldatum voor de client op.   
&emsp;1.i. Het systeem geeft de token terug aan de client.   
       
## Unhappy Path

&emsp;&emsp;1.b.2 Het systeem checkt de counter en is 4 of hoger.   
&emsp;&emsp;1.b.3 Het systeem heeft de client terug dat er te vaak al geprobeerd is om in te loggen.   
&emsp;&emsp;1.b.4. de client gaat terug naar stap 1 en kan dit pas na 30 minuten weer inloggen, f5.   

&emsp;1.c. Het email klopt niet   
&emsp;&emsp;1.c.1 het systeem geeft een passend foutmelding terug aan de client   
&emsp;&emsp;1.c.2. de client gaat terug naar stap 1.   

&emsp;1.d. Het password klopt niet   
&emsp;&emsp;1.d.1. het systeem geeft een passend foutmelding terug aan de client   
&emsp;&emsp;1.d.2. de client gaat terug naar stap 1.   

&emsp;1.e.1 Het systeem kan geen hash vinden voor het emailadres   
&emsp;&emsp;1.e.1.a het systeem geeft een passend foutmelding terug aan de client   
&emsp;&emsp;1.e.1.b de client gaat terug naar stap 1.   

&emsp;1.e.3 Het systeem heeft geen hash die overeenkomt met de bekende hash   
&emsp;&emsp;1.e.1.a het systeem geeft een passend foutmelding terug aan de client   
&emsp;&emsp;1.e.1.b de client gaat terug naar stap 1.   
        
## Test
> Hier komen de tests te staan die moeten worden uitgevoerd. Doel: vertel wat je waarom test hierin; Type tests: "unit-, integration-, e2e test"; input bij de test, afhankelijk van type; verwacht resultaat/output.

| Test nummer | Doel | Type test | Test input | Resultaat test |
| ------ | ------ | ------ | ------ |  ------ |
| 1 | ... | ... | ... | ... |
| 2 | ... | ... | ... | ... |

## Constraints
> Constraints zijn de zaken die vast staan en/of worden vastgesteld door de opdrachtgever of PO. Benoem deze in de wiki. Denk aan de taal, frameworks, middlewere, etc.

c1: er wordt over HTTP gecommuniceerd tussen client en server
c2: De inloggegevens wordt gecontroleerd in de middleware

## Bronnen
> Benoem hier alle bronnen die je hebt gebruikt voor dit issue. Denk aan uitleg van functionaliteit, artikelen die oplossing bied voor problemen, bronvermelding van afbeeldingen, etc.
