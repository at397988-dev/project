
function typewriter(elementId, texts, typeSpeed=80, deleteSpeed=40, pauseAfter=1800) {
  const el = document.getElementById(elementId);
  let textIndex = 0, charIndex = 0, isDeleting = false;

  function tick() {
    const fullText = texts[textIndex];
    el.textContent = fullText.substring(0, charIndex);

    if (!isDeleting) {
      if (charIndex < fullText.length) {
        charIndex++;
        setTimeout(tick, typeSpeed);
      } else {
        setTimeout(() => { isDeleting = true; tick(); }, pauseAfter);
      }
    } else {
      if (charIndex > 0) {
        charIndex--;
        setTimeout(tick, deleteSpeed);
      } else {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
        setTimeout(tick, 400);
      }
    }
  }
  tick();
}
タマン
function typewriter(elementId, texts, typeSpeed=80, deleteSpeed=40, pauseAfter=1800) {
  const el = document.getElementById(elementId);
  let textIndex = 0, charIndex = 0, isDeleting = false;

  function tick() {
    const fullText = texts[textIndex];
    el.textContent = fullText.substring(0, charIndex);

    if (!isDeleting) {
      if (charIndex < fullText.length) {
        charIndex++;
        setTimeout(tick, typeSpeed);
      } else {
        setTimeout(() => { isDeleting = true; tick(); }, pauseAfter);
      }
    } else {
      if (charIndex > 0) {
        charIndex--;
        setTimeout(tick, deleteSpeed);
      } else {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
        setTimeout(tick, 400);
      }
    }
  }
  tick();
}

// ✏️ आफ्नो text यहाँ राख्नुहोस्
typewriter('myText', [
  'Web Developer',
  'Creative Designer',
  'Problem Solver'
]);