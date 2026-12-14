// node tests/smoke.test.js
const assert=require('assert'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..');
const cfg=JSON.parse(fs.readFileSync(path.join(root,'config/game.config.json'),'utf8'));
assert.strictEqual(cfg.newGameLevel,1,'New Game must start Level 1');
assert.strictEqual(cfg.equipmentSlots,12);
assert.strictEqual(cfg.races,9);assert.strictEqual(cfg.classes,18);
assert.ok(fs.existsSync(path.join(root,'client/src/game.js')));
assert.ok(fs.existsSync(path.join(root,'client/index.html')));
const cron=JSON.parse(fs.readFileSync(path.join(root,'config/cron.config.json'),'utf8'));
assert.strictEqual(cron.jobs.length,15);
console.log('smoke tests OK');
