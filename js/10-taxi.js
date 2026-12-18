// Traccia 10 · Il taxi di notte
// La consegna è nel README, alla voce "10 · Il taxi di notte".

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
function verificaOraNotturna(ora) {
  if (ora <= 5) return true
  return false
}
function calcolaTotaleCorsa(prezzoBase, oraPartenza, oraArrivo) {
  if (verificaOraNotturna(oraPartenza) || verificaOraNotturna(oraArrivo)) return prezzoBase + 5
  return prezzoBase
}




// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

console.log(verificaOraNotturna(0));   
console.log(verificaOraNotturna(5));   
console.log(verificaOraNotturna(6));   
console.log(verificaOraNotturna(23));  


console.log(calcolaTotaleCorsa(20, 22, 23));
console.log(calcolaTotaleCorsa(20, 23, 1));  
console.log(calcolaTotaleCorsa(20, 23, 0));  
console.log(calcolaTotaleCorsa(20, 2, 3));   
console.log(calcolaTotaleCorsa(20, 5, 6));
console.log(calcolaTotaleCorsa(20, 6, 7));   