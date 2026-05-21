// Funktion för att hantera kontaktformuläret
function sendForm(e) {
  e.preventDefault();
  alert("Tack för ditt meddelande! Vi återkommer så snart vi kan.");
  e.target.reset();
}

// Logga att sidan är redo (bra för felsökning)
console.log("Chicken Kingdom Empire is live!");
