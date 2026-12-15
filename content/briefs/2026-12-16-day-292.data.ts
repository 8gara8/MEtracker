import type { BriefData } from '@/lib/brief-data';

const data: BriefData = {
  escalation: {
    direction: 'escalating',
    risk7d: 'critical',
    spillover: 'critical',
    rationale: {
      direction:
        "Escalating. Rezaei says the General Staff has ordered forces to break the US blockade and strike US ships that come too close, while a Qatari LNG carrier is struck in the strait and the IRGC claims a third US drone boat.",
      risk7d:
        "Critical. A standing Iranian order to fire on US vessels at an undisclosed distance meets a US campaign to \"sever\" Iran's lifelines; Araghchi's two-day plan has no US reply and the Mar-a-Lago meeting is still undated.",
      spillover:
        "Critical. Saudi Arabia intercepts a ballistic missile and drones as the Houthis claim six attacks, UKMTO logs four incidents off Khasab, and Iraq moves against three Kataib Hezbollah brigades.",
    },
  },
  events: [
    {
      id: 1,
      direction: 'escalating',
      importance: 'high',
      source: "Mohsen Rezaei via Tasnim, Reuters, Gulf News and Iran International",
      event: "Rezaei: 'first order' issued to break US blockade",
      summary:
        "Mohsen Rezaei, secretary of the Supreme National Security Council, told state television the General Staff has issued \"the first order\" to break the US naval blockade, with forces to strike US ships that come within an undisclosed distance and further phases on \"a predetermined timeline\". No attack on a US vessel and no US response were reported.",
      impact:
        "US warships inside a declared firing zone.",
    },
    {
      id: 2,
      direction: 'mixed',
      importance: 'high',
      source: "Abbas Araghchi via Tasnim; Rezaei via Tasnim",
      event: "Araghchi offers 'two-day plan' to reopen Hormuz",
      summary:
        "Speaking in Accra, Abbas Araghchi said Iran has sent Washington a written plan based on the Islamabad memorandum: the US fulfils its commitments on day one, and the strait reopens and talks resume on day two. \"If they do these actions today, the Strait of Hormuz will be open tomorrow.\" Rezaei says all seven conditions must be met in writing first.",
      impact:
        "A reopening formula built on sequencing.",
    },
    {
      id: 3,
      direction: 'escalating',
      importance: 'high',
      source: "Nakilat via Al Jazeera, TASS and Gulf News",
      event: "Qatari LNG carrier Al Kharsaah struck in Hormuz",
      summary:
        "Qatar Gas Transport Company (Nakilat) says its LNG carrier Al Kharsaah was struck by an \"unidentified object\" while transiting the Strait of Hormuz on Monday. No crew were injured; damage and any pollution are being assessed. It is the third Qatari gas carrier hit in recent weeks, after Umm Slal. No party has been named as responsible.",
      impact:
        "Qatari gas exits remain under fire.",
    },
    {
      id: 4,
      direction: 'escalating',
      importance: 'medium',
      source: "UKMTO via Gulf News; Iraqi authorities via Gulf News live",
      event: "UKMTO logs four incidents off Khasab",
      summary:
        "UKMTO warnings 243-26 to 247-26 cover a dhow incident near Khasab, a tanker hit inside the strait that continued under its own power, an outbound LNG tanker with an engine-room fire 11 nautical miles west of Khasab, and a bulk carrier hit 17 nautical miles north-east. Separately, drones struck the tanker Pure Point off southern Iraq, causing minor damage.",
      impact:
        "Confirmed hits widen beyond tankers.",
    },
    {
      id: 5,
      direction: 'escalating',
      importance: 'medium',
      source: "IRGC Navy via Tasnim and TASS; Al Jazeera liveblog; CENTCOM via TASS",
      event: "IRGC claims two mined tankers and a third US drone boat",
      summary:
        "The IRGC Navy says two tankers leaving under US air escort hit mines north of Ghannam Island, and that it seized a third US unmanned surface vessel on a southern route it never authorised, declaring the strait \"fully under IRGC control\". Al Jazeera cites Iran's armed forces claiming eight mined tankers in a day. CENTCOM counts 4,500 protected transits and 170 redirections.",
      impact:
        "Claims continue; names and confirmation do not.",
    },
    {
      id: 6,
      direction: 'escalating',
      importance: 'medium',
      source: "Tommy Pigott via Iran International; Trump via Iran International and Gulf News; Iran's oil ministry via Gulf News and Iran International",
      event: "US vows to 'sever' Iran's lifelines; Trump defends war at G20",
      summary:
        "State Department spokesman Tommy Pigott said the US will \"sever the Iranian regime from every single financial lifeline\", with other countries \"doing the same\", naming none. Trump told the G20 the blockade cut Iran's seaborne exports to zero and called higher oil prices \"a very small price to pay\". Iran's oil ministry says it still sells oil.",
      impact:
        "Pressure track tightens; no diplomatic reply.",
    },
    {
      id: 7,
      direction: 'escalating',
      importance: 'medium',
      source: "Saudi air defences, Houthis and Ayman Safadi via Gulf News live; Al Jazeera liveblog",
      event: "Houthis claim six attacks; Saudi defences intercept",
      summary:
        "The Houthis claimed six attacks on Saudi Arabia, including Riyadh targets, a refinery, a power station, Jeddah port and a Jubail petrochemical company. Saudi authorities said they intercepted a ballistic missile and six drones, and earlier three drones toward Riyadh. The Houthi health ministry says Saudi strikes killed six at a Saada gas station. Jordan's Ayman Safadi condemned the attacks.",
      impact:
        "Second-chokepoint pressure persists.",
    },
    {
      id: 8,
      direction: 'mixed',
      importance: 'medium',
      source: "Iraqi PMF Commission via Iran International; Bafel Talabani via Iran International liveblog",
      event: "Iraq dissolves three Kataib Hezbollah brigades",
      summary:
        "Iraq's PMF Commission issued orders implementing Prime Minister Ali al-Zaidi's directive to dissolve the 45th, 46th and 47th brigades linked to Kataib Hezbollah, moving them to camps in Balad, Al-Khalis and Karbala, after the group refused to leave Jurf al-Sakhar by Tuesday's deadline. Bafel Talabani denied knowing of US weapons Trump attributed to Kurdish groups.",
      impact:
        "Baghdad moves against an Iran-aligned faction.",
    },
    {
      id: 9,
      direction: 'escalating',
      importance: 'medium',
      source: "IDF via Al Jazeera and Times of Israel liveblog",
      event: "IDF strikes Beqaa sites; friendly-fire incident in south",
      summary:
        "The IDF said strikes on underground Hezbollah sites in the Beqaa, including a former missile production site, were meant to prevent the rehabilitation of weapons production; no evacuation warnings were issued and Lebanon's NNA reported no immediate casualties. The IDF also says it mistakenly fired an interceptor at its own drone in southern Lebanon. Hezbollah plans a Sunday rally.",
      impact:
        "Lebanon front active under Eisenkot.",
    },
    {
      id: 10,
      direction: 'mixed',
      importance: 'medium',
      source: "Times of Israel liveblog; Avigdor Liberman via Iran International and Gulf News",
      event: "Liberman speaks to Witkoff; Mar-a-Lago still undated",
      summary:
        "Defence Minister Avigdor Liberman said he discussed the Iranian threat, Gaza and security challenges with Steve Witkoff and agreed to meet soon. Trump called Eisenkot a \"great warrior\" who will not let Iran get nuclear weapons; their first Mar-a-Lago meeting is set for \"next week\" without a date. Former defence minister Israel Katz urged action against Iran.",
      impact:
        "US-Israel decision channel warms.",
    },
    {
      id: 11,
      direction: 'mixed',
      importance: 'low',
      source: "Kaja Kallas and Yair Lapid via Al Jazeera; Wes Streeting via Gulf News",
      event: "EU resets with Israel; UK flags chemical-weapons reports",
      summary:
        "Kaja Kallas, the first foreign dignitary to visit since the change of government, said the new Israeli government \"wants change\" from \"extremist policies\" and put relations on \"a new footing\"; Lapid conceded criticism of settler violence. UK Defence Secretary Wes Streeting said London takes reports of Iranian chemical weapons \"very seriously\" and urged Tehran to negotiate.",
      impact:
        "Europe aligns closer to Jerusalem.",
    },
    {
      id: 12,
      direction: 'mixed',
      importance: 'medium',
      source: "hormuz.now; Trading Economics; Scott Bessent via Gulf News live",
      event: "AIS crossings fall to 4.7 a day; Brent near $83.4",
      summary:
        "hormuz.now logged 33 tanker crossings in seven days, 4.7 a day against 47.6, with no LNG or LPG; tonnage is 0.4% of normal and Ras Laffan calls 17%. Brent fell about 1.8% to near $83.4, its lowest since early August, on oversupply expectations. Scott Bessent says Saudi, UAE and Iraqi output is back to pre-conflict levels.",
      impact:
        "Crude slides as gas stays shut.",
    },
  ],
  casualties: {
    us: {
      cumulative: "KIA: 23 · WIA: 865 (Pentagon DCAS: Epic Fury 15 / 417 + overseas operations 8 / 448; a CBS-reported 11 enemy fire + 12 nonhostile split and the 18 Epic Fury dead cited by Hegseth and a Trump-posted chart are held apart)",
      delta: "+0 KIA, +0 WIA",
      status:
        "No change. No US casualties were reported; no Pentagon casualty update was located, the seventy-sixth cycle with no disclosure statement. Port Shuaiba's reported 6 killed and 43 wounded stay held apart.",
    },
    israel: {
      cumulative: "KIA: 58 (Iran-front 47 + Lebanon-front 11) · WIA: 8,679+",
      delta: "+0",
      status:
        "No addition. The IDF's friendly-fire interceptor launch at its own drone in southern Lebanon reported no casualties.",
    },
    iran: {
      cumulative: "MOH official ~3,559 · HRANA 3,636+ · Iran Foundation ~3,468 · WIA 27,400+",
      delta: "+0 official",
      status:
        "No new official war toll located. HRANA's protest, prison and execution counts are separate series.",
    },
    other: {
      cumulative: "KIA: 3,719+ · WIA: 11,239+ (Yemen, Iraq, Gulf states, maritime)",
      delta: "+0",
      status:
        "No addition. The Houthi-claimed six killed at a Saada gas station stay with the Yemen theatre; two missing dhow crew near Khasab stay held apart. No injuries were reported on Al Kharsaah or Pure Point.",
    },
  },
  exec:
    "Iran moved from claiming the strait to claiming the right to fire on the blockade. Mohsen Rezaei, secretary of the Supreme National Security Council, said on state television that the General Staff has issued \"the first order\" to break the US naval blockade, telling forces to strike US ships that come within an undisclosed distance; Reuters and Tasnim carry the order, and no attack on a US ship had been reported by Tuesday night. Abbas Araghchi, in Accra, offered the other half: a written \"two-day plan\" under which the strait would be \"open tomorrow\" if Washington first meets commitments Tehran says Trump accepted at Islamabad. No US reply was located. The State Department's Tommy Pigott said Washington will \"sever\" Iran's remaining financial lifelines, with other countries joining; Iran's oil ministry says it still sells oil. At sea, Qatar's Nakilat says its LNG carrier Al Kharsaah was struck by an unidentified object in the strait on Monday, with no crew injured, the third Qatari gas carrier hit in recent weeks. UKMTO logged at least four incidents off Khasab on 14 December, including an LNG tanker with an engine-room fire, while the IRGC claimed two more mined tankers and the capture of a third US drone boat. In Saudi Arabia, air defences downed a ballistic missile and drones as the Houthis claimed six attacks including Jubail and Jeddah port. Iraq ordered three Kataib Hezbollah brigades dissolved and moved to camps after the group refused to leave Jurf al-Sakhar. Kaja Kallas opened an EU reset with Israel. hormuz.now logs 4.7 tankers a day against 47.6 and no LNG; Brent fell 1.8% to about $83.4, its lowest since early August. The probability eases to 3.",
  implications: [
    {
      title: "The blockade becomes a declared firing line",
      body:
        "Under the multi-clock framework, the active-deadline clock has a new trigger. Until Monday, Iran answered the blockade with mines, claims and reprisals on Gulf hosts; Rezaei's order puts US warships themselves inside an engagement zone whose radius Tehran will not disclose. Reuters, Tasnim and Gulf News all carry the order, and Rezaei says further phases follow \"according to a predetermined timeline\". Under the claim-plus-counter rule, no attack on a US vessel has been reported, and the order is as much a deterrent signal as a plan. It still changes the decision for both sides: a US escort that closes on an Iranian vessel now risks a shot Iran has announced in advance, and an Iranian commander has standing cover to fire. The IRGC's claim of a third seized US drone boat, unconfirmed by CENTCOM, shows where first contact is likeliest: unmanned craft on a southern route Iran says it never authorised. Washington's answer is economic and declaratory. Pigott says other states are joining to \"sever\" Iran's lifelines, Trump told the G20 the blockade has cut seaborne exports to zero, and CENTCOM counts 4,500 protected transits and more than 170 redirections; Iran's deputy oil minister says it still sells oil. The risk this week is an incident at sea rather than a decision in Washington. Seven-day risk stays critical.",
    },
    {
      title: "A two-day plan meets a lifeline war",
      body:
        "The negotiation-capacity clock shows Iran's first concrete reopening formula in weeks, and it is a sequencing demand. Araghchi says Iran sent a written plan built on the Islamabad memorandum: on day one the US meets its commitments, on day two the strait opens and talks resume. Rezaei frames the same seven conditions as written, implemented and guaranteed before any next stage. The sequencing-wall prior holds: Washington's stated line is to tighten first, and no US reply was located. The offer matters more for its audience than its odds. Araghchi spoke in Accra and says talks with Gulf neighbours on a regional security arrangement have begun, so Gulf capitals are hearing a reopening date and a threat to host states from the same government within 24 hours. Iraq moved the other way: Prime Minister Ali al-Zaidi's order dissolving three Kataib Hezbollah brigades after they refused to leave Jurf al-Sakhar is the sharpest state move against an Iran-aligned faction in this war. In Europe, Kallas's reset visit to Jerusalem and Wes Streeting's line that London takes chemical-weapons reports \"very seriously\" while urging Iran to negotiate show allies hardening without opening a channel. The proxy-erosion prior moves toward erosion in Iraq; Lebanon stays mixed, with IDF Beqaa strikes and Hezbollah protests building toward a Sunday rally. The probability eases from 4 to 3: one conditional offer, no channel, and a standing order to fire.",
    },
    {
      title: "Taiwan: a gas carrier is hit while AIS shows none moving",
      body:
        "No fresh Taiwan-specific development was located; the relevant signal is the gas fleet. Nakilat says Al Kharsaah was struck in the strait on Monday, the third Qatari gas carrier hit in recent weeks after Umm Slal, and UKMTO reports an outbound LNG tanker with an engine-room fire 11 nautical miles west of Khasab. Yet hormuz.now's 15 December update shows no LNG or LPG crossings in seven days and two LNG in 30: the gas ships that move are moving dark, so the AIS-floor prior holds. Tanker crossings fell to 33 in seven days, 4.7 a day against 47.6, and tonnage to 0.4% of normal on PortWatch data to 13 December; Ras Laffan calls are 17% of normal, down from 24%. Crude prices a different world: Brent fell about 1.8% to near $83.4, its lowest since early August, on oversupply expectations and Gulf discounting, and Scott Bessent says Saudi, UAE and Iraqi output is back to pre-conflict levels. The oil-priced-as-surplus versus gas-shut prior is at its widest yet. For Taiwan the exposure remains LNG: Qatar's force majeure runs to end-December, Qatari carriers are being hit as they leave, and Rezaei's order adds naval-engagement risk to the only route out. Markers: a QatarEnergy update, Al Kharsaah's condition, any US-Iran naval contact and Taiwan's supplementary budget.",
    },
  ],
  casualtyNotes: {
    us:
      "No change. No US casualties were reported in this cycle and no Pentagon casualty update was located. The Port Shuaiba figures, the 11/12 split and the 18 Epic Fury dead stay held apart.",
    israel:
      "No addition. No Iran-front or Lebanon-front casualty was located; the IDF's mistaken interceptor launch at its own drone in southern Lebanon caused no reported injuries.",
    iran:
      "No new official war toll. HRANA, via Iran International, reports appeals courts upheld prison terms for relatives of protesters killed in 2022. HRANA's 4,555 named protest dead, the UN's count of at least 770 executions in 2026, Darzi's 5,000-plus and Mousavi's nearly 7,200 stay held apart.",
    other:
      "No addition. The Houthi health ministry says Saudi strikes killed six at a Saada gas station; it stays with the Yemen theatre, unverified. Two crew of the dhow MSV Emirates 5 remain missing near Khasab, held apart. Nakilat reports no injuries on Al Kharsaah; Iraqi authorities report none on Pure Point.",
  },
};

export default data;
