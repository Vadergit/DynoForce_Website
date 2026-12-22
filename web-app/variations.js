(() => {
  const demo = document.querySelector("#variationen");
  const labels = {
    de: ["Variationen im Trainingsplaner", "Eine Übung. Viele Varianten.", "Lege «Klimmzug» einmal an und gib deinen Varianten eigene Namen. Beim Training wählst du für jeden Satz die passende Variante aus.", "Probier es aus. Tippe eine Variante an und ändere die Wiederholungszahl.", "Klimmzug", "Variation", "Wiederholungen", "Zurücksetzen", "Speichern", "Beispiel", "Die Demo speichert keine Daten.", "One Arm links", "One Arm rechts"],
    en: ["Workout planner variations", "One exercise. Many variations.", "Set up one exercise and name your own variations. During training, choose a variation for each set.", "Try it out. Tap a variation and change the rep count.", "Pulling exercise", "Variation", "Reps", "Reset", "Save", "Example", "This demo doesn’t save any data.", "One Arm left", "One Arm right"],
    fr: ["Variantes dans le planificateur", "Un exercice. Plusieurs variantes.", "Crée l’exercice « Traction » une seule fois et nomme tes variantes. Pendant l’entraînement, choisis une variante pour chaque série.", "À toi de jouer. Choisis une variante et modifie le nombre de répétitions.", "Traction", "Variante", "Répétitions", "Réinitialiser", "Enregistrer", "Exemple", "Cette démo ne conserve aucune donnée.", "Bras gauche", "Bras droit"],
    it: ["Varianti nel piano di allenamento", "Un esercizio. Tante varianti.", "Crea l’esercizio «Trazioni» una sola volta e dai un nome alle varianti. Durante l’allenamento scegli la variante per ogni serie.", "Prova a selezionare una variante e a cambiare il numero di ripetizioni.", "Trazioni", "Variante", "Ripetizioni", "Reimposta", "Salva", "Esempio", "Questa demo non salva dati.", "Braccio sinistro", "Braccio destro"]
  };
  const form = demo.querySelector("form");
  const choices = form.querySelectorAll("[aria-pressed]");
  const result = form.querySelector("output");
  const translate = () => {
    const copy = labels[document.documentElement.lang.split("-")[0]] || labels.de;
    demo.querySelectorAll("[data-copy]").forEach(el => el.textContent = copy[el.dataset.copy]);
    result.value = "";
  };
  new MutationObserver(translate).observe(document.documentElement, {attributeFilter:["lang"]});
  translate();
  function select(button) {
    choices.forEach(el => el.setAttribute("aria-pressed", String(el === button)));
    result.value = "";
  }
  choices.forEach(el => el.onclick = () => select(el.getAttribute("aria-pressed") === "true" ? null : el));
  form.onreset = () => select(choices[1]);
  form.oninput = () => result.value = "";
  form.onsubmit = event => {
    event.preventDefault();
    const exercise = form.querySelector('[aria-pressed="true"]') || form.querySelector("h3");
    result.value = form.querySelector("input").value + " × " + exercise.textContent;
  };
})();
