import type { BriefData } from '@/lib/brief-data';

const data: BriefData = {
  escalation: {
    direction: 'mixed',
    risk7d: 'critical',
    spillover: 'critical',
    rationale: {
      direction:
        "Mixed. Eisenkot is reported unconvinced on an immediate strike and Trump defers major Iran decisions to January, but the IRGC rejects a US pause offer and reports two more mined tankers.",
      risk7d:
        "Critical. Mine strikes and CENTCOM's blockade continue with no pause, the IRGC claims more US drones downed, and the war's military supplemental is dropped from the Senate stopgap.",
      spillover:
        "Critical. The Houthis tell people to leave Riyadh's financial district and Jeddah port, Saudi defences intercept a Houthi drone, and Iraq pushes a PMF law as Iran courts Baghdad.",
    },
  },
  events: [
    {
      id: 1,
      direction: 'de-escalating',
      importance: 'high',
      source: "Times of Israel; Iran International",
      event: "Handover: Eisenkot unconvinced on an immediate strike",
      summary:
        "Eisenkot's 90-minute handover meeting with Netanyahu focused mainly on Iran, Channel 12 reported; Netanyahu presented no new intelligence and Eisenkot left unconvinced an immediate attack was needed. Netanyahu pledged to back a strike from opposition and said coordination with Washington, apart from the IDF-CENTCOM link, ran through him and Trump. There was no readout.",
      impact:
        "Strike decision slows; restraint now at the top.",
    },
    {
      id: 2,
      direction: 'mixed',
      importance: 'medium',
      source: "Gadi Eisenkot via Times of Israel; Donald Trump via Iran International (Axios)",
      event: "Eisenkot: 'no power vacuum'; Trump looks to January",
      summary:
        "Eisenkot told Israel's enemies there is \"no power vacuum\" and no grace period, and said \"the time for action has come\". Trump told Axios he plans no major Iran decisions before Eisenkot visits the White House in January; ambassador Mike Huckabee told CBS further attacks remain possible. Lapid will join calls to allies this week.",
      impact:
        "The decision moves to a January meeting.",
    },
    {
      id: 3,
      direction: 'mixed',
      importance: 'low',
      source: "Al Jazeera; Times of Israel liveblog",
      event: "Netanyahu calls Saturday protest against Eisenkot",
      summary:
        "Netanyahu called supporters to a Saturday night rally at Kaplan junction in Tel Aviv against the \"dangerous left-wing government\", with a pro-Eisenkot rally planned nearby, and changed his X bio to \"the next prime minister\". Police arrested a woman who threatened to kill leaders of the new government.",
      impact:
        "The coalition clock turns domestic.",
    },
    {
      id: 4,
      direction: 'mixed',
      importance: 'high',
      source: "US officials via Iran International (Axios); Esmail Baghaei via Iran International liveblog",
      event: "IRGC rejects US medicine-for-pause offer, per Axios",
      summary:
        "Axios, citing two US officials and a regional source, reported a US offer relayed through the UAE: $200-300 million in Gulf-funded US medicine plus gasoline, in return for a 72-hour halt to Iranian attacks on Hormuz shipping. IRGC officials called it an \"insult\". Baghaei called reports of a US medical offer a \"shameful lie\".",
      impact:
        "A channel tested; no pause.",
    },
    {
      id: 5,
      direction: 'escalating',
      importance: 'medium',
      source: "Abbas Araghchi via Tasnim and Iran International liveblog; Scott Bessent via Iran International liveblog",
      event: "Araghchi: Trump acts on 'fantasies'; Bessent: 'missiles over medicines'",
      summary:
        "Araghchi wrote that Trump \"has been acting on fantasies he's been fed, including that Iran will surrender\", blaming Israeli influence in Washington, and called Treasury Secretary Bessent \"a little, little man\". Bessent said Iran's rulers chose \"missiles over medicines\", citing the Axios report of the rejected offer.",
      impact:
        "Both sides argue humanitarian blame.",
    },
    {
      id: 6,
      direction: 'escalating',
      importance: 'high',
      source: "IRGC Navy via Tasnim; TASS",
      event: "IRGC: two more tankers hit mines near Hormuz",
      summary:
        "The IRGC Navy said two tankers \"violating maritime regulations\" hit sea mines, one north of Ghanam Island and one in the eastern strait, causing explosions and an extensive fire. It warned of \"severe and irreparable consequences\" for ignoring its rules. No tanker name, flag or independent confirmation was located.",
      impact:
        "Mines remain Iran's enforcement tool.",
    },
    {
      id: 7,
      direction: 'mixed',
      importance: 'medium',
      source: "CENTCOM and UKMTO via Gulf News; UKMTO via Iran International",
      event: "CENTCOM redirects 170 ships; UKMTO counts 161 transits",
      summary:
        "CENTCOM said it has redirected 170 vessels while strictly enforcing the blockade. UKMTO counted 161 verified transits in the week to 9 December, 110 of them tankers, about 80% below pre-war, with eight incidents, two in Hormuz and six in the Gulf of Oman, and GPS interference reports up from five to 12.",
      impact:
        "Two rival enforcement regimes, one strait.",
    },
    {
      id: 8,
      direction: 'escalating',
      importance: 'low',
      source: "Iranian Army via Tasnim; Fars via Iran International liveblog",
      event: "Iran claims MQM-170 and three 'Red Dragon' drones",
      summary:
        "The Iranian Army said it brought down a US MQM-170 drone over the southeast with electronic warfare on Thursday night; the IRGC, via Fars, claimed three US \"Red Dragon\" attack drones destroyed in southern Iran. The IRGC spokesman mocked CENTCOM over footage of the seized underwater drone. No US response was located.",
      impact:
        "Unverified claims, steady tempo.",
    },
    {
      id: 9,
      direction: 'escalating',
      importance: 'high',
      source: "Turki Al Maliki and Yahya Saree via Gulf News",
      event: "Houthis warn Riyadh financial district and Jeddah port",
      summary:
        "Houthi spokesman Saree told people in Riyadh's King Abdullah Financial District towers to leave, saying the area could become a \"theatre of our military operations\", and called Jeddah port a \"legitimate target\". Coalition spokesman Al Maliki said Saudi air defences intercepted a Houthi drone heading for the western kingdom.",
      impact:
        "Saudi economic targets named.",
    },
    {
      id: 10,
      direction: 'mixed',
      importance: 'medium',
      source: "ABC News; CNBC; Al Jazeera",
      event: "Senate advances stopgap 85-14; Duckworth amendment blocked",
      summary:
        "The Senate advanced the House-passed stopgap to 19 March 85-14 after John Thune dropped a larger package that included military supplemental funding; final passage was pending at our last check. Republicans blocked Tammy Duckworth's amendment to defund offensive operations and the blockade; Schumer said Democrats will act after 3 January.",
      impact:
        "No shutdown fight; no war money either.",
    },
    {
      id: 11,
      direction: 'escalating',
      importance: 'medium',
      source: "Gulf News",
      event: "Iran shuts down on Saturday to save fuel",
      summary:
        "Iranian authorities declared Saturday 12 December a work holiday to conserve energy, after a similar closure on Wednesday linked to influenza, and several provinces moved classes online, some until 21 December. Gulf News reports authorities say energy use must fall 20% to manage winter demand.",
      impact:
        "The gas shortfall shuts the state.",
    },
    {
      id: 12,
      direction: 'mixed',
      importance: 'medium',
      source: "Rafael Grossi and Kazem Gharibabadi via Iran International",
      event: "Grossi: Iran's programme came through the war largely intact",
      summary:
        "Grossi told the New York Times this year's war did not meaningfully set back Iran's nuclear programme, its three main sites were largely untouched and diplomacy over more than 400 kg of near-weapons-grade uranium has stalled. Deputy FM Gharibabadi urged the IAEA to condemn attacks on Iran's nuclear facilities.",
      impact:
        "The stockpile question stays open.",
    },
    {
      id: 13,
      direction: 'mixed',
      importance: 'low',
      source: "HRANA, IHRDC and Factnameh via Iran International",
      event: "Rights groups answer Araghchi's protest-toll dare",
      summary:
        "After Araghchi told Tucker Carlson anyone adding one name to Iran's list of about 3,000 protest dead could prove higher tolls, HRANA said it has published 4,555 names, 1,517 more than the government's 3,038; IHRDC and Factnameh named people missing from official records.",
      impact:
        "The contested count persists.",
    },
    {
      id: 14,
      direction: 'mixed',
      importance: 'low',
      source: "Ali al-Zaidi via Iran International; Mohamed bin Zayed via Gulf News; Times of Israel",
      event: "Iraq's PMF bill nears; UAE congratulates Eisenkot; UNIFIL exits",
      summary:
        "Iraqi PM al-Zaidi said a PMF law is nearing approval, with June 2027 the deadline for bringing weapons under state control. UAE President Mohamed bin Zayed congratulated Eisenkot. UNIFIL's mandate ends 31 December with withdrawal through 2027 and no agreed replacement; Aoun wants an international presence to stay.",
      impact:
        "Regional realignment, no security vacuum fix.",
    },
    {
      id: 15,
      direction: 'de-escalating',
      importance: 'medium',
      source: "Trading Economics; hormuz.now",
      event: "Brent falls 6% to near $84.5; a crossing resumes",
      summary:
        "Brent fell about $5.7 to near $84.5, its lowest since 10 August, on hopes that political change in Israel and Washington eases the conflict. hormuz.now logged the products tanker LISA at 05:02 UTC on 11 December, its first crossing since 9 December: 39 in seven days, 5.6 a day against 47.6, with no LNG or LPG.",
      impact:
        "Crude prices peace; gas stays shut.",
    },
  ],
  casualties: {
    us: {
      cumulative: "KIA: 23 · WIA: 865 (Pentagon DCAS: Epic Fury 15 / 417 + overseas operations 8 / 448; a CBS-reported 11 enemy fire + 12 nonhostile split and the 18 Epic Fury dead cited by Hegseth and a Trump-posted chart are held apart)",
      delta: "+0 KIA, +0 WIA",
      status:
        "No change. No Pentagon casualty update was located; the seventy-second cycle with no disclosure statement. Tasnim's relay of 6 killed and 43 wounded at Port Shuaiba is held apart.",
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
        "No new official war toll. HRANA's 4,555 named protest dead and Mousavi's nearly 7,200 war dead stay held apart.",
    },
    other: {
      cumulative: "KIA: 3,719+ · WIA: 11,239+ (Yemen, Iraq, Gulf states, maritime)",
      delta: "+0",
      status:
        "No addition. The IRGC reports two mined tankers on fire but no crew casualties were located; UKMTO's cumulative 123 injuries or fatalities at sea are held apart.",
    },
  },
  exec:
    "Israel's new prime minister has not been persuaded to strike Iran yet. Gadi Eisenkot's 90-minute handover meeting with Benjamin Netanyahu on Friday focused mainly on Iran, Channel 12 reported, and he left unconvinced that an immediate attack was needed; Netanyahu presented no new intelligence, pledged to back a strike from opposition and called a Saturday protest against the \"dangerous left-wing government\". Eisenkot said there is \"no power vacuum\" and no grace period for Israel's enemies. Donald Trump told Axios he plans no major Iran decisions before Eisenkot visits in January. Axios also reported that Washington, through the UAE, offered $200-300 million in Gulf-funded US medicine and gasoline for a 72-hour halt to Iranian attacks on Hormuz shipping; Revolutionary Guards officials called it an \"insult\", and spokesman Esmail Baghaei called reports of a US medical offer a \"shameful lie\". Abbas Araghchi said Trump acts on \"fantasies\" that Iran will surrender. The IRGC Navy says two more unnamed tankers hit mines and burned near Hormuz; CENTCOM says it has redirected 170 ships under its blockade. Houthi spokesman Yahya Saree told people to leave Riyadh's King Abdullah Financial District and Jeddah port. Iran declared Saturday a nationwide holiday to save fuel. In Washington the Senate advanced a stopgap to 19 March 85-14 after the military supplemental was dropped, and Republicans blocked Tammy Duckworth's amendment to defund offensive operations. Brent fell about 6% to near $84.5, its lowest since August. hormuz.now logged its first crossing since 9 December, 5.6 tankers a day against 47.6, still with no LNG. The probability holds at 4.",
  implications: [
    {
      title: "Eisenkot slows the strike clock; Washington sets it to January",
      body:
        "Under the multi-clock framework, the active-deadline clock on an Israeli strike has been pushed back, not stopped. Channel 12's account of the handover, relayed by the Times of Israel and Iran International, says Netanyahu offered no new intelligence and Eisenkot left unconvinced an immediate attack was needed; Trump told Axios he plans no major Iran decisions before Eisenkot's January visit, while Mike Huckabee told CBS further attacks remain possible. The security-establishment-restraint prior strengthens: the prime minister, not only the generals, now carries it. These are media accounts of a private meeting with no readout, to be weighed against Eisenkot's own words: \"no power vacuum\", no grace period, \"the time for action has come\". Netanyahu's reported remark that, apart from the IDF-CENTCOM channel, coordination with Washington ran through him and Trump personally means the new government must rebuild that link; Yair Lapid's calls to allies begin this week. Netanyahu's Saturday rally at Kaplan junction makes the coalition clock domestic first. Tehran's reading is split. Abolfazl Shekarchi says the change makes no difference and Mohsen Rezaei claims it as a war result, the arguing-to-third-parties prior; outlets such as 7Sobh warn Eisenkot may be harder to handle because he lacks Netanyahu's frictions with Trump. INSS's Raz Zimmt and the Washington Institute's David Makovsky reach the same point from Israel and Washington: Eisenkot sits closer to US positions, so the decision lies in Washington and Tehran. Seven-day strike risk falls; the January window rises.",
    },
    {
      title: "An offer, a refusal and two more mines",
      body:
        "The negotiation-capacity clock flickered and stalled. Axios's account of a US offer, through the UAE, of Gulf-funded medicine and gasoline for a 72-hour pause in attacks on shipping rests on unnamed US officials and a regional source; Baghaei calls reports of a medical offer a \"shameful lie\" and IRGC officials reportedly called it an \"insult\". Either way there is no pause, and the sequencing-wall prior holds. Scott Bessent's \"missiles over medicines\" line and Araghchi's reply that Trump acts on \"fantasies\" of surrender move the argument to humanitarian blame. At sea the mines-as-enforcement prior holds: the IRGC says two tankers \"violating maritime regulations\" hit mines north of Ghanam Island and in the eastern strait. No name, flag or independent confirmation was located, so the claim-inflation prior applies. UKMTO's 161 verified transits and eight incidents in a week, and CENTCOM's 170 redirected ships, describe a strait under two rival enforcement regimes. Saree's evacuation warnings for Riyadh's financial district and Jeddah port push the second-chokepoint prior towards Saudi economic targets. In Washington the political-will clock moved only at the margin: an 85-14 Senate vote on a clean stopgap, Duckworth's amendment blocked, the military supplemental dropped and John Thune doubtful of it before Christmas, which leaves the interceptor clock unfunded into January. Iran's Saturday shutdown, the second this week, shows the exhaustion strategy biting. The probability holds at 4.",
    },
    {
      title: "Taiwan: a crossing resumes; Brent falls, LNG still zero",
      body:
        "No fresh Taiwan-specific development was located, but the market data moved. hormuz.now logged the outbound products tanker LISA at 05:02 UTC on 11 December, its first crossing since 9 December, lifting the seven-day count to 39, 5.6 a day against 47.6. There were still no LNG or LPG crossings in seven days and two LNG in 30; Ras Laffan port calls stay at 24% of normal and PortWatch tonnage at 2.1%. UKMTO's 110 verified tankers in its week to 9 December show again that AIS counts are a floor, yet it still puts traffic 80% below pre-war levels. Brent fell about 6% on Friday to near $84.5, its lowest since 10 August, which Trading Economics ties to hopes that political change in Israel and Washington eases the conflict; Gulf News adds US inventories, recovering Gulf exports and a 2027 surplus. The oil-priced-as-surplus versus gas-shut prior is at its widest: crude prices de-escalation while the IRGC reports fresh mine strikes and Qatari LNG stays under force majeure to end-December. Lower crude eases Taiwan's import bill; its gas cover still depends on non-Gulf spot cargoes. Markers: the Senate's final stopgap vote, Eisenkot's first security cabinet and visit date, any QatarEnergy update, the first LNG crossing, names for the mined tankers and Taiwan's supplementary budget.",
    },
  ],
  casualtyNotes: {
    us:
      "No change. No Pentagon casualty update was located in this cycle. Tasnim, relaying a Washington Post report on an unredacted Army investigation, says an Iranian drone killed 6 and wounded 43 at Port Shuaiba, Kuwait, on 1 March; held apart pending confirmation. The 11/12 split and the 18 Epic Fury dead stay held apart.",
    israel:
      "No addition. No Iran-front or Lebanon-front casualty was located in this cycle.",
    iran:
      "No new official war toll. HRANA's 4,555 named dead from the January protests, against the government's 3,038, is a separate series. Mousavi's nearly 7,200 war dead and Darzi's 5,000-plus are held apart.",
    other:
      "No addition. The IRGC reports two tankers on fire after mine strikes but gives no crew casualties. UKMTO's cumulative 123 injuries or fatalities across Hormuz, the Gulf of Oman and the Gulf are held apart.",
  },
};

export default data;
