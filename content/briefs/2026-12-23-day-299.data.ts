import type { BriefData } from '@/lib/brief-data';

const data: BriefData = {
  escalation: {
    direction: 'escalating',
    risk7d: 'critical',
    spillover: 'critical',
    rationale: {
      direction:
        "Escalating. The IRGC claims a missile strike on a US Patriot battery in Kuwait in reply to a claimed US attack near Jask, Tehran vows revenge for its officers killed in Iraq, and a Qatari LNG carrier and a tanker off Iraq are hit, with no US-Iran channel located.",
      risk7d:
        "Critical. Iran now pairs claimed US violations with named US targets; a US answer to the Kuwait claim, Iranian retaliation for Dhi Qar or a clash at the blockade line could each trigger a wider exchange. Eisenkot's Mar-a-Lago meeting produced no readout by the cut-off.",
      spillover:
        "Critical. Kuwait, Iraq, Saudi Arabia, Oman's Sohar anchorage and Qatar's LNG fleet are all touched in one cycle; Saudi Arabia, the UAE and Jordan condemn Iran, and Lebanon faces UNIFIL's 31 December exit with Hezbollah rejecting Macron's proposed replacement force.",
    },
  },
  events: [
    {
      id: 1,
      direction: 'escalating',
      importance: 'high',
      source: "IRGC via Tasnim; Kuwaiti military via Gulf News; Iran International",
      event: "IRGC claims missile strike on US Patriot site in Kuwait",
      summary:
        "The IRGC Aerospace Force says it fired surface-to-surface missiles at a US Patriot deployment at Ali Al Salem Air Base on 21 December, retaliating for a \"failed\" US attack near Jask, and that Iran's response is not limited to where aggression originates. Kuwait's army reported interceptions only; no damage, casualties or US statement were located.",
      impact:
        "First named US target since Dhi Qar.",
    },
    {
      id: 2,
      direction: 'escalating',
      importance: 'medium',
      source: "Saudi, Emirati, Jordanian and Egyptian governments via Gulf News live; State Department via Al Jazeera",
      event: "Gulf condemns attacks on Kuwait; $12bn US sale to Riyadh",
      summary:
        "Saudi Arabia condemned repeated Iranian missile and drone attacks on Kuwait as a violation of sovereignty, the UAE called them a \"flagrant violation\" and Jordan expressed solidarity; Egypt condemned the Houthi attack on Jazan. The State Department approved a $12bn sale of ballistic-missile warning satellites and ground stations to Saudi Arabia.",
      impact:
        "Gulf lines up against Tehran.",
    },
    {
      id: 3,
      direction: 'escalating',
      importance: 'high',
      source: "Foreign Ministry via Tasnim; Mohsen Rezaei via Gulf News live; Iran International",
      event: "Iran vows revenge for Dhi Qar dead",
      summary:
        "Iran's Foreign Ministry called the Dhi Qar strike a US \"terrorist attack\", demanded an immediate probe and held Baghdad responsible for Iranians' safety. The IRGC promised a \"decisive and harsh response\"; Mohsen Rezaei said \"painful revenge\" awaits; Mokhber told Iraq's ambassador Iran would respond. Regional officials told Reuters the Iranians were mid-ranking Quds Force commanders.",
      impact:
        "Retaliation motive now explicit.",
    },
    {
      id: 4,
      direction: 'mixed',
      importance: 'medium',
      source: "Ali al-Zaidi and analysts via Al Jazeera; Iran International",
      event: "Baghdad caught between Washington and Tehran",
      summary:
        "Prime Minister Ali al-Zaidi told the US chargé d'affaires Iraq will not tolerate sovereignty violations or let its territory be used for attacks; CENTCOM and the Pentagon declined to comment. Iranian hardliners call al-Zaidi ineffective. Al Jazeera's analyst says the strike strengthens armed groups' case that the state cannot protect Iraq; bodies were returned to Iran.",
      impact:
        "Militia-disarmament drive under strain.",
    },
    {
      id: 5,
      direction: 'escalating',
      importance: 'high',
      source: "Nakilat and UKMTO via Iran International liveblog; Qatar Gas Transport and UKMTO via Gulf News live",
      event: "Qatari LNG carrier Al Shamal hit; tankers struck off Iraq and Oman",
      summary:
        "Nakilat said its jointly owned LNG carrier Al Shamal was hit by an unidentified object in the Gulf, with no crew injured, calling it \"unacceptable\". UKMTO reported a tanker hit by two projectiles 32 nautical miles southeast of Al Faw and an incident near Sohar. At least seven tankers have been attacked off Iraq in about a week.",
      impact:
        "Gas fleet in the line of fire.",
    },
    {
      id: 6,
      direction: 'escalating',
      importance: 'medium',
      source: "IRGC Navy via Tasnim; Iranian army via Tasnim and Iran International; TASS",
      event: "IRGC claims four tanker explosions; army claims mines and a drone",
      summary:
        "The IRGC Navy says two tankers in an unauthorised ship-to-ship transfer east of Hormuz exploded and two \"smuggling\" tankers hit mines in the west, warning ships that bypass its traffic centre risk mines. The army says two more tankers caught fire after mine strikes and a US drone was downed. No vessel was named.",
      impact:
        "Claim-inflation and coercion continue.",
    },
    {
      id: 7,
      direction: 'escalating',
      importance: 'medium',
      source: "CENTCOM via Gulf News and Times of Israel",
      event: "US aircraft disables blockade runner Ken G",
      summary:
        "CENTCOM said a US aircraft struck the stern of the Panama-flagged M/V Ken G with precision munitions in the Gulf of Oman, disabling its propulsion without harming the crew, after the ship left Bandar Abbas and tried again to leave regional waters. CENTCOM counts 175 vessels redirected and eight disabled since July.",
      impact:
        "Blockade enforcement steady.",
    },
    {
      id: 8,
      direction: 'mixed',
      importance: 'high',
      source: "Prime Minister's Office via Times of Israel and CBS News; Ardavan Roozbeh via Iran International",
      event: "Eisenkot meets Trump; no readout by cut-off",
      summary:
        "Eisenkot met Trump at Mar-a-Lago; his office says the regime \"can't be toppled from the air\" and CBS reports his priority is Iran's 440 kg of enriched uranium. Trump called him \"plenty tough\" and said Netanyahu had proposed ending US aid. A 30-minute one-on-one preceded wider talks; no outcome was located.",
      impact:
        "Shift from regime change to nuclear focus.",
    },
    {
      id: 9,
      direction: 'escalating',
      importance: 'medium',
      source: "Donald Trump via Gulf News live; Scott Bessent via Iran International; Amir Hatami via Tasnim",
      event: "Trump calls attacks 'PERFECT'; Bessent mocks shutdown",
      summary:
        "Trump called the attacks on Iran \"PERFECT\" and the blockade the most successful in naval history. Bessent said Iran \"cannot even keep the lights on\" and \"soon, every day will be a holiday\". Army chief Amir Hatami said any new war would bring \"even heavier blows\" and claimed severe damage to US bases.",
      impact:
        "Both sides claim the upper hand.",
    },
    {
      id: 10,
      direction: 'de-escalating',
      importance: 'medium',
      source: "Jorge Moreira da Silva via Iran International liveblog and Times of Israel",
      event: "UN reports progress with Araghchi on Hormuz mechanism",
      summary:
        "UNOPS head Jorge Moreira da Silva called talks with Foreign Minister Abbas Araghchi in Tehran \"very productive\" and said the UN can quickly operationalise its proposed Strait of Hormuz mechanism once a political agreement is reached. Talks are to continue. No US response or US-Iran channel was located.",
      impact:
        "Mechanism ready; politics missing.",
    },
    {
      id: 11,
      direction: 'escalating',
      importance: 'medium',
      source: "Turki al-Maliki via Iran International liveblog; Houthi media and Saudi authorities via Gulf News live",
      event: "Houthi cruise missile and drone intercepted; Sanaa strike claim",
      summary:
        "Coalition spokesman Turki al-Maliki said Saudi air defences destroyed a Houthi cruise missile and a drone launched toward western Saudi Arabia. The coalition struck Houthi depots in Taiz; the Houthis say a Saudi airstrike near Sanaa killed 13 and wounded 18. A tanker was hit at the Jizan terminal on 20 December.",
      impact:
        "Saudi-Houthi front stays hot.",
    },
    {
      id: 12,
      direction: 'mixed',
      importance: 'medium',
      source: "Jack Reed and the US Mission in the UAE via Gulf News live; Times of Israel",
      event: "Hegseth summoned to Senate; US travel warning",
      summary:
        "Defense Secretary Pete Hegseth was summoned to testify before the Senate Armed Services Committee on 12 January; Senator Jack Reed said the war has run 10 months without a public hearing on its rationale. The US urged Americans travelling to or from the Middle East to prepare contingency plans. No Pentagon casualty update was located.",
      impact:
        "Congressional scrutiny approaches.",
    },
    {
      id: 13,
      direction: 'escalating',
      importance: 'medium',
      source: "Al Jazeera; Hengaw",
      event: "Iran's third shutdown; flu deaths; arrests and death sentences",
      summary:
        "Iran closed schools, offices and the stock exchange until Saturday in its third national shutdown in a month; oil minister Hamid Bovard said energy \"issues are not resolved\". A parliament health chief says about 180 have died of flu. Hengaw reports journalist Marjan Mirghafari's arrest and new protest-related death sentences before the anniversary.",
      impact:
        "Home-front strain deepens.",
    },
    {
      id: 14,
      direction: 'mixed',
      importance: 'medium',
      source: "Emmanuel Macron and the Lebanese presidency via Al Jazeera",
      event: "Macron proposes post-UNIFIL multinational force",
      summary:
        "Macron said France is willing to deploy a new multinational mission to support the Lebanese army after UNIFIL leaves, \"if and only if the framework is clear\", and urged a gradual Israeli withdrawal. President Aoun welcomed support; Hezbollah says it would treat such a force as occupiers. A Security Council decision is due by 31 March 2027.",
      impact:
        "Post-UNIFIL vacuum contested.",
    },
    {
      id: 15,
      direction: 'escalating',
      importance: 'medium',
      source: "hormuz.now; Trading Economics",
      event: "AIS shows 2.6 tankers a day; Brent near $93.8",
      summary:
        "hormuz.now logged 18 tanker crossings in seven days to 22 December, 2.6 a day against 47.6, among 61 commercial ships, with no LNG and one LPG carrier; Ras Laffan calls are 17% of normal and Fujairah exports 85%. Trading Economics shows Brent up about 3.7% to near $93.8, a fifth straight gain.",
      impact:
        "Flows fall, prices climb.",
    },
  ],
  casualties: {
    us: {
      cumulative: "KIA: 23 · WIA: 865 (Pentagon DCAS: Epic Fury 15 / 417 + overseas operations 8 / 448; a CBS-reported 11 enemy fire + 12 nonhostile split and the 18 Epic Fury dead cited by Hegseth and a Trump-posted chart are held apart)",
      delta: "+0 KIA, +0 WIA",
      status:
        "No change. No US casualties were reported from the IRGC's claimed strike on the Patriot site at Ali Al Salem; no Pentagon casualty update was located, the eightieth cycle with no disclosure statement. Port Shuaiba's reported 6 killed and 43 wounded stay held apart.",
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
        "No new official war toll located and no HRANA update. The Dhi Qar dead stay under Other; the IRGC's count of four Iranians killed, against the Foreign Ministry's three, is held apart.",
    },
    other: {
      cumulative: "KIA: 3,724+ · WIA: 11,242+ (Yemen, Iraq, Gulf states, maritime)",
      delta: "+0",
      status:
        "No addition. No casualties were reported from the Kuwait interceptions, the Al Shamal hit, the tanker strikes off Iraq and Oman or the Ken G disabling. The Houthi claim of 13 killed and 18 wounded near Sanaa is held apart.",
    },
  },
  exec:
    "Iran answered the US-attributed killing of its officers in Iraq with a claimed missile strike on a US Patriot battery in Kuwait, its second claimed attack on Ali Al Salem air base this month. The IRGC Aerospace Force said it fired surface-to-surface missiles at the Patriot site on 21 December in retaliation for what it called a \"failed\" US attack near Jask; Kuwait's army said only that its air defences were engaging missiles and drones, no damage was disclosed, and no US statement on Jask or Kuwait was located. Saudi Arabia, the UAE and Jordan condemned the attacks on Kuwait. In Iraq, Iran's Foreign Ministry called the Dhi Qar strike a US \"terrorist attack\" and demanded a probe, the IRGC promised a \"decisive and harsh response\", and security chief Mohsen Rezaei said \"painful revenge\" awaits; regional officials cited by Reuters call the three Iranian dead mid-ranking Quds Force commanders. At sea the shipping war widened: Nakilat said its LNG carrier Al Shamal was hit by an unidentified object in the Gulf, UKMTO reported a tanker struck off Iraq's Al Faw, the IRGC Navy claimed explosions on four unnamed \"smuggling\" tankers, and CENTCOM said a US aircraft disabled the cargo ship Ken G, the eighth since July. Trump called the attacks on Iran \"PERFECT\". Eisenkot met Trump at Mar-a-Lago after his office said the regime \"can't be toppled from the air\"; no readout was located by this brief's cut-off. A UN official reported progress with Araghchi on a Hormuz mechanism. hormuz.now logs 2.6 tankers a day against 47.6 and no LNG; Brent rose 3.7% to about $93.8. The probability holds at 3.",
  implications: [
    {
      title: "Iran turns its Iraq dead into a claimed strike on a US battery",
      body:
        "Under the multi-clock framework, the active-deadline clock fired at a US target on a host state's soil, not at a US warship. The IRGC says it hit the Patriot deployment at Ali Al Salem in reply to a \"failed\" US attack near Jask, and that Iran's answer is not limited to where aggression originates. Under the claim-plus-counter rule both halves are unverified: no US account of Jask was located, Kuwait reports interceptions only, and Gulf News notes that damage to the Patriot site is not independently established. The deniable-host-strikes and retaliation-map-widening priors strengthen, and the blockade-as-trigger prior gains a template Iran can repeat: a claimed US violation paired with a named US target. The Iraq strike supplies the motive. The Foreign Ministry calls it US \"terrorism\", the IRGC demands that US forces leave the region, Mokhber told Iraq's ambassador Iran would respond, and hardliners attack Prime Minister al-Zaidi as ineffective. Washington's silence keeps the undisclosed-war prior intact: CENTCOM declined to comment on Dhi Qar and said nothing on Kuwait. Saudi, Emirati and Jordanian condemnations, and a $12bn US missile-warning sale to Riyadh, show the Gulf lining up against Tehran. The interceptor clock tightens as Kuwait and Saudi Arabia both spend interceptors in the same week. Seven-day risk stays critical; the marker is whether the US answers Kuwait at Jask or elsewhere.",
    },
    {
      title: "Strangulation, not a new air campaign, is Washington's bet as Eisenkot arrives",
      body:
        "The political-will and negotiation-capacity clocks pull apart. Trump called the attacks on Iran \"PERFECT\" and the blockade the most successful in naval history; Bessent mocked Iran's third shutdown: \"Soon, every day will be a holiday.\" Eisenkot's line fits a squeeze-first strategy. His office says the regime \"can't be toppled from the air\", CBS reports he puts the 440 kg of highly enriched uranium first, and former official Avner Golov says Israel likely will not strike unless Iran crosses an unconventional red line. Iran International's Ardavan Roozbeh argues Eisenkot may instead revive \"death by a thousand cuts\", covert erosion below the threshold of war; the Dhi Qar and Safadasht killings fit that model. The security-establishment-restraint prior therefore holds with a caveat: restraint on large strikes, not on targeted ones. Trump greeted Eisenkot as \"plenty tough\", said Netanyahu appeared to be trying to sabotage him and said Netanyahu had proposed ending US aid; no readout was located by the cut-off. The one negotiating signal is UNOPS chief Jorge Moreira da Silva's \"very productive\" talks with Araghchi on a Hormuz mechanism the UN could run once a political agreement is reached. Under the claim-plus-counter rule that is a condition, not progress: no US-Iran channel was located. Meanwhile the shipping war spreads, with at least seven tankers attacked off Iraq in a week, a Qatari LNG carrier hit, four more IRGC tanker claims and an eighth US disabling. The probability holds at 3.",
    },
    {
      title: "Taiwan: Nvidia chips in Iranian drones, and no LNG through Hormuz",
      body:
        "One Taiwan-relevant development surfaced. The New York Times, relayed by Iran International, reports that US intelligence found Nvidia chips in Iranian-made drones used against US forces and allies, routed through intermediaries in Southeast Asia and China. It is a single-source report, but it touches Taiwan's chip supply chain: Nvidia's processors are largely fabricated in Taiwan, and diversion through regional distributors invites tighter US end-use checks. hormuz.now's update at 23:11 UTC on 22 December logs 18 tanker crossings in seven days, 2.6 a day against 47.6 before the crisis, among 61 commercial ships, with no LNG and one LPG carrier; Ras Laffan calls stay at 17% of normal. Al Shamal is the fifth Nakilat-linked LNG carrier reported hit since July, nine days before QatarEnergy's force majeure is due to lapse, which makes an extension likelier than a lifting. Trading Economics shows Brent up about 3.7% on 22 December to near $93.8, a fifth straight gain, as attacks spread from Hormuz to Basra, Sohar and Jizan; the oil-priced-as-surplus prior weakens further. Under the multi-clock framework the energy-infrastructure clock is now driven by attacks on carriers as much as by the strait itself. Markers: a QatarEnergy statement before 31 December, any US export-control response on drone chips, the first LNG crossing on AIS and Taiwan's supplementary budget.",
    },
  ],
  casualtyNotes: {
    us:
      "No change. No US casualties were reported from the claimed strike on Ali Al Salem, and no Pentagon casualty update was located. The Port Shuaiba figures, the 11/12 split and the 18 Epic Fury dead stay held apart. Iran's claim of another US drone downed near Hormuz is unverified.",
    israel:
      "No addition. No Iran-front or Lebanon-front casualty was located.",
    iran:
      "No new official war toll and no HRANA update located. The Dhi Qar dead (three Iranians per the Foreign Ministry, four per the IRGC; mid-ranking Quds Force commanders per regional officials cited by Reuters) are counted under Other with the Iraq theatre. Parliament's health chief reports about 180 flu deaths this year, outside the war series. HRANA's 4,555 named protest dead and the UN's at least 770 executions in 2026 stay held apart.",
    other:
      "No addition. No casualties were reported in Kuwait, aboard Al Shamal, the tanker off Al Faw, the Chang An at Basra (28 Indian crew safe), the Bani Yas at Sohar or the Ken G. The Houthi claim of 13 killed and 18 wounded in a Saudi strike near Sanaa is unverified and held apart.",
  },
};

export default data;
