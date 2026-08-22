# MyBankApp

MyBankApp är en enkel bankomatapplikation byggd med HTML, CSS och vanilla JavaScript. Appen simulerar inloggning och vanliga bankomatfunktioner i webbläsaren.

## Funktioner

- Inloggning med användarnamn och lösenord
- Sifferknappar för beloppsinmatning
- Visning av aktuellt saldo
- Insättning
- Uttag med kontroll av tillgängligt saldo
- Rensning av inmatning och inloggningsuppgifter
- Utloggning
- Tangentbordsstöd för siffror, Enter och Escape
- Responsiv layout med bakgrundsbild och bankomatliknande gränssnitt

## Kom igång

Projektet kräver inga paket eller någon byggprocess.

1. Klona eller ladda ner projektet.
2. Öppna `index.html` direkt i en webbläsare.

För en lokal utvecklingsserver kan projektmappen exempelvis öppnas i VS Code med tillägget Live Server.

## Testanvändare

| Användarnamn | Lösenord | Startsaldo |
| --- | --- | ---: |
| `hugo` | `1234` | 1 000 kr |
| `sara` | `5678` | 1 000 kr |

## Användning

1. Skriv in ett testanvändarnamn och lösenord.
2. Välj **Logga in**.
3. Välj **Visa Saldo**, **Insättning** eller **Uttag**.
4. Vid insättning eller uttag anger du beloppet med sifferknapparna och väljer **Enter**.
5. Välj **Logga ut** när du är klar.

Saldon uppdateras bara under den aktuella sessionen och återställs när sidan laddas om.

## Projektstruktur

```text
BankomatApp/
├── index.html              # Appens markup och gränssnitt
├── script.js               # Inloggning och bankomatens funktioner
├── style.css               # Layout och visuell styling
└── assets/                 # Ikon och bakgrundsbild
```

## Teknik

- HTML5
- CSS3
- JavaScript (vanilla)

## Begränsningar

Detta är ett utbildnings- och demonstrationsprojekt. Användare och lösenord ligger direkt i JavaScript-koden, och appen har ingen server, databas eller riktig autentisering. Den ska därför inte användas för verkliga bankuppgifter.
