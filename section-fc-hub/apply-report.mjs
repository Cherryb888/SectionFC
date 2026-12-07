// Applies one post-match report to Firestore, doing exactly what APPLY TO
// STATS on the Match Report page does: season and all-time stats, player
// form, team form, matchday/report and reportArchive.
//
// For reports that come in as a message rather than through the app. Put the
// games in MATCHES below, oldest first, and run it. It refuses if any of them
// is already in team/form, the same guard the app uses, so running it twice
// can't double anyone's stats.
//
// Run with: node apply-report.mjs [--apply]     (no flag = dry run)
import { initializeApp } from 'firebase/app';
import { getFirestore, doc, getDoc, setDoc, increment } from 'firebase/firestore';

const APPLY = process.argv.includes('--apply');

const app = initializeApp({ apiKey:"AIzaSyDcUgW63U0Ii5DKkPEn5AjhrIi0LYNgDkA", authDomain:"section-fc.firebaseapp.com", projectId:"section-fc", storageBucket:"section-fc.firebasestorage.app", messagingSenderId:"849649943584", appId:"1:849649943584:web:f407e9c2bdcfd7c7d26845" });
const db = getFirestore(app);

const P = (name, pos, rating, extra = {}) => ({
  name, pos, played: true,
  goals: 0, assists: 0, yellows: 0, reds: 0, cleanSheet: false, motm: false,
  rating,
  ...extra,
});

// Oldest first: they go in in this order, so player form and team form
// read in date order. The last two games of Autumn 2026. No matchday squad
// was posted for either, so there's no squadId; Jeven was in goal both times.
const MATCHES = [
  {
    date:        "Mon 23 Nov 2026",
    opponent:    "Youre getting 5%",
    sfcScore:    5,
    oppScore:    5,
    publishedAt: Date.UTC(2026, 10, 23, 21, 30),
    squadId:     null,
    // McNulty's star is Man of the Match: two goals, the second the
    // last-minute equaliser.
    players: [
      P("Jeven Dhillon",  "GK", "8.5"),
      P("Ben Higgs",      "",   "8.5", { goals: 1 }),
      P("Hayden Hunter",  "",   "8.5", { goals: 1 }),
      P("George Mcnulty", "",   "8.5", { goals: 2, motm: true }),
      P("Mo",             "",   "8.5"),
      P("Chiz",           "",   "8.5", { goals: 1 }),
    ],
    reportText: [
      "Fell 3-0 down in the first half and it looked like being one of those days. Sloppy start, goals leaking, heads could easily have gone.",
      "Instead the lads dug in. Pure fight, passion and finesse. Every time the game tried to get away from us, we dragged it back. Hayd, Chiz and Higgs all got on the scoresheet, and McNulty was already among the goals.",
      "4-5 down with seconds to go. Time running out, and most teams fold there.",
      "Not this one. Last minute, McNulty. Second goal of the day, 5-5, and the place went mental 🎯",
      "From three down to being behind late on, and still we got there. Proper character from everyone, and a point that felt like a win 👏",
    ].join("\n\n"),
  },
  {
    date:        "Mon 30 Nov 2026",
    opponent:    "Booty & Boys",
    sfcScore:    10,
    oppScore:    5,
    publishedAt: Date.UTC(2026, 10, 30, 22, 0),
    squadId:     null,
    // In the order the report rated them. Mo's star is Man of the Match.
    players: [
      P("Mo",             "",   "9.5", { goals: 4, assists: 2, motm: true }),
      P("Chiz",           "",   "9.5", { goals: 4, assists: 1 }),
      P("Ben Higgs",      "",   "9",   { assists: 3 }),
      P("Hayden Hunter",  "",   "8.5", { goals: 1, assists: 1 }),
      P("George Mcnulty", "",   "8.5", { goals: 1 }),
      P("Tom Goldsby",    "",   "8.5"),
      P("Jeven Dhillon",  "GK", "8.5", { assists: 1 }),
      P("Guy Horton",     "",   "9"),
    ],
    reportText: [
      "What a way to sign off the season. Ten goals against the league leaders, and a result nobody will forget in a hurry.",
      "Booty and Boys came into this top of the table, and having beaten us 6-4 earlier in the season, they'd have fancied it. Instead we played some of our best football of the year. The goals we conceded were mostly down to accidents rather than anything they carved open, and the effort and fight across the pitch was outstanding.",
      "Up front, Chiz and Mo simply couldn't miss. Four goals each, with every chance that fell their way ending up in the net as the lead stretched further and further. Mo just edges man of the match with two assists on top of his four, but a huge shout out to Chiz for a brilliant performance of his own. McNulty and Hayden got in on the act too, and Higgs was the creative heart of it all with three assists.",
      "It's been a great season. The 7-1 demolition of RBFC, eleven past Karachi, that stunning late comeback for a 5-5 against You're Getting 5%, and now this. We've given ourselves a real chance of finishing second, which is all we could ask for.",
      "Well done lads. The work rate has gone up, we've brought in some great players, and there's every reason to kick on and keep climbing next season.",
      "From me and the gaffa, it's been a pleasure playing with you all and long may our success continue 🫡",
    ].join("\n\n"),
  },
];

// Every game is checked before anything is written, so a run either puts
// all of them in or none.
let teamForm = (await getDoc(doc(db, "team", "form"))).data()?.results || [];
const already = MATCHES.filter(m => teamForm.some(r => r.opp === m.opponent && r.date === m.date));
if (already.length) {
  for (const m of already) console.error(`${m.opponent} on ${m.date} is already in team/form.`);
  console.error("Nothing written.");
  process.exit(1);
}

for (const m of MATCHES) {
  const goals = m.players.reduce((n, p) => n + p.goals, 0);
  if (goals > m.sfcScore) { console.error(`${m.date}: ${goals} scorers for ${m.sfcScore} goals. Nothing written.`); process.exit(1); }
  console.log(`\n${m.date} v ${m.opponent}: ${m.sfcScore}-${m.oppScore}`);
  for (const p of m.players) {
    console.log(`  ${p.name.padEnd(15)} ${p.rating.padEnd(4)} goals ${p.goals}  assists ${p.assists}${p.motm ? "  MOTM" : ""}`);
  }
  console.log(`  REPORT: reportArchive/report_${m.publishedAt}`);
}
console.log(`\nmatchday/report will be ${MATCHES.at(-1).date} v ${MATCHES.at(-1).opponent}.`);
if (!APPLY) { console.log("\nDRY RUN — nothing written. Re-run with --apply."); process.exit(0); }

for (const MATCH of MATCHES) {
  for (const p of MATCH.players) {
    if (!p.played) continue;
    const upd = {
      apps:        increment(1),
      goals:       increment(p.goals),
      assists:     increment(p.assists),
      yellows:     increment(p.yellows),
      reds:        increment(p.reds),
      cleanSheets: increment(p.cleanSheet ? 1 : 0),
      motm:        increment(p.motm ? 1 : 0),
    };
    await setDoc(doc(db, "stats",        p.name), upd, { merge: true });
    await setDoc(doc(db, "allTimeStats", p.name), upd, { merge: true });
    const r = parseFloat(p.rating);
    if (!isNaN(r)) {
      const games = (await getDoc(doc(db, "playerForm", p.name))).data()?.games || [];
      await setDoc(doc(db, "playerForm", p.name), { games: [...games, { rating: r, opp: MATCH.opponent, date: MATCH.date }].slice(-5) });
    }
  }
  const final = { ...MATCH, applied: true };
  await setDoc(doc(db, "matchday", "report"), final);
  teamForm = [...teamForm, { sfcScore: MATCH.sfcScore, oppScore: MATCH.oppScore, opp: MATCH.opponent, date: MATCH.date }].slice(-10);
  await setDoc(doc(db, "team", "form"), { results: teamForm });
  await setDoc(doc(db, "reportArchive", `report_${MATCH.publishedAt}`), final);
  console.log(`✓ ${MATCH.date} v ${MATCH.opponent}: stats, allTimeStats, playerForm (${MATCH.players.length}), team/form, reportArchive`);
}
console.log("✓ matchday/report");
process.exit(0);
