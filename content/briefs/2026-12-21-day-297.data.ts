import type { BriefData } from '@/lib/brief-data';

const data: BriefData = {
  escalation: {
    direction: 'escalating',
    risk7d: 'critical',
    spillover: 'critical',
    rationale: {
      direction:
        "Escalating. The IRGC now promises a planned, multi-pronged operation to break the US blockade 'soon', ships are set ablaze in Hormuz and off Sohar, and Houthi strikes reach Jeddah and Jazan, with no channel for talks located.",
      risk7d:
        "Critical. Four Iranian voices now threaten US ships and host states while CENTCOM keeps turning ships back; Eisenkot meets Trump on 22 December as Trump weighs new-year operations and Netanyahu demands a strike.",
      spillover:
        "Critical. Drones hit tankers in Iraqi waters again, a projectile kills a worker at Jazan port, a Houthi drone hits a Jeddah gas company, and a shooting turns Hezbollah's Beirut rally deadly as UNIFIL's mandate ends.",
    },
  },
  events: [
    {
      id: 1,
      direction: 'escalating',
      importance: 'high',
      source: "Hossein Mohebbi and Mostafa Izadi via Gulf News live and Al Jazeera liveblog",
      event: "IRGC promises 'multi-pronged' operation to break blockade",
      summary:
        "IRGC spokesman Hossein Mohebbi told Fars the Guards will soon challenge the US blockade through a planned, multi-pronged operation, warned of a \"crushing response\" to any attack and said states hosting US bases used against Iran face retaliation. Deputy commander Mostafa Izadi said Iran will act \"at the appropriate time\", with the wartime commander's authorisation. No attack on a US ship was reported.",
      impact:
        "Threat institutionalised; no date or action.",
    },
    {
      id: 2,
      direction: 'mixed',
      importance: 'high',
      source: "CENTCOM via Gulf News; Al Jazeera",
      event: "CENTCOM: 174 ships redirected, seven disabled",
      summary:
        "US Central Command says its \"ironclad blockade\" has redirected 174 commercial vessels, disabled seven that tried to violate it and allowed 122 to pass on humanitarian grounds. Gulf News reports the destroyer USS Carl M. Levin operating in the Arabian Sea. No US statement on Iran's threats or on the drone boats Iran says it captured was located.",
      impact:
        "Blockade operating; US silent on threats.",
    },
    {
      id: 3,
      direction: 'escalating',
      importance: 'high',
      source: "UKMTO via Al Jazeera, TASS, Gulf News live and Iran International liveblog",
      event: "Tanker and bulk carrier set ablaze in Hormuz; tanker hit off Sohar",
      summary:
        "UKMTO says a tanker hit on the bow and a bulk carrier hit on the starboard quarter caught fire after unknown projectiles struck them in the Strait of Hormuz on 20 December; the tanker fire was put out and no casualties were reported. On 21 December a tanker was hit about 8 nautical miles north of Sohar, Oman; the crew are safe.",
      impact:
        "Attacks reach Omani coastal waters.",
    },
    {
      id: 4,
      direction: 'escalating',
      importance: 'medium',
      source: "IRGC Navy via Tasnim; Iran International; analysts via Gulf News",
      event: "IRGC claims four tankers hit for breaking its rules",
      summary:
        "The IRGC Navy says two more tankers caught fire during ship-to-ship transfers in the eastern strait, four since 19 December, warning that \"no flag is a shield\" and no escort licenses passage. It also claims two tankers hit mines. No vessel was named. AFP found no confirmed mine strike in about 200 attacks; BIMCO says drones and missiles do the damage.",
      impact:
        "Mine narrative openly disputed.",
    },
    {
      id: 5,
      direction: 'escalating',
      importance: 'medium',
      source: "Iraqi authorities and Sarbananda Sonowal via Gulf News live; UKMTO via Gulf News live",
      event: "Drone targets tanker off Iraq; projectile hits RUHA GAS",
      summary:
        "Iraqi authorities say a drone of unknown origin targeted the Marshall Islands-flagged tanker SHT2 near Khor al-Zubair without casualties, debris falling on the nearby OPHELIA1. UKMTO reported a tanker hit 22.5 nautical miles south of Al Faw. India's Sarbananda Sonowal says RUHA GAS was hit at Ras Isa on 19 December; all Indian crew are safe.",
      impact:
        "Iraqi waters stay a live front.",
    },
    {
      id: 6,
      direction: 'escalating',
      importance: 'high',
      source: "Turki al-Malki and Saudi Energy Ministry via Gulf News live; Al Jazeera liveblog; Houthi media via Gulf News live",
      event: "Houthi strikes hit Jeddah and Jazan; Saudi air campaign widens",
      summary:
        "The coalition says a Houthi drone hit the Khazeen gas company in Jeddah, without injuries, and promised a \"firm response\". An attack on Jazan port's sea pier killed a Filipino worker and injured two; the Energy Ministry says operations continue. Houthi media report 146 Saudi airstrikes in 24 hours, nine killed, and 10 killed in Sanaa earlier.",
      impact:
        "Saudi energy sites under repeated fire.",
    },
    {
      id: 7,
      direction: 'escalating',
      importance: 'medium',
      source: "Ali Abdollahi via Tasnim; Mohammad Akraminia via Al Jazeera and Gulf News live",
      event: "Iran claims munitions replenished, reach beyond the region",
      summary:
        "Armed Forces Chief of Staff Ali Abdollahi said \"we have replenished everything we fired\" and that Iran keeps substantial wartime production. Army spokesman Mohammad Akraminia said Iran can target US interests beyond West Asia and called the conflict a \"civilisational war\". Mohebbi claims more than 90 US drones downed or captured since February.",
      impact:
        "Reconstitution claim, unverified.",
    },
    {
      id: 8,
      direction: 'mixed',
      importance: 'high',
      source: "Iran International; Benjamin Netanyahu via Iran International liveblog; Gadi Eisenkot and Marco Rubio via Times of Israel",
      event: "Eisenkot to meet Trump; Netanyahu says strike was cancelled",
      summary:
        "Eisenkot meets Trump at Mar-a-Lago on 22 December in what he calls a short, focused same-day trip. Iran International reports he prioritises removing Iran's enriched uranium over regime change. Netanyahu says Eisenkot and Liberman cancelled a major Iran strike he ordered 12 days earlier and urges an attack to topple the regime.",
      impact:
        "Israeli brake meets Trump's decision.",
    },
    {
      id: 9,
      direction: 'mixed',
      importance: 'medium',
      source: "Gadi Eisenkot, Yair Golan and Israel Police via Times of Israel and Gulf News live; Al Jazeera",
      event: "Right-wing protest violence in Tel Aviv; Senate stalls defence bill",
      summary:
        "Police say 43 officers were hurt, 13 hospitalised, and 45 people detained as Netanyahu supporters blocked the Ayalon highway; Eisenkot said \"we won't let it happen\" and Golan accused Netanyahu of incitement. In Washington, the Senate failed to advance the $1.15 trillion defence bill as most Democrats sought Iran restrictions.",
      impact:
        "Both governments under domestic strain.",
    },
    {
      id: 10,
      direction: 'escalating',
      importance: 'medium',
      source: "Ali Zeinivand and Masoud Pezeshkian via Iran International; Tasnim; Gulf News live",
      event: "Iran orders third shutdown; sanctioned oil minister confirmed",
      summary:
        "Iran closed government offices for 22 December, its third nationwide shutdown this month; Interior Ministry spokesman Ali Zeinivand gave a 130 million cubic metre daily gas shortfall. Parliament confirmed Hamid Bovard as oil minister with 246 votes; Pezeshkian says Iran is pursuing alternative export routes. A car blast near Tehran killed two in what Tasnim calls an assassination.",
      impact:
        "Energy cliff deepens.",
    },
    {
      id: 11,
      direction: 'mixed',
      importance: 'medium',
      source: "Kazem Gharibabadi, Esmaeil Baqaei and Abbas Araghchi via Tasnim",
      event: "Tehran: no warships through Hormuz; UAE 'must answer'",
      summary:
        "Deputy Foreign Minister Kazem Gharibabadi told Indian media no warships or military equipment will pass Hormuz while the blockade lasts, but Iran has let some Indian ships through. Spokesman Esmaeil Baqaei said the UAE must be held accountable for joining the war. Araghchi said Iranians will never bow to pressure.",
      impact:
        "Access by permission; UAE named.",
    },
    {
      id: 12,
      direction: 'escalating',
      importance: 'medium',
      source: "Lebanese Red Cross and UNIFIL via Al Jazeera; Nawaf Salam and Naim Qassem via Gulf News live",
      event: "Shooting at Hezbollah rally kills one; Salam floats referendum",
      summary:
        "The Lebanese Red Cross says one person was killed and 23 injured in a shooting as tens of thousands left a Hezbollah rally in central Beirut; the army arrested a suspect. Prime Minister Nawaf Salam challenged Hezbollah to put his weapons restrictions to a referendum. Qassem says protests have \"no limits\". Macron visits UNIFIL before its mandate ends.",
      impact:
        "Lebanon's internal front turns deadly.",
    },
    {
      id: 13,
      direction: 'mixed',
      importance: 'medium',
      source: "hormuz.now; Trading Economics; Marco Rubio via Gulf News",
      event: "Rubio says 80% restored; AIS shows 3.0 tankers a day",
      summary:
        "hormuz.now logged 21 tanker crossings in seven days to 21 December, 3.0 a day against 47.6, with one LPG and no LNG carrier; Ras Laffan calls are 17% of normal. Rubio says traffic is \"80%\" restored. Kpler put oil flows near 58% for 10-16 December. Trading Economics shows Brent near $90.8, up about 6% on the week.",
      impact:
        "Official and measured flow diverge.",
    },
  ],
  casualties: {
    us: {
      cumulative: "KIA: 23 · WIA: 865 (Pentagon DCAS: Epic Fury 15 / 417 + overseas operations 8 / 448; a CBS-reported 11 enemy fire + 12 nonhostile split and the 18 Epic Fury dead cited by Hegseth and a Trump-posted chart are held apart)",
      delta: "+0 KIA, +0 WIA",
      status:
        "No change. No US casualties were reported; no Pentagon casualty update was located, the seventy-eighth cycle with no disclosure statement. Port Shuaiba's reported 6 killed and 43 wounded stay held apart.",
    },
    israel: {
      cumulative: "KIA: 58 (Iran-front 47 + Lebanon-front 11) · WIA: 8,679+",
      delta: "+0",
      status:
        "No addition. No Iran-front or Lebanon-front casualty was located. Police officers and civilians hurt in Tel Aviv protest clashes are outside the war series.",
    },
    iran: {
      cumulative: "MOH official ~3,559 · HRANA 3,636+ · Iran Foundation ~3,468 · WIA 27,400+",
      delta: "+0 official",
      status:
        "No new official war toll located and no HRANA update. Two killed in the Safadasht vehicle blast, which Tasnim calls an assassination, and four Pakistanis killed in Sistan-Baluchistan are held apart.",
    },
    other: {
      cumulative: "KIA: 3,720+ · WIA: 11,241+ (Yemen, Iraq, Gulf states, maritime)",
      delta: "+1 KIA, +2 WIA",
      status:
        "A Filipino worker killed and two injured in an attack on Jazan port's sea pier (Saudi Energy Ministry). Houthi-reported tolls from Saudi strikes and the Beirut rally shooting are held apart.",
    },
  },
  exec:
    "Iran's threats against the US blockade multiplied over the four days since the last brief and the shipping war kept widening, but still no Iranian attack on a US warship was reported. IRGC spokesman Hossein Mohebbi told Fars the Guards would \"soon\" challenge the blockade through a planned, multi-pronged operation, and deputy commander Mostafa Izadi said Iran would act \"at the appropriate time\"; Armed Forces Chief of Staff Ali Abdollahi claimed Iran has replenished almost all the munitions it fired. CENTCOM says it has redirected 174 ships, disabled seven and let 122 pass on humanitarian grounds. At sea, UKMTO reported a tanker and a bulk carrier set on fire by projectiles in Hormuz on Sunday and a tanker hit 8 nautical miles north of Sohar on Monday; the IRGC claims four tankers hit since Saturday for breaking its rules. Analysts cited by AFP and Gulf News say ships are being hit by drones and missiles, not mines. A drone targeted the tanker SHT2 off Iraq's Khor al-Zubair, and a projectile hit RUHA GAS at Ras Isa. The Saudi-Houthi front widened: the coalition says a Houthi drone hit a Jeddah gas company and an attack on a Jazan port pier killed a Filipino worker, while Houthi media report 146 Saudi airstrikes in a day. Marco Rubio says Hormuz traffic is \"80%\" restored; hormuz.now logs 3.0 tankers a day against 47.6 and no LNG. Prime Minister Gadi Eisenkot meets Trump at Mar-a-Lago on Tuesday, while Netanyahu says Eisenkot cancelled a strike he had ordered. A shooting at a Hezbollah rally in Beirut killed one person. Brent is near $90.8, up about 6% on the week. The probability holds at 3.",
  implications: [
    {
      title: "The blockade-break becomes a plan with a date still missing",
      body:
        "Under the multi-clock framework, the active-deadline clock has moved from a single commander's order to an institutional programme without yet producing a first shot. Since Day 293 the threat has passed from Mohsen Rezaei and the army's Ahmadreza Pourdastan to the IRGC's spokesman and deputy commander: Mohebbi promises a planned, multi-pronged operation \"soon\", Izadi says \"at the appropriate time\" and that any operation needs the wartime commander's authorisation. Under the claim-plus-counter rule, the record at sea is still Iranian enforcement against merchant ships, not contact with the US Navy. CENTCOM's figures (174 redirected, seven disabled, 122 humanitarian passages) show the blockade operating, and no US vessel was reported attacked. The mines-as-enforcement prior is now openly contested: AFP's review of about 200 attacks found no confirmed mine strike, and BIMCO, Orbital Risk and Kpler analysts say drones and missiles do the damage, which fits the claim-inflation prior and suggests the mine narrative is a deterrent aimed at routes the US protects. Two signals raise the cost of a miscalculation. Abdollahi's claim that Iran has replaced almost everything it fired, if even partly true, cuts against the interceptor-asymmetry and reconstitution priors in Iran's favour. And Baqaei and Mohebbi now name the UAE as a co-belligerent and threaten states hosting US bases, widening the deniable-host-strikes map. Gharibabadi's line that \"no warships\" may pass, while Indian ships get selective passage, extends the toll-institutionalization prior into access by permission. Seven-day risk stays critical.",
    },
    {
      title: "Mar-a-Lago meets an Israeli government under pressure from its own right",
      body:
        "The political-will clock now runs through Tuesday's Eisenkot-Trump meeting. Iran International reports Eisenkot prioritises removing Iran's enriched uranium over regime change, while Netanyahu, from opposition, says Eisenkot and Liberman cancelled a major strike he ordered 12 days earlier and urges an attack to topple the regime. The security-establishment-restraint prior holds, but the cost of holding it is rising: 43 police officers were hurt in Tel Aviv clashes with Netanyahu supporters, and Yair Golan accused Netanyahu of incitement. Israel's independence from the US framework now cuts the other way; the brake sits in Jerusalem, and Trump, weighing new-year operations, gets a partner less eager to push. Washington's own clock is mixed: Rubio says the US is \"no closer\" to a resolution, and the Senate on Sunday failed to advance the $1.15 trillion defence bill as most Democrats demanded Iran restrictions. Iran's energy cliff is steepening: a third nationwide shutdown, a 130 million cubic metre daily gas shortfall and a sanctioned oil minister drafting an emergency export plan. Pressure is working on Iran's economy without producing a negotiating channel; on the negotiation-capacity clock no mediator move was located. The edges keep moving: Houthi strikes reached Jeddah and Jazan, drones hit tankers in Iraqi waters again, and Lebanon's Hezbollah protests turned deadly as UNIFIL's mandate runs out on 31 December. The probability holds at 3.",
    },
    {
      title: "Taiwan: Rubio's 80% against an LNG count of zero",
      body:
        "No fresh Taiwan-specific development was located; prior assessments are unchanged, but the divergence between official and measured flow widened. Rubio says Hormuz traffic is \"80%\" restored and only Iranian oil is not leaving the Gulf. hormuz.now's 21 December update logs 21 tanker crossings in seven days, 3.0 a day against a pre-crisis 47.6, with one LPG and no LNG carrier in seven days and one LNG in 30; Ras Laffan calls hold at 17% of normal. Gulf News cites Kpler at about 58% of pre-war oil flows for 10-16 December, and Iran International cites Vortexa near 60%. The AIS-floor prior explains part of the gap, since dark transits are uncounted, but the figure that matters for Taiwan is gas, and no measure shows Qatari LNG moving at scale. Price has turned: Trading Economics puts Brent near $90.8, up about 6% on the week from a four-month low near $83, as attacks spread to Iraq and Jazan; the oil-priced-as-surplus prior is weakening while the gas-shut half holds. Insurance at up to 40 times pre-war, $6-10 million a voyage, keeps any reopening expensive. Markers: a QatarEnergy update before its force majeure lapses on 31 December, the first LNG crossing on AIS, any Iranian move against a US ship and Taiwan's supplementary budget.",
    },
  ],
  casualtyNotes: {
    us:
      "No change. No US casualties were reported in this cycle and no Pentagon casualty update was located. The Port Shuaiba figures, the 11/12 split and the 18 Epic Fury dead stay held apart. Iran's claim of more than 90 US drones downed or captured since February is unverified.",
    israel:
      "No addition. No Iran-front or Lebanon-front casualty was located. The 43 police officers hurt in Tel Aviv protest clashes and a photographer struck by a stone are domestic political violence, outside the war series.",
    iran:
      "No new official war toll and no HRANA update located. Two men killed when a vehicle exploded at Safadasht, west of Tehran, are held apart; Tasnim calls it an assassination and unconfirmed reports suggest Israeli involvement. Four Pakistani nationals killed in Sistan-Baluchistan, condemned by Pakistan, are held apart pending cause. HRANA's 4,555 named protest dead and the UN's at least 770 executions in 2026 stay held apart.",
    other:
      "One addition: a Filipino worker killed and two injured at Jazan port, per the Saudi Energy Ministry. Houthi claims of 10 killed and 33 wounded in Sanaa and nine killed in 146 Saudi airstrikes are unverified and stay with the Yemen theatre claims. The Beirut rally shooting (one killed, 23 injured, Lebanese Red Cross) is internal Lebanese violence and held apart.",
  },
};

export default data;
