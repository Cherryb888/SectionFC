// ── Winter 2026/27 · Division 1 ──────────────────────────────────────────────
// The live season: fourteen Monday gameweeks, Mon 7 Dec 2026 to Mon 15 Mar
// 2027 (no game on 28 Dec). Seven teams and a vacancy, everyone home and away
// once.
//
// Each week: move the gameweek from FIXTURES to the top of RESULTS and add
// the scores (hg/ag). The league table is worked out from RESULTS, so there's
// no separate table to keep in step.
//
// "VACANCY" is the league's "** VACANCY 3 **": a slot nobody has taken. It
// shows as TBC and isn't in the table. If a team takes the slot, swap its name
// in for VACANCY everywhere below and add it to TEAMS. If the league awards a
// walkover for a vacancy game, put that in RESULTS like any other score.
//
// New this season: Gotherington Galacticos, Bankrupt FC and Chiselington Town.
// Booty & Boys and RBCC FC, who were in Division 1 in Autumn 2026, aren't in it.

export const VACANCY = "VACANCY";

const TEAMS = [
  "SECTION FC",
  "Youre getting 5%",
  "Karachi Athletic FC",
  "Drew Peacock FC",
  "Gotherington Galacticos",
  "Bankrupt FC",
  "Chiselington Town",
];

const RESULTS = [];

// The league's fixture list, in the order it published it.
const FIXTURES = [
  { date:"Mon 7 Dec 2026", matches:[
    { time:"6:30 PM", home:VACANCY, away:"Karachi Athletic FC", pitch:"Pitch 1" },
    { time:"6:30 PM", home:"Youre getting 5%", away:"Drew Peacock FC", pitch:"Pitch 2" },
    { time:"8:30 PM", home:"SECTION FC", away:"Gotherington Galacticos", pitch:"Pitch 2" },
    { time:"8:30 PM", home:"Bankrupt FC", away:"Chiselington Town", pitch:"Pitch 1" },
  ]},
  { date:"Mon 14 Dec 2026", matches:[
    { time:"7:10 PM", home:"Karachi Athletic FC", away:"Chiselington Town", pitch:"Pitch 2" },
    { time:"7:50 PM", home:"Drew Peacock FC", away:"SECTION FC", pitch:"Pitch 1" },
    { time:"7:50 PM", home:"Youre getting 5%", away:VACANCY, pitch:"Pitch 2" },
    { time:"8:30 PM", home:"Gotherington Galacticos", away:"Bankrupt FC", pitch:"Pitch 2" },
  ]},
  { date:"Mon 21 Dec 2026", matches:[
    { time:"6:30 PM", home:"Chiselington Town", away:"Youre getting 5%", pitch:"Pitch 1" },
    { time:"6:30 PM", home:"SECTION FC", away:VACANCY, pitch:"Pitch 2" },
    { time:"8:30 PM", home:"Bankrupt FC", away:"Karachi Athletic FC", pitch:"Pitch 1" },
    { time:"8:30 PM", home:"Gotherington Galacticos", away:"Drew Peacock FC", pitch:"Pitch 2" },
  ]},
  { date:"Mon 4 Jan 2027", matches:[
    { time:"7:10 PM", home:"Drew Peacock FC", away:"Bankrupt FC", pitch:"Pitch 1" },
    { time:"7:10 PM", home:"Youre getting 5%", away:"Karachi Athletic FC", pitch:"Pitch 2" },
    { time:"7:50 PM", home:"SECTION FC", away:"Chiselington Town", pitch:"Pitch 2" },
    { time:"8:30 PM", home:VACANCY, away:"Gotherington Galacticos", pitch:"Pitch 1" },
  ]},
  { date:"Mon 11 Jan 2027", matches:[
    { time:"6:30 PM", home:"Karachi Athletic FC", away:"SECTION FC", pitch:"Pitch 1" },
    { time:"6:30 PM", home:"Drew Peacock FC", away:VACANCY, pitch:"Pitch 2" },
    { time:"8:30 PM", home:"Bankrupt FC", away:"Youre getting 5%", pitch:"Pitch 1" },
    { time:"8:30 PM", home:"Gotherington Galacticos", away:"Chiselington Town", pitch:"Pitch 2" },
  ]},
  { date:"Mon 18 Jan 2027", matches:[
    { time:"7:10 PM", home:VACANCY, away:"Bankrupt FC", pitch:"Pitch 1" },
    { time:"7:10 PM", home:"SECTION FC", away:"Youre getting 5%", pitch:"Pitch 2" },
    { time:"7:50 PM", home:"Chiselington Town", away:"Drew Peacock FC", pitch:"Pitch 1" },
    { time:"8:30 PM", home:"Gotherington Galacticos", away:"Karachi Athletic FC", pitch:"Pitch 1" },
  ]},
  { date:"Mon 25 Jan 2027", matches:[
    { time:"6:30 PM", home:"Bankrupt FC", away:"SECTION FC", pitch:"Pitch 1" },
    { time:"6:30 PM", home:"Drew Peacock FC", away:"Karachi Athletic FC", pitch:"Pitch 2" },
    { time:"8:30 PM", home:"Youre getting 5%", away:"Gotherington Galacticos", pitch:"Pitch 1" },
    { time:"8:30 PM", home:VACANCY, away:"Chiselington Town", pitch:"Pitch 2" },
  ]},
  { date:"Mon 1 Feb 2027", matches:[
    { time:"7:10 PM", home:"Chiselington Town", away:"Bankrupt FC", pitch:"Pitch 1" },
    { time:"7:50 PM", home:"Drew Peacock FC", away:"Youre getting 5%", pitch:"Pitch 2" },
    { time:"7:50 PM", home:"Karachi Athletic FC", away:VACANCY, pitch:"Pitch 1" },
    { time:"8:30 PM", home:"Gotherington Galacticos", away:"SECTION FC", pitch:"Pitch 2" },
  ]},
  { date:"Mon 8 Feb 2027", matches:[
    { time:"6:30 PM", home:VACANCY, away:"Youre getting 5%", pitch:"Pitch 2" },
    { time:"6:30 PM", home:"SECTION FC", away:"Drew Peacock FC", pitch:"Pitch 1" },
    { time:"8:30 PM", home:"Bankrupt FC", away:"Gotherington Galacticos", pitch:"Pitch 1" },
    { time:"8:30 PM", home:"Chiselington Town", away:"Karachi Athletic FC", pitch:"Pitch 2" },
  ]},
  { date:"Mon 15 Feb 2027", matches:[
    { time:"7:10 PM", home:"Karachi Athletic FC", away:"Bankrupt FC", pitch:"Pitch 1" },
    { time:"7:50 PM", home:"Youre getting 5%", away:"Chiselington Town", pitch:"Pitch 1" },
    { time:"7:50 PM", home:VACANCY, away:"SECTION FC", pitch:"Pitch 2" },
    { time:"8:30 PM", home:"Drew Peacock FC", away:"Gotherington Galacticos", pitch:"Pitch 1" },
  ]},
  { date:"Mon 22 Feb 2027", matches:[
    { time:"6:30 PM", home:"Chiselington Town", away:"SECTION FC", pitch:"Pitch 2" },
    { time:"6:30 PM", home:"Karachi Athletic FC", away:"Youre getting 5%", pitch:"Pitch 1" },
    { time:"8:30 PM", home:"Bankrupt FC", away:"Drew Peacock FC", pitch:"Pitch 1" },
    { time:"8:30 PM", home:"Gotherington Galacticos", away:VACANCY, pitch:"Pitch 2" },
  ]},
  { date:"Mon 1 Mar 2027", matches:[
    { time:"7:10 PM", home:"Youre getting 5%", away:"Bankrupt FC", pitch:"Pitch 1" },
    { time:"7:10 PM", home:VACANCY, away:"Drew Peacock FC", pitch:"Pitch 2" },
    { time:"7:50 PM", home:"SECTION FC", away:"Karachi Athletic FC", pitch:"Pitch 1" },
    { time:"8:30 PM", home:"Chiselington Town", away:"Gotherington Galacticos", pitch:"Pitch 1" },
  ]},
  { date:"Mon 8 Mar 2027", matches:[
    { time:"6:30 PM", home:"Youre getting 5%", away:"SECTION FC", pitch:"Pitch 2" },
    { time:"6:30 PM", home:"Drew Peacock FC", away:"Chiselington Town", pitch:"Pitch 1" },
    { time:"8:30 PM", home:"Karachi Athletic FC", away:"Gotherington Galacticos", pitch:"Pitch 2" },
    { time:"8:30 PM", home:"Bankrupt FC", away:VACANCY, pitch:"Pitch 1" },
  ]},
  { date:"Mon 15 Mar 2027", matches:[
    { time:"7:10 PM", home:"Chiselington Town", away:VACANCY, pitch:"Pitch 2" },
    { time:"7:10 PM", home:"SECTION FC", away:"Bankrupt FC", pitch:"Pitch 1" },
    { time:"7:50 PM", home:"Karachi Athletic FC", away:"Drew Peacock FC", pitch:"Pitch 2" },
    { time:"8:30 PM", home:"Gotherington Galacticos", away:"Youre getting 5%", pitch:"Pitch 2" },
  ]},
];

export const SEASON_WINTER_2026_27 = {
  id:        "winter-2026-27",
  label:     "Winter 2026/27",
  division:  "Division 1",
  startsAt:  Date.UTC(2026, 11, 7),  // Mon 7 Dec 2026
  teams:     TEAMS,
  results:   RESULTS,
  fixtures:  FIXTURES,
};
