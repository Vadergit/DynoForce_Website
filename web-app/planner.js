const dialog = document.querySelector("dialog");
const shot = document.querySelector("#shot");
const captions = document.querySelectorAll(".shotname");
const shots = ["bloecke.png", "editor.png", "uebersicht.png"];
function selectView(selector, render) {
  const buttons = [...document.querySelectorAll(selector)];
  buttons.forEach((button, index) =>
    button.addEventListener("click", () => {
      buttons.forEach((item) =>
        item.setAttribute("aria-pressed", String(item === button)),
      );
      render(index);
    }),
  );
}
selectView(".choice", (index) =>
  document
    .querySelectorAll(".example")
    .forEach((item, i) => (item.hidden = i !== index)),
);
selectView(".step", (index) => {
  captions.forEach((caption, i) => (caption.hidden = i !== index));
  shot.src = localImage(shots[index]);
  shot.alt = captions[index].textContent;
});
async function zoom(source = shot) {
  document.querySelector("#bigtitle").textContent =
    source === shot
      ? document.querySelector(".shotname:not([hidden])").textContent
      : source.alt;
  const image = document.querySelector("#big");
  image.src = source.src;
  image.alt = source.alt;
  dialog.showModal();
  await image.decode();
  const pic = dialog.querySelector(".pic");
  pic.scrollLeft =
    source === shot ? (pic.scrollWidth - pic.clientWidth) / 2 : 0;
  pic.scrollTop = 0;
}
document.querySelector(".frame").onclick = () => zoom();
document.querySelector("#expand").onclick = () => zoom();
document.querySelector("#close").onclick = () => dialog.close();
dialog.onclick = (e) => {
  if (e.target === dialog) dialog.close();
};

function localImage(path) {
  return document.documentElement.lang === "en"
    ? path.replace(".png", "-en.png")
    : path;
}
function updateImages() {
  document
    .querySelectorAll(".hardware img, .visual img, .studio-view img, #shot")
    .forEach((img) => {
      const path = img.getAttribute("src").replace("-en.png", ".png");
      img.src = localImage(path);
    });
}
new MutationObserver(updateImages).observe(document.documentElement, {
  attributes: true,
  attributeFilter: ["lang"],
});
updateImages();
document.querySelectorAll(".studio-plots button").forEach((button) => {
  button.onclick = () => zoom(button.querySelector("img"));
});
document.querySelectorAll(".screen").forEach((screen) => {
  const update = () =>
    screen.parentElement.classList.toggle(
      "more",
      screen.scrollHeight - screen.clientHeight - screen.scrollTop > 3,
    );
  screen.addEventListener("scroll", update, { passive: true });
  const observer = new ResizeObserver(update);
  observer.observe(screen);
  observer.observe(screen.firstElementChild);
});
window.plannerEnglish = {
  "Training planen.": "Plan your workouts.",
  "Fortschritt verstehen.": "Track your progress.",
  "Stell am Computer dein Workout zusammen, trainiere mit der App und vergleiche im Analyse Studio, wie sich deine Kraft und Ausdauer entwickeln.":
    "Build your workout on your computer, train with the app and see how your strength and endurance change over time in Analytics Studio.",
  Trainingsplaner: "Workout planner",
  "Weitere Funktionen ↓": "More features ↓",
  "Was gibt es sonst noch?": "What else can you do?",
  "Mein Bereich": "My area",
  "Sieh dir deine Trainings, Spielstände und Battles an. Hier findest du auch deine gespeicherten Workouts.":
    "Review your training history, game scores and battles, and find your saved workouts.",
  Rangliste: "Leaderboard",
  "Vergleiche deine Bestleistungen mit der Community und sieh nach, welchen Platz du in deinem Lieblingsspiel belegst.":
    "Compare your best results with the community and see where you rank in your favourite game.",
  Kletterrechner: "Climbing calculator",
  "Gib deine Kraftwerte und deine Trainingserfahrung ein. Der Rechner schätzt dein Kletter- und Boulderniveau und zeigt einen möglichen Trainingsschwerpunkt.":
    "Enter your strength measurements and training experience to estimate your climbing and bouldering grades and find a focus for your training.",
  "1v1 Battle": "1v1 Battle",
  "Verfolge ein Duell direkt im Browser und sieh, wie sich der Punktestand entwickelt.":
    "Follow a head-to-head battle in your browser and watch the score change.",
  Trainingsablauf: "Workout sequence",
  "Analyse Studio": "Analytics Studio",
  "Dein Dashboard, deine Kennzahlen.": "Your dashboard, your metrics.",
  "Wähle aus, was du sehen möchtest – von der Griffkraft am DynoGrip bis zu Wiederholungen und Haltezeiten ohne Gerät. Verschiebe die Kacheln, passe ihre Grösse an und blende alles andere aus.":
    "Choose what to track, from DynoGrip strength to reps and hold times without a device. Move and resize the tiles and hide anything you don’t need.",
  "Griffkraft & Ausdauer": "Grip strength & endurance",
  "22. Nov. – 21. Dez. 2026 · 30 Tage": "22 Nov – 21 Dec 2026 · 30 days",
  Trainingseinheiten: "Workouts",
  "an 20 von 30 Tagen": "on 20 of 30 days",
  "Trainingszeit gesamt": "Total training time",
  "Ø 15 min pro Training": "Avg. 15 min per workout",
  "Maximalkraft links": "Left peak force",
  "30,9": "30.9",
  "Start 26,1 kg · +18,4 %": "Start 26.1 kg · +18.4%",
  "Maximalkraft rechts": "Right peak force",
  "33,2": "33.2",
  "Start 28,4 kg · +16,9 %": "Start 28.4 kg · +16.9%",
  "Griffkraft im Zeitverlauf – beide Hände gewinnen 4,8 kg":
    "Grip strength over time – both hands gained 4.8 kg",
  "Boxplot der Maximalkraft nach Griffart":
    "Box plot of peak force by grip type",
  "Kraftimpuls pro Trainingstag": "Impulse per training day",
  "Trainingskalender der letzten zwölf Wochen":
    "Training calendar for the last twelve weeks",
  "Im Boxplot zeigt der Strich in jeder Box den Median. Die Box umfasst die mittleren 50 % der Kraftwerte.":
    "In the box plot, the line inside each box marks the median. The box spans the middle 50% of force readings.",
  "Beispieldaten · Fingertraining": "Sample data · Finger training",
  "Erste Messung 22. Nov. · Letzte Messung 20. Dez. 2026":
    "First reading 22 Nov · Last reading 20 Dec 2026",
  "Links und rechts": "Left and right",
  "20 kg · 10 s je Hand": "20 kg · 10 s per hand",
  Wiederholungen: "Repetitions",
  "8 × 12 kg": "8 × 12 kg",
  Intervalle: "Intervals",
  "4 × 7 s · 15 kg": "4 × 7 s · 15 kg",
  "Erholung im Intervall": "Interval recovery",
  "3 s": "3 s",
  "Alle Blöcke für Griffkraft": "All blocks for Grip strength",
  "DynoGrip · 7 Blöcke": "DynoGrip · 7 blocks",
  Griffkraft: "Grip strength",
  "Halte mit jeder Hand 20 kg für zehn Sekunden. Danach wechselst du von gleichmässigem Druck zu acht kurzen Wiederholungen. Zum Schluss folgen vier Intervalle mit dem DynoGrip.":
    "Hold 20 kg for ten seconds with each hand. Switch from steady pressure to eight short squeezes, then finish with four DynoGrip intervals.",
  Aufwärmen: "Warm-up",
  "45 s Schulterkreisen": "45 s shoulder circles",
  Oberkörper: "Upper body",
  "8 Klimmzüge · 10 Dips": "8 pull-ups · 10 dips",
  Rumpf: "Core",
  "12 × Beinheben · 30 s Plank": "12 leg raises · 30 s plank",
  Seitstütz: "Side plank",
  "20 s je Seite": "20 s per side",
  "Alle Blöcke für Kraft & Körperspannung": "All blocks for Strength & core",
  "Ohne Gerät · 9 Blöcke": "Without device · 9 blocks",
  "Kraft & Körperspannung": "Strength & core",
  "Starte mit Schulterkreisen. Für Klimmzüge, Dips und Beinheben zählst du die Wiederholungen. Beim Unterarmstütz und beim Seitstütz übernimmt der Timer.":
    "Start with shoulder circles. Count reps for pull-ups, dips and leg raises, then use the timer for the plank and side planks.",
  Halten: "Hold",
  "30 s Plank · 12 × Beinheben": "30 s plank · 12 leg raises",
  "4 Pausen": "4 rest blocks",
  "2 min 45 s": "2 min 45 s",
  "Alle Blöcke für Bouldern & Kraft": "All blocks for Bouldering & strength",
  "Kombiniert · 12 Blöcke": "Combined · 12 blocks",
  "Bouldern & Kraft": "Bouldering & strength",
  "Nach dem Aufwärmen misst du beide Hände einzeln. Dann folgen vier Runden am DynoGrip mit je sieben Sekunden Druck und drei Sekunden Pause. Leg den DynoGrip zur Seite und mach direkt mit Klimmzügen und Dips weiter.":
    "After warming up, measure each hand separately. Do four rounds on the DynoGrip, squeezing for seven seconds and resting for three. Then put the DynoGrip aside and move on to pull-ups and dips.",
  "Vergleiche drei Workouts mit dem DynoGrip, mit dem eigenen Körpergewicht oder mit beidem.":
    "Compare three workouts using the DynoGrip, your own body weight or both.",
  "Von der ersten Messung bis zum letzten Satz bestimmst du die Reihenfolge. Jede Übung und jede Pause hat ihren eigenen Block.":
    "Set the order from the first measurement to the final set. Each exercise and rest gets its own block.",
  "In der Boulderhalle findest du acht Workouts, vom Aufwärmen bis zum Ausklang. Dupliziere «Bouldern & Kraft», um für die nächste Einheit nur die Intervalle zu ändern.":
    "The bouldering gym category holds eight workouts, from warm-up to cool-down. Duplicate “Bouldering & strength” to change just the intervals for your next session.",
  "DynoForce Trainingsplaner": "DynoForce workout planner",
  "Am PC planen.": "Plan on your computer.",
  "In der App trainieren.": "Train in the app.",
  "Stell dein Training am Computer zusammen. Kombiniere Kraftmessungen mit eigenen Übungen und Pausen oder plane eine ganze Einheit ohne Messgerät.":
    "Build your workout on your computer. Combine DynoGrip measurements with your own exercises and breaks, or plan an entire session without a device.",
  "Beispiele ansehen": "View examples",
  "Blockeditor ansehen": "Explore the block editor",
  "Mit Gerät, ohne Gerät": "With device, without device",
  "oder beides zusammen.": "or a mix of both.",
  "Mit Gerät": "With device",
  "Ohne Gerät": "Without device",
  Kombiniert: "Combined",
  "Der Blockeditor": "The block editor",
  "So entsteht dein Workout.": "Build your workout block by block.",
  "Übungen kombinieren": "Combine exercises",
  "Du hast die Klimmzüge schon in einem anderen Workout eingerichtet? Übernimm sie aus der Liste links und ziehe den Block an die passende Stelle.":
    "Already set up pull-ups in another workout? Pick them from the list on the left and drag the block into place.",
  "Werte anpassen": "Adjust settings",
  "Wähle beim Halten die Hand, die Kraftschwelle und die Dauer. Bei Klimmzügen gibst du die Wiederholungen an. Rechts siehst du, wie sich der Ablauf in der App verändert.":
    "Choose the hand, target force and duration for a hold. Set a rep count for pull-ups. The app preview on the right updates as you go.",
  "Trainings ordnen": "Organise workouts",
  "Ablauf im Blockeditor": "Workout sequence",
  "Einstellungen für das Halten": "Hold settings",
  Trainingsübersicht: "Workout library",
  "Vergrössern ↗": "Enlarge ↗",
  "DynoForce Web und App": "DynoForce web and app",
  "Wo finde ich meinen Plan?": "Where can I find my workout?",
  "Am Computer": "On your computer",
  "Gehe in DynoForce Web zu «Mein Bereich» und wähle «Trainingsplaner». Dort kannst du deine Workouts erstellen, bearbeiten und speichern.":
    "In DynoForce Web, open “My area” and select “Workout planner” to create, edit and save workouts.",
  "Auf dem Smartphone": "On your phone",
  "Melde dich in der DynoForce App mit demselben Konto an. Mit aktivierter Synchronisierung findest du das gespeicherte Workout unter «Training» in der gewählten Kategorie.":
    "Sign in to the DynoForce app with the same account. With sync enabled, open Training and go to the category where you saved the workout.",
  "Zu meinem Bereich": "Go to my area",
  "Schliessen ×": "Close ×",
  "Bouldern & Kraft im Webeditor mit zwölf Trainingsblöcken":
    "Bouldering & strength in the web editor with twelve blocks",
  "App-Vorschau desselben Workouts mit zwölf Blöcken":
    "App preview of the same twelve blocks",
  "Reihenfolge der zwölf Blöcke im Webeditor":
    "Twelve blocks in the web editor",
  "Der Bereich Training in der DynoForce App": "Training in the DynoForce app",
  "Bild vergrössern": "Enlarge image",
  Trainingsbeispiele: "Example workouts",
};
