import type { BriefData } from '@/lib/brief-data';

const data: BriefData = {
  escalation: {
    direction: 'escalating',
    risk7d: 'critical',
    spillover: 'critical',
    rationale: {
      direction:
        "Escalating. The US strikes Cuba and Trump names Pickaxe Mountain as a possible next target, Tehran rebuffs direct talks as coercion, and two tankers are hit off Oman in one day while Iran claims three more mined.",
      risk7d:
        "Critical. Trump says Iran is in 'its final period' with no deadline, Mokhber urges a timely 'deterrent response', Hezbollah has yet to answer its commander's killing and the JMIC keeps the strait at a severe threat level.",
      spillover:
        "Critical. Washington now acts in a second theatre, Lebanon's toll since March reaches 4,397, Kataib Hezbollah threatens Iraq's prime minister and the Saudi-Houthi exchange continues; Russia, China and Europe condemn the Cuba strike.",
    },
  },
  events: [
    {
      id: 1,
      direction: 'escalating',
      importance: 'high',
      source: "Donald Trump and Pete Hegseth via Al Jazeera; Cuba's government via Al Jazeera",
      event: "US strikes Cuba; Havana cuts ties",
      summary:
        "US F-35s struck four warehouse units in Havana that US officials said housed Cuban underwater and aerial drones; Trump called it a \"precision strike\" on a military facility and naval shipyard. Hegseth said Cuba had been \"covertly procuring\" attack drones, without evidence. Cuba cut diplomatic ties, reported one person injured and requested emergency UN sessions.",
      impact:
        "US opens a second theatre.",
    },
    {
      id: 2,
      direction: 'escalating',
      importance: 'high',
      source: "Donald Trump via Al Jazeera, Gulf News live and Iran International",
      event: "Trump eyes Pickaxe Mountain; Iran in 'final period'",
      summary:
        "Speaking about Cuba, Trump said of Iran's fortified Pickaxe Mountain site near Natanz, \"We have another site that we're looking at doing,\" while calling activity there \"very small\". He claimed \"total control\" of Hormuz, said Iran is in \"its final period\" and US forces are \"just hanging around\", and set no deadline. Tehran says the site makes centrifuges.",
      impact:
        "Named target; no clock set.",
    },
    {
      id: 3,
      direction: 'escalating',
      importance: 'high',
      source: "Esmaeil Baqaei via Gulf News; Iranian source via Tasnim; Times of Israel",
      event: "Iran: US sent a 'message', not a letter",
      summary:
        "Baqaei said Iran received a US \"message\", not a formal letter, about three weeks ago and called its leak \"cognitive and psychological warfare\". An Iranian source told Tasnim the leak may lay groundwork for military action and restated Tehran's conditions: sanctions relief, the blockade lifted and an end to the war on all fronts.",
      impact:
        "Direct-talks offer rebuffed.",
    },
    {
      id: 4,
      direction: 'escalating',
      importance: 'medium',
      source: "Esmaeil Baqaei via Tasnim; Mohammad Mokhber and Iran's Foreign Ministry via Iran International liveblog",
      event: "Tehran warns of 'more crushing response'",
      summary:
        "Baqaei said \"an economic blockade is part of military aggression\" and that \"every criminal act will be met with an even more crushing response\". Khamenei adviser Mohammad Mokhber wrote after the Cuba strike that delaying a deterrent response \"emboldens the enemy\". Araghchi discussed regional developments with Oman's Badr Albusaidi by phone.",
      impact:
        "Rhetoric hardens; Oman channel open.",
    },
    {
      id: 5,
      direction: 'escalating',
      importance: 'high',
      source: "UKMTO via Anadolu and Gulf News",
      event: "Two tankers hit off Oman in one day",
      summary:
        "UKMTO said an outbound tanker was struck on the starboard side of the bridge nine nautical miles east of Kumzar at 10:10 GMT, injuring one crew member, and another was hit seven nautical miles north of Khasab at 18:18 GMT, with crew safe. Neither vessel was named and no attacker identified.",
      impact:
        "Four confirmed hits in three days.",
    },
    {
      id: 6,
      direction: 'escalating',
      importance: 'medium',
      source: "Iranian army via Anadolu; IRGC Navy via Tasnim; JMIC via Gulf News",
      event: "Iran claims three more tankers mined",
      summary:
        "Iran's army said three more tankers that switched off their transponders and entered \"a restricted area\" hit mines east of the strait between Sunday evening and Monday, after four claimed on Sunday. The IRGC Navy says both ends of the strait are \"unequivocally under the control\" of its forces. The JMIC keeps the threat level severe.",
      impact:
        "Claims outpace confirmations.",
    },
    {
      id: 7,
      direction: 'mixed',
      importance: 'medium',
      source: "Lebanon's Health Ministry via Anadolu; Al Jazeera; IDF via Times of Israel liveblog",
      event: "Beirut blasts not strikes; toll reaches 4,397",
      summary:
        "Three explosions in Beirut's Hay Madi were blamed by Hezbollah MP Ibrahim al-Moussawi on a chemical reaction at a shoe factory; Israel denied striking and a Lebanese security source found no explosive traces. Lebanon's Health Ministry counts 4,397 dead and 12,450 wounded since 2 March.",
      impact:
        "False alarm; Lebanon toll climbs.",
    },
    {
      id: 8,
      direction: 'mixed',
      importance: 'medium',
      source: "Anadolu; Gulf News",
      event: "Hezbollah protests enter 28th day",
      summary:
        "Hezbollah supporters blocked Beirut's Ring Road and a road in Chtaura as protests over the referral of a seized explosives truck to the Judicial Council entered their 28th day. Beirut airport reopened after the sit-in was suspended; Syria and Lebanon agreed a Damascus airport contingency plan.",
      impact:
        "State-Hezbollah standoff persists.",
    },
    {
      id: 9,
      direction: 'mixed',
      importance: 'medium',
      source: "Qasim al-Araji via Anadolu; Faleh al-Fayyadh and Al Arabiya via Iran International liveblog",
      event: "Iraq urges restraint as Kataib Hezbollah threatens",
      summary:
        "Security adviser Qasim al-Araji said state prestige and Iraqi blood are \"constants that are not open to compromise\" after Kataib Hezbollah threatened interests it links to Prime Minister al-Zaidi. PMF chief Faleh al-Fayyadh likened the 21 December Dhi Qar strike to Soleimani's killing; Al Arabiya reports Iran weighing a new leader for the group.",
      impact:
        "Baghdad squeezes, militia defiant.",
    },
    {
      id: 10,
      direction: 'mixed',
      importance: 'medium',
      source: "Russian Foreign Ministry, Yuri Ushakov and Mao Ning via Al Jazeera",
      event: "Russia, China, Europe and UN condemn Cuba strike",
      summary:
        "Kremlin aide Yuri Ushakov called the strike \"an act of unprovoked aggression\"; China's Mao Ning called it \"a serious violation of international law\". Guterres condemned it, Macron said it violated international law and the EU urged restraint. Argentina's Milei and Colombia's president welcomed it.",
      impact:
        "US isolation widens.",
    },
    {
      id: 11,
      direction: 'mixed',
      importance: 'medium',
      source: "Brian Finucane, David Janovsky and Chuck Schumer via Al Jazeera",
      event: "Democrats plan War Powers resolution",
      summary:
        "Chuck Schumer, incoming Senate majority leader, said Democrats will file a War Powers resolution on Cuba and called Trump's claim that lawmakers were notified \"a lie\". Republican Senator Jerry Moran saw no imminent threat. POGO's David Janovsky counted three unauthorised uses of force this year: Venezuela, Iran and Cuba.",
      impact:
        "Political clock tightens.",
    },
    {
      id: 12,
      direction: 'escalating',
      importance: 'medium',
      source: "Eisenkot-Liberman agreement and Bank of Israel via Anadolu; Times of Israel liveblog",
      event: "Israel plans quarter of budget for defence",
      summary:
        "An agreement between Prime Minister Gadi Eisenkot and Defence Minister Avigdor Liberman sets at least 185 billion shekels a year for the military over six years, about a quarter of the budget. Bank of Israel Governor Amir Yaron says that would need VAT at 25%. Eisenkot urged Netanyahu to calm the protests.",
      impact:
        "Long-war budgeting.",
    },
    {
      id: 13,
      direction: 'escalating',
      importance: 'medium',
      source: "Saudi-led coalition and Saudi government via Gulf News",
      event: "Saudi-Houthi exchange continues",
      summary:
        "The Saudi-led coalition dismissed as misleading Houthi claims that it struck Sanaa's Republican Palace, after releasing footage of strikes on Houthi assets. Riyadh warned that attacks on civilian infrastructure \"will trigger a firm response\". A Houthi-run outlet reported 10 killed in a Saudi strike on Mocha, unconfirmed.",
      impact:
        "Second chokepoint stays hot.",
    },
    {
      id: 14,
      direction: 'mixed',
      importance: 'medium',
      source: "Tasnim and Hossein Marashi via Gulf News",
      event: "Tasnim accuses reformist of Witkoff meeting",
      summary:
        "Tasnim reported that reformist leader Hossein Marashi secretly met US envoy Steve Witkoff in Turkey to discuss a one-million-barrel oil trade. Marashi called the report \"unethical\" and \"misleading\" and demanded a correction; Tasnim called the denial \"a lie\". No independent evidence has emerged.",
      impact:
        "Contact with US criminalised.",
    },
    {
      id: 15,
      direction: 'escalating',
      importance: 'medium',
      source: "Mai Sato via Gulf News; Hengaw",
      event: "UN expert presses Iran on anniversary",
      summary:
        "UN Special Rapporteur Mai Sato urged Iran to respect peaceful assembly on the protests' first anniversary and to halt the planned execution of Amirhassan Akbari Monfared and impose a moratorium. Hengaw published its 2026 annual report and reports at least nine Sunni Arabs arrested by the IRGC at Friday prayers.",
      impact:
        "Repression tracked into January.",
    },
    {
      id: 16,
      direction: 'mixed',
      importance: 'medium',
      source: "hormuz.now; Trading Economics",
      event: "AIS shows 2.9 tankers a day; Brent near $90.2",
      summary:
        "hormuz.now logs 20 tanker crossings in seven days, 2.9 a day against 47.6, among 58 commercial ships, with tonnage at 1.9% of normal and no LNG carrier in 30 days. Trading Economics shows Brent near $90.17, down about 0.6%, as surplus expectations outweigh the tanker attacks.",
      impact:
        "Flows flat; LNG at zero.",
    },
  ],
  casualties: {
    us: {
      cumulative: "KIA: 23 · WIA: 865 (Pentagon DCAS: Epic Fury 15 / 417 + overseas operations 8 / 448; a CBS-reported 11 enemy fire + 12 nonhostile split and the 18 Epic Fury dead cited by Hegseth and a Trump-posted chart are held apart)",
      delta: "+0 KIA, +0 WIA",
      status:
        "No change. No US casualties were reported in the Gulf, Iraq or the Cuba operation; no Pentagon casualty update was located, the eighty-sixth cycle with no disclosure statement. Port Shuaiba's reported 6 killed and 43 wounded stay held apart.",
    },
    israel: {
      cumulative: "KIA: 58 (Iran-front 47 + Lebanon-front 11) · WIA: 8,679+",
      delta: "+0",
      status:
        "No addition. No Iran-front or Lebanon-front Israeli casualty was located.",
    },
    iran: {
      cumulative: "MOH official ~3,559 · HRANA 3,636+ · Iran Foundation ~3,468 · WIA 27,400+",
      delta: "+0 official",
      status:
        "No new official war toll. HRA's annual figure of at least 3,620 war dead stays below the 3,636+ carried, which is kept pending reconciliation.",
    },
    other: {
      cumulative: "KIA: 3,726+ · WIA: 11,270+ (Yemen, Iraq, Gulf states, maritime)",
      delta: "+0 KIA, +1 WIA",
      status:
        "One tanker crew member injured east of Kumzar (UKMTO). Lebanon's cumulative 4,397 dead and 12,450 wounded stay held apart; a Houthi-reported 10 dead in Mocha is unverified.",
    },
  },
  exec:
    "On the war's 305th day, the United States struck Cuba while Tehran publicly rebuffed the direct talks Washington had offered. US F-35s hit four warehouse units in Havana that officials said housed Cuban drones; President Trump called it a \"precision strike\" and, discussing regime change, turned to Iran, saying of the fortified Pickaxe Mountain site near Natanz: \"We have another site that we're looking at doing.\" He also claimed \"total control\" of the Strait of Hormuz and said Iran is in \"its final period\", but set no deadline. Russia, China, France and UN Secretary-General António Guterres condemned the Cuba strike as a breach of international law. Foreign Ministry spokesman Esmaeil Baqaei confirmed Iran received a US \"message\", not a formal letter, about three weeks ago, called its leak \"cognitive and psychological warfare\" and repeated that talks require sanctions relief, an end to the blockade and an end to the war on all fronts. Khamenei adviser Mohammad Mokhber warned that delaying a deterrent response \"emboldens the enemy\". At sea, UKMTO reported two tankers hit by projectiles off Oman on Monday, one east of Kumzar with a crew member injured and one seven nautical miles north of Khasab; Iran's army claimed three more tankers mined, none named. In Beirut's southern suburbs, three blasts were blamed by Hezbollah on a shoe-factory chemical fire, and Israel denied striking; Lebanon's Health Ministry count since March reached 4,397 dead. The Iraqi prime minister's security adviser, Qasim al-Araji, urged restraint as Kataib Hezbollah threatens economic interests it links to Ali al-Zaidi. hormuz.now logs 2.9 tankers a day against 47.6, and Brent eased to about $90.2. The probability falls to 2.",
  implications: [
    {
      title: "A second theatre, and the same message to Tehran",
      body:
        "Under the multi-clock framework, the political-will and negotiation-capacity clocks moved together, both away from a deal. The Cuba strike matters here less for its scale, four warehouse units and one injury per CBS via Al Jazeera, than for its signal. Trump framed it as a \"renewed and strengthened Monroe Doctrine\", conceded he had no sign of an imminent Cuban attack, and named Pickaxe Mountain as \"another site that we're looking at doing\" while calling activity there \"very small\". Tehran says the site makes centrifuges; Trump's \"total control\" of Hormuz sits beside two UKMTO-confirmed hits in one day. The strike landed on a leak Tehran already read as coercion: Baqaei downgraded the Vance-Bessent letter to a \"message\", an Iranian source told Tasnim the leak may lay groundwork for military action, and Mokhber argued against delaying a \"deterrent response\". The sequencing-wall prior strengthens: Washington offers talks without upfront relief; Tehran wants relief, the blockade lifted and the war ended first. Araghchi's call with Oman's Badr Albusaidi is the only visible mediator contact. The political clock tightens too: incoming Senate majority leader Chuck Schumer says Democrats will file a War Powers resolution on Cuba, Republican Senator Jerry Moran saw no imminent threat, and the new Congress sits on 3 January. A second unilateral use of force raises the odds of a January strike on Iran and of a congressional fight over it; the 30-day deal probability falls to 2.",
    },
    {
      title: "The sea war accelerates; Lebanon and Iraq hold on a knife-edge",
      body:
        "The energy-infrastructure clock worsened. UKMTO confirmed two projectile hits on outbound tankers on Monday: nine nautical miles east of Kumzar at 10:10 GMT, striking the bridge and injuring a crew member, and seven nautical miles north of Khasab at 18:18 GMT. That is four confirmed hits in three days against Iranian claims of seven tankers mined since Sunday, none named; the claim-inflation and mines-as-enforcement priors hold. The IRGC Navy says both ends of the strait are \"unequivocally under the control\" of its forces. Gulf News reports 105 US-facilitated transits of all vessel types from 24 to 26 December, about 35 a day against roughly 138 pre-war, while hormuz.now's AIS count shows 58 commercial ships in seven days; the gap is the AIS-floor prior at work. Lebanon paused rather than calmed. Both sides say the Beirut blasts were not strikes, but the Health Ministry's toll since March rose to 4,397 dead and 12,450 wounded, protests entered their 28th day, and Hezbollah has announced no military response to its commander's killing. In Iraq, al-Araji called state prestige and Iraqi blood \"constants that are not open to compromise\", while PMF chief Faleh al-Fayyadh likened the 21 December Dhi Qar strike to Qassem Soleimani's killing and Al Arabiya reports Iran weighing a new Kataib Hezbollah leader. The proxy-erosion prior holds.",
    },
    {
      title: "Taiwan: two theatres, one munitions pool",
      body:
        "No fresh LNG development surfaced; the Taiwan read is about US bandwidth. hormuz.now's 23:12 UTC update on 28 December logs 20 tanker crossings in seven days, 2.9 a day against 47.6 and up from 2.6, among 58 commercial ships; tonnage stays at 1.9% of normal, no LNG carrier has crossed in 30 days and Ras Laffan runs at 17% of normal port calls. Trading Economics puts Brent near $90.17, down about 0.6%, with surplus expectations outweighing tanker fires; the oil-priced-as-surplus versus gas-shut prior holds. The new element is a US military acting in the Gulf and the Caribbean at once, days after a reported RAND study found the Air Force burned twice its forecast munitions against Iran. The Cuba operation was small, but it draws planning, intelligence and possible follow-on strikes into a second theatre while Pickaxe Mountain is openly under review. Under the interceptor-asymmetry prior, now extended to strike stocks, every theatre Washington adds draws on inventories a Taiwan contingency would need. Israel's planned budget of at least 185 billion shekels a year for defence over six years, which Haaretz calls \"unsustainable\", points to an ally budgeting for a long war rather than a settlement. Markers: QatarEnergy's force majeure decision before 31 December, the first LNG crossing on AIS, a War Powers vote in the new Congress and Taiwan's supplementary budget.",
    },
  ],
  casualtyNotes: {
    us:
      "No change. No US casualties were reported in the Gulf, Iraq or the Havana strike, which used F-35s against warehouse units. No Pentagon casualty update was located. The Port Shuaiba figures, the 11/12 split and the 18 Epic Fury dead stay held apart.",
    israel:
      "No addition. No Iran-front or Lebanon-front Israeli casualty was located; Israel denied striking Beirut on Monday and Hezbollah has announced no military response. Riot injuries in Tel Aviv (31 officers per Gulf News) are domestic and not counted.",
    iran:
      "No new official war toll. HRA's preliminary annual report gives at least 3,620 war dead since 28 February, below the 3,636+ HRANA figure carried, which is kept pending reconciliation. Iran claims no casualties from Monday's tanker incidents.",
    other:
      "+1 wounded: UKMTO reports one crew member injured when a projectile struck a tanker's bridge east of Kumzar; the Khasab hit caused no injuries. Lebanon's Health Ministry cumulative toll of 4,397 dead and 12,450 wounded since 2 March is held apart with the Lebanon front. A Houthi-reported 10 dead in Mocha and the death of Yemeni commander Hamdi Shukri in Taiz are held apart. The single injury in Havana is outside this war's count.",
  },
};

export default data;
