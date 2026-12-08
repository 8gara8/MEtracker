import type { BriefData } from '@/lib/brief-data';

const data: BriefData = {
  escalation: {
    direction: 'escalating',
    risk7d: 'critical',
    spillover: 'critical',
    rationale: {
      direction:
        "Escalating. Qatar blames Iran for an attack on its LNG carrier Umm Slal, the IRGC claims five more tankers hit mines in two days, and Washington answers with new sanctions and a threat of a devastating response.",
      risk7d:
        "Critical. Eisenkot's government faces a confidence vote expected on Thursday 11 December, Netanyahu calls supporters to the Knesset, and Iran's army chief threatens heavier strikes on US bases and beyond the region.",
      spillover:
        "Critical. A Houthi drone injures four workers at a Saudi gas station, a projectile strikes Riyadh's Kingdom Tower after a Houthi warning, the GCC calls the Qatari tanker attack an attack on all members, and Hezbollah calls a national strike.",
    },
  },
  events: [
    {
      id: 1,
      direction: 'mixed',
      importance: 'high',
      source: "Chili Tropper, Gadi Eisenkot and Yashar via Times of Israel",
      event: "Tropper resigns; confidence vote set for Thursday",
      summary:
        "Yashar MK Chili Tropper resigned from the Knesset rather than vote against a government reliant on the Joint List; his replacement, Col. (res.) Nir Hagbi of Kissufim, reportedly backs it. Hebrew media expect the vote at 1:30 pm on 11 December. Elyasaf Peretz has not resigned and may vote no; Shira Shapiro keeps her seat.",
      impact:
        "One defection settled; one still open.",
    },
    {
      id: 2,
      direction: 'mixed',
      importance: 'high',
      source: "Rabbi Dov Lando and Yaakov Asher via Times of Israel; Times of Israel liveblog",
      event: "UTJ told to advance talks; deal sought overnight",
      summary:
        "Degel HaTorah's Rabbi Dov Lando told United Torah Judaism to move forward with Yashar. Reported terms include a Basic Law on yeshiva exemptions, three ministries and the Finance Committee chair; a purported draft leaked and drew denials. Hebrew media said a deal could be signed overnight after Asher reached Yashar's hotel; no signing was confirmed.",
      impact:
        "A route to 61 without the Joint List.",
    },
    {
      id: 3,
      direction: 'escalating',
      importance: 'medium',
      source: "Benjamin Netanyahu via Times of Israel and Iran International liveblog; Axios via Gulf News",
      event: "Netanyahu calls a Knesset protest; US denies joint strike plan",
      summary:
        "Caretaker Prime Minister Benjamin Netanyahu urged supporters to protest outside the Knesset on Wednesday against a \"government of destruction and disaster\", said he would attend and vowed to \"fight until the end\". Axios reports US officials denied plans for a joint US-Israeli strike on Iran this week, after Katz's claim that Eisenkot rushed to block one.",
      impact:
        "The caretaker camp moves to the street.",
    },
    {
      id: 4,
      direction: 'escalating',
      importance: 'high',
      source: "Qatar MOFA, GCC and Nakilat via Gulf News and Iran International liveblog; UKMTO via Gulf News",
      event: "Qatar blames Iran for attack on LNG carrier Umm Slal",
      summary:
        "Nakilat says its LNG carrier Umm Slal was hit by an unidentified object, with damage and no crew injuries; UKMTO reported an LNG tanker on fire nine nautical miles northeast of Khasab. Qatar called it an Iranian hostile act, wrote to the UN and reserved its right to respond; the GCC said an attack on one member is an attack on all.",
      impact:
        "Qatari gas is now directly in the line of fire.",
    },
    {
      id: 5,
      direction: 'escalating',
      importance: 'medium',
      source: "Tasnim (unnamed Iranian source) via Iran International liveblog",
      event: "Tasnim calls Qatar's accusation unacceptable",
      summary:
        "Tasnim, citing an unnamed source, called Qatar's accusation unacceptable and said some ships use routes not coordinated with Iran and switch off trackers, without saying whether the Umm Slal did. It accused regional states of following US Central Command. A lawmaker said Iran has assessed cutting undersea cables in Hormuz and could do so.",
      impact:
        "Not a denial; a justification.",
    },
    {
      id: 6,
      direction: 'escalating',
      importance: 'medium',
      source: "IRGC Navy and Iranian Navy via Tasnim",
      event: "IRGC claims four tankers mined, then a fifth off Khasab",
      summary:
        "The IRGC Navy says three tankers using an unauthorised southern route under US fighter cover exploded and burned after hitting mines east of the strait and west of Ghannam Island; the Iranian Navy adds a fourth in a restricted zone. On Tuesday the IRGC claimed another tanker burned north of Khasab. No vessel, flag or owner is named.",
      impact:
        "Five claims, no named hull.",
    },
    {
      id: 7,
      direction: 'escalating',
      importance: 'high',
      source: "Saudi-led coalition, Saudi Energy Ministry and UAE MOFA via Gulf News; AFP via Times of Israel",
      event: "Houthis hit a Saudi gas station; projectile strikes Kingdom Tower",
      summary:
        "A Houthi drone hit the Al Ahliya LPG station in Khamis Mushait, injuring four workers, some critically; the coalition reported a missile at Jazan and destroyed a launcher in Saada. Yahya Saree called Riyadh's Kingdom Tower a legitimate target, and an AFP journalist saw a projectile strike its lower floors. The UAE condemned the attacks.",
      impact:
        "A third Riyadh landmark hit in a week.",
    },
    {
      id: 8,
      direction: 'escalating',
      importance: 'high',
      source: "Scott Bessent and Jay Clayton via Times of Israel and Iran International; White House via Iran International",
      event: "Bessent unveils sanctions and promises a 'reckoning'",
      summary:
        "Treasury sanctioned an oil network tied to former Ukrainian lawmaker Viktor Baranskyi, with firms in the UK, Moldova and Hong Kong, and moved against UAE branches of Pakistan's United Bank. Bessent promised a \"reckoning\" in the next 100 days, a \"devastating response\" to any Iranian attack and a 25% contraction; eight scrapped tankers were delisted.",
      impact:
        "The ledger, not the strike.",
    },
    {
      id: 9,
      direction: 'mixed',
      importance: 'medium',
      source: "Fatemeh Mohajerani and the White House via Iran International",
      event: "Iran shuts down for a day to save gas",
      summary:
        "Government spokeswoman Fatemeh Mohajerani said Wednesday's nationwide closure, citing flu and fuel, aims to keep the gas network stable in northern provinces; schools move online. The winter peak gas shortfall is put at about 400 million cubic metres a day. The White House posted the news as proof that Iran is \"running out of options\".",
      impact:
        "The energy squeeze reaches daily life.",
    },
    {
      id: 10,
      direction: 'escalating',
      importance: 'medium',
      source: "Amir Hatami and Mohammad Baqer Qalibaf via Tasnim; Mohammad Eslami via Iran International",
      event: "Hatami threatens heavier strikes; Eslami cites ambiguity",
      summary:
        "Army commander Amir Hatami said any new attack would bring strikes on US bases, Israel and targets beyond the region \"several times\" heavier. Speaker Qalibaf told students Iran won the war. Nuclear chief Eslami said Iran has adopted nuclear ambiguity by Supreme National Security Council decision and that not building a bomb is a choice.",
      impact:
        "Deterrence by rhetoric and ambiguity.",
    },
    {
      id: 11,
      direction: 'mixed',
      importance: 'medium',
      source: "Ali Ahmadi via Iran International liveblog; Araghchi and Baqaei via Tasnim; Russian MFA via Gulf News",
      event: "MP says US sought direct talks; Araghchi in Baghdad",
      summary:
        "MP Ali Ahmadi said US officials asked through Qatar, Egypt and Pakistan for direct talks, possible only if Washington accepts Iran's seven conditions; the US has not confirmed it. Araghchi arrived in Baghdad, with a Kurdistan Region leg to follow, after a call in which Lavrov renewed Moscow's support for diplomacy.",
      impact:
        "Channels claimed, none confirmed.",
    },
    {
      id: 12,
      direction: 'escalating',
      importance: 'medium',
      source: "Reuters via Times of Israel; Chinese foreign ministry",
      event: "Documents point to Chinese help at Iranian turbojet plant",
      summary:
        "Reuters reports documents showing engineers from China helped install precision-casting equipment at TEM, a US-sanctioned Iranian maker of turbojets used in cruise missiles and drones; five named people appear linked to Shandong YiLi. China's foreign ministry said it was unaware of the case and opposes linking regional hostilities to China.",
      impact:
        "Reconstitution has a supplier trail.",
    },
    {
      id: 13,
      direction: 'mixed',
      importance: 'medium',
      source: "hormuz.now; Trading Economics; Gulf News",
      event: "Crossings slip to 1.9 a day; Brent near $90",
      summary:
        "hormuz.now counts 13 AIS-visible tanker crossings in seven days, 1.9 a day against 47.6, down from 2.1, and no LNG or LPG carrier; PortWatch tonnage is 2.1% of normal and Ras Laffan calls 24%. Brent fell to $89.49 on Monday, then traded near $90.62 on Tuesday as OPEC+ held quotas into 2027.",
      impact:
        "A gas carrier hit barely moved crude.",
    },
    {
      id: 14,
      direction: 'mixed',
      importance: 'low',
      source: "Hezbollah, Joseph Aoun and the Lebanese army via Al Jazeera; Volker Türk via Iran International",
      event: "Hezbollah calls a general strike; UN warns on executions",
      summary:
        "Hezbollah called a nationwide shutdown and protests from 9 am Wednesday over the explosives case; President Joseph Aoun said there is \"no going back\", and the army said a car rammed military vehicles, injuring three soldiers. UN rights chief Volker Türk said more than 200 people, including children, face execution in Iran on security charges.",
      impact:
        "Pressure inside both capitals.",
    },
  ],
  casualties: {
    us: {
      cumulative: "KIA: 23 · WIA: 865 (Pentagon DCAS: Epic Fury 15 / 417 + overseas operations 8 / 448; a CBS-reported 11 enemy fire + 12 nonhostile split and the 18 Epic Fury dead cited by Hegseth and a Trump-posted chart are held apart)",
      delta: "+0 KIA, +0 WIA",
      status:
        "No change. No Pentagon casualty update was located; the sixty-ninth cycle with no disclosure statement.",
    },
    israel: {
      cumulative: "KIA: 58 (Iran-front 47 + Lebanon-front 11) · WIA: 8,679+",
      delta: "+0",
      status:
        "No addition. No Iran-front or Lebanon-front casualty was located.",
    },
    iran: {
      cumulative: "MOH official ~3,559 · HRANA 3,636+ · Iran Foundation ~3,468 · WIA 27,400+",
      delta: "+0 official",
      status:
        "No new official war toll. Iran reports no casualties with its mine claims; Mousavi's nearly 7,200 and Darzi's 5,000-plus stay held apart.",
    },
    other: {
      cumulative: "KIA: 3,719+ · WIA: 11,226+ (Yemen, Iraq, Gulf states, maritime)",
      delta: "+0 KIA, +4 WIA",
      status:
        "Four Saudi gas-station workers injured at Khamis Mushait (Saudi Energy Ministry) are added. Houthi claims of five or nine killed by Saudi strikes are held apart; Umm Slal's crew is unhurt.",
    },
  },
  exec:
    "Gadi Eisenkot's government moved toward a Thursday confidence vote as Yashar MK Chili Tropper resigned from the Knesset rather than vote against it; his replacement, Col. (res.) Nir Hagbi, reportedly backs the government, and Hebrew media say the vote is expected at 1:30 pm on 11 December. United Torah Judaism's Rabbi Dov Lando told the party to advance talks, and Yashar and UTJ were reportedly aiming to sign a deal overnight; Elyasaf Peretz has not resigned and may still vote no. Benjamin Netanyahu called supporters to protest outside the Knesset on Wednesday against a \"government of destruction\". At sea the war reached Qatari gas: Doha blamed Iran for an attack on the Nakilat LNG carrier Umm Slal, which UKMTO says caught fire near Khasab, Oman, with crew safe; Qatar wrote to the UN and reserved the right to respond, the GCC said an attack on one member is an attack on all, and a Tasnim source called the accusation \"unacceptable\". The IRGC claims four tankers hit mines on Monday and a fifth off Khasab on Tuesday, naming none. Houthi fire kept hitting Saudi Arabia: a drone struck a Khamis Mushait gas station, injuring four workers, and an AFP journalist saw a projectile strike Riyadh's Kingdom Tower after a Houthi evacuation warning. In Washington, Scott Bessent announced new sanctions, promised a \"reckoning\" in the next 100 days and a \"devastating response\" to any Iranian attack, while Axios reports US officials denied plans for a joint strike this week. Iran declared Wednesday a holiday to save gas; army chief Amir Hatami threatened heavier strikes beyond the region. hormuz.now counts 1.9 tanker crossings a day against 47.6. The probability holds at 4.",
  implications: [
    {
      title: "Eisenkot's margin firms as Netanyahu takes to the street",
      body:
        "Under the multi-clock framework, the active-deadline clock has narrowed from \"by 14 December\" to a vote expected at 1:30 pm on Thursday. Tropper's resignation is the first defection settled in Eisenkot's favour: a member who opposed reliance on the Joint List leaves, and Col. (res.) Nir Hagbi, a bereaved father from Kissufim who reportedly backs the government, takes the seat. The remaining risks are Elyasaf Peretz, who has not resigned and reportedly wants a commitment to an early election, and Shira Shapiro, who missed the resignation deadline and keeps her vote. If Peretz votes no while Naftali Bennett and Yisrael Beytenu's Sharon Sharabi abstain, Eisenkot needs UTJ, the Joint List or both. Rabbi Dov Lando's instruction and reports of an overnight signing make UTJ the likelier route, at the price of yeshiva exemptions in a Basic Law, three ministries and the Finance Committee; a leaked draft drew denials and backlash. The coalition-clock prior moves from forming to holding: a government seated on ultra-Orthodox exemptions inherits a conscription fight in wartime. Netanyahu's call to protest outside the Knesset and his vow to \"fight until the end\" keep the caretaker camp in the street rather than the cabinet room. Axios's report that US officials denied plans for a joint strike this week weakens the caretaker-risk prior further; the security-establishment-restraint prior holds.",
    },
    {
      title: "Gas becomes a target as Washington chooses the ledger",
      body:
        "The energy-infrastructure clock moved. Qatar's language on the Umm Slal, a hostile act, letters to the UN and a reserved right to take necessary measures, and the GCC's attack-on-one formula raise the political cost of the next strike, but neither announced military action, and an unnamed Gulf official told CNN that Washington seems \"comfortable with the status quo\". Tasnim's source did not deny the attack; it called the accusation unacceptable and blamed ships that switch off trackers, consistent with the mines-as-enforcement prior. The claim-inflation prior holds: five tankers claimed in two days, none named, while UKMTO confirms one LNG fire. Washington's answer is the ledger: Bessent's designations, the \"reckoning\" for intermediaries, Treasury's 25% contraction estimate and Iran's gas-saving holiday all confirm the economic-coercion-substitutes prior. Tehran answers with deterrent rhetoric, Hatami's \"several times heavier\" strikes, Qalibaf's victory speech and a lawmaker's cable-cutting option, and with ambiguity: Eslami calls not building a bomb a choice. MP Ali Ahmadi's claim that Washington sought direct talks through Qatar, Egypt and Pakistan is unconfirmed and conditioned on seven demands; the sequencing-wall prior holds. Reuters' documents on Chinese engineers at a sanctioned turbojet plant, which Beijing says it is unaware of, strengthen the reconstitution and China-resupply priors. The Kingdom Tower strike and the Khamis Mushait injuries strengthen the second-chokepoint prior. The probability holds at 4.",
    },
    {
      title: "Taiwan: a Qatari gas carrier is hit while LNG crossings stay at zero",
      body:
        "A fresh Taiwan-relevant development: the vessel struck is a Nakilat LNG carrier, part of the Qatari fleet that carried Taipower's Qatari LNG before the strait shut. hormuz.now counts 13 AIS-visible tanker crossings in seven days, 1.9 a day against a 47.6 baseline, down from 2.1, and 58 in 30 days; there has been no LNG or LPG carrier in seven days and two LNG crossings in 30. IMF PortWatch tonnage is 2.1% of normal in the week to 6 December, and Ras Laffan port calls have slipped to 24% from 27%. Brent fell 0.4% to $89.49 on Monday, its fourth straight decline, then traded near $90.62 on Tuesday as OPEC+ held quotas into 2027, Aramco cut Asian prices to multi-decade lows and Chinese crude imports hit their highest daily rate since February, per Trading Economics. That strengthens the oil-priced-as-surplus versus gas-shut prior: an attack on a gas carrier barely moved crude, while Taiwan's LNG, which has no bypass, stays at zero by AIS. Markers: Qatar's next step after its UN letters, a QatarEnergy update before force majeure lapses at end-December, the first LNG crossing in more than a week, Thursday's Knesset vote, the Fed's 9 December decision, the 11 December US funding date and Taiwan's unpassed supplementary budget.",
    },
  ],
  casualtyNotes: {
    us:
      "No change. No Pentagon casualty update was located in this cycle. The 11/12 split and the 18 Epic Fury dead (Hegseth; a Trump-posted chart) stay held apart from the 15/8 series.",
    israel:
      "No addition. No Iran-front or Lebanon-front casualty was located in this cycle.",
    iran:
      "No new official war toll. Mousavi's nearly 7,200 dead, the Red Crescent's 428 children and Darzi's 5,000-plus are held apart. UN rights chief Volker Türk says at least 770 executions this year and more than 200 people facing execution on security charges; HRANA's series carries unmerged.",
    other:
      "Four workers injured by a Houthi drone at the Al Ahliya station in Khamis Mushait (Saudi Energy Ministry) are added. Houthi health-authority claims of five killed and Houthi media's nine are held apart. Three Lebanese soldiers hurt during protests are domestic unrest, outside the war series.",
  },
};

export default data;
