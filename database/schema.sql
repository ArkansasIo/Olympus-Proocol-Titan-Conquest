-- Olympus Protocol database schema (reference; runtime uses database/db.json)
CREATE TABLE accounts (id TEXT PRIMARY KEY, name TEXT, created_at TEXT);
CREATE TABLE heroes (id TEXT PRIMARY KEY, account_id TEXT, name TEXT, race TEXT, class TEXT, level INTEGER DEFAULT 1, xp INTEGER DEFAULT 0, power INTEGER, combat_power INTEGER, data JSON);
CREATE TABLE saves (slot INTEGER PRIMARY KEY, account_id TEXT, hero_id TEXT, data JSON, updated_at TEXT);
CREATE TABLE bank (hero_id TEXT, tab INTEGER, data JSON);
CREATE TABLE vault (account_id TEXT, tab INTEGER, data JSON);
CREATE TABLE cron_log (id INTEGER PRIMARY KEY, job TEXT, ran_at TEXT, result TEXT);
CREATE TABLE achievements (hero_id TEXT, achievement_id TEXT, earned_at TEXT);
