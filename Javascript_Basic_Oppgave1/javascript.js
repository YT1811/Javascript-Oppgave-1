/******************************************************************************
OPPGAVE 1

Din første oppgave er å koble denne JavaScript-filen til index.html-filen
ved å bruke en av metodene vi viste i første forelesning.

<-- Finn index.html-filen i filutforskeren og koble den til denne filen,
javascript.js
******************************************************************************/



/******************************************************************************
OPPGAVE 2

I forrige undervisning lærte vi hvordan man lager variabler som kan holde ulike
typer verdier. Lag noen variabler med følgende datatyper:
- String (tekst)
- Number (tall)
- Boolean (sann/usann)
- Array (liste)

Du kan velge hva innholdet i variablene skal være. Prøv å bruke både let og 
const når du definerer variablene.
******************************************************************************/

// String (tekst) - med const
const name = "Yoel";
const city = "Oslo";

// String (tekst) - med let
let greeting = `Hei ${name}, velkommen til ${city}!`;

console.log(greeting);

// Number (tall) - med const
const age = 31;
const price = 199.99;

console.log(price);

// Number (tall) - med let
let score = 99;

console.log(score); 

// Boolean (sann/usann) - med const
const isStudent = true;
const hasLicense = false;

console.log(isStudent);
console.log(hasLicense);

// Boolean (sann/usann) - med let
let isLoggedIn = true;

console.log(isLoggedIn);

// Array (liste) - med const
const colors = ["rød", "blå", "grønn", "gul"];
const numbers = [45, 23, 62, 76, 89];
const mixedArray = ["tekst", 42, true, "blandet"];

console.log(colors.splice(1, 2));
console.log(numbers[Math.floor(Math.random() * numbers.length)]);
console.log(mixedArray);

// Array (liste) - med let
let shoppingList = ["melk", "brød", "ost", "smør"];

console.log(shoppingList.filter(item => item.includes("ø")));

/******************************************************************************
OPPGAVE 3

Prøv ut noen av operatorene vi så på i forrige forelesning:
- Matematiske operatorer: +, -, /, *
- Forkortede operatorer: ++, --, +=, -=

Skriv noen eksempler der du tester disse operatorene.
******************************************************************************/

//Matematiske operatorer

let students = 15 + 8;
console.log("15 + 8 =", students); 

let remaining = 50 - 17;
console.log("50 - 17 =", remaining); 

let total = 12 * 5;
console.log("12 * 5 =", total); 

let perPerson = 200 / 8;
console.log("200 / 8 =", perPerson); 

//Forkortede operatorer

let personAge = 18;
console.log("Start age:", personAge); 
personAge++;
console.log("New age++:", personAge); 

let tickets = 10;
console.log("Tickets:", tickets); 
tickets--;
console.log("New tickets--:", tickets); 

let distance = 100;
console.log("Start distance:", distance); 
distance += 50;
console.log("New distance += 50:", distance); 

let storage = 500;
console.log("Storage:", storage); 
storage -= 120;
console.log("New storage -= 120:", storage); 

/******************************************************************************
OPPGAVE 4

Skriv en IF/ELSE-betingelse som sjekker følgende:
1. At userName ikke er tom ("").
2. At userAge er 18 eller eldre.
3. At userIsBlocked er false.

(TIPS: Bruk && (logisk OG) for å sjekke alle tre betingelsene i én IF-setning.)

- Hvis alle disse betingelsene er oppfylt, skal du sette variabelen
userIsLoggedIn til true og goToPage til "/home". Deretter skriver du ut en 
velkomstmelding med console.log.

- Hvis noen av betingelsene IKKE er oppfylt, skal du skrive ut en feilmelding
med console.log.

Prøv å endre verdiene på variablene for å sikre at IF/ELSE-setningen din 
håndterer alle tilfeller korrekt.
******************************************************************************/

let userName = "Yoel";
let userAge = 31;
let userIsLoggedIn = false;
let userIsBlocked = false;
let goToPage = "/home";

if (userName !== "" && userAge >= 18 && userIsBlocked === false) {
    userIsLoggedIn = true;
    goToPage = "/home";
    console.log("Velkommen, " + userName + "! Du er nå logget inn.");
    console.log("Går til: " + goToPage);
} else {
    console.log("Feilmelding: Du kan ikke logge inn.");
    
    if (userName === "") {
        console.log("- Brukernavn er tomt");
    }
    if (userAge < 18) {
        console.log("- Du må være 18 år eller eldre");
    }
    if (userIsBlocked === true) {
        console.log("- Brukeren er blokkert");
    }
}

console.log("\nStatus:");
console.log("userIsLoggedIn:", userIsLoggedIn);
console.log("goToPage:", goToPage);

/******************************************************************************
OPPGAVE 5

Lag en variabel kalt userTitle og sett innholdet til å være:
- "Mr." hvis userMale er true, eller
- "Mrs." hvis userMale er false.

Bruk en ternary conditional for dette:

const variabel = betingelse ? "hvis sann" : "hvis usann";

Prøv å endre userMale til både true og false og bruk console.log for å sjekke
at betingelsen din fungerer som den skal.
******************************************************************************/

const userMale = true;

// Skriv koden for oppgave 5 her

const userTitle = userMale ? "Mr." : "Mrs.";

console.log("userMale:", userMale);
console.log("userTitle:", userTitle);