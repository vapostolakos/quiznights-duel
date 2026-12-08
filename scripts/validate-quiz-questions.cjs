const fs = require('node:fs');
const s = fs.readFileSync('Quiz12-auto-questions.js','utf8');
const questions = JSON.parse(s.slice(s.indexOf('['),s.lastIndexOf(']')+1));
const ids = new Set(), concepts = new Set(), errors = [];
for (const q of questions) {
  if (!q.id || ids.has(q.id)) errors.push('Duplicate or missing ID: '+q.id);
  ids.add(q.id);
  if (!q.q || !Array.isArray(q.o) || q.o.length !== 4 || new Set(q.o).size !== 4 || !Number.isInteger(q.a) || q.a < 0 || q.a > 3) { errors.push('Invalid question: '+q.id); continue; }
  if (q.o.some(o => /^Επιλογή [ΑΒΓΔ]$/.test(o))) errors.push('Placeholder: '+q.id);
  const key = (q.img ? q.id.split('/')[0] : q.q.trim().toLowerCase())+'|'+q.o[q.a].normalize('NFC').toLowerCase();
  if (concepts.has(key)) errors.push('Repeated concept: '+q.id);
  concepts.add(key);
}
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log('Validated '+questions.length+' questions');
