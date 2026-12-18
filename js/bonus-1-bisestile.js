// Bonus 1 · Febbraio bisestile
// La consegna è nel README, alla voce "Bonus 1 · Febbraio bisestile".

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
function verificaAnnoBisestile(anno) {
  const divisibilePer4 = anno % 4 === 0
  const nonDivisibilePer100 = anno % 100 !== 0
  const divisibilePer400 = anno % 400 === 0
return (divisibilePer4 && nonDivisibilePer100) || divisibilePer400
}

function contaGiorniDelMese(numeroMese, anno) {
  const giorniDeiMesi = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
  if (numeroMese < 1 || numeroMese > 12) return 0
  if (numeroMese === 2 && verificaAnnoBisestile(anno)) return 29
  return giorniDeiMesi[numeroMese - 1]
}
// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

console.log(verificaAnnoBisestile(2024)); 
console.log(verificaAnnoBisestile(2026)); 
console.log(verificaAnnoBisestile(1900)); 
console.log(verificaAnnoBisestile(2000)); 

console.log(contaGiorniDelMese(2, 2024));
console.log(contaGiorniDelMese(2, 2026));
console.log(contaGiorniDelMese(2, 1900));
console.log(contaGiorniDelMese(3, 2024)); 
console.log(contaGiorniDelMese(13, 2024)); 