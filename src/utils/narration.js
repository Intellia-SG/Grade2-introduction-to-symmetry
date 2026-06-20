// ──────────────────────────────────────────────────
// Narration Scripts — Mirror Crystal Kingdom (Symmetry)
// ──────────────────────────────────────────────────

import { say, ask, cheer, emphasize, think, celebrate, instruct, pause } from './audio';

// ─── INTRO SCREEN ────────────────────────────────
export function introNarration() {
  return [
    cheer("Welcome to the Mirror Crystal Kingdom!"),
    say("Today, we are going to learn about Geometry and Symmetry."),
    ask("What happens when a shape or object matches itself exactly when folded? Can we find the line of symmetry?"),
    cheer("Are you ready to help Pip the Prism restore balance to the kingdom? Let us get started!"),
  ];
}

// ─── WONDER PHASE ────────────────────────────────
export function wonderNarration(questionText, subtext) {
  return [
    ask(questionText),
    say(subtext),
  ];
}

export function wonderDiscoverNarration() {
  return [
    cheer("Let's go discover symmetry!"),
  ];
}

// ─── STORY PHASE ─────────────────────────────────
export function getStoryNarration(slideIndex) {
  switch (slideIndex) {
    case 0:
      return [
        say("Long ago, five enchanted Mirror Crystals kept the Mirror Crystal Kingdom in perfect balance!"),
        say("Every bridge, garden, and building stood in flawless symmetry."),
      ];
    case 1:
      return [
        say("One stormy night, the Mirror Crystals shattered!"),
        say("The kingdom's balance broke with them: bridges sit half-built, and gardens grow lopsided."),
      ];
    case 2:
      return [
        say("A small flying guide named Pip the Prism appears!"),
        say("Pip recruits you as a Symmetry Explorer, the only hero who can repair the broken balance!"),
      ];
    case 3:
      return [
        say("At Butterfly Meadow, Emma discovers beautiful butterflies with matching wings."),
        emphasize("When both halves of a shape match exactly, we call this line symmetry!"),
      ];
    case 4:
      return [
        say("In the Crystal Forest, Sophia finds leaves and crystal patterns."),
        emphasize("Some leaves are symmetrical, but others are lopsided and not symmetrical."),
      ];
    case 5:
      return [
        say("At Reflection Lake, Liam finds lines of symmetry in the water."),
        emphasize("A line of symmetry can be vertical, straight up and down, or horizontal, straight across!"),
      ];
    case 6:
      return [
        say("On Mirror Mountain, John finds half-completed crystal patterns."),
        emphasize("Symmetrical patterns have matching halves. Let us paint and place tiles to complete them!"),
      ];
    case 7:
      return [
        cheer("Now you are ready to enter the Palace of Balance!"),
        say("Symmetry is all around us: in buildings, flowers, and animals."),
        say("Let us start our quest to restore the Mirror Crystals!"),
      ];
    default:
      return [];
  }
}

// ─── SIMULATE PHASE ──────────────────────────────
export function simulateStation1Intro() {
  return [
    instruct("Tap the screen to fold the wing! Make sure the two halves match exactly."),
  ];
}

export function simulateStation2Intro() {
  return [
    instruct("Sort the shapes into the correct baskets! Symmetrical shapes go on the left, non-symmetrical shapes go on the right."),
  ];
}

export function simulateStation3Intro() {
  return [
    ask("Select the correct mirror line that splits the shape into two matching halves!"),
  ];
}

// ─── PLAY PHASE ──────────────────────────────────
export function playWorldIntro(worldName) {
  return [
    celebrate(`Welcome to the ${worldName}!`),
    say("Let's solve some symmetry challenges!"),
  ];
}

export function playReadQuestion(questionText) {
  return [
    say(questionText),
  ];
}

export function playCorrectNarration(streak = 0) {
  if (streak >= 5) {
    return [cheer("Incredible streak!")];
  }
  return [cheer("That's correct!")];
}

export function playWrongNarration() {
  return [say("Try again on the next one!")];
}

export function playWorldComplete(worldName, score, total) {
  return [
    celebrate(`${worldName} Complete!`),
    say(`You answered ${score} out of ${total} correctly!`),
  ];
}

// ─── REFLECT PHASE ───────────────────────────────
export function reflectIntroNarration() {
  return [
    ask("What did you learn about geometry and symmetry?"),
  ];
}

export function reflectCorrectNarration() {
  return [cheer("Excellent! You taught Pip the Prism well!")];
}

export function reflectWrongNarration() {
  return [say("Almost! Let's think about symmetry and balance.")];
}

export function reflectConfidenceNarration() {
  return [
    ask("How confident do you feel about geometry and symmetry?"),
  ];
}

export function reflectCertificateNarration(pct) {
  return [
    celebrate("Quest complete!"),
    say(`You scored ${Math.round(pct)} percent on your journey!`),
  ];
}
