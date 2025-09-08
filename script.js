const sentences = [
  "Welcome to my website!",
  "I'm a Web Developer.",
  "I love coding.",
  "Let's build something amazing!"
];

const typingElement = document.getElementById("type-text");
let sentenceIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
  const currentSentence = sentences[sentenceIndex];

  if (isDeleting) {
    typingElement.textContent = currentSentence.substring(0, charIndex--);
  } else {
    typingElement.textContent = currentSentence.substring(0, charIndex++);
  }

  if (!isDeleting && charIndex === currentSentence.length) {
    isDeleting = true;
    setTimeout(type, 1500);
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    sentenceIndex = (sentenceIndex + 1) % sentences.length;
    setTimeout(type, 500);
  } else {
    setTimeout(type, isDeleting ? 50 : 100);
  }
}

type();