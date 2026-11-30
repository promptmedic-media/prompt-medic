// Preload for export-summaries.js on boxes where better-sqlite3 can't build (Node 24).
// Stubs the DB; reports the Fortnite seed flag as set so every current news title counts as fresh
// (otherwise the first-run seeding path returns no items and the Fortnite page goes stale).
// Usage: cd ../prompt-medic && NODE_OPTIONS="--require ../prompt-medic-site/scripts/sqlstub.js" DB_PATH=/tmp/export.db node ../prompt-medic-site/scripts/export-summaries.js
const M = require('module'); const o = M._load;
class Stmt { run() { return { changes: 0 }; } get(k) { return k === 'fortniteTitlesV3' ? { v: '1', value: '1' } : undefined; } all() { return []; } }
class DB { pragma() {} exec() {} prepare() { return new Stmt(); } transaction(f) { return f; } close() {} }
M._load = function (r, ...a) { if (r === 'better-sqlite3') return DB; return o.call(this, r, ...a); };
