import type { BriefData } from '@/lib/brief-data';

const data: BriefData = {
  escalation: {
    direction: 'escalating',
    risk7d: 'critical',
    spillover: 'critical',
    rationale: {
      direction:
        "Escalating. Iran's army joins the IRGC in threatening offensive operations against US ships, the IRGC claims four more burning tankers and a 'new phase' of legal threats against crews, and tanker attacks spread to Basra, Ras al-Khafji and Djibouti.",
      risk7d:
        "Critical. Two Iranian services now publicly threaten US vessels while the US answers with declarations, not talks; no reply to Araghchi's two-day plan was located and the Trump-Eisenkot meeting is still undated.",
      spillover:
        "Critical. A tanker sinks off Djibouti with four crew missing, a Houthi projectile hits a Jazan power plant, Iraqi forces ring Jurf al-Sakhar, and Israeli fire kills four UN peacekeepers in southern Syria.",
    },
  },
  events: [
    {
      id: 1,
      direction: 'escalating',
      importance: 'high',
      source: "Ahmadreza Pourdastan via Tasnim, Gulf News live and TASS",
      event: "Iran's army threatens pre-emptive operations against US ships",
      summary:
        "Brigadier General Ahmadreza Pourdastan, head of the army's Strategic Studies Center, said that if the US keeps its naval blockade, Iran \"will definitely organize offensive operations\", possibly \"in the near future\". He said the first step is that no vessel crosses Hormuz without Iranian authorisation. No attack on a US vessel and no US response were reported.",
      impact:
        "Threat now voiced by army and IRGC.",
    },
    {
      id: 2,
      direction: 'escalating',
      importance: 'high',
      source: "IRGC Navy via TASS and Gulf News live; Iranian Army via Tasnim; UKMTO via Gulf News live",
      event: "IRGC claims four burning tankers; declares 'new phase'",
      summary:
        "The IRGC Navy says four unnamed tankers caught fire, two during ship-to-ship transfers in the eastern strait and two on mines in the west, and warns owners and captains may face legal action even after leaving. The Army says a tanker with AIS off hit a mine in a \"prohibited area\". UKMTO reports only projectile debris causing minor deck damage.",
      impact:
        "Enforcement claims extend to crews and owners.",
    },
    {
      id: 3,
      direction: 'escalating',
      importance: 'medium',
      source: "Tasnim; Gulf News",
      event: "IRGC details third seized US drone boat",
      summary:
        "Tasnim says the IRGC Navy captured a third US unmanned maritime vehicle in the strait, with its radar and cameras. Gulf News notes the US has not confirmed the seizure, and no CENTCOM statement on any of the three craft was located.",
      impact:
        "Likeliest point of first contact stays unmanned.",
    },
    {
      id: 4,
      direction: 'escalating',
      importance: 'high',
      source: "UKMTO and Vanguard Tech via Gulf News; Al Jazeera liveblog",
      event: "Tanker LILAC sinks off Djibouti; four crew missing",
      summary:
        "UKMTO says the Dominica-flagged oil and chemical tanker LILAC was hit by an unknown projectile about 33 nautical miles north-east of Djibouti and sank. Nineteen of 23 crew were rescued by a passing yacht; four are missing and Djibouti's coast guard is searching. Vanguard Tech says the Houthis were \"likely\" responsible; no claim was located.",
      impact:
        "Red Sea route now sinking ships.",
    },
    {
      id: 5,
      direction: 'escalating',
      importance: 'medium',
      source: "UKMTO, Iraq's Security Media Cell and Iraqi government via Gulf News live; TASS",
      event: "Tankers hit off Ras al-Khafji and near Basra",
      summary:
        "UKMTO says a tanker was struck about 96 nautical miles east of Ras al-Khafji, starting an engine-room fire. Iraq's Security Media Cell says drones hit two foreign tankers 7-8 km west of Basra port. Baghdad condemned attacks on SOMO-contracted tankers and linked them to its effort to bring armed groups' weapons under state control.",
      impact:
        "Iraq's own exports under drone fire.",
    },
    {
      id: 6,
      direction: 'mixed',
      importance: 'medium',
      source: "Ali al-Zaidi via Iran International and Gulf News live",
      event: "Iraqi forces surround Jurf al-Sakhar",
      summary:
        "Iraqi security forces surrounded Kataib Hezbollah's Jurf al-Sakhar stronghold south of Baghdad as a deadline for its fighters to join other brigades approached, and Prime Minister Ali al-Zaidi ordered the army's Ninth Armored Division toward the area. Refusers will be treated as \"outlaws\". Coordination Framework leaders sought an emergency meeting; no Kataib Hezbollah response was reported.",
      impact:
        "State-militia confrontation nears.",
    },
    {
      id: 7,
      direction: 'escalating',
      importance: 'medium',
      source: "Turki al-Maliki and Yahya Saree via Gulf News live; US Embassy Riyadh via Iran International",
      event: "Houthi projectile hits Jazan power plant",
      summary:
        "Coalition spokesman Turki al-Maliki said a Houthi projectile hit a power plant in Jazan and warned of a response, after a cruise missile aimed at Riyadh was destroyed. The Houthis report airstrikes on Sanaa, Mokha, Hazm and Taiz and claim a Saudi strike killed 15 in Dhaleh. The US embassy warns of increased threats and possible airspace closures.",
      impact:
        "Saudi infrastructure hit; reprisal signalled.",
    },
    {
      id: 8,
      direction: 'escalating',
      importance: 'medium',
      source: "IDF, Gadi Eisenkot and Yair Lapid via Times of Israel; Antonio Guterres via Al Jazeera",
      event: "Israeli shell kills four UN peacekeepers in Syria",
      summary:
        "An Israeli artillery shell that missed its target by 1.3 km struck a UNDOF position in southern Syria; UN peacekeeping chief Jean-Pierre Lacroix put the dead at four, with 12 wounded. Eisenkot ordered a \"thorough\" probe and expressed \"deep regret\"; Lapid called Nepal's foreign minister. Guterres, Nepal, Syria and Turkiye condemned the strike.",
      impact:
        "Diplomatic cost for new government.",
    },
    {
      id: 9,
      direction: 'mixed',
      importance: 'medium',
      source: "Scott Bessent, Donald Trump and US Embassy Riyadh via Iran International; Chris Wright via Gulf News live; Pentagon via Al Jazeera",
      event: "Bessent calls regime 'dead'; Trump says Xi wants war over",
      summary:
        "Treasury Secretary Scott Bessent said the Islamic Republic is effectively dead, a snake whose tail moves after its head is cut. Trump told Reuters Xi Jinping wants the conflict to end and opposes an Iranian bomb. Energy Secretary Chris Wright says Iran's oil exports and revenue are at zero. The Pentagon approved the war's first conscientious-objector discharge.",
      impact:
        "Declarations, no diplomatic reply.",
    },
    {
      id: 10,
      direction: 'mixed',
      importance: 'medium',
      source: "Masoud Pezeshkian and Abbas Araghchi via Tasnim",
      event: "Pezeshkian open to talks; Araghchi says pressure will fail",
      summary:
        "Pezeshkian told professors in Shiraz Iran is open to dialogue but will not trade its dignity, and that looking to Washington will not solve the country's problems, describing a draining state of neither war nor peace. Araghchi, in Ghana, said sanctions are \"doomed to fail\" and condemned US envoy Michel Issa's remarks on Hezbollah.",
      impact:
        "Rhetorical openness, no movement.",
    },
    {
      id: 11,
      direction: 'mixed',
      importance: 'low',
      source: "Avigdor Liberman and Israeli ministers via Times of Israel; UN General Assembly via Iran International",
      event: "Liberman-Hegseth call; UN adopts Iran rights resolution",
      summary:
        "Defence Minister Avigdor Liberman agreed with Pete Hegseth to keep continuous contact on Iran and meet soon. Likud's Israel Katz and Bezalel Smotrich accuse Eisenkot of blocking an Iran strike; his party says he would back joint US-Israeli strikes. The UN General Assembly adopted Canada's Iran human-rights resolution 77-27, with 67 abstentions.",
      impact:
        "US-Israel channel deepens.",
    },
    {
      id: 12,
      direction: 'mixed',
      importance: 'medium',
      source: "hormuz.now; Trading Economics; Gulf News live",
      event: "AIS crossings fall to 2.7 a day; Brent rebounds",
      summary:
        "hormuz.now logged 19 tanker crossings in seven days to 16 December, 2.7 a day against 47.6, with no LNG or LPG; tonnage is 0.4% of normal and Ras Laffan calls 17%. Trading Economics shows Brent up about 4% to near $86.4 from a four-month low, though it still calls the market broadly bearish; Gulf News had $84.01 earlier.",
      impact:
        "Visible flow falls; crude bounces.",
    },
  ],
  casualties: {
    us: {
      cumulative: "KIA: 23 · WIA: 865 (Pentagon DCAS: Epic Fury 15 / 417 + overseas operations 8 / 448; a CBS-reported 11 enemy fire + 12 nonhostile split and the 18 Epic Fury dead cited by Hegseth and a Trump-posted chart are held apart)",
      delta: "+0 KIA, +0 WIA",
      status:
        "No change. No US casualties were reported; no Pentagon casualty update was located, the seventy-seventh cycle with no disclosure statement. Port Shuaiba's reported 6 killed and 43 wounded stay held apart.",
    },
    israel: {
      cumulative: "KIA: 58 (Iran-front 47 + Lebanon-front 11) · WIA: 8,679+",
      delta: "+0",
      status:
        "No addition. An IDF soldier seriously hurt by a vehicle near Yitzhar in the West Bank is outside the Iran and Lebanon fronts and held apart.",
    },
    iran: {
      cumulative: "MOH official ~3,559 · HRANA 3,636+ · Iran Foundation ~3,468 · WIA 27,400+",
      delta: "+0 official",
      status:
        "No new official war toll located. No HRANA update was located this cycle.",
    },
    other: {
      cumulative: "KIA: 3,719+ · WIA: 11,239+ (Yemen, Iraq, Gulf states, maritime)",
      delta: "+0",
      status:
        "No addition. Four UN peacekeepers killed and 12 wounded by Israeli fire in Syria, four LILAC crew missing off Djibouti and the Houthi-claimed 15 killed in Dhaleh are held apart.",
    },
  },
  exec:
    "Iran's blockade-break order acquired a second voice and a wider map, but still no confirmed shot at a US ship. Brigadier General Ahmadreza Pourdastan, head of the army's Strategic Studies Center, told Tasnim that if Washington keeps the naval blockade, Iran \"will definitely organize offensive operations\", possibly \"in the near future\", and that no vessel may cross Hormuz without Iranian authorisation; Gulf News and TASS carry the warning. The IRGC Navy says four tankers caught fire on Wednesday, two during ship-to-ship transfers in the eastern strait and two on mines in the west, and announced a \"new phase\" in which owners and captains may face legal action after leaving; none were named, and UKMTO reported only projectile debris causing minor damage on decks near the strait. Attacks spread along the Gulf and Red Sea: UKMTO says a tanker was hit 96 nautical miles east of Ras al-Khafji, Iraq says drones struck two foreign tankers west of Basra, and the Dominica-flagged tanker LILAC sank off Djibouti with four crew missing, an attack Vanguard Tech calls likely Houthi. Saudi Arabia says a Houthi projectile hit a Jazan power plant and warned of a response. Iraqi forces surrounded Kataib Hezbollah's Jurf al-Sakhar stronghold as an armoured division was ordered toward it. An Israeli shell killed four Nepalese UN peacekeepers in southern Syria; Prime Minister Gadi Eisenkot ordered a probe. In Washington, Scott Bessent called the Islamic Republic \"dead\" and Trump said Xi Jinping wants the war to end; Pezeshkian said Iran is open to talks but will \"never bow\". No US reply to Araghchi's two-day plan was located. hormuz.now logs 2.7 tankers a day against 47.6; Brent rebounded about 4% to near $86. The probability holds at 3.",
  implications: [
    {
      title: "The threat widens; the first shot has not come",
      body:
        "Under the multi-clock framework, the active-deadline clock is running on words, not yet on fire. A day after Mohsen Rezaei announced \"the first order\" to break the US blockade, Pourdastan's warning of offensive operations \"in the near future\" repeats the threat from the regular army rather than the IRGC, which suggests a cross-service line rather than one commander's improvisation. Under the claim-plus-counter rule, the evidence of action is thin: no attack on a US vessel was reported, CENTCOM has not confirmed the third seized drone boat, and the IRGC's four burning tankers are unnamed while UKMTO describes debris causing minor damage. What did change is Iran's legal framing. The IRGC Navy's \"new phase\" threatens shipowners and captains with prosecution even after they leave the strait, and the Army says the tanker that hit a mine had switched off its positioning systems inside a \"prohibited area\". That extends the mines-as-enforcement prior into a jurisdictional claim aimed at insurers and crews rather than warships. Threats rising while confirmed hits stay unattributed fits the claim-inflation prior, but it also builds a record Tehran can cite if a US escort and an Iranian unit meet. Washington's answer stays declaratory: Bessent calls the regime \"dead\", and Energy Secretary Chris Wright says Iran's oil exports and revenue are at zero. Seven-day risk stays critical; the likeliest trigger is still an incident at sea.",
    },
    {
      title: "The edges move while the centre waits",
      body:
        "Spillover now runs across four theatres at once, and none waits on a decision in Tehran or Washington. In the Red Sea, LILAC's sinking off Djibouti with four crew missing is the first sinking located this cycle; Vanguard Tech's Houthi attribution is unconfirmed but fits a group that has declared a maritime blockade of Saudi Arabia and holds Yemen's Red Sea coast. On land, coalition spokesman Turki al-Maliki says a Houthi projectile hit a Jazan power plant and warns of a response, while the Houthis report strikes on Sanaa, Mokha, Hazm and Taiz and claim 15 killed in Dhaleh; the US embassy in Riyadh now warns of possible airspace closures. In Iraq, drones hit tankers contracted by the state oil marketer SOMO near Basra, and Baghdad tied the attacks to its push to bring armed groups' weapons under state control as forces ringed Jurf al-Sakhar. The proxy-erosion prior is being tested live: a Kataib Hezbollah refusal backed by drones on Iraq's own exports would mean resistance, not erosion. On the Golan, the Israeli shell that killed four Nepalese peacekeepers drew condemnation from Guterres, Nepal, Syria and Turkiye, and a fast apology from Eisenkot's government. On the negotiation-capacity clock, Pezeshkian's openness to dialogue and Trump's account of Xi are signals, not channels; Araghchi now says sanctions are \"doomed to fail\" and no reply to his two-day plan was located. The probability holds at 3.",
    },
    {
      title: "Taiwan: visible flow halves again while crude rebounds",
      body:
        "No fresh Taiwan-specific development was located; prior assessments are unchanged, and the relevant signals are flow and price. hormuz.now's 16 December update shows 19 tanker crossings in seven days, 2.7 a day against a pre-crisis 47.6, down from 4.7 in the previous update, with no LNG or LPG carrier in seven days and two LNG in 30. Ras Laffan calls hold at 17% of normal and tonnage at 0.4%. The AIS-floor prior applies: Qatari carriers have been hit while AIS showed none moving, so dark transits exceed the visible count. Brent moved against the surplus story for a day: Trading Economics shows a rebound of about 4% to near $86.4 from a four-month low, citing shipping threats and damaged Qatari LNG carriers, while still calling the market broadly bearish; Gulf News had Brent at $84.01 earlier, and Wright says Gulf flows are near pre-crisis levels. The oil-priced-as-surplus versus gas-shut prior holds. For Taiwan the exposure remains LNG: Qatar's force majeure runs to end-December, Iran now threatens crews with legal action after they leave the strait, and the Red Sea route is sinking ships again. Markers: a QatarEnergy update before 31 December, the first LNG crossing on AIS, any Iranian move under the blockade-break order and Taiwan's supplementary budget.",
    },
  ],
  casualtyNotes: {
    us:
      "No change. No US casualties were reported in this cycle and no Pentagon casualty update was located. The Port Shuaiba figures, the 11/12 split and the 18 Epic Fury dead stay held apart. The Pentagon approved the war's first conscientious-objector discharge, for an officer who cited the 28 February Minab school strike.",
    israel:
      "No addition. No Iran-front or Lebanon-front casualty was located. An IDF soldier seriously hurt by a Palestinian driver fleeing settlers near Yitzhar in the West Bank is held apart.",
    iran:
      "No new official war toll and no HRANA update located. The UN General Assembly's resolution condemns the deadly crackdown on the January protests and calls for a halt to executions. HRANA's 4,555 named protest dead, the UN's count of at least 770 executions in 2026, Darzi's 5,000-plus and Mousavi's nearly 7,200 stay held apart.",
    other:
      "No addition. Four UNDOF peacekeepers killed and 12 wounded by Israeli artillery in southern Syria stay outside the war series. Four LILAC crew missing off Djibouti are held apart pending search results. The Houthi claim of 15 killed, including nine children, in a Saudi strike on tents in Dhaleh is unverified and stays with the Yemen theatre claims.",
  },
};

export default data;
