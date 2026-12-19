// Group-chat reply: mock ruling makes silence the prize, kept affectionate.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const entry: string =
  'Official ruling: whoever sends the next message hosts Christmas and does dishes. Court adjourned—love you all, mute yourselves accordingly.';
// Why this wording, in detail:
// - Official ruling borrows courtroom authority for comic effect.
// - Whoever sends the next message makes silence the winning move.
// - Hosting Christmas is a real, dreaded family-chat consequence.
// - Doing dishes adds a second, smaller sting everyone feels.
// - Court adjourned declares the argument formally over.
// - Love you all keeps it affectionate, so nobody feels scolded.
// - Mute yourselves accordingly gives everyone a graceful exit.
// - No taking sides: the ruling punishes replying, not a person.
// - Short enough to land as a single chat message, not a speech.
// - Word and character caps are enforced below before writing output.
const cap = 280;
const wordCount = entry.trim().split(/\s+/).length;
if (wordCount > 25) throw new Error(`Over 25 words: ${wordCount}`);
if (entry.length > cap) throw new Error(`Over ${cap} chars: ${entry.length}`);
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${entry}\n`);
console.log(entry);
