(() => {
  const demo = document.querySelector("#variationen");
  const labels = {
    de: ["Variationen im Trainingsplaner", "Eine Übung. Viele Varianten.", "Lege «Klimmzug» einmal an und benenne deine Varianten selbst. Beim Pull-up zeigen die Handflächen von dir weg, beim Chin-up zu dir.", "Probier es aus. Wähle eine Variante und ändere die Wiederholungen. Ein zweiter Tipp hebt die Auswahl auf.", "Klimmzug", "Variation", "Wiederholungen", "Zurücksetzen", "Speichern", "Beispiel", "Die Demo speichert keine Daten."],
    en: ["Workout planner variations", "One exercise. Many variations.", "Set up one exercise and name your own variations. For a pull-up, your palms face away from you. For a chin-up, they face you.", "Try it out. Pick a variation and change the reps. Tap again to clear your selection.", "Pulling exercise", "Variation", "Reps", "Reset", "Save", "Example", "This demo doesn’t save any data."],
    fr: ["Variantes dans le planificateur", "Un exercice. Plusieurs variantes.", "Crée une seule fois l’exercice « Traction » et nomme tes variantes. Pour le pull-up, les paumes sont tournées vers l’extérieur. Pour le chin-up, elles sont tournées vers toi.", "Essaie une variante et modifie le nombre de répétitions. Appuie à nouveau pour annuler la sélection.", "Traction", "Variante", "Répétitions", "Réinitialiser", "Enregistrer", "Exemple", "Cette démo ne conserve aucune donnée."],
    it: ["Varianti nel piano di allenamento", "Un esercizio. Tante varianti.", "Crea una sola volta l’esercizio «Trazioni» e dai un nome alle varianti. Nel pull-up i palmi sono rivolti verso l’esterno, nel chin-up verso di te.", "Prova a scegliere una variante e a cambiare le ripetizioni. Tocca di nuovo per annullare la selezione.", "Trazioni", "Variante", "Ripetizioni", "Reimposta", "Salva", "Esempio", "Questa demo non salva dati."]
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
