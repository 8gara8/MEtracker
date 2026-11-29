import type { BriefData } from '@/lib/brief-data';

const data: BriefData = {
  escalation: {
    direction: 'escalating',
    risk7d: 'extreme',
    spillover: 'critical',
    rationale: {
      direction:
        "Escalating. The IRGC claims a third mined tanker and says any uncoordinated ship will meet an incident, Iran accuses a US drone of hitting a fishing boat, and the coalition and Houthis trade strikes and threats.",
      risk7d:
        "Extreme. Unity talks have collapsed and Yashar is preparing a possible swearing-in vote by 7 December; the reported US wait for an Israeli government puts the decision window close.",
      spillover:
        "Critical and widening. Pakistan sends troops to Saudi Arabia, the coalition strikes Ras Isa port as the Houthis threaten Jeddah, and Russia attacks the US Caspian task force.",
    },
  },
  events: [
    {
      id: 1,
      direction: 'mixed',
      importance: 'high',
      source: "Likud-Yashar joint statement via Times of Israel; Times of Israel on Bennett's UAE trip; Gulf News",
      event: "Netanyahu-Eisenkot unity talks end without agreement",
      summary:
        "Gadi Eisenkot and Benjamin Netanyahu met for about two hours at the Kirya after a security briefing; a joint statement cited substantial gaps, and the Times of Israel reports no further meetings planned. Haredi conscription is the main obstacle. Yashar opened talks with United Torah Judaism and asked lawmakers to stay available through 7 December. Bennett reportedly consulted the UAE.",
      impact:
        "A narrow Eisenkot government becomes the likeliest route to a cabinet.",
    },
    {
      id: 2,
      direction: 'escalating',
      importance: 'high',
      source: "IRGC Navy via Tasnim; Shafaq News; Iran International liveblog",
      event: "IRGC claims a third tanker hit a mine off Umm al-Ghanam",
      summary:
        "The IRGC Navy said a tanker using the unauthorized southern route hit a mine about two kilometres off Umm al-Ghanam and was abandoned. It also described two blasts north of Khasab and at the eastern exit, one a supertanker carrying over two million barrels, matching the locations of Friday's claims. No vessel, flag or crew is named.",
      impact:
        "Mine claims multiply, possibly restated, with no confirmed hull.",
    },
    {
      id: 3,
      direction: 'escalating',
      importance: 'medium',
      source: "Iranian army via Tasnim; Amir Hatami and Hossein Mohebbi via Tasnim; Abolfazl Shekarchi via Iran International liveblog",
      event: "Iran says a US drone hit a fishing boat; commanders insist Hormuz is closed",
      summary:
        "Iran's army said a US drone struck a fishing boat off Sirik at about 3:30 a.m. Sunday; two of three aboard reached hospital and the owner is missing. No US comment was located. Army chief Amir Hatami said the strait stays closed until Iran's conditions are met; IRGC spokesman Hossein Mohebbi said uncoordinated ships will certainly meet an incident.",
      impact:
        "Tehran frames closure as permanent leverage, not a passing threat.",
    },
    {
      id: 4,
      direction: 'escalating',
      importance: 'high',
      source: "Coalition (Turki Al Malki) via The Peninsula; coalition and Yahya Saree via Iran International liveblog; Gulf News",
      event: "Coalition intercepts three missiles and strikes Houthi targets including Ras Isa",
      summary:
        "The Saudi-led coalition said it intercepted one missile aimed at Riyadh and two at the Eastern Province, with no injuries from debris, and destroyed a launcher in Saada. It then announced strikes on 24 targets, five at Ras Isa port, and 16 more including a leadership headquarters. Houthi spokesman Yahya Saree claimed gas plants and Jeddah port and threatened Saudi ports.",
      impact:
        "The Saudi-Houthi front escalates to energy and port targets.",
    },
    {
      id: 5,
      direction: 'escalating',
      importance: 'medium',
      source: "Pakistan military via Times of Israel (AP); Gulf News",
      event: "Pakistan announces troop deployment to Saudi Arabia",
      summary:
        "Pakistan's military said it will send troops to strengthen Saudi defences against Houthi missile and drone attacks, the first known deployment under the August Mecca defence pact with Saudi Arabia and Turkey. Numbers, roles and timing were not disclosed. Pakistan is also working with Qatar to bring the US and Iran back to talks; a senior Houthi official said any new coalition would fail.",
      impact:
        "A US-Iran mediator now has troops committed to Saudi defence.",
    },
    {
      id: 6,
      direction: 'mixed',
      importance: 'medium',
      source: "Tasnim; Shafaq News; Alexey Dedov via Tasnim",
      event: "Iraq's security adviser meets Araghchi as US border plan advances",
      summary:
        "Iraqi National Security Adviser Qasim al-Aboudi met Foreign Minister Abbas Araghchi in Tehran after talks with Mohsen Rezaei, reaffirming full implementation of the bilateral security agreement. A source told Shafaq three private firms may run Iraq's Iran crossings under Task Force Iron Gate. Russia's ambassador Alexey Dedov said the task force's Caspian remit threatens the littoral states.",
      impact:
        "The land-route squeeze now draws in Russia as well as Iraq.",
    },
    {
      id: 7,
      direction: 'mixed',
      importance: 'low',
      source: "Masoud Pezeshkian via Tasnim; Times of Israel; Abolfazl Shekarchi via Iran International liveblog",
      event: "Pezeshkian backs talks without capitulation; parliament reshapes intelligence ministry",
      summary:
        "President Masoud Pezeshkian said Iran pursues negotiations through logic but will not bow to aggression, and urged energy conservation under the blockade. Armed forces spokesman Abolfazl Shekarchi said Iran has surprise plans for any new US attack. Parliament approved the outline of a bill letting non-clerics serve as intelligence minister, a post vacant since March.",
      impact:
        "Tehran signals talks openness while preparing for renewed war.",
    },
    {
      id: 8,
      direction: 'mixed',
      importance: 'low',
      source: "Donald Trump via Iran International liveblog; Kingsley Wilson via Gulf News; US Air Force via Newsweek",
      event: "Trump says Iranian Starlink use was possible; SpaceX rejects report",
      summary:
        "Trump said it was possible Iran accessed Starlink early in the war and, of the drones near RAF Lakenheath, said: you never know, but we'll find out. SpaceX rejected the Washington Post report and demanded a retraction. The Pentagon said it was unaware of the cited CENTCOM report; the Air Force says no personnel or aircraft were affected at Lakenheath.",
      impact:
        "The Starlink dispute stays unresolved between press and Pentagon.",
    },
    {
      id: 9,
      direction: 'mixed',
      importance: 'low',
      source: "Iran International liveblog; Times of Israel liveblog",
      event: "Israeli security cabinet meets on Iran and approves Gaza force",
      summary:
        "Netanyahu convened the security cabinet on Iran and on Washington's stalled Gaza plan. The cabinet approved an initial deployment of the International Stabilization Force to disarm Hamas; the foreign ministry said no reconstruction would begin before disarmament. No decision on Iran was reported. A Board of Peace official called the move a turning point.",
      impact:
        "Gaza concessions to Washington precede any Iran decision.",
    },
    {
      id: 10,
      direction: 'mixed',
      importance: 'medium',
      source: "Gulf News; seven OPEC+ members via The Peninsula; Trading Economics; hormuz.now",
      event: "OPEC+ defers capacity baselines as AIS crossings hold at 1.6 a day",
      summary:
        "OPEC+ postponed a decision on contested capacity baselines for 2027 quotas, citing uncertainty, as Iraq disputes its assessment. Seven core members warned that energy-infrastructure attacks and shipping disruption, with unprecedented freight and insurance costs, slow supply. Trading Economics quotes Brent near $95.1. hormuz.now counts 11 tanker crossings in seven days against a 47.6-a-day baseline and one LNG carrier.",
      impact:
        "Crude prices a surplus while measured strait traffic stays minimal.",
    },
    {
      id: 11,
      direction: 'mixed',
      importance: 'medium',
      source: "Navasan and Abdolnaser Hemmati via Iran International; Central Bank of Iran via Iran International; truckers' union via Iran International; Shabtab News",
      event: "Rial passes 3 million to the dollar as the truckers' strike spreads",
      summary:
        "The open-market dollar reached 3.04 million rials on Sunday, and Hemmati said the central bank was prepared to intervene and restricted withdrawals from six crypto platforms. Central bank figures put urban annual inflation at 74.5% and goods prices up 118.3%. The truckers' strike reached at least 30 cities on its eighth day; 8,900 trucks are reported stranded at Bazargan.",
      impact:
        "The blockade's domestic cost now shows in strikes and the currency.",
    },
  ],
  casualties: {
    us: {
      cumulative: "KIA: 23 · WIA: 865 (Pentagon DCAS: Epic Fury 15 / 417 + overseas operations 8 / 448; a CBS-reported 11 enemy fire + 12 nonhostile split and Hegseth's 18 Epic Fury dead are held apart)",
      delta: "+0 KIA, +0 WIA",
      status:
        "No change. No Pentagon casualty update was located. The sixtieth cycle with no disclosure statement.",
    },
    israel: {
      cumulative: "KIA: 58 (Iran-front 47 + Lebanon-front 11) · WIA: 8,679+",
      delta: "+0",
      status:
        "No addition on the war series. An IDF officer hurt in a West Bank altercation falls outside the Iran and Lebanon fronts.",
    },
    iran: {
      cumulative: "MOH official ~3,559 · HRANA 3,636+ · Iran Foundation ~3,468 · WIA 27,400+",
      delta: "+0 official",
      status:
        "No new official war toll. The Sirik fishing-boat owner reported missing is held apart pending confirmation; Mousavi's nearly 7,200 and Darzi's 5,000-plus stay held apart.",
    },
    other: {
      cumulative: "KIA: 3,719+ · WIA: 11,218+ (Yemen, Iraq, Gulf states, maritime)",
      delta: "+0 KIA, +0 WIA",
      status:
        "No change. The coalition reports no injuries from interception debris, and the IRGC's tanker claims name no crew.",
    },
  },
  exec:
    "Israel's unity talks broke down, and the strike-timing question now rests on whether Gadi Eisenkot can form a narrow government. Eisenkot and caretaker Prime Minister Benjamin Netanyahu met for about two hours at the Kirya in Tel Aviv after a security briefing; a joint statement called the meeting \"businesslike\" but cited \"substantial gaps\", and the Times of Israel reports no further meetings are planned. Haredi conscription is the main obstacle; Netanyahu's reported wish to stay first through a potential Iran operation was rejected. Yashar opened formal talks with United Torah Judaism. At sea, the IRGC Navy said a third tanker hit a mine off Umm al-Ghanam and was abandoned, and described two blasts near Khasab and the strait's eastern exit, one a supertanker carrying over two million barrels; those locations match Friday's claims, and no vessel is named or independently confirmed. Iran's army said a US drone struck a fishing boat off Sirik, leaving its owner missing. Army chief Amir Hatami said Hormuz stays closed until Iran's conditions are met; President Masoud Pezeshkian said Iran pursues talks but will not bow to aggression. The Saudi-led coalition intercepted three missiles aimed at Riyadh and the Eastern Province, then announced strikes on 40 Houthi targets in Yemen, including Ras Isa port; Pakistan announced its first troop deployment to Saudi Arabia under the Mecca pact. OPEC+ postponed its contested capacity baselines. The rial passed 3 million to the dollar, and the truckers' strike reached 30 cities on its eighth day. hormuz.now counts 1.6 tanker crossings a day against 47.6 pre-crisis. No new casualties were adopted. Direction stays escalating; the probability holds at 5.",
  implications: [
    {
      title: "Unity talks collapse, and the strike clock now runs through a narrow Eisenkot government",
      body:
        "Under the multi-clock framework, the active-deadline and political-will clocks moved together. The Kirya meeting opened with a security briefing, with Ron Dermer joining at the end, and closed on \"substantial gaps\"; a Likud source blamed Eisenkot, and the Times of Israel reports no further meetings are planned. The sticking point on the record is Haredi conscription, not Iran, but Ynet's report that Netanyahu wanted to stay first to oversee a potential Iran operation, and his reported push for Trump to renew strikes, remain the war-relevant subtext. Eisenkot's four-party bloc still holds 48 of the 61 seats needed. Yashar has opened formal talks with United Torah Judaism, whose lawmakers are reportedly split pending a rabbinic decision, and asked its members to stay available through 7 December, a sign it is preparing a swearing-in vote. Bennett, who reportedly sounded out Abu Dhabi and came away believing the UAE favours a unity government with Netanyahu, has signalled he would join a narrow government if unity fails. Critics argue such a government could not take major security decisions, which matters because the coalition-clock prior holds that Washington's timing waits on an Israeli government. The caretaker-risk prior strengthens: the interval before any swearing-in is the one in which Netanyahu retains command of the war. The security cabinet met on Iran and Gaza on Sunday and approved an initial international force in Gaza; no Iran decision was reported, so the security-establishment-restraint prior holds.",
    },
    {
      title: "Iran claims a third mined tanker as the Saudi front draws in Pakistan",
      body:
        "The energy-infrastructure clock moved again on claims rather than confirmed hulls. The IRGC Navy's Sunday account of a supertanker carrying over two million barrels north of Khasab and a second ship burning at the eastern exit matches Friday night's locations and may restate those claims with a new cargo detail; the third, abandoned about two kilometres off Umm al-Ghanam, is new. No vessel is named, no CENTCOM, UKMTO or flag-state confirmation was located, and CENTCOM has rejected similar claims before, calling the El Gaia mine account false in September. IRGC spokesman Hossein Mohebbi's line that ships crossing without coordination \"will certainly encounter an incident\" states the mines-as-enforcement and toll-institutionalization priors plainly, and army chief Amir Hatami ties reopening to Iran's conditions. The Sirik fishing-boat claim rests on the Iranian army alone. The second-chokepoint prior strengthened. The coalition intercepted three missiles aimed at Riyadh and the Eastern Province, then announced strikes on 24 and then 16 Houthi targets, including Ras Isa port and a leadership headquarters; Yahya Saree claimed gas plants and Jeddah port. Pakistan's deployment is the first under the August Mecca pact, while Islamabad also works with Qatar on US-Iran talks, so a mediator now has troops committed to Saudi defence. Russia's ambassador Alexey Dedov attacked Task Force Iron Gate's Caspian remit, and Shafaq reports private firms may run Iraq's Iran crossings: the land-route-squeeze prior widens. Pezeshkian's \"negotiations through logic\" adds no terms; the probability holds at 5.",
    },
    {
      title: "Taiwan: OPEC+ defers its baselines as Hormuz LNG stays near zero",
      body:
        "No fresh Taiwan-specific development today; prior assessments hold. OPEC+ ministers postponed the contested capacity baselines that were meant to set 2027 quotas, agreeing to \"continue consultations\" as Iraq disputes its assessed capacity; aggregated reports describe the first-quarter hold as agreed, though the formal communiqué was not located. Seven core members separately warned that attacks on energy infrastructure and shipping disruption, with freight and insurance costs at what they called unprecedented levels, slow crude and product movement. Trading Economics quotes Brent near $95.1, against $94.00 a day earlier, on a page that is internally inconsistent about the daily move, with the monthly loss near 16%. The oil-priced-as-surplus versus gas-shut prior holds: hormuz.now counts 11 tanker crossings in seven days, 1.6 a day against 47.6 pre-crisis, 66 in 30 days, one LNG carrier in seven days and two in 30, and Ras Laffan calls at 29% of normal to 20 November. For Taipower and CPC, winter LNG remains the exposure: QatarEnergy's force majeure runs to end-December, and a narrow Israeli government sworn in around 7 December could place the reported US decision window across January-to-February cargo planning. Markers: crossings against 1.6 a day, Ras Laffan calls, Israel's swearing-in vote, the 11 December US funding date and the unpassed supplementary budget.",
    },
  ],
  casualtyNotes: {
    us:
      "No change. No US casualty reported this cycle; the 11/12 split and Hegseth's 18 Epic Fury dead stay held apart from the 15/8 series.",
    israel:
      "No addition on the war series. No Lebanese toll or Iran-front Israeli casualty was located this cycle.",
    iran:
      "No new official war toll. The Sirik fishing-boat owner, missing after a strike Iran attributes to a US drone, is held apart until confirmed. Mousavi's nearly 7,200 dead (623 children), a Red Crescent child count of 428 and Darzi's 5,000-plus claim are held apart. HRANA's execution series (at least 2,003 to 8 October) carries unmerged.",
    other:
      "No change. The coalition reports no injuries from debris; the IRGC's tanker claims name no crew. Houthi-run Yemen counts from the Ras Isa and Saada strikes were not located.",
  },
};

export default data;
