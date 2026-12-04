import type { BriefData } from '@/lib/brief-data';

const data: BriefData = {
  escalation: {
    direction: 'escalating',
    risk7d: 'critical',
    spillover: 'critical',
    rationale: {
      direction:
        "Escalating. The IRGC declares that no Gulf oil will be exported while Iran's cannot be, claims three more mined tankers and keeps the strait closed on seven conditions, while CENTCOM destroys a mine-laying drone and a US F-16 is reported down.",
      risk7d:
        "Critical. Trump says renewed Israeli strikes would make sense once a new government forms, and Eisenkot may be sworn in within days, though the Mossad and IDF chiefs reportedly oppose striking without the US.",
      spillover:
        "Critical. UKMTO reports a tanker hit off Fujairah, Houthi missiles target Riyadh again, the IDF kills six gunmen in southern Syria and a grenade attack wounds Lebanese soldiers near a Hezbollah protest.",
    },
  },
  events: [
    {
      id: 1,
      direction: 'mixed',
      importance: 'high',
      source: "Times of Israel; Al Jazeera",
      event: "Eisenkot seeks extension and names an emergency-government fallback",
      summary:
        "With his mandate expiring Sunday, Eisenkot met President Herzog about an extension of up to 14 days and said he hopes to bring good news within days. If a broad coalition fails he would put a minority national emergency government to a Knesset vote. UTJ says nothing will be signed before Saturday night; some Yashar MKs call the draft plan a capitulation.",
      impact:
        "A government without UTJ's sign-off becomes a stated option.",
    },
    {
      id: 2,
      direction: 'mixed',
      importance: 'medium',
      source: "Benjamin Netanyahu and Yashar via Al Jazeera; Gulf News",
      event: "Netanyahu offers an October 7 inquiry and judicial freeze; Yashar refuses",
      summary:
        "Caretaker Prime Minister Netanyahu offered a state inquiry into October 7 under an agreed judge, a freeze of his judicial overhaul and a High Court-proof conscription law in return for a unity government, saying everything remains on the table. Yashar accused him of hysterical pressure on its MKs and said his conduct shows why Israel must replace him.",
      impact:
        "Netanyahu's last bid to stay in the game fails.",
    },
    {
      id: 3,
      direction: 'de-escalating',
      importance: 'high',
      source: "Channel 12 via Times of Israel",
      event: "Eisenkot briefed on Iran by security chiefs; Mossad chief said to oppose a solo strike",
      summary:
        "Channel 12 reports Eisenkot met Mossad chief Roman Gofman, IDF chief Eyal Zamir, Military Intelligence chief Shlomi Binder and Defence Minister Katz at the Kirya, in a meeting apparently focused on Iran and approved by Netanyahu. A separate Channel 12 report says Gofman now opposes an Israeli strike on Iran without US participation, aligning with Zamir.",
      impact:
        "The security establishment's restraint now reportedly includes the Mossad.",
    },
    {
      id: 4,
      direction: 'escalating',
      importance: 'high',
      source: "Donald Trump via Gulf News liveblog",
      event: "Trump says renewed Israeli strikes on Iran would make sense",
      summary:
        "Trump said renewed Israeli strikes on Iran would certainly make sense, though the decision rests with Israel's incoming government. He also defended the blockade as enforced without major force and said he was satisfied with Defence Secretary Hegseth. He spoke by phone with Qatar's Emir Tamim about reducing regional tensions and maritime navigation.",
      impact:
        "Washington defers the strike decision to the next Israeli government.",
    },
    {
      id: 5,
      direction: 'escalating',
      importance: 'high',
      source: "IRGC Navy via Tasnim; UKMTO via Gulf News; Iran International liveblog",
      event: "IRGC claims three tankers mined; UKMTO reports a tanker hit off Fujairah",
      summary:
        "The IRGC Navy said three tankers hit mines and caught fire from Thursday night, two north of Khasab and one off Musandam, and two others turned back; it named no ship and the claim is unverified. UKMTO reported a tanker hit by an unidentified projectile 9nm east of Fujairah, causing an engine-room fire and injuring several crew.",
      impact:
        "One independently listed strike against a claimed three.",
    },
    {
      id: 6,
      direction: 'escalating',
      importance: 'high',
      source: "IRGC Navy via Iran International liveblog; Mohsen Rezaei and Hossein Mohebbi via Tasnim",
      event: "IRGC vows no Gulf oil will move while Iran's cannot",
      summary:
        "The IRGC Navy said it struck a tanker attempting a ship-to-ship transfer east of Hormuz and will halt regional oil exports until the blockade is lifted: if Iran's oil is not exported, no country's oil will be. SNSC secretary Rezaei said the strait stays closed until seven conditions are met, with no exceptions. Mohebbi said the isolation effort has failed.",
      impact:
        "Gulf exports outside the strait are declared targets.",
    },
    {
      id: 7,
      direction: 'escalating',
      importance: 'medium',
      source: "CENTCOM via Gulf News; Wall Street Journal via Iran International",
      event: "CENTCOM destroys a mine-laying sea drone; F-16 reported down near Hormuz",
      summary:
        "CENTCOM said it destroyed an Iranian sea drone trying to lay mines on 3 December, the second this week, that lanes remain free of mines and that more than 4,000 vessels have transited under US protection; it has turned back 163 ships under the blockade. The WSJ reports a US F-16 went down near Hormuz on Friday; the pilot was rescued.",
      impact:
        "US losses at sea continue without official disclosure.",
    },
    {
      id: 8,
      direction: 'escalating',
      importance: 'medium',
      source: "Reuters via Iran International; New York Times via Tasnim",
      event: "Reuters maps Iran's smugglers'-boat tactics; drone losses tallied",
      summary:
        "Reuters counts 21 attacks on ships in 50 days since 11 October, mostly near Khasab, by Iranian boats hiding among smugglers' speedboats and firing RPGs or attaching charges at night, targeting the US-directed Omani channel. Tasnim, citing the New York Times, says the US has lost 69 drones this year worth over $1 billion.",
      impact:
        "The attack pattern is documented even when claims are not.",
    },
    {
      id: 9,
      direction: 'mixed',
      importance: 'low',
      source: "UN Security Council members via Iran International",
      event: "Britain, Denmark, Bahrain and US condemn Iran at the Security Council",
      summary:
        "Britain's Sarah MacIntosh said civilian shipping must never be used as leverage; Denmark said October and November saw the most attacks this year and called for accountability; Bahrain and the US also condemned Iran. Guterres cited 150 attacks, 26 seafarers dead and about 6,000 trapped in the Gulf. Iran's Darzi blamed Washington.",
      impact:
        "The diplomatic record hardens against Tehran.",
    },
    {
      id: 10,
      direction: 'escalating',
      importance: 'medium',
      source: "IDF and Israel Katz via Times of Israel",
      event: "IDF kills six gunmen 'possibly sent by Iran' in southern Syria",
      summary:
        "The IDF said six heavily armed gunmen entered its security zone near Abdin and were killed by helicopters, artillery and tanks; a helicopter took minor damage and no soldier was hurt. It said they were possibly sent by Iran but is also examining jihadist links. Syria's SANA said Daraa authorities were investigating. Katz said Israel will not withdraw.",
      impact:
        "An Iran attribution without identification.",
    },
    {
      id: 11,
      direction: 'escalating',
      importance: 'medium',
      source: "Saudi-led coalition and UAE Foreign Ministry via Gulf News; Iran International liveblog",
      event: "Houthi missiles target Riyadh again; Houthis claim Syrian deaths",
      summary:
        "Saudi air defences intercepted Houthi missiles aimed at the Riyadh region on consecutive nights; the UAE condemned the attack as a violation of Saudi sovereignty and offered condolences to Syria. A Houthi adviser claimed the four Syrian officers died in a strike, against the Saudi-Syrian accident account. Houthi spokesman Saree claimed 52 Saudi strikes in 24 hours.",
      impact:
        "The Saudi-Houthi front stays hot.",
    },
    {
      id: 12,
      direction: 'mixed',
      importance: 'medium',
      source: "Iran International; Masoud Pezeshkian via Al Jazeera liveblog; Gulf News",
      event: "Thinly attended ECO summit; Sharif renews Islamabad offer",
      summary:
        "Only Tajikistan's Rahmon and Pakistan's Sharif came in person among the nine other members; Turkey sent its vice-president. Pezeshkian told the summit Iran wants a peaceful end to the war while asserting self-defence. Sharif met Pezeshkian and renewed his offer to host US-Iran talks. Azerbaijan summoned Iran's charge d'affaires over an MP's remarks.",
      impact:
        "Tehran's regional outreach yields presence, not leverage.",
    },
    {
      id: 13,
      direction: 'mixed',
      importance: 'low',
      source: "Lebanese army and Joseph Aoun via Al Jazeera; Reuters via Times of Israel",
      event: "Grenade attack wounds Lebanese soldiers as Berri distances himself from Hezbollah",
      summary:
        "Three soldiers were wounded by a grenade and gunfire near a Hezbollah protest on the Beirut airport road; the army called it extremely serious. Hezbollah's Wafiq Safa threatened to cut off any hand that harms its men. Reuters reports Speaker Berri stayed in cabinet as the explosives case was referred, under US and Saudi pressure.",
      impact:
        "Hezbollah's domestic isolation deepens.",
    },
    {
      id: 14,
      direction: 'mixed',
      importance: 'medium',
      source: "Shafaq News; hormuz.now",
      event: "Brent falls to $92 as crossings stay near zero",
      summary:
        "Brent fell 2.5% on Thursday and another 0.9% to $92.10 on Friday morning, WTI to $83.58, on rising US supplies. hormuz.now counted nine AIS-visible tanker crossings in seven days, 1.3 a day against 47.6, 60 in 30 days and no LNG or LPG carrier; PortWatch tanker tonnage is 0.6% of normal.",
      impact:
        "Crude eases while gas flows stay shut.",
    },
  ],
  casualties: {
    us: {
      cumulative: "KIA: 23 · WIA: 865 (Pentagon DCAS: Epic Fury 15 / 417 + overseas operations 8 / 448; a CBS-reported 11 enemy fire + 12 nonhostile split and Hegseth's 18 Epic Fury dead are held apart)",
      delta: "+0 KIA, +0 WIA",
      status:
        "No change. The pilot of the F-16 reported down near Hormuz was rescued. No Pentagon casualty update was located; the sixty-fifth cycle with no disclosure statement.",
    },
    israel: {
      cumulative: "KIA: 58 (Iran-front 47 + Lebanon-front 11) · WIA: 8,679+",
      delta: "+0",
      status:
        "No addition. The IDF reports no soldiers hurt in the southern Syria clash; no Iran-front or Lebanon-front casualty was located.",
    },
    iran: {
      cumulative: "MOH official ~3,559 · HRANA 3,636+ · Iran Foundation ~3,468 · WIA 27,400+",
      delta: "+0 official",
      status:
        "No new official war toll. No casualty figure accompanies the destroyed sea drone or the IRGC's mine claims; Mousavi's nearly 7,200 and Darzi's 5,000-plus stay held apart.",
    },
    other: {
      cumulative: "KIA: 3,719+ · WIA: 11,222+ (Yemen, Iraq, Gulf states, maritime)",
      delta: "+0 KIA, +0 WIA",
      status:
        "No adoption. UKMTO's injured tanker crew carry no number; the three Lebanese soldiers, the six gunmen in Syria and the four Syrian officers are held apart.",
    },
  },
  exec:
    "Israel's coalition clock and the Hormuz fight moved together on Friday, and the strike question returned to Jerusalem. Gadi Eisenkot, whose mandate expires Sunday, met President Isaac Herzog about a 14-day extension, said he hopes to bring \"good news\" within days and would fall back on a minority \"national emergency government\" if a broad coalition fails. Channel 12, relayed by the Times of Israel, says he was briefed at the Kirya by the Mossad and IDF chiefs, Military Intelligence and Defence Minister Israel Katz in a meeting apparently focused on Iran, and that Mossad chief Roman Gofman now opposes an Israeli strike without the US. Benjamin Netanyahu offered to freeze the judicial overhaul and accept an October 7 inquiry; Yashar rejected the offer. President Donald Trump said renewed Israeli strikes \"would certainly make sense\" but the decision rests with the incoming government. At sea, the IRGC Navy claimed three tankers hit mines north of Khasab and off Musandam and two turned back, naming none; UKMTO reported a tanker hit by a projectile east of Fujairah with crew injured. The IRGC said \"if Iran's oil is not exported, no country's oil will be exported,\" and Supreme National Security Council secretary Mohsen Rezaei said the strait stays closed until seven conditions are met. CENTCOM said it destroyed a mine-laying sea drone and has turned back 163 vessels. The Wall Street Journal reports a US F-16 went down near Hormuz, its pilot rescued. Iran hosted the ECO summit, where Pakistan's Shehbaz Sharif renewed an offer to host US-Iran talks; only two of nine member leaders attended. Brent slipped to $92.10; hormuz.now counts 1.3 tanker crossings a day. Direction stays escalating; the probability holds at 4.",
  implications: [
    {
      title: "A caretaker pushing for strikes meets a security establishment that will not go alone",
      body:
        "Under the multi-clock framework, the active-deadline clock and the caretaker-risk prior now point at the same 72 hours. Eisenkot's mandate expires Sunday; he met Herzog about an extension of up to 14 days, and Hebrew media report he wants to swear in a government as early as Monday. His fallback, a minority \"national emergency government\" taken to a Knesset vote, signals he no longer needs United Torah Judaism's rabbis to say yes, though UTJ's Yaakov Asher says nothing will be signed before Saturday night and some Yashar MKs call the draft plan a \"capitulation\". The more consequential report is the Kirya briefing. Channel 12 says Gofman, IDF chief Eyal Zamir, Military Intelligence chief Shlomi Binder and Katz briefed Eisenkot, apparently on Iran, with Netanyahu's approval, and that Gofman now opposes an Israeli strike without US participation, joining Zamir. That is the security-establishment-restraint prior sourced for the first time to the Mossad chief, though through unnamed television reporting. It cuts against Netanyahu, who has pushed for a renewed offensive. Trump's remark that renewed strikes \"would certainly make sense\", with the decision left to the incoming government, keeps the door open but hands it to Eisenkot, who argues the Iranian threat does not require immediate action. Netanyahu's late offer, an October 7 inquiry and a judicial freeze, was rejected within hours. Net: the caretaker window narrows, the post-formation strike question sharpens, and the coalition clock keeps advancing. The prior holds; it retires only on a security-cabinet Iran vote.",
    },
    {
      title: "Tehran's oil-for-oil threat turns the mine claims into declared policy",
      body:
        "The energy-infrastructure clock worsened again. The IRGC Navy's statement that it will halt regional oil exports until the US lifts its blockade, and that \"if Iran's oil is not exported, no country's oil will be exported\", turns Ali Abdollahi's Day 280 threat into declared policy; Rezaei's \"no exceptions, no discounts\" on seven conditions is the toll-institutionalization prior in its hardest form. The claims still outrun the evidence. The IRGC names none of its three mined tankers; the only independently listed incident is UKMTO's projectile strike east of Fujairah, which may or may not be the ship-to-ship transfer the IRGC says it punished. Reuters' tally shows the pattern without the claims: 21 attacks in 50 days since 11 October, mostly near Khasab, by boats hiding among smugglers' craft and aimed at ships using the US-directed Omani channel. CENTCOM's counter-narrative is equally total: lanes \"free of naval mines\", 4,000-plus escorted transits, 163 blockade turn-backs and a second mine-laying sea drone destroyed this week. hormuz.now's AIS floor, 1.3 tanker crossings a day against 47.6, sits closer to Tehran's story than Washington's, though dark transits mean it undercounts. Tasnim's relay of the New York Times drone tally, 69 lost this year, and the WSJ-reported F-16 loss feed the interceptor-asymmetry and undisclosed-war priors; IRGC commander Mohammad Reza Naghdi's claim of longer-range missile production is unverified. At the Security Council, Britain, Denmark, Bahrain and the US condemned Iran; Gholamhossein Darzi blamed Washington. The negotiation-capacity clock barely moved: Sharif's renewed Islamabad offer has no taker. The probability holds at 4.",
    },
    {
      title: "Taiwan: crude eases while the gas route stays shut",
      body:
        "No fresh Taiwan-specific development today; prior assessments hold. Brent fell 2.5% on Thursday and a further 0.9% to $92.10 on Friday morning, with WTI at $83.58, on rising US supplies, per Shafaq News' Reuters-based report. That is the oil-priced-as-surplus versus gas-shut prior in a single day: crude eased while the IRGC threatened every Gulf exporter. hormuz.now counts nine AIS-visible tanker crossings in seven days, 1.3 a day, 60 in 30 days, and no LNG or LPG carrier in seven days; IMF PortWatch tanker tonnage to 29 November is 0.6% of normal, and Ras Laffan port calls are at 27%. The IRGC's \"no country's oil\" line is the specific tail risk for CPC because it targets exports that already avoid the strait, including ship-to-ship transfers east of Hormuz and the Fujairah approaches where UKMTO placed Friday's strike. Qatari LNG has no bypass, so the AIS zero matters more to Taiwan's power sector than Brent at $92. Markers: Eisenkot's Sunday mandate date and any Monday swearing-in, a QatarEnergy force majeure update, the first LNG crossing in a week, the 11 December US funding date and Taiwan's unpassed supplementary budget.",
    },
  ],
  casualtyNotes: {
    us:
      "No change. The WSJ-reported F-16 pilot was rescued by an unmanned US boat; the cause of the loss is under investigation. The 11/12 split and Hegseth's 18 Epic Fury dead stay held apart from the 15/8 series. Tasnim's 69 drones lost are equipment, not casualties.",
    israel:
      "No addition. The IDF reports no soldiers hurt when six gunmen entered the southern Syria security zone; an Air Force helicopter took minor damage from light-arms fire.",
    iran:
      "No new official war toll. Mousavi's nearly 7,200 dead, the Red Crescent's 428 children and Darzi's 5,000-plus are held apart. Iran's Supreme Court has sent the death sentences of four Najafabad protesters for enforcement; Iran International counts at least 35 January-protest executions. HRANA's series (at least 2,003 executions to 8 October) carries unmerged.",
    other:
      "No adoption. UKMTO reports several crew injured off Fujairah without a number; three Lebanese soldiers wounded in Beirut and six unidentified gunmen killed in southern Syria are outside the war series. The four Syrian officers stay held apart pending the Saudi-Syrian investigation.",
  },
};

export default data;
