import type { BriefData } from '@/lib/brief-data';

const data: BriefData = {
  escalation: {
    direction: 'escalating',
    risk7d: 'critical',
    spillover: 'critical',
    rationale: {
      direction:
        "Escalating. UKMTO confirms a projectile hit on an outbound LNG carrier off Khasab, the IRGC claims two more mined tankers, and Tehran's vice president vows to break the US blockade.",
      risk7d:
        "Critical. Rubio says Washington sees no current need for military action, but Bennett's veto stalls Eisenkot's government, lengthening the caretaker window in which Israeli strike preparations were reported.",
      spillover:
        "Critical. Houthi drones keep targeting Saudi Arabia, Riyadh and Doha sign a defence pact, and the attacks at sea now reach LNG carriers bound out of the Gulf.",
    },
  },
  events: [
    {
      id: 1,
      direction: 'escalating',
      importance: 'high',
      source: "Naftali Bennett via Times of Israel; Times of Israel",
      event: "Bennett rules out a minority government relying on the Joint List",
      summary:
        "A day after B'Yachad signed with Yashar, Bennett said he will not support a 48-seat government that relies on the Joint List, saying it would fall quickly. He reportedly wants a United Torah Judaism deal and at least 55 Jewish-party lawmakers. Lapid said Bennett is entitled to his opinion; Ahmad Tibi said Bennett opposes Eisenkot, not the Joint List.",
      impact:
        "Eisenkot's bloc now fails on cohesion, not arithmetic.",
    },
    {
      id: 2,
      direction: 'mixed',
      importance: 'high',
      source: "Times of Israel; Benjamin Netanyahu via Times of Israel",
      event: "Yashar orders MKs to back Eisenkot or resign as Netanyahu rallies",
      summary:
        "Yashar reportedly told its 21 MKs to vote for any Eisenkot government or resign; Ynet reports Speaker Kahana is reluctant. Eisenkot reportedly aims to swear in a government by Sunday without UTJ, with a 14-day extension the fallback. Netanyahu told 2,000-3,000 protesters at the Knesset that a coalition with Arab parties would destroy Israel.",
      impact:
        "The 6 December mandate date may slip toward 20 December.",
    },
    {
      id: 3,
      direction: 'escalating',
      importance: 'high',
      source: "UKMTO via Gulf News; Sarbananda Sonowal via Gulf News; hormuz.now",
      event: "UKMTO reports LNG carrier MT Glasgow hit by projectile off Khasab",
      summary:
        "UKMTO said an LNG tanker leaving the Strait of Hormuz was struck by an unknown projectile and its crew was reported safe. India's shipping minister named it the Liberia-flagged MT Glasgow, with two Indian seafarers aboard. Damage, destination and attacker are unknown. hormuz.now had counted no AIS-visible LNG carrier in the previous seven days.",
      impact:
        "The first named, independently reported LNG casualty of the cluster.",
    },
    {
      id: 4,
      direction: 'escalating',
      importance: 'medium',
      source: "IRGC Navy via Tasnim; Al Jazeera liveblog",
      event: "IRGC claims two more non-compliant tankers struck mines",
      summary:
        "The IRGC Navy said two non-compliant oil tankers exploded and caught fire on Tuesday night after hitting mines, one near Khasab and one in the eastern strait, warning of the dangers of unauthorized routes. It named no ship, flag or casualties. Parliament Speaker Ghalibaf said the blockade and the no war, no peace situation cannot continue.",
      impact:
        "Claim volume rises while verification stays thin.",
    },
    {
      id: 5,
      direction: 'mixed',
      importance: 'high',
      source: "Marco Rubio via Iran International; US Treasury via Iran International",
      event: "Rubio says no current need for military action; Treasury marks 100 days",
      summary:
        "At NATO in Brussels, Rubio said Washington sees no current need for military action because Iran's economy is getting worse every week, while reserving the right to address imminent threats. Treasury said Operation Economic Outcast has sanctioned more than 280 targets since 24 August and that Iran has loaded no oil since 25 August; more actions are coming.",
      impact:
        "Washington's stated lever is economic, not kinetic, for now.",
    },
    {
      id: 6,
      direction: 'escalating',
      importance: 'medium',
      source: "Majid Ansari via Times of Israel and Gulf News; Shahram Irani and Iran's Foreign Ministry via Iran International liveblog",
      event: "Tehran vows to break the blockade and warns its enforcers",
      summary:
        "Vice President Majid Ansari said Iran cannot stand by idly and will break the blockade; IRGC Navy official Ali Mohammadi said operational plans are in place. Navy chief Shahram Irani promised a crushing response soon. The Foreign Ministry warned states helping enforce the blockade and sanctions that they will bear the consequences.",
      impact:
        "Threats now name third-country enforcers.",
    },
    {
      id: 7,
      direction: 'escalating',
      importance: 'medium',
      source: "Wall Street Journal via Times of Israel; Israeli Defence Ministry via Times of Israel; Mark Rutte via Iran International liveblog",
      event: "WSJ reports Russian ICBM engine help to Iran; Israel tests Arrow 4",
      summary:
        "Western officials told the Wall Street Journal that Russian state engineers are helping Iran with RD-250 engine technology for long-range missiles; the Kremlin did not respond. Israel's Defence Ministry announced a first successful Arrow 4 flight test and accelerated serial production. NATO's Mark Rutte said the US is taking out a nuclear threat from Iran.",
      impact:
        "Both sides' long-range missile races accelerate.",
    },
    {
      id: 8,
      direction: 'escalating',
      importance: 'medium',
      source: "Saudi-led coalition and Qatari Cabinet via Gulf News",
      event: "Saudi Arabia and Qatar sign defence pact as Houthi drones continue",
      summary:
        "Saudi Defence Minister Khalid bin Salman and Qatar's Saoud bin Abdulrahman Al Thani signed a defence cooperation agreement in Riyadh. The coalition said it intercepted Houthi drones over western Saudi Arabia and toward Riyadh. Houthi-run media reported Saudi strikes on Sanaa and Hodeidah, unconfirmed. Qatar's cabinet condemned Iranian attacks on Kuwait and the Jazan refinery strike.",
      impact:
        "Qatar's mediator role sits beside a Saudi defence alignment.",
    },
    {
      id: 9,
      direction: 'mixed',
      importance: 'medium',
      source: "Shafaq News; Iran International; Bijan Khajehpour via Al Jazeera",
      event: "Brent holds near $95 as Basrah grades slump and the rial nears 3 million",
      summary:
        "Brent futures rose 29 cents to $95.08 while Basrah Heavy fell 6.69% to $54.79. The rial passed 3 million per dollar before recovering to about 2.97 million; inflation is 85.8% and scheduled blackouts have resumed. Analyst Bijan Khajehpour estimates Tehran can sustain current policies for six to 12 months at high cost.",
      impact:
        "Household buffers, not state finances, set Iran's endurance.",
    },
    {
      id: 10,
      direction: 'mixed',
      importance: 'low',
      source: "Yasser al-Hajjaj via Shafaq News; Masoud Pezeshkian and Ali Akbar Velayati via Tasnim",
      event: "Tehran courts Baghdad and hosts the ECO summit",
      summary:
        "Iran referred the Farhikhtegan newspaper to the judiciary after Iraq's ambassador protested an image depicting Prime Minister al-Zaidi as Saddam Hussein. Pezeshkian invited al-Zaidi to the ECO summit in Tehran on 3-4 December, the first there in 17 years. Velayati called the use of neighbours' territory for military action against Iran a red line.",
      impact:
        "Tehran works to keep Baghdad from Washington's squeeze.",
    },
    {
      id: 11,
      direction: 'mixed',
      importance: 'low',
      source: "Baha'i International Community and IranWire via Times of Israel; Times of Israel",
      event: "New arrests of Baha'is in Iran; Lebanon refers Hezbollah explosives case",
      summary:
        "IranWire reports at least 15 Baha'is arrested in 20 days, six in Isfahan on Sunday; the Baha'i International Community counted 62 detained for their beliefs as of 24 November. In Lebanon, the cabinet sent the Dahr al-Baidar explosives case to the judicial council; Hezbollah called it an American-Israeli decision and its ministers walked out.",
      impact:
        "Repression at home and pressure on Hezbollah both deepen.",
    },
  ],
  casualties: {
    us: {
      cumulative: "KIA: 23 · WIA: 865 (Pentagon DCAS: Epic Fury 15 / 417 + overseas operations 8 / 448; a CBS-reported 11 enemy fire + 12 nonhostile split and Hegseth's 18 Epic Fury dead are held apart)",
      delta: "+0 KIA, +0 WIA",
      status:
        "No change. No Pentagon casualty update was located. The sixty-third cycle with no disclosure statement.",
    },
    israel: {
      cumulative: "KIA: 58 (Iran-front 47 + Lebanon-front 11) · WIA: 8,679+",
      delta: "+0",
      status:
        "No addition on the war series. No Iran-front or Lebanon-front Israeli casualty was located this cycle.",
    },
    iran: {
      cumulative: "MOH official ~3,559 · HRANA 3,636+ · Iran Foundation ~3,468 · WIA 27,400+",
      delta: "+0 official",
      status:
        "No new official war toll. The IRGC's two further mine claims carry no casualty figure; Mousavi's nearly 7,200 and Darzi's 5,000-plus stay held apart.",
    },
    other: {
      cumulative: "KIA: 3,719+ · WIA: 11,218+ (Yemen, Iraq, Gulf states, maritime)",
      delta: "+0 KIA, +0 WIA adopted",
      status:
        "No change adopted. MT Glasgow's crew is reported safe. AFP's 60 Yemeni soldiers reported killed at al-Thuwaylah remain unconfirmed and held apart.",
    },
  },
  exec:
    "Israel's coalition arithmetic cracked, and the Hormuz attacks produced a hit confirmed outside Tehran's own channels. Naftali Bennett, whose B'Yachad signed with Gadi Eisenkot a day earlier, said he will not support \"a 48-seat government that relies on the Joint List\"; the Times of Israel reports he is conditioning support on a United Torah Judaism deal and at least 55 Jewish-party lawmakers. Yashar reportedly told its 21 MKs to back any Eisenkot government or resign, and Eisenkot is said to be aiming for a swearing-in by the 6 December mandate date without UTJ, with a 14-day extension the fallback. Caretaker Prime Minister Benjamin Netanyahu told 2,000-3,000 supporters at the Knesset that an Arab-backed coalition would destroy Israel. At sea, UKMTO reported an outbound LNG carrier struck by an unknown projectile near Khasab; India's shipping minister named it the Liberia-flagged MT Glasgow and said the crew is safe. The IRGC Navy separately claimed two more \"non-compliant\" tankers mined on Tuesday night, unnamed and unconfirmed. In Brussels, Secretary of State Marco Rubio said Washington sees no current need for military action because Iran's economy is \"getting worse every week\"; Treasury, marking 100 days of Operation Economic Outcast, says Iran has loaded no oil since 25 August and more than 280 targets have been sanctioned. Vice President Majid Ansari vowed to \"break the blockade\" and navy chief Shahram Irani promised a \"crushing response\". A Wall Street Journal report relayed by the Times of Israel says Russian engineers are helping Iran with ICBM engine technology; Israel flight-tested Arrow 4. Brent futures rose 0.3% to $95.08 while Basrah Heavy fell 6.7%. No new casualties were adopted. Direction stays escalating; the probability holds at 4.",
  implications: [
    {
      title: "Bennett's veto turns the coalition clock from arithmetic to cohesion",
      body:
        "Under the multi-clock framework, the political-will clock in Jerusalem remains the dominant timer on any renewed strike, but it slipped backward on Day 279. A day after signing with Yashar, Bennett said he would not back \"a 48-seat government that relies on the Joint List\", arguing it \"would fall quickly\"; Haaretz, cited by the Times of Israel, reports he privately urged lawmakers across the bloc to oppose a minority government without United Torah Judaism, which B'Yachad calls \"an outright lie\". Yashar's reported resign-or-support instruction to its 21 MKs, and reluctance attributed to Speaker Matan Kahana, show that bloc discipline, not seat count, is now the variable. UTJ's demands, blanket yeshiva exemptions and an end to draft-dodger arrests, remain unacceptable to Yashar's partners. The coalition-clock prior is downgraded from advancing to stalled: a swearing-in by Sunday works only if Eisenkot calls Bennett's bluff, and B'Yachad's five Yesh Atid MKs are the likeliest to break with him; a 14-day extension from President Isaac Herzog is the safer path and would run the caretaker period toward 20 December. The caretaker-risk prior strengthens accordingly. Netanyahu's rally drew only 2,000-3,000, and his office calls the AP account that Israel came \"a step away\" from striking \"fake news\"; that denial does not retire it. The security-establishment-restraint prior holds.",
    },
    {
      title: "A named LNG casualty and Rubio's economic line pull the sea and policy clocks apart",
      body:
        "The energy-infrastructure clock worsened on firmer evidence than on Day 278. UKMTO's verified report of an outbound LNG carrier struck near Khasab, which India's Sarbananda Sonowal identified as the Liberia-flagged MT Glasgow, is the first incident in this cluster with a named ship and an independent listing. It also exposes an AIS gap: hormuz.now counted no LNG carrier in seven days, so the Glasgow sailed dark or uncounted, and AIS counts are a floor. The IRGC's two further mine claims remain unnamed, so the claim-inflation prior holds beside a strengthened mines-as-enforcement prior; \"non-compliant\" ships on \"unauthorized routes\" is the permission-regime language of the toll-institutionalization prior. Washington's policy line diverges from its sea posture. Rubio says there is no current need for military action and lets economic pressure do the work, and Treasury says Iran's oil trade is halted; the economic-coercion-substitutes prior strengthens. Tehran's replies, Ansari's vow to break the blockade and Irani's \"crushing response\", fit the blockade-as-trigger prior, and the Quincy Institute's Trita Parsi expects ship attacks to continue, possibly timed to the new Congress. The WSJ account of Russian help with RD-250 engine technology, unanswered by the Kremlin, extends the reconstitution prior. The negotiation-capacity clock is unchanged; the probability holds at 4.",
    },
    {
      title: "Taiwan: a named LNG casualty matters more than a flat Brent",
      body:
        "No fresh Taiwan-specific development today; prior assessments hold, but the gas-side risk sharpened. Brent futures added 29 cents to $95.08 on Wednesday, per Shafaq News' market table, while Basrah Heavy fell 6.69% to $54.79 and the OPEC basket 1.07%: Gulf grades stuck behind Hormuz are being discounted even as the benchmark holds. hormuz.now counts 11 AIS-visible tanker crossings in seven days, 1.6 a day against a 47.6 baseline, 64 in 30 days and no LNG or LPG carrier in seven days, with Ras Laffan port calls at 27% of normal to 27 November. A projectile strike on an outbound LNG carrier is the specific risk to CPC's Qatari supply: the residual, largely dark LNG traffic is now being hit, which should lift war-risk premiums and charter rates for any Asia-bound cargo. The oil-priced-as-surplus versus gas-shut prior holds. Markers: the Glasgow's damage report and destination, a QatarEnergy force majeure update, LNG crossings above zero, Eisenkot's 6 December mandate, the 11 December US funding date and Taiwan's unpassed supplementary budget.",
    },
  ],
  casualtyNotes: {
    us:
      "No change. No US casualty reported this cycle; the 11/12 split and Hegseth's 18 Epic Fury dead stay held apart from the 15/8 series. A New York Times count of 69 US drones lost, which the Pentagon called mostly inaccurate, is equipment, not casualties.",
    israel:
      "No addition on the war series. No Iran-front or Lebanon-front Israeli casualty was located this cycle; Tasnim's report of an explosion at a Ramat HaSharon defence plant is uncorroborated and carries no casualty figure.",
    iran:
      "No new official war toll. Mousavi's nearly 7,200 dead (623 children), a Red Crescent child count of 428 and Darzi's 5,000-plus claim are held apart. HRANA's execution series (at least 2,003 to 8 October) carries unmerged; the Baha'i International Community counts 62 Baha'is detained as of 24 November.",
    other:
      "No change adopted. MT Glasgow's crew, including two Indian seafarers, is reported safe. AFP's 60 Yemeni soldiers at al-Thuwaylah stay held apart pending confirmation. Eleven missing from an Iranian cargo ship sunk in the Caspian are not treated as war casualties.",
  },
};

export default data;
