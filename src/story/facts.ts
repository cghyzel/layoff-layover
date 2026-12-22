/** The true stories behind the game (R-20). Every claim was checked on the date given; real airline names belong here only. */
export type Fact = { id: string; title: string; text: string; source: string; url: string; also?: { source: string; url: string }; checked: string };
const CHECKED = "2026-12-22";

export const facts: Fact[] = [
  {
    id: "ailayoffs", title: "AI and the layoff list",
    text: "US employers named AI as the reason for 20,992 of the 75,321 job cuts they announced in November 2026, or 28%. Chip and Brightsprocket are made up.",
    source: "Challenger, Gray & Christmas", url: "https://www.challengergray.com/wp-content/uploads/2026/12/Challenger-Report-November-2026.pdf", checked: CHECKED,
  },
  {
    id: "spirit", title: "The airline that vanished",
    text: "Phantom Air stands in for Spirit Airlines, which stopped flying on May 2, 2026.",
    source: "NPR, via OPB", url: "https://www.opb.org/article/2026/05/02/spirit-airlines-says-it-will-cease-operations/", checked: CHECKED,
  },
  {
    id: "fares", title: "Those fares",
    text: "US airline fares were 29.7% higher in November 2026 than a year earlier.",
    source: "Bureau of Labor Statistics", url: "https://www.bls.gov/news.release/cpi.nr0.htm", checked: CHECKED,
  },
  {
    id: "hubs", title: "Whose hub is it?",
    text: "The airlines are invented but the networks are real. Peachline flies Delta's routes, with hubs in Atlanta and Detroit. Unison Air flies United's and Amerigo flies American's; both have hubs at Chicago O'Hare. Critter Air flies Frontier's.",
    source: "Wikipedia, airline tables for each airport", url: "https://en.wikipedia.org/wiki/O%27Hare_International_Airport", checked: CHECKED,
  },
  {
    id: "hiddencity", title: "The hidden-city ticket",
    text: "Getting off at the connection can be cheaper than flying there directly. It isn't a crime, but airlines prohibit it, and American sued a website that helps people do it. If you're rerouted, or check a bag, the trick falls apart.",
    source: "Good Morning America", url: "https://www.goodmorningamerica.com/travel/story/american-airlines-files-lawsuit-skiplagged-102422969", checked: CHECKED,
  },
  {
    id: "rule24", title: "The 24-hour rule has small print",
    text: "Airlines must let you hold or cancel a booking free for 24 hours, but only if you book at least a week before departure. The influencers tend to skip that part.",
    source: "14 CFR 259.5(b)(4)", url: "https://www.law.cornell.edu/cfr/text/14/259.5", checked: CHECKED,
  },
  {
    id: "bump", title: "Never take the first offer",
    text: "Airlines can offer volunteers whatever they like. If they bump you against your will, they usually owe you cash: up to $1,075 or $2,150, depending on the delay.",
    source: "14 CFR 250.5", url: "https://www.law.cornell.edu/cfr/text/14/250.5", checked: CHECKED,
  },
  {
    id: "mergers", title: "Merger season",
    text: "Allegiant and Sun Country completed their merger in May 2026. JetBlue's sale talks reportedly went nowhere, and a United–American merger was only ever reported.",
    source: "The Points Guy", url: "https://thepointsguy.com/news/us-airline-mergers-momentum-2026", checked: CHECKED,
  },
  {
    id: "shutdown", title: "Working without pay",
    text: "Homeland Security's funding ran out on February 14, 2026. Airport screeners kept working without pay until back pay arrived on March 30, and more than 500 quit. A spending bill signed on December 12 averted another shutdown.",
    source: "States Newsroom", url: "https://sourcenm.com/2026/03/30/repub/tsa-officers-finally-get-paid-amid-ongoing-homeland-security-shutdown/",
    also: { source: "Quartz", url: "https://qz.com/trump-signs-stopgap-spending-bill-avert-shutdown-121426" }, checked: CHECKED,
  },
  {
    id: "southwest", title: "The end of sitting anywhere",
    text: "Southwest gave up open seating for assigned seats on January 27, 2026, after more than 50 years.",
    source: "ABC13", url: "https://abc13.com/amp/post/southwest-officially-ends-open-seating-what-know-new-policy-boarding/18485139/", checked: CHECKED,
  },
  {
    id: "powerbank", title: "Keep it where you can see it",
    text: "Airlines tightened battery rules in 2026. Southwest allows one power bank each, and not in the overhead bin.",
    source: "Southwest Airlines", url: "https://support.southwest.com/helpcenter/s/article/Lithium-batteries", checked: CHECKED,
  },
  {
    id: "lavatory", title: "The little red light",
    text: "Tampering with, disabling or destroying a smoke detector in an airplane lavatory is against federal regulations.",
    source: "14 CFR 121.317", url: "https://www.law.cornell.edu/cfr/text/14/121.317", checked: CHECKED,
  },
  {
    id: "refund", title: "Cancelled means you can have your money back",
    text: "If the airline cancels and you turn down the replacement, you're owed a refund to your original form of payment, within seven business days for credit cards. A voucher is an offer, not a rule.",
    source: "14 CFR 260.6", url: "https://www.law.cornell.edu/cfr/text/14/260.6", checked: CHECKED,
  },

  // One for each ending; see `truth` in endings.ts. The other endings use a note from the list above.
  {
    id: "holiday", title: "Everybody else going home",
    text: "AAA expects 121.5 million Americans to travel at least 50 miles from home between December 23, 2026 and January 3. About 7.9 million of them are flying within the US, and a round trip averages $1,000.",
    source: "AAA, via Hotel Online", url: "https://www.hotel-online.com/news/nearly-1215-million-americans-expected-to-travel-for-year-end-holidays", checked: CHECKED,
  },
  {
    id: "quits", title: "You weren't the only one",
    text: "About 3.3 million people in the US quit their jobs in October 2026. The government counts them every month, partly because quitting shows how confident people feel about finding something else.",
    source: "Bureau of Labor Statistics", url: "https://www.bls.gov/news.release/archives/jolts_12012026.htm", checked: CHECKED,
  },
  {
    id: "boomerang", title: "Sometimes it's the software that goes",
    text: "In a 2026 Robert Half survey, about 29% of companies had rehired people for the same jobs they'd cut because of AI. Around 40% of hiring managers said AI couldn't replace what their people knew about the place.",
    source: "TechSpot", url: "https://www.techspot.com/news/112707-ai-boomerang-effect-more-data-suggests-employers-reversing.html", checked: CHECKED,
  },
  {
    id: "cobra", title: "What happens to the insurance",
    text: "If your employer had 20 or more people, you have 60 days to decide whether to keep your old health plan through COBRA. You usually pay the full premium yourself. You also have 60 days to pick a Marketplace plan instead.",
    source: "US Department of Labor", url: "https://www.dol.gov/agencies/ebsa/about-ebsa/our-activities/resource-center/faqs/cobra-continuation-health-coverage-workers", checked: CHECKED,
  },
  {
    id: "survivors", title: "The ones who stay",
    text: "Keeping your job in a layoff changes how you see it. Jie (Jasmine) Feng, who studies this at Rutgers, says many of the people left behind start asking whether they trust the leaders, and whether staying is still worth it.",
    source: "Rutgers University", url: "https://www.rutgers.edu/news/could-i-be-next-psychological-impact-surviving-layoffs", checked: CHECKED,
  },
  {
    id: "latearrival", title: "Nobody owes you for the evening",
    text: "On flights within the US, airlines don't have to compensate you for a delay or a cancellation, whatever it made you miss. Each one sets its own policy on things like meals, so it's worth asking.",
    source: "US Department of Transportation", url: "https://www.transportation.gov/airconsumer/fly-rights", checked: CHECKED,
  },
  {
    id: "alarmdoor", title: "Somebody really did this",
    text: "In September 2015 a man who had missed his connection at Newark went through an alarmed door and onto a jet bridge, where an empty plane was parked. Police said he'd been drinking. He was ticketed for trespassing and let go early the next morning.",
    source: "Associated Press, via Travel Agent Central", url: "https://www.travelagentcentral.com/cops-man-passed-through-alarmed-door-at-new-jersey-airport", checked: CHECKED,
  },
  {
    id: "killswitch", title: "The four-year version",
    text: "A software developer in Houston planted a “kill switch” that locked everyone out of his employer's systems when his own account was disabled. In August 2025 he was sentenced to four years in prison.",
    source: "US Department of Justice", url: "https://www.justice.gov/opa/pr/chinese-national-who-deployed-kill-switch-code-employers-network-sentenced-four-years-prison", checked: CHECKED,
  },
  {
    id: "reporting", title: "Why Jordan was right to report it",
    text: "When a supervisor's harassment costs someone their job, a promotion or pay, US law holds the employer automatically liable. The government's advice is to report it early, and harassing someone in retaliation for objecting is illegal too.",
    source: "Equal Employment Opportunity Commission", url: "https://www.eeoc.gov/harassment", checked: CHECKED,
  },
  {
    id: "drunkdriving", title: "December on the roads",
    text: "In December 2024, 934 people in the US were killed in crashes involving a drunk driver. Over five Decembers it averaged more than 30 people a day.",
    source: "National Highway Traffic Safety Administration", url: "https://www.trafficsafetymarketing.gov/safety-topics/drunk-driving/drive-sober-or-get-pulled-over/winter-holidays", checked: CHECKED,
  },
];
