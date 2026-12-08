// TCFF — weekly recaps. Add one entry per post as they go up.
// The newest post should go FIRST in the list — the home page hero
// shows RECAPS[0] as the featured "Latest Recap" card, the homepage
// Recaps section shows the first 3, and recaps.html renders the full
// archive.
//
// Fields: date (YYYY-MM-DD, used for sorting), label (short eyebrow
// tag, e.g. "Week 1"), title, teaser, and href (path to the recap
// page, relative to the site root).

const RECAPS = [
  { date: "2026-12-08", label: "Week 13", title: "Week 13 Results Are In",
    teaser: "Mack and Chiz take the top score with 135.82, Circle The Wagons wins a tenth straight, Mr. Jackson if you're nasty wins by 0.02, and all eight playoff spots are set.",
    href: "recaps/week-13/recap-week-13.html" },
  { date: "2026-12-02", label: "Week 12", title: "Week 12 Results Are In",
    teaser: "Yinzers post 211.42, the second-highest score of the season, Circle The Wagons wins a ninth straight, and four teams have now clinched playoff spots.",
    href: "recaps/week-12/recap-week-12.html" },
  { date: "2026-11-24", label: "Week 11", title: "Week 11 Results Are In",
    teaser: "Yinzers post the week's top score with 134.38, Circle The Wagons wins an eighth straight, and Lebowski Bowling Team clinches a playoff spot at 8-3.",
    href: "recaps/week-11/recap-week-11.html" },
  { date: "2026-11-17", label: "Week 10", title: "Week 10 Results Are In",
    teaser: "Draft Punk sets the season high with 215.06, and Circle The Wagons wins a seventh straight to clinch the first playoff spot at 9-1.",
    href: "recaps/week-10/recap-week-10.html" },
  { date: "2026-11-17", label: "Week 9", title: "Week 9 Results Are In",
    teaser: "A late one, back from a cruise: Circle The Wagons tops Draft Punk 164.08-156.46 in the 1st-vs-2nd matchup for the week's top score and a sixth straight win.",
    href: "recaps/week-9/recap-week-9.html" },
  { date: "2026-11-03", label: "Week 8", title: "Week 8 Results Are In",
    teaser: "Angry Amish edges Brian's Nifty Team by 0.16 for the week's top score, and Circle The Wagons wins a fifth straight to move two games clear in 1st at 7-1.",
    href: "recaps/week-8/recap-week-8.html" },
  { date: "2026-10-29", label: "Week 7", title: "Week 7 Results Are In",
    teaser: "Whiskey Tango Foxtrot puts up 147.22 for the week's top score, and Circle The Wagons beats Lebowski Bowling Team to take sole possession of 1st at 6-1.",
    href: "recaps/week-7/recap-week-7.html" },
  { date: "2026-10-20", label: "Week 6", title: "Week 6 Results Are In",
    teaser: "Yinzers put up 146.26 for the week's top score, Brian's Nifty Team and Angry Amish both win, and Lebowski Bowling Team and Circle The Wagons sit tied at 5-1 heading into their Week 7 showdown.",
    href: "recaps/week-6/recap-week-6.html" },
  { date: "2026-10-13", label: "Week 5", title: "Week 5 Results Are In",
    teaser: "Circle The Wagons puts up 189.94 for the week's top score and moves into 1st, with three teams now tied at 4-1.",
    href: "recaps/week-5/recap-week-5.html" },
  { date: "2026-10-06", label: "Week 4", title: "Week 4 Results Are In",
    teaser: "Hold the Mayo puts up 180.82 for the week's top score, Angry Amish gets its first win, and four teams are now tied at 3-1.",
    href: "recaps/week-4/recap-week-4.html" },
  { date: "2026-09-29", label: "Week 3", title: "Week 3 Results Are In",
    teaser: "Draft Punk stays unbeaten behind a Broncos defense that sealed the win with a pick-six, while Angry Amish falls to 0-3.",
    href: "recaps/week-3/recap-week-3.html" },
  { date: "2026-09-22", label: "Week 2", title: "Week 2 Results Are In",
    teaser: "Three teams move to 2-0, and Draft Punk holds off Yinzers for the week's high score by a single point.",
    href: "recaps/week-2/recap-week-2.html" },
  { date: "2026-09-15", label: "Week 1", title: "Week 1 Results Are In 🏆",
    teaser: "Draft Punk opens the season with 199.90, nearly doubling up Mr. Jackson if you're nasty. Six teams sit at 1-0 heading into Week 2.",
    href: "recaps/week-1/recap-week-1.html" },
  { date: "2026-09-01", label: "Draft Day", title: "The Draft is Complete!",
    teaser: "The 2026 draft is done. Thanks to everyone who came out to draft in person — here's to doing it again next year. 🍻",
    href: "recaps/draft/recap-draft-complete.html" },
  { date: "2026-08-18", label: "Preseason", title: "Draft Order is Set!",
    teaser: "The 2026 draft order is official. See where all twelve teams landed in Round 1. Weekly recaps will start showing up here once Week 1 wraps.",
    href: "recaps/draft/recap-draft-order-set.html" },
];
