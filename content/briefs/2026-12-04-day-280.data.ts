import type { BriefData } from '@/lib/brief-data';

const data: BriefData = {
  escalation: {
    direction: 'escalating',
    risk7d: 'critical',
    spillover: 'critical',
    rationale: {
      direction:
        "Escalating. US officials describe the heaviest Hormuz exchanges since summer, with at least 15 ships struck since mid-November and US strikes on Iranian air defences, while Tehran threatens regional energy infrastructure.",
      risk7d:
        "Critical. Washington says economic pressure is working and dares Iran to break the blockade; Eisenkot may be sworn in on 7 December, narrowing but not closing the caretaker window for an Israeli strike.",
      spillover:
        "Critical. Houthi missile debris injures four in Riyadh, four Syrian officers die at a Saudi naval base in disputed circumstances, and the UN counts at least 150 attacks on ships this year.",
    },
  },
  events: [
    {
      id: 1,
      direction: 'mixed',
      importance: 'high',
      source: "Times of Israel; Yair Lapid via Times of Israel",
      event: "Bennett's own faction deserts him for Eisenkot",
      summary:
        "All six other B'Yachad MKs, including Keren Terner and Eitan Ginzburg, said they will negotiate independently with Yashar, and Yesh Atid's five-member faction also broke with Bennett. Lapid called the shared mission a swift Eisenkot government. Bennett, now a lone MK, said he is staying with those who serve. Eisenkot's four-party bloc holds 47 seats.",
      impact:
        "Bennett's veto collapses; the bloc's cohesion holds.",
    },
    {
      id: 2,
      direction: 'mixed',
      importance: 'high',
      source: "Times of Israel; Mansour Abbas via Times of Israel",
      event: "Yashar-UTJ draft framework reported; Monday swearing-in targeted",
      summary:
        "Channel 12 reports Yashar and United Torah Judaism agreed a framework keeping full-time yeshiva exemptions with enlistment targets for other Haredi men, pending rabbinic approval; UTJ says an answer is days away and a Shas official says it would fail in the High Court. The bloc reportedly targets Monday; Ra'am and UTJ would bring it to 62.",
      impact:
        "A majority without the Joint List becomes possible.",
    },
    {
      id: 3,
      direction: 'escalating',
      importance: 'high',
      source: "New York Times via Times of Israel; Gulf News",
      event: "US-Iran fighting around Hormuz said to reach highest intensity since summer",
      summary:
        "Unnamed US officials told the New York Times Iran has struck at least 15 merchant ships leaving the strait under US protection since mid-November, downed three US drones in 72 hours and eight in a month, while US forces intercept about a dozen Iranian drones a day and hit several air-defence sites. Losses are said to exceed Pentagon disclosures.",
      impact:
        "The undisclosed war at sea is larger than acknowledged.",
    },
    {
      id: 4,
      direction: 'escalating',
      importance: 'high',
      source: "Ali Abdollahi via Times of Israel and Iran International; Iran's Foreign Ministry and Mohammad Akraminia via Tasnim",
      event: "Tehran threatens Gulf energy infrastructure and blockade enforcers",
      summary:
        "Armed forces chief Ali Abdollahi said Iran would leave no infrastructure in the region if its energy facilities are attacked. The Foreign Ministry called the blockade aggression under UN Charter Article 2(4), claimed self-defence under Article 51 and said states assisting enforcement bear responsibility. Army spokesman Akraminia promised an immediate response hitting the aggressor's allies.",
      impact:
        "Gulf export infrastructure is named as a target.",
    },
    {
      id: 5,
      direction: 'escalating',
      importance: 'medium',
      source: "Hossein Mohebbi via Tasnim; Iranian Army via Tasnim; IRGC Navy via Gulf News",
      event: "IRGC claims another mined tanker and challenges US to bring journalists",
      summary:
        "The IRGC Navy, via Fars, said a tanker under US protection caught fire after hitting a mine; it named no ship. IRGC spokesman Mohebbi called the US claim that Hormuz is open entirely false and dared Washington to bring journalists to film burning ships. Army commander Hatami said the strait stays closed until Iran's conditions are met. The army said it downed a reconnaissance drone.",
      impact:
        "Claims multiply while independent confirmation stays thin.",
    },
    {
      id: 6,
      direction: 'mixed',
      importance: 'medium',
      source: "Donald Trump via Al Jazeera liveblog; Tim Hawkins via Gulf News; US Treasury via Iran International liveblog",
      event: "Trump touts blockade; CENTCOM dares Iran to try breaking it",
      summary:
        "Trump said the US is kicking the hell out of Iran with the best blockade in naval history, without using major force, and denied plans to replace Hegseth. CENTCOM's Hawkins said of Iran's vow to break the blockade: I like to see them try. The WSJ, citing Kpler, estimates Iran earned $1 billion from fuel exports during the blockade. Treasury moved against United Bank Limited's UAE branches.",
      impact:
        "Washington's confidence sits beside measurable leakage.",
    },
    {
      id: 7,
      direction: 'escalating',
      importance: 'medium',
      source: "Turki al-Malki and Murhaf Abu Qasra via Al Jazeera; Gulf News",
      event: "Syria's navy commander and three officers killed at a Saudi naval base",
      summary:
        "Four Syrian officers, including navy commander Mohammed al-Saud, died at a Saudi naval base. Saudi spokesman al-Malki and Syria's defence minister called it an accident during a joint exercise and formed a joint investigation. Syrian officials told Reuters and AP it was a Houthi strike. Damascus suspended Friday's National Liberation Day events.",
      impact:
        "Syria's training role in Saudi Arabia may already carry a cost.",
    },
    {
      id: 8,
      direction: 'escalating',
      importance: 'medium',
      source: "Saudi Civil Defence via Gulf News; Gulf News",
      event: "Houthi missile debris injures four in Riyadh as Saudi-Houthi exchanges continue",
      summary:
        "Saudi Civil Defence said debris from an intercepted Houthi missile hit an office building in Riyadh's Olaya district, injuring two Saudis and two Egyptian residents, and later lifted alerts in Najran and Jazan. The Houthi-run health ministry reported three killed in strikes near Sanaa and Hodeidah and claimed 124 Saudi strikes in 24 hours; neither claim was verified.",
      impact:
        "The second front reaches the Saudi capital again.",
    },
    {
      id: 9,
      direction: 'mixed',
      importance: 'low',
      source: "Antonio Guterres via Iran International liveblog; Esmaeil Baghaei via Tasnim",
      event: "UN counts 150 ship attacks; Tehran rejects Guterres' miscalculation framing",
      summary:
        "The UN said the IMO has confirmed at least 150 attacks on commercial ships in the region this year, mostly near Hormuz, with 26 seafarers killed; Guterres said seafarers face intolerable risks. After Guterres called the February attack a clear miscalculation, Baghaei said the war must be categorically condemned, never sanitized as a mere miscalculation.",
      impact:
        "The UN and Tehran agree on costs, not on blame.",
    },
    {
      id: 10,
      direction: 'mixed',
      importance: 'low',
      source: "Gulf News; CNBC via Iran International",
      event: "Iran's outside support comes under UN and media scrutiny",
      summary:
        "At the Security Council, the US and Yemen's government accused Iran of breaching the arms embargo by supplying the Houthis; Iran's envoy Gholamhossein Darzi rejected the charge. CNBC reports Nvidia chips trained the AI of TEE-01B, a Chinese-built satellite sold to the IRGC and reportedly used to watch US bases; Nvidia says the sales complied with export controls.",
      impact:
        "Reconstitution channels draw more attention.",
    },
    {
      id: 11,
      direction: 'mixed',
      importance: 'low',
      source: "Abbas Araghchi via Tasnim; Khawaja Asif and Nawaf Salam via Iran International liveblog; Times of Israel",
      event: "Tehran hosts the ECO summit as Lebanon faces Hezbollah unrest",
      summary:
        "Ahead of the 18th ECO summit in Tehran, Araghchi said neighbours are Iran's priority; Pakistan's prime minister is due Friday, and Defence Minister Asif said troops for Saudi Arabia will not harm ties with Iran. In Beirut, Hezbollah supporters blocked a highway for a second night; Prime Minister Salam said its weapons failed to protect Lebanon. Asharq reports Iran sent a crisis team.",
      impact:
        "Tehran courts neighbours as its Lebanese ally is squeezed.",
    },
    {
      id: 12,
      direction: 'mixed',
      importance: 'medium',
      source: "Shafaq News; hormuz.now",
      event: "Brent holds above $95 as Basrah rebounds and crossings stay near zero",
      summary:
        "Brent traded at $95.37 and WTI at $87.06 on Thursday morning; Basrah Heavy rebounded 4.45% to $57.23. hormuz.now counted 10 AIS-visible tanker crossings in seven days, 1.4 a day against 47.6, and no LNG carrier. KNOC data show South Korea's Iraqi crude imports down 46.5% in January-October as refiners diversify.",
      impact:
        "Asian buyers are rerouting supply away from the strait.",
    },
  ],
  casualties: {
    us: {
      cumulative: "KIA: 23 · WIA: 865 (Pentagon DCAS: Epic Fury 15 / 417 + overseas operations 8 / 448; a CBS-reported 11 enemy fire + 12 nonhostile split and Hegseth's 18 Epic Fury dead are held apart)",
      delta: "+0 KIA, +0 WIA",
      status:
        "No change. No Pentagon casualty update was located; the sixty-fourth cycle with no disclosure statement. The New York Times reports US losses larger than acknowledged, without casualty figures.",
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
        "No new official war toll. No casualty figure accompanies the reported US strikes on air-defence sites; Mousavi's nearly 7,200 and Darzi's 5,000-plus stay held apart.",
    },
    other: {
      cumulative: "KIA: 3,719+ · WIA: 11,222+ (Yemen, Iraq, Gulf states, maritime)",
      delta: "+0 KIA, +4 WIA adopted",
      status:
        "Four wounded adopted from Houthi missile debris in Riyadh. The four Syrian officers killed at a Saudi naval base are held apart pending the joint investigation into whether a Houthi strike caused their deaths.",
    },
  },
  exec:
    "Israel's coalition clock lurched forward again as the Hormuz fighting reached its highest pitch since summer. A day after Naftali Bennett ruled out a Joint List-backed government, all six other B'Yachad MKs and Yesh Atid's five broke with him to negotiate directly with Gadi Eisenkot, leaving Bennett a lone MK. Eisenkot's bloc holds 47 seats; the Times of Israel reports a Yashar-United Torah Judaism draft-exemption framework that still needs rabbinic approval, and Channel 12 says the bloc is targeting a Monday swearing-in, a day after the 6 December mandate date, with a 14-day extension available. Ra'am's eight and UTJ's seven would make 62. At sea, the New York Times, relayed by the Times of Israel, reports Iran has struck at least 15 merchant ships since mid-November and downed eight US drones in a month, while US forces hit Iranian air-defence sites; armed forces chief Ali Abdollahi threatened regional energy infrastructure if Iran's is attacked. The IRGC claimed another mined tanker, unnamed, and its spokesman invited journalists to film burning ships; CENTCOM's Tim Hawkins answered Tehran's vow to break the blockade with \"I like to see them try.\" President Donald Trump said the US is \"kicking the hell out of Iran\" without using major force. In Saudi Arabia, four Syrian officers including the navy commander died at a naval base: Riyadh and Damascus call it an exercise accident, while Syrian officials told Reuters and AP it was a Houthi strike. Debris from an intercepted Houthi missile injured four in Riyadh. The UN says at least 150 ships have been attacked this year. Brent held near $95.37; hormuz.now counts 1.4 tanker crossings a day. Direction stays escalating; the probability holds at 4.",
  implications: [
    {
      title: "Bennett's isolation restarts the coalition clock and shortens the caretaker window",
      body:
        "Under the multi-clock framework, the political-will clock in Jerusalem reversed again within 24 hours. Bennett's veto, which on Day 279 made cohesion the variable, was answered by cohesion: all six of his B'Yachad colleagues and Yesh Atid's five broke with him, Yair Lapid calling the \"shared mission\" a swift Eisenkot government, and Bennett is left a lone MK saying \"I'm staying.\" Arithmetic is back in play. Eisenkot's four-party bloc holds 47; Ra'am's eight and UTJ's seven would make 62 without the Joint List. The coalition-clock prior moves from stalled back to advancing, not to closed. The Yashar-UTJ framework rests on unsourced Channel 12 reporting; UTJ's Yitzhak Goldknopf says an answer is \"not today\", Degel HaTorah's Rabbi Yechiel Nadel reportedly withdrew, and a Shas official says the deal \"will not withstand High Court scrutiny\". Rabbinic sign-off is the gate, and the Monday target is a report, not a schedule. The caretaker-risk prior weakens slightly: a swearing-in on 7 December, or within an extension to about 20 December, shortens the window in which Benjamin Netanyahu commands the security cabinet alone. Analysts quoted by Al Jazeera see him \"on the ropes\", though King's College London's Ahron Bregman warns \"it's never really over until it is over\". A cornered caretaker is the case the security-establishment-restraint prior exists for; it holds, and retires only on a security-cabinet Iran vote.",
    },
    {
      title: "Hormuz is at its hottest since summer, and both sides' claims outrun verification",
      body:
        "The energy-infrastructure clock worsened and the interceptor clock re-entered the picture. The New York Times account, from unnamed US officials, describes at least 15 merchant ships struck since mid-November, eight US drones downed in a month, about a dozen Iranian drones intercepted a day, and US strikes on several Iranian air-defence sites in ten days, with losses larger than the Pentagon admits and munitions stretched. That is the interceptor-asymmetry and undisclosed-war priors in one report; the Pentagon and White House say the situation is under control. Tehran widened its threat track: Abdollahi's warning that Iran \"will not leave any infrastructure in the region\" if its energy is hit, a Foreign Ministry statement holding blockade enforcers responsible, and Army commander Amir Hatami's line that the strait stays closed until Iran's conditions are met. The IRGC's latest mine claim is again unnamed; spokesman Hossein Mohebbi's challenge to bring journalists to film burning ships is a contest over the verification gap itself, so the claim-inflation and AIS-floor priors hold. Washington's register is confident. Trump's \"kicking the hell out of Iran\" and Hawkins' \"I like to see them try\" fit the economic-coercion-substitutes prior, but the Wall Street Journal's Kpler-based estimate of $1 billion in Iranian fuel exports during the blockade shows leakage. If the Syrian officers died in a Houthi strike, the second-chokepoint prior extends to Damascus. The negotiation-capacity clock is unchanged; the probability holds at 4.",
    },
    {
      title: "Taiwan: Asian buyers are already routing around Hormuz",
      body:
        "No fresh Taiwan-specific development today; prior assessments hold. Brent stood at $95.37 on Thursday morning per Shafaq News' table, WTI at $87.06, and Basrah Heavy rebounded 4.45% to $57.23 after Wednesday's 6.7% fall: the Gulf-grade discount is volatile, not closing. hormuz.now counts 10 AIS-visible tanker crossings in seven days, 1.4 a day against 47.6, 62 in 30 days, and no LNG or LPG carrier in seven days, with Ras Laffan calls at 27% of normal to 27 November. The nearest Asian comparator is South Korea: KNOC data show its Iraqi crude imports down 46.5% in January-October as refiners buy from the Americas, Africa and Gulf grades that avoid the strait. CPC cannot do the same for Qatari LNG, which has no bypass. Abdollahi's threat is the specific tail risk for Taiwan's gas cover because it targets the Gulf export side, not only the strait. The oil-priced-as-surplus versus gas-shut prior holds. Markers: Eisenkot's 6 December deadline, a QatarEnergy force majeure update, LNG crossings above zero, the 11 December US funding date and Taiwan's unpassed supplementary budget.",
    },
  ],
  casualtyNotes: {
    us:
      "No change. No US casualty reported this cycle; the 11/12 split and Hegseth's 18 Epic Fury dead stay held apart from the 15/8 series. The New York Times' eight drones downed in a month are equipment losses, not casualties.",
    israel:
      "No addition on the war series. No Iran-front or Lebanon-front Israeli casualty was located this cycle.",
    iran:
      "No new official war toll. Mousavi's nearly 7,200 dead (623 children), a Red Crescent child count of 428 and Darzi's 5,000-plus claim are held apart. HRANA's execution series (at least 2,003 to 8 October) carries unmerged; no newer HRANA figure was located.",
    other:
      "Four wounded adopted: two Saudi nationals and two Egyptian residents hurt by Houthi missile debris in Riyadh. The four Syrian officers killed at a Saudi naval base are held apart pending the Saudi-Syrian investigation. Houthi health-ministry claims of three dead in Saudi strikes, AFP's 60 Yemeni soldiers at al-Thuwaylah and the UN's 26 seafarers killed this year are held apart.",
  },
};

export default data;
