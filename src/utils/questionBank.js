// ──────────────────────────────────────────────────
// Question Bank — Geometry & Symmetry
// Aligned with Grade 2 Math Standards (Singapore Math)
// ──────────────────────────────────────────────────

export function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// ─── WORLD 0: BUTTERFLY MEADOW (Recognizing Symmetrical Shapes) ───
function generateWorld0Questions() {
  return [
    {
      id: 'w0_q1',
      type: 'true_false',
      questionText: "If we fold a heart shape in half down the middle, both halves match exactly. Is the heart symmetrical?",
      visual: 'shapeDraw',
      shapeType: 'heart',
      hint1: "Try to imagine folding the heart down the middle.",
      hint2: "Both the left side and right side look like mirror images.",
      explanation: "Yes, a heart shape is symmetrical because folding it down the center line makes both halves match perfectly.",
      options: ["Yes", "No"],
      correctAnswer: "Yes"
    },
    {
      id: 'w0_q2',
      type: 'multiple_choice',
      questionText: "Which of these garden items is NOT symmetrical?",
      visual: 'gardenItems',
      hint1: "Look for the shape that is lopsided or has different left and right sides.",
      hint2: "A butterfly and a flower can be split down the middle. A lopsided leaf cannot.",
      explanation: "A lopsided leaf is not symmetrical because the two halves do not match when folded.",
      options: ["A Symmetrical Butterfly 🦋", "A Symmetrical Flower 🌸", "A Lopsided Leaf 🍃"],
      correctAnswer: "A Lopsided Leaf 🍃"
    },
    {
      id: 'w0_q3',
      type: 'true_false',
      questionText: "True or False: A butterfly's left wing is a mirror image of its right wing.",
      visual: 'butterflyText',
      hint1: "Look at a butterfly in real life or the picture.",
      hint2: "Both wings have the same shape, size, and spots in the same places.",
      explanation: "True! A butterfly's wings are symmetrical, meaning the left side is a mirror image of the right side.",
      options: ["True", "False"],
      correctAnswer: "True"
    },
    {
      id: 'w0_q4',
      type: 'multiple_choice',
      questionText: "Which of these shapes has symmetry?",
      visual: 'shapeDraw',
      shapeType: 'star',
      hint1: "A star, an L-shape, or a lopsided flag?",
      hint2: "A star can be folded in multiple ways to match exactly.",
      explanation: "A star has symmetry because you can fold it in half in several directions and the halves will match.",
      options: ["Star ⭐", "L-shape 🪚", "Lopsided Flag 🚩"],
      correctAnswer: "Star ⭐"
    },
    {
      id: 'w0_q5',
      type: 'true_false',
      questionText: "If we fold a circle through its center, do the two halves match?",
      visual: 'shapeDraw',
      shapeType: 'circle',
      hint1: "A circle is perfectly round all the way around.",
      hint2: "Any line through the center splits a circle into two equal, matching halves.",
      explanation: "Yes! A circle is perfectly symmetrical. You can fold it in half anywhere through its center and the halves will match.",
      options: ["Yes", "No"],
      correctAnswer: "Yes"
    },
    {
      id: 'w0_q6',
      type: 'multiple_choice',
      questionText: "Emma finds a square tile in the meadow. How many equal parts does a vertical fold split it into?",
      visual: 'shapeDraw',
      shapeType: 'square',
      hint1: "A vertical line goes straight up and down.",
      hint2: "Folding a square vertically splits it into two matching rectangles.",
      explanation: "Folding it splits it into 2 matching halves.",
      options: ["1 part", "2 parts", "3 parts", "4 parts"],
      correctAnswer: "2 parts"
    },
    {
      id: 'w0_q7',
      type: 'true_false',
      questionText: "Can a shape be symmetrical if its two halves are different sizes?",
      hint1: "Symmetry means matching exactly in size and shape.",
      hint2: "If one half is larger or has a different shape, they do not match.",
      explanation: "No! Symmetrical halves must be the exact same size and shape, just reflected.",
      options: ["Yes", "No"],
      correctAnswer: "No"
    },
    {
      id: 'w0_q8',
      type: 'multiple_choice',
      questionText: "Which of these letters is symmetrical?",
      hint1: "Try to draw a vertical line through each letter: F, P, A, G.",
      hint2: "The letter A has a left half and right half that match perfectly.",
      explanation: "The letter A is symmetrical because you can divide it down the middle into two matching halves.",
      options: ["F", "P", "A", "G"],
      correctAnswer: "A"
    },
    {
      id: 'w0_q9',
      type: 'true_false',
      questionText: "Is a regular triangle symmetrical?",
      visual: 'shapeDraw',
      shapeType: 'triangle',
      hint1: "A regular triangle has three equal sides.",
      hint2: "You can fold it down from any corner to the opposite side.",
      explanation: "Yes, a regular triangle is symmetrical. You can fold it in half and the two halves match.",
      options: ["Yes", "No"],
      correctAnswer: "Yes"
    },
    {
      id: 'w0_q10',
      type: 'multiple_choice',
      questionText: "What word describes a shape where both halves match exactly when folded?",
      hint1: "It starts with the letter S.",
      hint2: "We call this symmetry.",
      explanation: "Symmetrical means having halves that are exact mirror images of each other.",
      options: ["Lopsided", "Symmetrical", "Crooked", "Unbalanced"],
      correctAnswer: "Symmetrical"
    }
  ];
}

// ─── WORLD 1: CRYSTAL FOREST (Symmetrical vs Not Symmetrical Sorting) ───
function generateWorld1Questions() {
  return [
    {
      id: 'w1_q1',
      type: 'multiple_choice',
      questionText: "Sophia finds these letters on tree trunks. Which letter is NOT symmetrical?",
      hint1: "Look at the shapes of F, H, O, X.",
      hint2: "If you draw a line down or across, which one has halves that do NOT match?",
      explanation: "F is not symmetrical because no line can split it into matching halves.",
      options: ["H", "O", "X", "F"],
      correctAnswer: "F"
    },
    {
      id: 'w1_q2',
      type: 'true_false',
      questionText: "Is the number '8' symmetrical?",
      hint1: "Look at the loops of the number 8.",
      hint2: "Can you fold it vertically and horizontally?",
      explanation: "Yes! The number 8 is symmetrical. It has both vertical and horizontal lines of symmetry.",
      options: ["Yes", "No"],
      correctAnswer: "Yes"
    },
    {
      id: 'w1_q3',
      type: 'true_false',
      questionText: "Is the number '5' symmetrical?",
      hint1: "Look at the straight line on top and the curve on the bottom.",
      hint2: "If you fold it, do the top and bottom or left and right match?",
      explanation: "No, the number 5 is not symmetrical. No line can divide it into matching halves.",
      options: ["Yes", "No"],
      correctAnswer: "No"
    },
    {
      id: 'w1_q4',
      type: 'multiple_choice',
      questionText: "Which of these forest items is symmetrical?",
      hint1: "Look at a pinecone, a crooked branch, or a clover leaf.",
      hint2: "A four-leaf clover is symmetrical, while a crooked branch is irregular.",
      explanation: "A clover leaf 🍀 is symmetrical because its leaflets match each other in balance.",
      options: ["A Crooked Branch 🌿", "A Four-Leaf Clover 🍀", "An Irregular Stone 🪨"],
      correctAnswer: "A Four-Leaf Clover 🍀"
    },
    {
      id: 'w1_q5',
      type: 'true_false',
      questionText: "Is a normal leaf with matching sides symmetrical?",
      hint1: "Look at the leaf veins.",
      hint2: "If the left side matches the right side, it is symmetrical.",
      explanation: "Yes, a normal leaf with matching sides is symmetrical.",
      options: ["Yes", "No"],
      correctAnswer: "Yes"
    },
    {
      id: 'w1_q6',
      type: 'multiple_choice',
      questionText: "Which shape in the forest is NOT symmetrical?",
      hint1: "Think about a square, a circle, and a scalene triangle (all sides different).",
      hint2: "A scalene triangle has no sides equal, so it cannot be folded to match.",
      explanation: "A scalene triangle has all different sides and angles, so it has no lines of symmetry.",
      options: ["Square 🟥", "Circle 🟡", "Scalene Triangle 📐"],
      correctAnswer: "Scalene Triangle 📐"
    },
    {
      id: 'w1_q7',
      type: 'true_false',
      questionText: "True or False: The letter 'S' has a line of symmetry.",
      hint1: "S looks balanced, but try to fold it.",
      hint2: "If you fold S vertically or horizontally, the ends do not overlap perfectly. It has rotational symmetry, not line symmetry!",
      explanation: "False! The letter S does not have a line of symmetry. If you fold it, the halves do not line up.",
      options: ["True", "False"],
      correctAnswer: "False"
    },
    {
      id: 'w1_q8',
      type: 'multiple_choice',
      questionText: "Which of these uppercase letters is NOT symmetrical?",
      hint1: "Look at the letters: M, T, Y, P.",
      hint2: "Draw a line down the middle. Which one is open on one side and closed on the other?",
      explanation: "P is not symmetrical because its round loop is only on the top-right side.",
      options: ["M", "T", "Y", "P"],
      correctAnswer: "P"
    },
    {
      id: 'w1_q9',
      type: 'true_false',
      questionText: "Is a rectangular crystal symmetrical?",
      hint1: "A rectangle has opposite sides equal.",
      hint2: "You can fold it down the middle vertically or horizontally.",
      explanation: "Yes! A rectangle is symmetrical. It has 2 lines of symmetry.",
      options: ["Yes", "No"],
      correctAnswer: "Yes"
    },
    {
      id: 'w1_q10',
      type: 'multiple_choice',
      questionText: "Which of these shapes has NO line of symmetry?",
      hint1: "An oval, a regular hexagon, or an irregular blob?",
      hint2: "An irregular blob is not balanced and has no line of symmetry.",
      explanation: "An irregular shape has no line of symmetry because it has no balance or mirroring.",
      options: ["Oval 🥚", "Hexagon ⬡", "Irregular Blob 💧"],
      correctAnswer: "Irregular Blob 💧"
    }
  ];
}

// ─── WORLD 2: REFLECTION LAKE (Vertical & Horizontal Lines of Symmetry) ───
function generateWorld2Questions() {
  return [
    {
      id: 'w2_q1',
      type: 'multiple_choice',
      questionText: "Which line of symmetry does the letter 'A' have?",
      hint1: "Can you fold it straight up and down, or straight across?",
      hint2: "A vertical line down the middle of A splits it into matching left and right halves.",
      explanation: "The letter A has a Vertical line of symmetry. A horizontal fold would not match.",
      options: ["Vertical", "Horizontal", "Both", "None"],
      correctAnswer: "Vertical"
    },
    {
      id: 'w2_q2',
      type: 'multiple_choice',
      questionText: "Which line of symmetry does the letter 'B' have?",
      hint1: "Fold it up and down, or across?",
      hint2: "A line straight across the middle splits B into matching top and bottom halves.",
      explanation: "The letter B has a Horizontal line of symmetry.",
      options: ["Vertical", "Horizontal", "Both", "None"],
      correctAnswer: "Horizontal"
    },
    {
      id: 'w2_q3',
      type: 'multiple_choice',
      questionText: "Which line of symmetry does the letter 'H' have?",
      hint1: "Try both directions on the letter H.",
      hint2: "You can fold H left-to-right or top-to-bottom and it matches.",
      explanation: "The letter H has both Vertical and Horizontal lines of symmetry.",
      options: ["Vertical", "Horizontal", "Both", "None"],
      correctAnswer: "Both"
    },
    {
      id: 'w2_q4',
      type: 'multiple_choice',
      questionText: "A butterfly 🦋 rests on Reflection Lake. What kind of symmetry line does it have?",
      hint1: "Fold it left-to-right or top-to-bottom?",
      hint2: "Folding a butterfly vertically matches its wings. Folding horizontally would put head to tail.",
      explanation: "A butterfly has a Vertical line of symmetry because its left and right wings are mirror images.",
      options: ["Vertical Only", "Horizontal Only", "Both", "None"],
      correctAnswer: "Vertical Only"
    },
    {
      id: 'w2_q5',
      type: 'multiple_choice',
      questionText: "How many lines of symmetry does a square 🟥 have?",
      hint1: "You can fold a square vertically, horizontally, and diagonally.",
      hint2: "A square is highly symmetrical. Try counting all the possible fold lines.",
      explanation: "A square has 4 lines of symmetry: 1 vertical, 1 horizontal, and 2 diagonals.",
      options: ["1", "2", "4", "8"],
      correctAnswer: "4"
    },
    {
      id: 'w2_q6',
      type: 'multiple_choice',
      questionText: "How many lines of symmetry does a rectangle ▮ have?",
      hint1: "Be careful! Do diagonal folds on a rectangle match corner-to-corner?",
      hint2: "If you fold a rectangle diagonally, the corners do not line up perfectly. Only vertical and horizontal folds match.",
      explanation: "A rectangle has only 2 lines of symmetry: vertical and horizontal. Diagonal folds do not match.",
      options: ["1", "2", "4", "infinite"],
      correctAnswer: "2"
    },
    {
      id: 'w2_q7',
      type: 'multiple_choice',
      questionText: "Which of these letters has only a Horizontal line of symmetry?",
      hint1: "Look at the letters: E, M, T, V.",
      hint2: "M, T, and V have vertical symmetry. E can only be folded horizontally.",
      explanation: "The letter E has only a horizontal line of symmetry.",
      options: ["M", "E", "T", "V"],
      correctAnswer: "E"
    },
    {
      id: 'w2_q8',
      type: 'multiple_choice',
      questionText: "Which of these letters has only a Vertical line of symmetry?",
      hint1: "Look at the letters: C, D, K, W.",
      hint2: "C, D, and K have horizontal symmetry. W has vertical symmetry.",
      explanation: "The letter W has only a vertical line of symmetry.",
      options: ["C", "D", "K", "W"],
      correctAnswer: "W"
    },
    {
      id: 'w2_q9',
      type: 'true_false',
      questionText: "True or False: A vertical line of symmetry goes straight across from left to right.",
      hint1: "Think about 'vertical' vs 'horizontal'.",
      hint2: "Vertical goes straight up and down, like a tree. Horizontal goes like the horizon.",
      explanation: "False! A vertical line goes straight up and down. A horizontal line goes left to right.",
      options: ["True", "False"],
      correctAnswer: "False"
    },
    {
      id: 'w2_q10',
      type: 'multiple_choice',
      questionText: "Which of these shapes has an infinite (unlimited) number of symmetry lines?",
      hint1: "Which shape is perfectly round and looks the same from any angle?",
      hint2: "A circle can be folded anywhere through the middle.",
      explanation: "A circle has infinite lines of symmetry because any straight line passing through its center is a line of symmetry.",
      options: ["Square", "Rectangle", "Circle", "Triangle"],
      correctAnswer: "Circle"
    }
  ];
}

// ─── WORLD 3: MIRROR MOUNTAIN (Completing Symmetrical Patterns) ───
function generateWorld3Questions() {
  return [
    {
      id: 'w3_q1',
      type: 'multiple_choice',
      questionText: "If the left side of a symmetrical grid has: 🟦 🟨, what must the right side have to match?",
      hint1: "Symmetry is a mirror reflection.",
      hint2: "The item closest to the middle reflects first. So the order flips!",
      explanation: "The reflection of 🟦 🟨 is 🟨 🟦 because the yellow square is closest to the mirror line.",
      options: ["🟦 🟨", "🟨 🟦", "🟦 🟦", "🟨 🟨"],
      correctAnswer: "🟨 🟦"
    },
    {
      id: 'w3_q2',
      type: 'multiple_choice',
      questionText: "If the left side has 3 red crystals, the right side must have how many red crystals to make it symmetrical?",
      hint1: "Both sides must have the exact same count.",
      hint2: "If one side has 3, the other side must also have 3.",
      explanation: "To maintain symmetry, both sides must have the exact same number of items: 3.",
      options: ["1", "2", "3", "4"],
      correctAnswer: "3"
    },
    {
      id: 'w3_q3',
      type: 'multiple_choice',
      questionText: "If the top half of a shape is a triangle pointing UP, the bottom half reflected horizontally points ___.",
      hint1: "Think of looking in a lake. The reflection points in the opposite direction.",
      hint2: "Up reflects to down.",
      explanation: "The horizontal reflection of pointing UP is pointing DOWN.",
      options: ["UP", "DOWN", "LEFT", "RIGHT"],
      correctAnswer: "DOWN"
    },
    {
      id: 'w3_q4',
      type: 'multiple_choice',
      questionText: "If a symmetrical drawing has a red circle at (1, 1) reflected across the vertical center line, where does it appear?",
      hint1: "It must be at the same height (row) on the opposite side.",
      hint2: "If the left side has it, the right side must match it at the same distance.",
      explanation: "It appears at the matching position on the opposite side to keep the drawing balanced.",
      options: ["The same height on the right side", "At the very top", "At the very bottom", "It does not appear"],
      correctAnswer: "The same height on the right side"
    },
    {
      id: 'w3_q5',
      type: 'multiple_choice',
      questionText: "To make the pattern 🟢 🔴 | 🔴 ___ symmetrical, what color should fill the blank?",
      hint1: "The vertical bar | is the mirror line.",
      hint2: "The reflection of 🟢 🔴 is 🔴 🟢. The blank is the last item.",
      explanation: "The pattern must be 🟢 🔴 | 🔴 🟢, so the blank is 🟢.",
      options: ["🟢 (Green)", "🔴 (Red)", "🟡 (Yellow)", "🔵 (Blue)"],
      correctAnswer: "🟢 (Green)"
    },
    {
      id: 'w3_q6',
      type: 'multiple_choice',
      questionText: "To make the pattern ⭐️ 💎 | ___ ⭐️ symmetrical, what shape fills the blank?",
      hint1: "The vertical bar | is the mirror line. What reflects closest to it?",
      hint2: "The diamond is next to the line, so it reflects first.",
      explanation: "The pattern is ⭐️ 💎 | 💎 ⭐️, so the blank is 💎.",
      options: ["⭐️ (Star)", "💎 (Crystal)", "🍀 (Clover)", "🌸 (Flower)"],
      correctAnswer: "💎 (Crystal)"
    },
    {
      id: 'w3_q7',
      type: 'multiple_choice',
      questionText: "If we reflect a shape pointing LEFT across a vertical mirror line, which way does it point?",
      hint1: "Hold a hand pointing left to a mirror.",
      hint2: "The mirror reflection points right.",
      explanation: "Reflecting LEFT across a vertical mirror line makes it point RIGHT.",
      options: ["LEFT", "RIGHT", "UP", "DOWN"],
      correctAnswer: "RIGHT"
    },
    {
      id: 'w3_q8',
      type: 'multiple_choice',
      questionText: "If the left half of a figure is half of a house, what does the completed symmetrical figure look like?",
      hint1: "Symmetry completes the whole shape.",
      hint2: "Two half-houses put together symmetrically make a full house.",
      explanation: "Reflecting and joining the two halves creates a complete, balanced house.",
      options: ["A complete house", "A double house", "Just half a house", "A circle"],
      correctAnswer: "A complete house"
    },
    {
      id: 'w3_q9',
      type: 'true_false',
      questionText: "True or False: If you mirror a blue square on the left, you must place a red circle on the right to keep it symmetrical.",
      hint1: "Symmetry requires matching size, shape, AND color.",
      hint2: "A blue square must reflect as a blue square, not a red circle.",
      explanation: "False! A mirrored shape must match exactly in shape and color, so it must be a blue square.",
      options: ["True", "False"],
      correctAnswer: "False"
    },
    {
      id: 'w3_q10',
      type: 'multiple_choice',
      questionText: "Complete the symmetry: 🔺 🟢 | ___ 🔺",
      hint1: "Reflect across the line |. The circle is closest, so it goes first on the right.",
      hint2: "The answer is 🟢.",
      explanation: "The pattern must reflect as 🔺 🟢 | 🟢 🔺.",
      options: ["🔺", "🟢", "🟡", "🟦"],
      correctAnswer: "🟢"
    }
  ];
}

export function generateSessionQuestions() {
  const world0 = shuffleArray(generateWorld0Questions()).slice(0, 10);
  const world1 = shuffleArray(generateWorld1Questions()).slice(0, 10);
  const world2 = shuffleArray(generateWorld2Questions()).slice(0, 10);
  const world3 = shuffleArray(generateWorld3Questions()).slice(0, 10);

  world0.forEach(q => q.world = 0);
  world1.forEach(q => q.world = 1);
  world2.forEach(q => q.world = 2);
  world3.forEach(q => q.world = 3);

  return [...world0, ...world1, ...world2, ...world3];
}
