import type { BriefData } from '@/lib/brief-data';

const data: BriefData = {
  escalation: {
    direction: 'escalating',
    risk7d: 'critical',
    spillover: 'critical',
    rationale: {
      direction:
        "Escalating. The IRGC claims three more tankers hit mines and two more US drones seized, UKMTO logs another projectile strike, and both blockades hold, even as Vance says troop risk does not justify major combat.",
      risk7d:
        "Critical. Eisenkot's minority government must be seated by 14 December amid defections, Katz casts the vote as a fight over an Iran strike, and Iran's nuclear chief says Khamenei has not authorised talks.",
      spillover:
        "Critical. Saudi air defences intercept a Houthi ballistic missile aimed at Riyadh and a drone heading west, Houthi media say Saudi strikes killed nine, and Hezbollah's Beirut protests enter a seventh day.",
    },
  },
  events: [
    {
      id: 1,
      direction: 'mixed',
      importance: 'high',
      source: "Matan Kahana and Knesset spokesperson via Times of Israel",
      event: "Knesset notified; government must be seated by 14 December",
      summary:
        "Knesset Speaker Matan Kahana formally notified the plenum on Monday that Eisenkot has formed a government, starting a seven-day clock; the session must be held by 14 December and at least 24 hours after coalition agreements are tabled. A vote is not expected before Thursday, giving Yashar dissenters time to resign, which takes 48 hours.",
      impact:
        "The caretaker window now has an end date.",
    },
    {
      id: 2,
      direction: 'mixed',
      importance: 'medium',
      source: "Elyasaf Peretz, Yoram Cohen and Benjamin Netanyahu via Times of Israel",
      event: "Yashar MK signals a no vote; Tropper expected to resign",
      summary:
        "Channel 12 reports Yashar MK Elyasaf Peretz told Eisenkot he intends to vote against a minority government reliant on Arab-majority parties; his office says he will decide after seeing the final proposal. Chili Tropper is expected to resign on Tuesday and Shira Shapiro may follow. Netanyahu urged wavering MKs: don't resign, don't abstain.",
      impact:
        "Each defection now matters.",
    },
    {
      id: 3,
      direction: 'mixed',
      importance: 'medium',
      source: "Israel Hayom, Channel 12 and Kan via Times of Israel",
      event: "UTJ draft seeks a religion-and-state veto",
      summary:
        "Israel Hayom reports a draft UTJ agreement would give the party a written veto over changes to the religion-and-state status quo, from Shabbat transport to the Western Wall; it does not show Eisenkot accepted. UTJ has not met Yashar's demands on rabbinic enlistment calls and biometric yeshiva checks. Kan says UTJ answers on Thursday.",
      impact:
        "Sixty-one with Ra'am is available, at a price.",
    },
    {
      id: 4,
      direction: 'escalating',
      importance: 'high',
      source: "Israel Katz, Yashar and the President's Residence via Times of Israel",
      event: "Katz says Eisenkot rushed to block an Iran strike",
      summary:
        "Outgoing Defence Minister Israel Katz says Eisenkot rushed his announcement to prevent a joint Israeli-American strike on Iran, that Herzog had asked him to wait, and that a government reliant on Arab parties would rule out attacking Iran. Yashar called it an outright lie and said Eisenkot told Netanyahu and Trump he would back joint action.",
      impact:
        "The confidence vote becomes a vote on Iran.",
    },
    {
      id: 5,
      direction: 'de-escalating',
      importance: 'high',
      source: "JD Vance via Iran International; CNN and CENTCOM via Iran International liveblog",
      event: "Vance says troop risk does not justify major combat",
      summary:
        "Vice President JD Vance said the current risk to US troops near Hormuz does not justify major combat operations, though Trump could order them if his assessment changed, and that Washington can keep Gulf energy flowing. CNN reports Adm. Brad Cooper asked staff to draft scenarios defining victory and that forces readied for major combat once before standing down.",
      impact:
        "Restraint stated, options kept.",
    },
    {
      id: 6,
      direction: 'mixed',
      importance: 'medium',
      source: "Abbas Araghchi via Tasnim and Iran International",
      event: "Araghchi cuts Iran's goodwill window to two days",
      summary:
        "Araghchi told Al Araby TV that Hormuz can reopen quickly if Washington meets about seven demands, with the goodwill window cut from seven days to two: US steps on day one, reopening and readiness for talks on day two. He told Tucker Carlson war could resume at any moment and said Tehran has stopped direct contact with envoy Steve Witkoff.",
      impact:
        "The offer is compressed, not changed.",
    },
    {
      id: 7,
      direction: 'escalating',
      importance: 'medium',
      source: "Mohammad Eslami via Gulf News and Tasnim; Esmaeil Baqaei via Times of Israel",
      event: "Eslami: Khamenei has not authorised nuclear talks",
      summary:
        "Nuclear chief Mohammad Eslami said on state TV that Supreme Leader Mojtaba Khamenei has not authorised nuclear negotiations, and told Tasnim that US-Israeli pressure for IAEA inspections of war-damaged sites aims to gather intelligence; no inspectors are in Iran. Spokesman Baqaei said Israel's change of leader makes no difference and new US sanctions are not diplomacy.",
      impact:
        "The nuclear file stays closed.",
    },
    {
      id: 8,
      direction: 'escalating',
      importance: 'high',
      source: "Iranian Navy and IRGC Navy via Tasnim; IRGC and UKMTO via Gulf News",
      event: "IRGC claims three more tankers hit mines",
      summary:
        "The Iranian Navy and IRGC Navy say an oil tanker using an unauthorised southern route with its tracking systems off hit a mine east of the strait and caught fire; the IRGC later claimed three tankers burned while sailing under US air cover. UKMTO says a tanker was struck by an unknown projectile, with no damage and crew safe. No vessel is named.",
      impact:
        "Claims multiply; no hull is named.",
    },
    {
      id: 9,
      direction: 'escalating',
      importance: 'low',
      source: "IRGC via Tasnim; Bloomberg via Tasnim",
      event: "IRGC claims two more US drones; Patriot strain reported",
      summary:
        "The IRGC says its Navy electronic-warfare command and its Aerospace Force each took control of a US MQM-170 reconnaissance drone south of Qeshm Island on Sunday, bringing the number it claims to have seized in the strait to 11. Tasnim, citing Bloomberg, reports Washington refused Japan's request to expand Patriot production while it rebuilds its own stocks.",
      impact:
        "Strain claimed on US surveillance and interceptors.",
    },
    {
      id: 10,
      direction: 'mixed',
      importance: 'medium',
      source: "hormuz.now",
      event: "Tanker crossings tick up to 2.1 a day; no LNG",
      summary:
        "hormuz.now counts 15 AIS-visible tanker crossings in seven days, 2.1 a day against 47.6 before the crisis and up from 1.4 yesterday, and 59 in 30 days. No LNG or LPG carrier has crossed in seven days, and two LNG carriers in 30. IMF PortWatch tonnage is 0.6% of normal; Ras Laffan port calls are 27%.",
      impact:
        "A small uptick in a shut strait.",
    },
    {
      id: 11,
      direction: 'escalating',
      importance: 'high',
      source: "Turki al-Maliki, Bahrain MOFA and Houthi media via Gulf News; Iran International liveblog",
      event: "Saudi Arabia intercepts a Houthi missile aimed at Riyadh",
      summary:
        "Coalition spokesman Turki al-Maliki says Saudi air defences intercepted a Houthi ballistic missile aimed at the Riyadh region and a drone heading for western Saudi Arabia. Houthi media say Saudi strikes killed nine in Sanaa, Taiz, Dhaleh and Ibb; Saree claimed a Farasan power plant. Bahrain backed Saudi self-defence; IndiGo suspended Riyadh and Dammam flights to 31 December.",
      impact:
        "Riyadh remains a target.",
    },
    {
      id: 12,
      direction: 'mixed',
      importance: 'low',
      source: "Greece-Bahrain declaration, France and Iran's UN mission via Iran International liveblog; Security Council Report; Anwar Gargash via Gulf News",
      event: "A 23-country navigation group forms; the Council splits on Iran",
      summary:
        "Greece and Bahrain launched a 23-country UN Group of Friends for the Freedom of Navigation over Hormuz and Red Sea disruption. At a Security Council briefing on resolution 2231 and the 1737 sanctions committee, France rejected Russian and Chinese objections; Iran's mission called the meeting an abuse of authority. UAE adviser Anwar Gargash urged a political solution.",
      impact:
        "Coalitions form; the Council split holds.",
    },
    {
      id: 13,
      direction: 'mixed',
      importance: 'medium',
      source: "Scott Bessent via Iran International liveblog; Trading Economics; Gulf News",
      event: "Bessent echoes the oil cliff as Brent slips below $90",
      summary:
        "Treasury Secretary Scott Bessent said Iran will lose all oil income by the end of December, the first time in 47 years, echoing CIA Director John Ratcliffe. Brent rose to $93.73 on Monday after a reported tanker strike, then slipped to about $89.46 as traders priced recovering exports, an IEA surplus forecast and Saudi price cuts for Asia.",
      impact:
        "Oil pressure falls on Tehran, not buyers.",
    },
    {
      id: 14,
      direction: 'mixed',
      importance: 'low',
      source: "Nawaf Salam and Paul Morcos via Al Jazeera; Iranian Foreign Ministry via Tasnim",
      event: "Hezbollah protests reach a seventh day",
      summary:
        "Hezbollah supporters blocked the airport highway and central Beirut on a seventh day of protests over the referral of a seized-explosives case to the Judicial Council. Information Minister Paul Morcos says more than 115 soldiers and police have been injured. Prime Minister Nawaf Salam says the government will not back down; Iran denies interfering in Lebanon.",
      impact:
        "Hezbollah's fight turns inward.",
    },
  ],
  casualties: {
    us: {
      cumulative: "KIA: 23 · WIA: 865 (Pentagon DCAS: Epic Fury 15 / 417 + overseas operations 8 / 448; a CBS-reported 11 enemy fire + 12 nonhostile split and the 18 Epic Fury dead cited by Hegseth and a Trump-posted chart are held apart)",
      delta: "+0 KIA, +0 WIA",
      status:
        "No change. Vance says the F-16 pilot was rescued with minor injuries; CENTCOM said good condition. No Pentagon casualty update was located; the sixty-eighth cycle with no disclosure statement.",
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
        "No new official war toll. Iran reports no casualties with its mine and drone claims; Mousavi's nearly 7,200 and Darzi's 5,000-plus stay held apart.",
    },
    other: {
      cumulative: "KIA: 3,719+ · WIA: 11,222+ (Yemen, Iraq, Gulf states, maritime)",
      delta: "+0 KIA, +0 WIA",
      status:
        "No adoption. Houthi media's nine dead from Saudi strikes are held apart; no injuries in the UKMTO-reported strike or the Saudi interceptions.",
    },
  },
  exec:
    "Knesset Speaker Matan Kahana formally notified the plenum on Monday of Gadi Eisenkot's government, starting a seven-day clock: the swearing-in session must be held by 14 December, and a vote is not expected before Thursday. Eisenkot's 47-seat minority still lacks a United Torah Judaism deal, and Yashar MK Elyasaf Peretz has reportedly told him he intends to vote against; Chili Tropper is expected to resign instead. Outgoing Defence Minister Israel Katz claimed Eisenkot rushed his announcement to prevent a joint Israeli-American strike on Iran; Yashar called that \"an outright lie\" and said Eisenkot told Netanyahu and Trump he would support joint military action, and the President's Residence denied Katz's account of Isaac Herzog's role. In Washington, Vice President JD Vance said the risk to US troops near Hormuz does not now justify major combat operations, while CNN reports CENTCOM's Adm. Brad Cooper has asked staff to define victory and that forces were once readied, then stood down. Tehran answered on three registers: Abbas Araghchi says Hormuz could reopen the day after Washington meets Iran's demands, with the goodwill window cut from seven days to two; nuclear chief Mohammad Eslami says Mojtaba Khamenei has not authorised nuclear talks; spokesman Esmaeil Baqaei says Israel's change of leader \"makes no difference\". At sea the IRGC claims three more tankers hit mines and two more US MQM-170 drones seized; UKMTO reports a projectile strike with no damage. hormuz.now counts 2.1 tanker crossings a day against 47.6, and still no LNG carrier. Saudi air defences intercepted a Houthi ballistic missile aimed at Riyadh; Houthi media say Saudi strikes killed nine. Brent slipped below $90. The probability holds at 4.",
  implications: [
    {
      title: "The confidence vote becomes a referendum on the strike window",
      body:
        "Under the multi-clock framework, the active-deadline clock now has a date: the Knesset must seat Eisenkot's government by 14 December, and a vote is not expected before Thursday because Yashar wants any defectors to resign rather than vote no; resignations take 48 hours. The arithmetic has tightened since Sunday. Without UTJ, Eisenkot has 47 at most; if Peretz votes against with Naftali Bennett, the bloc falls to 46, or 54 with Ra'am, leaving him dependent on Joint List votes that several Yashar and Yisrael Beytenu MKs oppose. A UTJ deal would give 61 with Ra'am, but Israel Hayom's report of a draft religion-and-state veto shows the price, and Kan says UTJ answers Thursday. The coalition-clock prior holds at its decisive stage, with the risk shifting from failure to form to failure to hold. Katz's charge reframes the vote. By claiming Eisenkot rushed to prevent a joint strike, and that a government reliant on Arab parties would rule out attacking Iran, the caretaker camp is turning the confidence vote into a vote on Iran policy. Yashar's rebuttal, that Eisenkot told Netanyahu and Trump he would back joint action, narrows the policy gap the caretaker-risk prior relied on: if both camps endorse a joint strike, the difference is timing and partners, which INSS's Beni Sabti summarises as \"when and with whom\". The President's Residence's denial and Trump's earlier \"find out who the government is\" line keep the caretaker window contested rather than open. The security-establishment-restraint prior holds.",
    },
    {
      title: "Washington talks down combat as both blockades bite",
      body:
        "The political-will clock and the energy-infrastructure clock are pulling in opposite directions. Vance's statement that troop risk does not justify major combat operations is the clearest signal of US restraint in weeks, and it is consistent with CNN's report that forces were readied at least once and stood down; Cooper's reported request for victory scenarios is planning, not an order. Bessent echoed Ratcliffe that Iran's oil income ends in December, confirming the economic-coercion-substitutes prior: Washington is betting on exhaustion, not strikes. Tehran's answer is to compress its offer and harden its nuclear line at once. Araghchi's two-day sequence, US concessions on day one and Hormuz reopened on day two, is a negotiating claim, not a concession, and Eslami's statement that Mojtaba Khamenei has not authorised nuclear talks undercuts the \"final agreement\" Araghchi describes; the sequencing-wall prior holds. At sea the claim-inflation and mines-as-enforcement priors both hold: the IRGC claims three more tankers burned under \"US air cover\" and names none, while UKMTO's projectile report records no damage. The IRGC's eleventh MQM-170 seizure claim adds to the undisclosed-war prior, and Tasnim's relay of Bloomberg's report that Washington refused Japan's request to expand Patriot production points to an interceptor clock still under strain. Diplomacy widened without converging: Greece and Bahrain launched a 23-country UN navigation group, and Iran rejected the Security Council's sanctions-committee briefing that Russia and China contest. The probability holds at 4.",
    },
    {
      title: "Taiwan: crossings tick up, crude slips, gas stays shut",
      body:
        "No fresh Taiwan-specific development today; prior assessments hold. hormuz.now counts 15 AIS-visible tanker crossings in seven days, 2.1 a day against a 47.6 baseline, up from 1.4 a day yesterday, and 59 in 30 days; there has been no LNG or LPG carrier in seven days and only two LNG crossings in 30, while IMF PortWatch tonnage remains 0.6% of normal and Ras Laffan port calls 27%. Brent rose to $93.73 on Monday after a reported tanker strike near Fujairah, then slipped to about $89.46, below $90, as traders priced recovering Middle East exports, an IEA surplus forecast and Saudi price cuts for Asian buyers to multi-decade lows, per Trading Economics. That is the oil-priced-as-surplus versus gas-shut prior in a single session: crude buyers such as CPC face cheaper Saudi barrels, while Taipower's Qatari LNG, which has no bypass, stays at zero by AIS. The Houthi ballistic missile aimed at Riyadh and IndiGo's suspension of Riyadh and Dammam flights to 31 December keep the second-chokepoint prior live for Saudi supply that avoids Hormuz. Markers: the Knesset vote by 14 December, the first LNG crossing in more than a week, a QatarEnergy update before the end-December force majeure lapses, the Fed on 9 December, the 11 December US funding date and Taiwan's unpassed supplementary budget.",
    },
  ],
  casualtyNotes: {
    us:
      "No change. Vance says the F-16 pilot was rescued with minor injuries; CENTCOM's earlier statement said good condition, and the loss is attributed to incorrect targeting by another US aircraft. The 11/12 split and the 18 Epic Fury dead (Hegseth; a Trump-posted chart) stay held apart from the 15/8 series.",
    israel:
      "No addition. No Iran-front or Lebanon-front casualty was located in this cycle. Five Israelis, including a soldier, were indicted for spying for Iran; no casualties are involved.",
    iran:
      "No new official war toll. Mousavi's nearly 7,200 dead, the Red Crescent's 428 children and Darzi's 5,000-plus are held apart. HRANA's series (at least 2,003 executions to 8 October) carries unmerged; no fresh HRANA update was located.",
    other:
      "No adoption. Houthi media report nine killed by Saudi strikes in Sanaa, Taiz, Dhaleh and Ibb; this is held apart with other Houthi health-ministry claims. Lebanon's more than 115 injured soldiers and police (Information Minister Morcos) are domestic unrest, outside the war series.",
  },
};

export default data;
