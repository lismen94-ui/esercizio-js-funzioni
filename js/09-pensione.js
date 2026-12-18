// Traccia 09 · Quanto manca alla pensione
// La consegna è nel README, alla voce "09 · Quanto manca alla pensione".

/*
  LE QUATTRO DOMANDE (una risposta per ogni funzione)
  Come si chiama?
  Di quali dati ha bisogno?
  Deve restituire qualcosa?
  Di che tipo?

  STEPS
  1 -
  2 -
  3 -
*/

// # Le funzioni
function trovaEtaPensione(tipoLavoro) {
  if (tipoLavoro === "ordinario") return 67
  else if (tipoLavoro === "usurante") return 62

}                                   //1992        2026        "ordinario"
function calcolaAnniAllaPensione(annoNascita, annoCorrente, tipoLavoro) {
   const etaPensionabile = trovaEtaPensione(tipoLavoro); //67
   const miaEta = annoCorrente - annoNascita; //34
   const anniAllaPensione = etaPensionabile - miaEta; //33
  
  if (anniAllaPensione <= 0) return 0
  return anniAllaPensione;
}

console.log(calcolaAnniAllaPensione(2000, 2026, "ordinario"));
console.log(calcolaAnniAllaPensione(2000, 2026, "usurante"));
console.log(calcolaAnniAllaPensione(2000, 2027, "ordinario"));
console.log(calcolaAnniAllaPensione(1960, 2026, "ordinario"));
console.log(calcolaAnniAllaPensione(1964, 2026, "usurante"));
console.log(calcolaAnniAllaPensione(1950, 2026, "ordinario"));




// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

console.log(trovaEtaPensione("ordinario"));
console.log(trovaEtaPensione("usurante"));



