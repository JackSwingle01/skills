// Renders the quiz into <div id="quiz"></div>. Inline this file unchanged after
// a QUIZ array of five questions, each with one correct option:
//
//   const QUIZ = [{
//     question: "...",
//     options: [{ text: "...", correct: true, why: "..." }, { text: "...", why: "..." }],
//   }];
//
// All strings are plain text: write < and & as themselves, not as
// entities. The one exception is a closing script tag, written <\/script>.
(() => {
  const shuffle = (items) => {
    const a = [...items];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };

  // Deal the correct answer's slot from a shuffled deck, so no slot repeats
  // until every slot has been used.
  let deck = [];
  const dealSlot = (count) => {
    if (!deck.some((slot) => slot < count)) deck = shuffle([...Array(count).keys()]);
    return deck.splice(deck.findIndex((slot) => slot < count), 1)[0];
  };

  const root = document.getElementById("quiz");
  QUIZ.forEach(({ question, options }, index) => {
    const correct = options.filter((option) => option.correct);
    if (correct.length !== 1) throw new Error(`Question ${index + 1} needs exactly one correct option`);
    const ordered = shuffle(options.filter((option) => !option.correct));
    ordered.splice(dealSlot(options.length), 0, correct[0]);

    const card = el("fieldset", "quiz-card");
    card.append(el("legend", "", `${index + 1}. ${question}`));
    const feedback = el("p", "quiz-feedback");
    feedback.setAttribute("aria-live", "polite");
    for (const option of ordered) {
      const button = el("button", "quiz-option", option.text);
      button.type = "button";
      button.addEventListener("click", () => {
        const result = option.correct ? "correct" : "incorrect";
        for (const other of card.querySelectorAll(".quiz-option")) {
          other.classList.remove("correct", "incorrect");
          other.setAttribute("aria-pressed", String(other === button));
        }
        button.classList.add(result);
        feedback.textContent = `${option.correct ? "✓ Correct." : "✗ Not quite."} ${option.why}`;
      });
      card.append(button);
    }
    card.append(feedback);
    root.append(card);
  });
})();
