// Design notes for this entry:
// - A mock-official ruling turns silence into the prize: replying now
//   costs hosting Christmas and doing the dishes, so nobody replies.
// - 'Love you all' keeps it affectionate rather than scolding, which
//   is what lets a family chat actually stop.
// The One Reply That Ends Any Group-Chat Argument: one message, at most
// 25 words and 280 characters, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry: string =
  'Official ruling: whoever sends the next message hosts Christmas and does dishes. Court adjourned—love you all, mute yourselves accordingly.';
const cap = 280;
const wordCount = entry.trim().split(/\s+/).length;
if (wordCount > 25) {
  throw new Error(`Reply is ${wordCount} words, over 25.`);
}
if (entry.length > cap) {
  throw new Error(`Entry is ${entry.length} characters, over the ${cap}-character cap.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${entry}\n`);
console.log(entry);
