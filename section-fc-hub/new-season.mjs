// Rolls Firestore over from Autumn 2026 to Winter 2026/27, before the opening
// night (SECTION FC v Gotherington Galacticos, Mon 7 Dec 2026, 8:30 PM).
//
// 1. Archives everything season-scoped to seasonArchive/autumn-2026: season
//    stats, all-time stats as they stood, player form, team form, the
//    predictor and its leaderboard, the Hall of Fame awards, and the last
//    report and squad. Nothing is lost, and the rollover can be undone from
//    there. (seasonArchive/2026 is the season before; it isn't touched.)
// 2. Starts the season again, the same as RESET SEASON STATS on the Squad
//    Stats page: season stats back to zero, player form, team form and the
//    predictor leaderboard cleared, the predictor closed, the squad taken
//    down. All-time stats, the report archive, the Hall of Fame and the saved
//    opposition squads are kept. So is matchday/report: the 10-5 over Booty &
//    Boys stays up as the last result until the first squad of the new season
//    is posted, which clears it the way it always does.
//
// Every write is an end state rather than an increment, so running it twice
// leaves things exactly as running it once. The Autumn 2026 totals the app
// shows are frozen in src/seasons/autumn-2026.js.
//
// Run with: node new-season.mjs [--apply]     (no flag = dry run)
import { initializeApp } from 'firebase/app';
import { getFirestore, doc, collection, getDoc, getDocs, setDoc, deleteDoc } from 'firebase/firestore';

const APPLY = process.argv.includes('--apply');

const app = initializeApp({ apiKey:"AIzaSyDcUgW63U0Ii5DKkPEn5AjhrIi0LYNgDkA", authDomain:"section-fc.firebaseapp.com", projectId:"section-fc", storageBucket:"section-fc.firebasestorage.app", messagingSenderId:"849649943584", appId:"1:849649943584:web:f407e9c2bdcfd7c7d26845" });
const db = getFirestore(app);

const ARCHIVE_ID = "autumn-2026";
const STAT_KEYS  = ["apps","goals","assists","yellows","reds","cleanSheets","motm"];
// The last game of the season being archived. The rollover refuses unless
// team/form ends on it, so it can't archive a half-finished season.
const LAST_GAME  = { opp: "Booty & Boys", date: "Mon 30 Nov 2026" };

const readCol = async name => {
  const out = {};
  (await getDocs(collection(db, name))).forEach(d => { out[d.id] = d.data(); });
  return out;
};
const readDoc = async (c, id) => {
  const snap = await getDoc(doc(db, c, id));
  return snap.exists() ? snap.data() : null;
};
const zero = () => Object.fromEntries(STAT_KEYS.map(k => [k, 0]));

// ── 1. Archive ───────────────────────────────────────────────────────────────
const teamForm = (await readDoc("team", "form"))?.results || [];
let archive = await readDoc("seasonArchive", ARCHIVE_ID);
const archiveExists = !!archive;
if (archiveExists) {
  // Already rolled over. Safe to run again only while the new season has no
  // games in it; after that it would wipe them.
  if (teamForm.length) {
    console.error("The new season has games in it since the rollover. Nothing written.");
    process.exit(1);
  }
  console.log(`seasonArchive/${ARCHIVE_ID} already written ${new Date(archive.archivedAt).toISOString()}, re-applying the reset.`);
} else {
  const last = teamForm.at(-1);
  if (!last || last.opp !== LAST_GAME.opp || last.date !== LAST_GAME.date) {
    console.error(`team/form doesn't end on ${LAST_GAME.date} v ${LAST_GAME.opp}. Nothing written.`);
    process.exit(1);
  }
  archive = {
    season:               "Autumn 2026",
    division:             "Division 1",
    archivedAt:           Date.now(),
    stats:                await readCol("stats"),
    allTimeStats:         await readCol("allTimeStats"),
    playerForm:           await readCol("playerForm"),
    teamForm,
    predictor:            await readDoc("predictor", "current"),
    predictorLeaderboard: (await readDoc("season", "leaderboard"))?.entries || [],
    awards:               await readDoc("awards", "current"),
    matchdayReport:       await readDoc("matchday", "report"),
    matchdaySquad:        await readDoc("matchday", "squad"),
  };
  const played = Object.entries(archive.stats).filter(([, s]) => s.apps > 0);
  console.log(`seasonArchive/${ARCHIVE_ID} to be written: ${Object.keys(archive.stats).length} season stat records ` +
              `(${played.length} with appearances), ${Object.keys(archive.allTimeStats).length} all-time, ` +
              `${Object.keys(archive.playerForm).length} player form, ${archive.teamForm.length} team form results, ` +
              `${archive.predictorLeaderboard.length} predictor leaderboard entries.`);
  for (const [name, s] of played) console.log(`  ${name.padEnd(15)} ${STAT_KEYS.map(k => `${k} ${s[k] || 0}`).join("  ")}`);
}

// ── 2. Reset ─────────────────────────────────────────────────────────────────
const statsNow  = await readCol("stats");
const formNow   = await readCol("playerForm");
const statNames = [...new Set([...Object.keys(archive.stats), ...Object.keys(statsNow)])];

console.log(`\nSEASON STATS: ${statNames.length} records back to zero`);
console.log(`PLAYER FORM:  ${Object.keys(formNow).length} cleared`);
console.log("TEAM FORM:    cleared   PREDICTOR: closed, leaderboard cleared   SQUAD: taken down");
console.log("KEPT:         allTimeStats, reportArchive, awards, oppositionTeams, matchday/report");

if (!APPLY) { console.log("\nDRY RUN — nothing written. Re-run with --apply."); process.exit(0); }

// ── Write ────────────────────────────────────────────────────────────────────
if (!archiveExists) {
  await setDoc(doc(db, "seasonArchive", ARCHIVE_ID), archive);
  console.log(`\n✓ seasonArchive/${ARCHIVE_ID}`);
}
for (const name of statNames) await setDoc(doc(db, "stats", name), zero());
console.log(`✓ stats (${statNames.length})`);
for (const name of Object.keys(formNow)) await deleteDoc(doc(db, "playerForm", name));
console.log(`✓ playerForm (${Object.keys(formNow).length} cleared)`);
await setDoc(doc(db, "team", "form"), { results: [] });
await setDoc(doc(db, "season", "leaderboard"), { entries: [] });
await setDoc(doc(db, "predictor", "current"), { active: false, opp: "", date: "", home: "", away: "", predictions: [], result: null, propPlayer: "", goalsLine: null, propResult: null });
await setDoc(doc(db, "matchday", "squad"), { published: false });
console.log("✓ team/form, season/leaderboard, predictor/current, matchday/squad");
console.log("\nDone.");
process.exit(0);
