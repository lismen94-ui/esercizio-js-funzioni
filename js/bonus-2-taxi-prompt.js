// Bonus 2 · Il programma del taxi
// La consegna è nel README, alla voce "Bonus 2 · Il programma del taxi".

/*
  STEPS
  1 -
  2 -
  3 -
  4 -
*/

// # Fase di preparazione: qui vanno anche le funzioni
function verificaOraNotturna(ora) {
  if (ora <= 5) return true
  return false
}
function calcolaTotaleCorsa(prezzoBase, oraPartenza, oraArrivo) {
  if (verificaOraNotturna(oraPartenza) || verificaOraNotturna(oraArrivo)) return prezzoBase + 5
  return prezzoBase
}
function verificaOraValida(ora) {
  return ora >= 0 && ora <= 23
}



// # Fase di raccolta dati
const prezzoBase = parseInt(prompt("Prezzo base della corsa (in euro, senza centesimi)?"))
const oraPartenza = parseInt(prompt("A che ora parte la corsa?"))
const oraArrivo = parseInt(prompt("a che ora arriva?"))
// # Fase di elaborazione


// # Fase di output

if (!(prezzoBase > 0)) alert("Prezzo non valido")
else if (!verificaOraValida(oraPartenza) || !verificaOraValida(oraArrivo)) alert("Orario non valido: scrivi un'ora da 0 a 23")
else alert(`Totale corsa: ${calcolaTotaleCorsa(prezzoBase, oraPartenza, oraArrivo)} €`)