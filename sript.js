// Programma FizzBuzz
// Scriviamo un programma che stampi i numeri da 1 a 100,
// ma per i multipli di 3 stampi "Fizz" al posto del numero,
// per i multipli di 5 stampi "Buzz",
// e per i numeri che sono sia multipli di 3 che di 5 stampi "FizzBuzz".

// Prima di partire: Come faccio a sapere se un numero è divisibile per 3 o 5?
// Usiamo l'operatore modulo (%) che ci dà il resto della divisione.
// Se il resto è 0, allora è divisibile.

// Immaginiamo le operazioni:
// Per ogni numero da 1 a 100:
// - Se divisibile per 3 e per 5, stampa FizzBuzz
// - Altrimenti se divisibile per 3, stampa Fizz
// - Altrimenti se divisibile per 5, stampa Buzz
// - Altrimenti stampa il numero

// Procediamo un passo alla volta!

// Ciclo for da 1 a 100
for (let i = 1; i <= 100; i++) {
    // Controlla se i è multiplo di 3 e di 5
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
        document.getElementById('output').innerHTML += "FizzBuzz<br>";
    }
    // Altrimenti controlla se multiplo di 3
    else if (i % 3 === 0) {
        console.log("Fizz");
        document.getElementById('output').innerHTML += "Fizz<br>";
    }
    // Altrimenti controlla se multiplo di 5
    else if (i % 5 === 0) {
        console.log("Buzz");
        document.getElementById('output').innerHTML += "Buzz<br>";
    }
    // Altrimenti stampa il numero
    else {
        console.log(i);
        document.getElementById('output').innerHTML += i + "<br>";
    }
}