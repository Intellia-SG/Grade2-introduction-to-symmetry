import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Load API key from .env.local
const envPath = path.join(__dirname, '../.env.local');
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  envContent.split('\n').forEach(line => {
    const [key, ...val] = line.split('=');
    if (key && val.length) process.env[key.trim()] = val.join('=').trim();
  });
}

// ── API Configuration ────────────────────────────────────────────────────────
const API_KEY  = process.env.VITE_ELEVENLABS_API_KEY;
if (!API_KEY) {
  console.error('❌ Missing VITE_ELEVENLABS_API_KEY in .env.local');
  process.exit(1);
}
const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2'; // Alice (Pip the Prism)
const MODEL_ID = 'eleven_multilingual_v2';

const audioDir = path.join(__dirname, '../public/assets/audio');
if (!fs.existsSync(audioDir)) fs.mkdirSync(audioDir, { recursive: true });

// ── Voice style presets ──────────────────────────────────────────────────────
const STYLE_SETTINGS = {
  celebration:  { stability: 0.12, similarity_boost: 0.45, style: 0.75, use_speaker_boost: true },
  encouragement:{ stability: 0.16, similarity_boost: 0.50, style: 0.65, use_speaker_boost: true },
  question:     { stability: 0.20, similarity_boost: 0.55, style: 0.55, use_speaker_boost: true },
  emphasis:     { stability: 0.16, similarity_boost: 0.50, style: 0.60, use_speaker_boost: true },
  thinking:     { stability: 0.24, similarity_boost: 0.60, style: 0.35, use_speaker_boost: true },
  instruction:  { stability: 0.18, similarity_boost: 0.52, style: 0.55, use_speaker_boost: true },
  statement:    { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
};

// ── All narration phrases (Geometry & Symmetry) ─────────────────────────────
const PHRASES = [
  // ── Intro ──
  { text: "Welcome to the Mirror Crystal Kingdom!", style: 'encouragement' },
  { text: "Today, we are going to learn about Geometry and Symmetry.", style: 'statement' },
  { text: "What happens when a shape or object matches itself exactly when folded? Can we find the line of symmetry?", style: 'question' },
  { text: "Are you ready to help Pip the Prism restore balance to the kingdom? Let us get started!", style: 'encouragement' },

  // ── Wonder ──
  { text: "Look at the butterfly wings. Can we fold them so both sides match exactly?", style: 'question' },
  { text: "When both halves of a shape match perfectly, we call it symmetry!", style: 'statement' },
  { text: "A starfish lives in Reflection Lake. Can you draw a line that cuts it into two matching halves?", style: 'question' },
  { text: "Matching halves make a shape balanced and symmetrical!", style: 'statement' },
  { text: "Look at this leaf. If we fold it down the center line, do both sides match?", style: 'question' },
  { text: "Folding is a fun way to test for lines of symmetry!", style: 'statement' },
  { text: "Look at this shining crystal. Can we place a mirror down the middle to see the whole crystal?", style: 'question' },
  { text: "A mirror line splits a symmetrical shape into two matching mirror images!", style: 'statement' },
  { text: "Look at the letter A. Does its left side mirror its right side?", style: 'question' },
  { text: "Symmetry is in shapes, letters, numbers, and nature all around us!", style: 'statement' },
  { text: "Let's go discover symmetry!", style: 'encouragement' },

  // ── Story ──
  { text: "Long ago, five enchanted Mirror Crystals kept the Mirror Crystal Kingdom in perfect balance!", style: 'statement' },
  { text: "Every bridge, garden, and building stood in flawless symmetry.", style: 'statement' },
  { text: "One stormy night, the Mirror Crystals shattered!", style: 'statement' },
  { text: "The kingdom's balance broke with them: bridges sit half-built, and gardens grow lopsided.", style: 'statement' },
  { text: "A small flying guide named Pip the Prism appears!", style: 'statement' },
  { text: "Pip recruits you as a Symmetry Explorer, the only hero who can repair the broken balance!", style: 'statement' },
  { text: "At Butterfly Meadow, Emma discovers beautiful butterflies with matching wings.", style: 'statement' },
  { text: "When both halves of a shape match exactly, we call this line symmetry!", style: 'emphasis' },
  { text: "In the Crystal Forest, Sophia finds leaves and crystal patterns.", style: 'statement' },
  { text: "Some leaves are symmetrical, but others are lopsided and not symmetrical.", style: 'emphasis' },
  { text: "At Reflection Lake, Liam finds lines of symmetry in the water.", style: 'statement' },
  { text: "A line of symmetry can be vertical, straight up and down, or horizontal, straight across!", style: 'emphasis' },
  { text: "On Mirror Mountain, John finds half-completed crystal patterns.", style: 'statement' },
  { text: "Symmetrical patterns have matching halves. Let us paint and place tiles to complete them!", style: 'emphasis' },
  { text: "Now you are ready to enter the Palace of Balance!", style: 'encouragement' },
  { text: "Symmetry is all around us: in buildings, flowers, and animals.", style: 'statement' },
  { text: "Let us start our quest to restore the Mirror Crystals!", style: 'statement' },

  // ── Simulate ──
  { text: "Tap the screen to fold the wing! Make sure the two halves match exactly.", style: 'instruction' },
  { text: "Sort the shapes into the correct baskets! Symmetrical shapes go on the left, non-symmetrical shapes go on the right.", style: 'instruction' },
  { text: "Select the correct mirror line that splits the shape into two matching halves!", style: 'instruction' },
  { text: "Excellent! Symmetrical shapes match exactly when folded.", style: 'celebration' },
  { text: "Great job! Those shapes are different, so they are not symmetrical.", style: 'celebration' },
  { text: "Fantastic sorting! You can spot symmetrical shapes easily now.", style: 'celebration' },
  { text: "Correct! That is the line of symmetry.", style: 'celebration' },

  // ── Play ──
  { text: "Welcome to the Butterfly Meadow!", style: 'celebration' },
  { text: "Welcome to the Crystal Forest!", style: 'celebration' },
  { text: "Welcome to the Reflection Lake!", style: 'celebration' },
  { text: "Welcome to the Mirror Mountain!", style: 'celebration' },
  { text: "Let's solve some symmetry challenges!", style: 'statement' },
  { text: "That's correct!", style: 'encouragement' },
  { text: "Incredible streak!", style: 'encouragement' },
  { text: "Try again on the next one!", style: 'statement' },
  { text: "Butterfly Meadow Complete!", style: 'celebration' },
  { text: "Crystal Forest Complete!", style: 'celebration' },
  { text: "Reflection Lake Complete!", style: 'celebration' },
  { text: "Mirror Mountain Complete!", style: 'celebration' },

  // ── Reflect ──
  { text: "What did you learn about geometry and symmetry?", style: 'question' },
  { text: "Excellent! You taught Pip the Prism well!", style: 'encouragement' },
  { text: "Almost! Let's think about symmetry and balance.", style: 'statement' },
  { text: "How confident do you feel about geometry and symmetry?", style: 'question' },
  { text: "Quest complete!", style: 'celebration' },
];

// ── Generator ────────────────────────────────────────────────────────────────
async function generate() {
  const mapData = {};

  for (let i = 0; i < PHRASES.length; i++) {
    const { text, style } = PHRASES[i];
    const safeName = text.toLowerCase().replace(/[^a-z0-9]/g, '_').substring(0, 50);
    const filename  = `sym_audio_${safeName}_${i}.mp3`;
    const filepath  = path.join(audioDir, filename);

    mapData[text] = `/assets/audio/${filename}`;

    if (fs.existsSync(filepath)) {
      console.log(`⏭  Skipping (already exists): ${filename}`);
      continue;
    }

    console.log(`🎙  Generating [${i + 1}/${PHRASES.length}]: ${filename}`);

    const voiceSettings = STYLE_SETTINGS[style] || STYLE_SETTINGS.statement;

    try {
      const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'xi-api-key': API_KEY,
        },
        body: JSON.stringify({
          text,
          model_id: MODEL_ID,
          voice_settings: voiceSettings,
        }),
      });

      if (!res.ok) {
        const errText = await res.text();
        console.error(`❌ Failed [${i}]: ${res.status} ${res.statusText}`);
        console.error(errText);
        continue;
      }

      const buffer = await res.arrayBuffer();
      fs.writeFileSync(filepath, Buffer.from(buffer));
      console.log(`✅ Saved: ${filename}`);
    } catch (err) {
      console.error(`❌ Error with ${filename}:`, err.message);
    }

    // Respect rate limits
    await new Promise(r => setTimeout(r, 600));
  }

  // Write audio map
  const mapFile = path.join(__dirname, '../src/utils/audioMap.js');
  fs.writeFileSync(
    mapFile,
    `// Auto-generated by scripts/generate_audio.js — DO NOT EDIT MANUALLY\nexport const audioMap = ${JSON.stringify(mapData, null, 2)};\n`
  );
  console.log('\n🎉 Done! Audio map saved to src/utils/audioMap.js');
}

generate();
