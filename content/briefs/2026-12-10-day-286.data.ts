import type { BriefData } from '@/lib/brief-data';

const data: BriefData = {
  escalation: {
    direction: 'escalating',
    risk7d: 'critical',
    spillover: 'critical',
    rationale: {
      direction:
        "Escalating. A Houthi strike on Riyadh's Kingdom Tower wounds 13, Iran's Navy claims another tanker hit a mine, and Trump publicly floats a strike on Pickaxe Mountain while Rubio says the blockade continues.",
      risk7d:
        "Critical. Eisenkot's government faces a confidence vote at 5:30 pm Thursday with a projected 59-50 majority; Netanyahu says Israel must topple Iran's regime, while the new guidelines drop that aim.",
      spillover:
        "Critical. Saudi Arabia counts 13 wounded in Riyadh, Gulf states call for unity after attacks on Qatari gas and Saudi landmarks, and Washington presses Iraq to tighten the squeeze on Iran.",
    },
  },
  events: [
    {
      id: 1,
      direction: 'mixed',
      importance: 'high',
      source: "Yashar and UTJ via Times of Israel",
      event: "Yashar and UTJ sign a coalition deal",
      summary:
        "Yashar and United Torah Judaism signed a coalition agreement on Wednesday, ending UTJ's decade-long alliance with Netanyahu. UTJ gets about NIS 2.3 billion for Haredi institutions, housing and Jerusalem portfolios, three committee chairs, a veto on service and religion decisions, and a Basic Law: Service within 90 days. Eliakim Stark and Meir Porush did not sign.",
      impact:
        "A written route to a majority.",
    },
    {
      id: 2,
      direction: 'mixed',
      importance: 'high',
      source: "Times of Israel; Times of Israel liveblog",
      event: "Confidence vote set for 5:30 pm Thursday",
      summary:
        "The Knesset vote moved from 2 pm to 5:30 pm after the deals were tabled. Elyasaf Peretz reportedly told Eisenkot he will vote no; Stark's rabbi told him not to back the government yet. The Times of Israel projects 59 for and 50 against even if Peretz, Stark, Porush and Bennett oppose. Ra'am denies any deal.",
      impact:
        "The margin survives the known defections.",
    },
    {
      id: 3,
      direction: 'mixed',
      importance: 'high',
      source: "Times of Israel; Benjamin Netanyahu via Times of Israel liveblog and Iran International liveblog",
      event: "Guidelines drop regime change; Netanyahu calls it fraud",
      summary:
        "The coalition deal pledges to stop an Iranian bomb, keep Israel's military edge and take the initiative against emerging axes, with an October 7 state inquiry and a two-term limit, but no call for regime change. Netanyahu told a rally Eisenkot committed \"the biggest fraud\" in Israeli history and said Israel must bring down the Islamic Republic.",
      impact:
        "Iran policy splits along the vote.",
    },
    {
      id: 4,
      direction: 'escalating',
      importance: 'high',
      source: "Donald Trump via Times of Israel liveblog; Marco Rubio via Iran International liveblog",
      event: "Trump teases Pickaxe Mountain; Rubio holds zero enrichment",
      summary:
        "At a White House Hanukkah party Trump said \"we perhaps have another one to do — Pickaxe Mount\", the fortified site near Natanz; no clarification followed. Rubio reaffirmed a zero-enrichment policy and said the US will keep blocking Iranian oil while protecting other Hormuz shipping. Acting oil minister Hamid Bovard called US claims \"bluster\".",
      impact:
        "A strike floated, the blockade affirmed.",
    },
    {
      id: 5,
      direction: 'mixed',
      importance: 'medium',
      source: "Al Jazeera",
      event: "House passes stopgap; NDAA drops US-Israel initiative",
      summary:
        "The House passed a stopgap to March by 344-74 without limits on Iran war funding; funding lapses at midnight Friday. Tammy Duckworth's amendment would cut funds for offensive operations and the naval blockade, and she says talks are \"very close\". The NDAA text drops a US-Israel defence technology initiative but keeps missile-defence cooperation.",
      impact:
        "War limits stay in play in the Senate.",
    },
    {
      id: 6,
      direction: 'escalating',
      importance: 'high',
      source: "Saudi Civil Defence, Saudi-led coalition and Prince Alwaleed via Gulf News; Tasnim",
      event: "Kingdom Tower strike wounds 13 in Riyadh",
      summary:
        "Saudi Civil Defence says a projectile hit a building in central Riyadh, wounding seven Saudis and six foreign residents; Prince Alwaleed bin Talal confirmed damage to the Kingdom Tower. The coalition says it intercepted two ballistic missiles, drones and a cruise missile. Tasnim calls it Yemeni retaliation for Saudi strikes and reports no casualties.",
      impact:
        "A Riyadh landmark strike now has casualties.",
    },
    {
      id: 7,
      direction: 'mixed',
      importance: 'medium',
      source: "Anwar Gargash, Qatar MOFA, Egypt MFA and CENTCOM via Gulf News",
      event: "Gulf condemns Riyadh strike; Gargash urges unity",
      summary:
        "Qatar called for an immediate end to attacks on civilians and civilian infrastructure, and Egypt tied Saudi security to its own. The UAE's Anwar Gargash said divisions left Gulf states exposed and urged them to build their own capabilities. CENTCOM opened a London maritime forum, saying about 4,500 vessels crossed Hormuz under US protection.",
      impact:
        "Gulf solidarity, no military answer.",
    },
    {
      id: 8,
      direction: 'escalating',
      importance: 'medium',
      source: "Iranian Navy and IRGC via TASS; Tasnim",
      event: "Navy claims a mined tanker; IRGC says US transits zero",
      summary:
        "Iran's Navy says an unnamed tanker that had switched off its positioning systems hit a mine and burned in the eastern strait. IRGC spokesman Hossein Mohebi said 232 of 285 earlier transits were US-linked and none now are, calling it a strategic US defeat. A Tasnim source called Qatar's Umm Slal accusation \"entirely unacceptable\".",
      impact:
        "Another claim, again no named hull.",
    },
    {
      id: 9,
      direction: 'mixed',
      importance: 'medium',
      source: "Abbas Araghchi and Fuad Hussein via Tasnim and Gulf News; Iran International liveblog",
      event: "Araghchi in Baghdad; Iraq floats a ministers' mission",
      summary:
        "Araghchi said Washington is pressing Iraq and others to tighten the blockade and that \"neither war, nor peace\" serves no one. Iraq's Fuad Hussein proposed regional foreign ministers travel to Tehran, then Washington, with implementation from January. In Erbil, Kurdistan premier Masrour Barzani said the region will not let its territory threaten neighbours.",
      impact:
        "A sequenced offer, not yet a track.",
    },
    {
      id: 10,
      direction: 'mixed',
      importance: 'medium',
      source: "Iran's UN mission via Tasnim; White House and Scott Bessent via Iran International",
      event: "Iran calls the US campaign 'economic terrorism'",
      summary:
        "Iran's UN mission called Operation Economic Outcast \"economic terrorism\" and collective punishment after the US mission said it would not stop until Iran \"stands completely alone\". Mazandaran, North Khorasan and Semnan extended remote schooling to 21 December; Bessent predicted more shutdown days, and Tehran's distributor announced two-hour power cuts.",
      impact:
        "The squeeze reaches classrooms and grids.",
    },
    {
      id: 11,
      direction: 'mixed',
      importance: 'low',
      source: "Ebrahim Azizi via Al Jazeera; Iranian analysts via Iran International",
      event: "Tehran warns Eisenkot; analysts split on the change",
      summary:
        "Ebrahim Azizi, head of parliament's national security commission, told Eisenkot to \"learn from the failures of Netanyahu and Trump\". Analysts quoted by Iran International divided: Hassan Hanizadeh expects less military adventurism; Majid Morsali calls Eisenkot a \"more dangerous and cunning enemy\"; Sazandegi wrote that changing the prime minister \"does not mean changing the enemy\".",
      impact:
        "Tehran reads method, not aim.",
    },
    {
      id: 12,
      direction: 'mixed',
      importance: 'medium',
      source: "hormuz.now; Trading Economics; Al Jazeera",
      event: "AIS count revised to 5.1 a day; Brent near $90",
      summary:
        "hormuz.now counts 36 tanker crossings in seven days, 5.1 a day against 47.6, and 79 in 30 days, up from 13 and 58, apparently on late data; still no LNG or LPG carrier. Brent traded near $90.05, down about 0.7%, after a fifth weekly US stock build. The Fed raised rates to 4-4.25%.",
      impact:
        "Crude follows stocks; gas stays shut.",
    },
    {
      id: 13,
      direction: 'escalating',
      importance: 'low',
      source: "Marco Rubio via TASS; IDF via Times of Israel liveblog",
      event: "Rubio: interceptors short everywhere; IDF alert on Syria border",
      summary:
        "Rubio said the US and allies are short of interceptor missiles and that Middle Eastern states also want more, so demand exceeds supply; he was answering on Ukraine. The IDF said it was bolstering forces on the Syria border and searching to rule out an infiltration, putting three communities on alert.",
      impact:
        "Interceptor scarcity, stated in Washington.",
    },
    {
      id: 14,
      direction: 'mixed',
      importance: 'low',
      source: "Gulf News; Mohsen Rezaei via Tasnim; HRANA via Iran International",
      event: "Beirut roads reopen; Rezaei backs Hezbollah; death sentences",
      summary:
        "Lebanese forces reopened most Beirut roads blocked by Hezbollah supporters; more than 115 security personnel were reportedly hurt in the unrest. SNSC secretary Mohsen Rezaei said disarming Hezbollah is \"doomed to failure\". HRANA reports Iran's top court upheld protester Peyman Ganji's death sentence and five more people were sentenced to death.",
      impact:
        "Pressure inside both capitals persists.",
    },
  ],
  casualties: {
    us: {
      cumulative: "KIA: 23 · WIA: 865 (Pentagon DCAS: Epic Fury 15 / 417 + overseas operations 8 / 448; a CBS-reported 11 enemy fire + 12 nonhostile split and the 18 Epic Fury dead cited by Hegseth and a Trump-posted chart are held apart)",
      delta: "+0 KIA, +0 WIA",
      status:
        "No change. No Pentagon casualty update was located; the seventieth cycle with no disclosure statement.",
    },
    israel: {
      cumulative: "KIA: 58 (Iran-front 47 + Lebanon-front 11) · WIA: 8,679+",
      delta: "+0",
      status:
        "No addition. No Iran-front or Lebanon-front casualty was located; the Syria-border alert reported no injuries.",
    },
    iran: {
      cumulative: "MOH official ~3,559 · HRANA 3,636+ · Iran Foundation ~3,468 · WIA 27,400+",
      delta: "+0 official",
      status:
        "No new official war toll. An IRGC commander who died after an unspecified incident in Sistan-Baluchestan (Mehr via Iran International) is held apart; Mousavi's nearly 7,200 and Darzi's 5,000-plus stay held apart.",
    },
    other: {
      cumulative: "KIA: 3,719+ · WIA: 11,239+ (Yemen, Iraq, Gulf states, maritime)",
      delta: "+0 KIA, +13 WIA",
      status:
        "Thirteen wounded in Riyadh by the Kingdom Tower strike (Saudi Civil Defence) are added. Houthi claims of eight killed and 51 wounded at Sanaa's al-Hafa power station, or at least five killed, are held apart.",
    },
  },
  exec:
    "Gadi Eisenkot goes into Thursday's confidence vote, now set for 5:30 pm Israel time, with a signed coalition deal: Yashar and United Torah Judaism signed on Wednesday, breaking UTJ's decade-long alliance with Benjamin Netanyahu, in exchange for about NIS 2.3 billion for Haredi institutions, ministries, a Basic Law on service within 90 days and a veto on draft legislation. UTJ's Eliakim Stark and Meir Porush did not sign, and Yashar's Elyasaf Peretz reportedly will vote no, but the Times of Israel counts 59 for and 50 against even if they and Naftali Bennett all oppose. The new government's guidelines pledge to stop an Iranian bomb but contain no call for regime change; Netanyahu accused Eisenkot of \"the biggest fraud\" in Israeli history and separately said Israel must bring down the Islamic Republic or be brought down by it. In Washington, Donald Trump told a Hanukkah party \"we perhaps have another one to do — Pickaxe Mount\", Marco Rubio restated zero enrichment and said the oil blockade will continue, and the House passed a stopgap to March without Democrats' war-funding limits. Saudi Civil Defence says the Houthi projectile that struck Riyadh's Kingdom Tower wounded 13 people; Qatar and Egypt condemned it, and the UAE's Anwar Gargash called for Gulf unity. Iran's Navy claims another unnamed tanker hit a mine; the IRGC says US-linked transits have fallen to zero. In Baghdad, Abbas Araghchi said Washington is pressing Iraq to tighten the blockade, while Iraq proposed a regional ministers' mission to Tehran and then Washington. hormuz.now revised its count to 5.1 tanker crossings a day against 47.6, with no LNG. The probability holds at 4.",
  implications: [
    {
      title: "Eisenkot's majority is signed; its price is a draft law",
      body:
        "Under the multi-clock framework, the active-deadline clock now has a time, 5:30 pm Thursday, and the coalition-clock prior has passed from forming to signing. The Yashar-UTJ agreement turns the likeliest route to a majority into a written one: on the Times of Israel's count Eisenkot carries 59 to 50 even if Peretz, Stark, Porush and Bennett all vote no, with the Joint List expected to abstain and Ra'am denying any deal. The price is structural rather than tactical. UTJ gets about NIS 2.3 billion, yeshiva funding protected even without a budget, a veto over service, education and religion-and-state decisions, and the right to leave ten days after swearing-in if no supplementary agreement is signed; the 2027 budget hinges on a Basic Law: Service within 90 days. A wartime government therefore starts with a conscription fight and an exit clause. On Iran, the guidelines pledge to prevent a bomb, keep Israel's military edge and \"take the initiative\" against emerging axes, but drop regime change; Netanyahu's line that Israel must topple the Islamic Republic or be toppled marks the divide. Iranian voices, from MP Ebrahim Azizi's warning to Eisenkot to analysts quoted by Iran International, read the change as one of method rather than aim. The caretaker-risk prior nears retirement if the vote passes; the security-establishment-restraint prior holds.",
    },
    {
      title: "Pickaxe Mountain in a speech, the ledger in practice, and the Gulf takes the fire",
      body:
        "The negotiation-capacity clock moved on rhetoric, not facts. Trump's \"another one to do — Pickaxe Mount\" is a claim from a party, not a strike order; it sits against Vance's restraint, Axios's earlier report of no joint strike this week, and Rubio's line that the blockade and sanctions will continue for the foreseeable future. The economic-coercion-substitutes prior holds: Washington's instruments remain Treasury designations, CENTCOM escorts it says have covered about 4,500 vessels, and pressure on Baghdad. Araghchi's Baghdad press conference confirms the land-route-squeeze prior. Iraq's proposal for a regional ministers' mission to Tehran and then Washington, with implementation from January, is the first mediation offer in days with a sequence attached; it is a proposal, not an accepted track, and Rubio's zero-enrichment line meets Iran's seven conditions head on, so the sequencing-wall prior holds. At sea, the Iranian Navy's new mine claim again names no ship, and IRGC spokesman Hossein Mohebi's claim that US-linked transits fell to zero is a framing of the blockade, not a count; the claim-inflation prior holds. On land, Saudi Civil Defence's 13 wounded turn the Kingdom Tower strike from an observed impact into a casualty event, and Gargash's call for Gulf self-reliance beside Qatar's and Egypt's condemnations strengthens the second-chokepoint and retaliation-map-widening priors. Rubio's remark that interceptors are short everywhere, made about Ukraine, bears on the interceptor clock in the Gulf. The probability holds at 4.",
    },
    {
      title: "Taiwan: the AIS count is revised up; LNG stays at zero",
      body:
        "No fresh Taiwan-specific development today; the crude data move, the gas picture does not. hormuz.now now counts 36 AIS-visible tanker crossings in seven days, 5.1 a day against a 47.6 baseline, and 79 in 30 days, up from 13 and 58 a day earlier. The latest day in its table, 6 December, shows one tanker, so the jump looks like late-arriving data rather than a surge; the AIS-floor prior holds with a softer floor. There were still no LNG or LPG crossings in seven days and two LNG crossings in 30; PortWatch tonnage is 2.1% of normal and Ras Laffan port calls 24%, while Fujairah exports run at 102%. Brent traded near $90.05 on Wednesday, down about 0.7%, as a fifth straight weekly build in US crude stocks offset the tanker attacks, per Trading Economics. The oil-priced-as-surplus versus gas-shut prior holds: crude tracks inventories while Qatari gas, Taiwan's exposure, stays shut by AIS after the Umm Slal attack. Markers: Thursday's Knesset vote and the new government's first Iran statement, the Senate's handling of Friday's funding deadline and the Duckworth blockade amendment, any QatarEnergy update before force majeure lapses at end-December, the first LNG crossing in more than a week and Taiwan's unpassed supplementary budget.",
    },
  ],
  casualtyNotes: {
    us:
      "No change. No Pentagon casualty update was located in this cycle. The 11/12 split and the 18 Epic Fury dead (Hegseth; a Trump-posted chart) stay held apart from the 15/8 series.",
    israel:
      "No addition. No Iran-front or Lebanon-front casualty was located in this cycle; the IDF's Syria-border alert reported none.",
    iran:
      "No new official war toll. Mousavi's nearly 7,200 dead, the Red Crescent's 428 children and Darzi's 5,000-plus are held apart. The UN rights office counts at least 770 executions this year; HRANA reports new death sentences, including protester Peyman Ganji's, upheld on appeal.",
    other:
      "Seven Saudi citizens and six foreign residents wounded in Riyadh (Saudi Civil Defence) are added. Houthi health-authority claims for Saudi strikes on Sanaa, eight killed and 51 wounded per Tasnim or at least five killed per Gulf News, are held apart. More than 115 Lebanese security personnel hurt in protests are domestic unrest, outside the war series.",
  },
};

export default data;
