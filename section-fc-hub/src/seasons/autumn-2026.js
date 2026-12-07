// ── Autumn 2026 · Division 1 ─────────────────────────────────────────────────
// Mon 28 Sep – Mon 30 Nov 2026. Ten gameweeks, six teams, everyone home and
// away once. Finished third: unbeaten in the last five, and ten past the
// league leaders on the final night.
//
// This season is closed, so nothing in here changes again. The Autumn 2026
// Review and the Autumn 2026 views on Matches, Table and Squad Stats read from
// this file rather than from the live data, which belongs to Winter 2026/27.

const RESULTS = [
  // The league took its results and final table down before the last two
  // gameweeks were copied across. Our two scores are from the gaffa's reports;
  // the other four games on those nights (Booty & Boys v RBCC FC, Drew Peacock
  // FC v Karachi Athletic FC, Drew Peacock FC v Youre getting 5% and Karachi
  // Athletic FC v RBCC FC) were never seen, so they aren't listed. The final
  // table below accounts for them.
  { date:"Mon 30 Nov 2026", matches:[
    { time:"8:30 PM", home:"SECTION FC", away:"Booty & Boys", hg:10, ag:5, pitch:"Pitch 2" },
  ]},
  { date:"Mon 23 Nov 2026", matches:[
    { time:"7:50 PM", home:"Youre getting 5%", away:"SECTION FC", hg:5, ag:5, pitch:"Pitch 2" },
  ]},
  { date:"Mon 16 Nov 2026", matches:[
    { time:"7:10 PM", home:"RBCC FC", away:"Drew Peacock FC", hg:2, ag:6, pitch:"Pitch 1" },
    { time:"7:10 PM", home:"SECTION FC", away:"Karachi Athletic FC", hg:10, ag:3, pitch:"Pitch 2" },
    { time:"8:30 PM", home:"Youre getting 5%", away:"Booty & Boys", hg:5, ag:0, pitch:"Pitch 2" },
  ]},
  { date:"Mon 9 Nov 2026", matches:[
    { time:"7:50 PM", home:"Booty & Boys", away:"Drew Peacock FC", hg:8, ag:4, pitch:"Pitch 1" },
    { time:"7:50 PM", home:"Karachi Athletic FC", away:"Youre getting 5%", hg:7, ag:1, pitch:"Pitch 2" },
    { time:"8:30 PM", home:"SECTION FC", away:"RBCC FC", hg:7, ag:1, pitch:"Pitch 1" },
  ]},
  { date:"Mon 2 Nov 2026", matches:[
    { time:"7:10 PM", home:"Drew Peacock FC", away:"SECTION FC", hg:2, ag:4, pitch:"Pitch 1" },
    { time:"7:10 PM", home:"Youre getting 5%", away:"RBCC FC", hg:7, ag:2, pitch:"Pitch 2" },
    { time:"8:30 PM", home:"Karachi Athletic FC", away:"Booty & Boys", hg:4, ag:8, pitch:"Pitch 2" },
  ]},
  { date:"Mon 26 Oct 2026", matches:[
    { time:"7:50 PM", home:"Booty & Boys", away:"SECTION FC", hg:6, ag:4, pitch:"Pitch 1" },
    { time:"7:50 PM", home:"RBCC FC", away:"Karachi Athletic FC", hg:1, ag:6, pitch:"Pitch 2" },
    { time:"8:30 PM", home:"Youre getting 5%", away:"Drew Peacock FC", hg:4, ag:3, pitch:"Pitch 1" },
  ]},
  { date:"Mon 19 Oct 2026", matches:[
    { time:"7:10 PM", home:"Karachi Athletic FC", away:"Drew Peacock FC", hg:4, ag:3, pitch:"Pitch 2" },
    { time:"7:10 PM", home:"SECTION FC", away:"Youre getting 5%", hg:2, ag:3, pitch:"Pitch 1" },
    { time:"8:30 PM", home:"RBCC FC", away:"Booty & Boys", hg:2, ag:9, pitch:"Pitch 2" },
  ]},
  { date:"Mon 12 Oct 2026", matches:[
    { time:"7:50 PM", home:"Drew Peacock FC", away:"RBCC FC", hg:4, ag:2, pitch:"Pitch 2" },
    { time:"7:50 PM", home:"Booty & Boys", away:"Youre getting 5%", hg:3, ag:2, pitch:"Pitch 1" },
    { time:"8:30 PM", home:"Karachi Athletic FC", away:"SECTION FC", hg:4, ag:5, pitch:"Pitch 1" },
  ]},
  { date:"Mon 5 Oct 2026", matches:[
    { time:"7:10 PM", home:"Youre getting 5%", away:"Karachi Athletic FC", hg:7, ag:2, pitch:"Pitch 1" },
    { time:"7:10 PM", home:"RBCC FC", away:"SECTION FC", hg:4, ag:4, pitch:"Pitch 2" },
    { time:"8:30 PM", home:"Drew Peacock FC", away:"Booty & Boys", hg:2, ag:5, pitch:"Pitch 2" },
  ]},
  { date:"Mon 28 Sep 2026", matches:[
    // Kick-off times and pitches weren't on the league's results page.
    { time:"", home:"SECTION FC", away:"Drew Peacock FC", hg:6, ag:6, pitch:"" },
    { time:"", home:"RBCC FC", away:"Youre getting 5%", hg:4, ag:1, pitch:"" },
    { time:"", home:"Booty & Boys", away:"Karachi Athletic FC", hg:7, ag:3, pitch:"" },
  ]},
];

// Final Division 1 table. Worked out from every result above, plus the four
// games the league never showed us, as the club has them: Karachi beat Drew
// Peacock and RBCC (+6 points, +2 goal difference between them), and Youre
// getting 5% beat Drew Peacock (+3, +2). Booty & Boys v RBCC FC is left out
// altogether, so both stay on nine games: nobody knows how it went, and no
// result in it could move anyone past us or past Booty & Boys at the top.
const LEAGUE_TABLE = [
  { pos:1, team:"Booty & Boys",        pl: 9, w:7, d:0, l:2, gf:51, ga:36, gd: 15, pts:21 },
  { pos:2, team:"Youre getting 5%",    pl:10, w:6, d:1, l:3, gf:37, ga:28, gd:  9, pts:19 },
  { pos:3, team:"SECTION FC",          pl:10, w:5, d:3, l:2, gf:57, ga:39, gd: 18, pts:18 },
  { pos:4, team:"Karachi Athletic FC", pl:10, w:5, d:0, l:5, gf:35, ga:42, gd: -7, pts:15 },
  { pos:5, team:"Drew Peacock FC",     pl:10, w:2, d:1, l:7, gf:30, ga:38, gd: -8, pts: 7 },
  { pos:6, team:"RBCC FC",             pl: 9, w:1, d:1, l:7, gf:18, ga:45, gd:-27, pts: 4 },
];

// Final season totals, copied out of the live Firestore `stats` collection on
// Mon 7 Dec 2026 before it was zeroed for Winter 2026/27 (the same numbers are
// in seasonArchive/autumn-2026). Every one of the 57 league goals is in here.
const FINAL_STATS = {
  "Jeven Dhillon":  { apps:10, goals: 1, assists:4, yellows:0, reds:0, cleanSheets:0, motm:2 },
  "Ben Higgs":      { apps: 9, goals: 8, assists:8, yellows:0, reds:0, cleanSheets:0, motm:0 },
  "Hayden Hunter":  { apps: 9, goals: 5, assists:8, yellows:0, reds:0, cleanSheets:0, motm:1 },
  "George Mcnulty": { apps: 8, goals: 8, assists:1, yellows:0, reds:0, cleanSheets:0, motm:2 },
  "Tom Goldsby":    { apps: 8, goals: 8, assists:5, yellows:0, reds:0, cleanSheets:0, motm:0 },
  "Chiz":           { apps: 7, goals:15, assists:4, yellows:0, reds:0, cleanSheets:0, motm:1 },
  "Guy Horton":     { apps: 6, goals: 1, assists:0, yellows:0, reds:0, cleanSheets:0, motm:0 },
  "Mo":             { apps: 5, goals: 8, assists:3, yellows:0, reds:0, cleanSheets:0, motm:2 },
  "Mooney":         { apps: 3, goals: 2, assists:4, yellows:0, reds:0, cleanSheets:0, motm:0 },
  "Josh Allenby":   { apps: 2, goals: 1, assists:0, yellows:0, reds:0, cleanSheets:0, motm:0 },
  "Lee Trundle":    { apps: 1, goals: 0, assists:0, yellows:0, reds:0, cleanSheets:0, motm:0 },
  "Max H":          { apps: 1, goals: 0, assists:0, yellows:0, reds:0, cleanSheets:0, motm:0 },
};

// The words on the Autumn 2026 Review screen. Every number on that page comes
// from the table, results and final stats above, so the two can't disagree.
const SEASON_REVIEW = {
  season:   "Autumn 2026",
  division: "Division 1",
  title:    "THE CLIMB",
  verdict:  "3RD",
  medal:    "🥉",
  verdictColor: "#e0a46a",
  // The night it turned: the 4-2 at Drew Peacock, and Guy's screamer. Not a
  // game lost after it.
  turnDate: "Mon 2 Nov 2026",
  split: {
    kicker: "◆ A SEASON OF TWO HALVES",
    title:  "FINDING THE GEARS",
    before: "THE FIRST FIVE",
    after:  "THE LAST FIVE",
  },
  standfirst: "Two 4-0 leads thrown away in the first fortnight. Then unbeaten in the last five, the best attack in the division, and ten past the leaders to finish.",

  story: [
    "It started like a bad habit. 4-0 up against Drew Peacock on the opening night and drawn 6-6. 4-0 up at RBCC a week later and drawn 4-4. Two games, two leads that should have won them, two points. \"At this point we might just be doing it for the drama\" was the line, and it was fair.",
    "October taught us how to win the tight ones and how not to. Chiz's hat-trick got us over the line 5-4 at Karachi. Youre getting 5% edged us 3-2 on the night Mooney went out on loan with a goal from distance. Booty & Boys, unbeaten and top, beat us 6-4. Five games in, five points. Not bad, but not us yet.",
    "Then Drew Peacock again, and this time we kept hold of it. 4-2, Jeven Man of the Match, and Guy smashing one in from an angle that called for a cross. From that night on nobody beat us. 7-1 against RBCC with four for Chiz. 10-3 against Karachi with a hat-trick for Higgs. 3-0 down at Youre getting 5% and level in the last minute through McNulty.",
    "And the finale. Booty & Boys came in top of the league, having beaten us 6-4 a month earlier. They went home having conceded ten. Mo four, Chiz four, Higgs three assists. Thirteen points from the last five games, fifty-seven goals in ten, the best goal difference in the division, and third place: three spots higher than last season, in half the games.",
  ],

  // Written by hand — one for everyone who pulled on the shirt this season.
  props: [
    { name:"Jeven Dhillon",  tag:"🧤 Every single minute",   text:"The only man to play all ten, and the heartbeat of the side from the very back. Man of the Match twice: a 9.5 in the 4-2 at Drew Peacock that turned the whole season around, and a 9.5 in goal in the 10-3 against Karachi, pulling off save after save whenever they got a sniff. Four assists on top for good measure. Week in, week out, the first name on the team sheet. Nobody was more reliable." },
    { name:"Chiz",           tag:"⚽ Golden Boot",           text:"Fifteen goals in seven games. Read that again. Nineteen goal involvements, more than anyone in the squad, and on the scoresheet in six of his seven appearances. A hat-trick and Man of the Match to win it 5-4 at Karachi, four in the 7-1 against RBCC, two and three assists in the 10-3, then four more against the league leaders on the final night. Every time the ball came near him in the box it ended up in the net. An absolute goal machine, and the best finisher in the division." },
    { name:"Ben Higgs",      tag:"🎩 The architect",          text:"Eight goals and eight assists: sixteen goal involvements, second only to Chiz, and joint top of the assist chart. A cheeky chip from half way at RBCC, a tight-angle finish against Booty & Boys, a hat-trick and two assists in the 10-3, then three assists on the last night as the creative heart of our best performance of the year. Scored, created, never stopped running. A complete season from a complete player." },
    { name:"Hayden Hunter",  tag:"👑 The provider",          text:"Five goals and eight assists, joint top of the creators with Higgs, and Man of the Match in the 4-6 at Booty & Boys, our best display in a defeat. Three assists in the 10-3, a goal in the comeback 5-5, a goal and an assist in the finale. And he did every bit of it while stepping up as assistant manager, keeping the group together on and off the pitch. Leader, creator, class act." },
    { name:"George Mcnulty", tag:"🎯 Mr Big Moment",          text:"Eight goals and Man of the Match twice. Put us in front against Youre getting 5% in October, curled a beauty into the bottom corner at Booty & Boys, two in the 10-3. And then the moment of the season: 4-5 down at Youre getting 5% with seconds left, after coming back from 3-0, and McNulty steps up to make it 5-5. The place went mental. When the game needs a goal, he's the one you want on the end of it." },
    { name:"Tom Goldsby",    tag:"⚡ Off the mark early",     text:"Scored inside the opening minutes of the opening night and made a habit of it: \"as is becoming tradition\". Eight goals and five assists, a goal and two assists in the 7-1, a brace in the 10-3, and three 9s on the bounce as the run-in took off. Goals, assists and graft every single week. A massive part of the engine room." },
    { name:"Mo",             tag:"⭐ The big-game player",     text:"Eight goals in five games, Man of the Match twice, and he saved his best for the biggest nights. A hat-trick on the opening night. The opener in the 4-2 that turned the season. Then four goals, two assists and Man of the Match against the league leaders to sign off in style. When Mo turns up, things happen." },
    { name:"Guy Horton",     tag:"💥 Broke his duck",         text:"Mo sent him down the line at Drew Peacock, the angle was tight, the sensible option was a cross, and Guy is never one for the sensible option. An absolute screamer to break his duck, on the night everything turned. Solid as a rock all season, with a 9 that night and a 9 in the finale. Leading from the front, just like a gaffa should." },
    { name:"Mooney",         tag:"✈️ Out on loan",            text:"Two goals and four assists in just three games before heading out on loan. A goal and an assist at RBCC, two assists in the 5-4 at Karachi, and a cracking long shot as his send-off against Youre getting 5%. Six goal involvements in three games is some return. Gracias for everything, Moon. The shirt's waiting for you." },
    { name:"Josh Allenby",   tag:"🧊 Ice cold",               text:"Rolled the ball home with a calm, composed finish in the 5-4 at Karachi, a game where we needed every single goal, and earned an 8.5 for it. Quality whenever he pulls on the shirt." },
    { name:"Max H",          tag:"⭐ Debut 9",                text:"Walked in for his debut at Drew Peacock and came away with a 9, on the very night the season turned. You can't ask for a better first impression than that. More of the same please." },
    { name:"Lee Trundle",    tag:"🆕 Opening night debut",    text:"Thrown straight in on the opening night against Drew Peacock in a twelve-goal thriller, and earned an 8 for his first game. Welcome to Section FC." },
  ],

  manager: {
    name: "Guy Horton",
    tag:  "🗣️ The gaffa",
    text: [
      "Last season he kept us up. This season he moved us up. Sixth to third, a points-per-game that went from barely over one to nearly two, and a side that scored more than anyone in the division.",
      "He fixed the thing that cost us in the first fortnight. Two 4-0 leads became two draws, the message was to set up shop when we're winning, and by November we were seeing games out — 4-2, 7-1, 10-3 — and coming back in the ones we weren't, from 3-0 down at Youre getting 5%.",
      "He did it with Mooney gone on loan, Dani still injured and the squad rotating every week, and found room for Mo and Chiz to do what they did. A 9 of his own in the finale, voice on full volume all night. Long may it continue, gaffa.",
    ],
  },

  // Lines for the scrolling ticker on the home page while this is last season.
  headlines: [
    "UNBEATEN IN THE LAST FIVE",
    "10-5 v THE LEAGUE LEADERS ON THE FINAL NIGHT",
    "CHIZ: 15 GOALS IN 7 GAMES",
    "57 GOALS · THE BEST ATTACK IN THE DIVISION",
    "MCNULTY, LAST MINUTE: 5-5 FROM 3-0 DOWN",
    "HIGGS: 8 GOALS, 8 ASSISTS",
  ],

  signoff: "Sixth to third. Unbeaten in five. Ten past the leaders. Now go again. 🟡⚫",
};

export const SEASON_AUTUMN_2026 = {
  id:        "autumn-2026",
  label:     "Autumn 2026",
  division:  "Division 1",
  startsAt:  Date.UTC(2026, 8, 28),  // Mon 28 Sep 2026
  table:     LEAGUE_TABLE,
  tableNote: "Final table. The league took it down before the last two weeks were copied; four results are as the club has them, and Booty & Boys v RBCC FC was never posted.",
  results:   RESULTS,
  stats:     FINAL_STATS,
  review:    SEASON_REVIEW,
};
