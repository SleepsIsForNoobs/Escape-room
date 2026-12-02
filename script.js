const campoCodice = document.getElementById("codice");
const pulsanteVerifica = document.getElementById("verifica");
const messaggio = document.getElementById("message");
const pulsanteSuccessivo = document.getElementById("successivo");

pulsanteVerifica.addEventListener("click", function() {
  console.log("Pulsante cliccato! Valore inserito:", campoCodice.value);
});
const codiceSegreto = "2314";

pulsanteVerifica.addEventListener("click", function() {
    if (campoCodice.value === codiceSegreto) {
        messaggio.textContent = "Codice corretto";
        pulsanteSuccessivo.disabled = false;
    } else {
        messaggio.textContent = "Codice errato";
        pulsanteSuccessivo.disabled = true;
    }
});

pulsanteSuccessivo.addEventListener("click", function() {
    window.location.href = "pagina2.html";
});
