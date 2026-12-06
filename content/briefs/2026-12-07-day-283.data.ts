import type { BriefData } from '@/lib/brief-data';

const data: BriefData = {
  escalation: {
    direction: 'escalating',
    risk7d: 'critical',
    spillover: 'critical',
    rationale: {
      direction:
        "Escalating. The US disables another tanker, Iran claims two more mine strikes, UKMTO logs a projectile hit near Hormuz and the IRGC Navy says the strait is effectively closed, even as the F-16 loss is settled as a US targeting error.",
      risk7d:
        "Critical. Eisenkot's minority government faces a confidence vote within days, Netanyahu vows to fight on, and Ratcliffe says Washington needs no deal as Iran's oil income runs out, while Araghchi says Iran's proposal is on the table.",
      spillover:
        "Critical. A Houthi drone hits Riyadh's Al Faisaliah Tower after coalition strikes on Sanaa, Turkey supplies Saudi air defence, and pro-Hezbollah unrest in Beirut enters a fifth day as Aoun warns against escalation.",
    },
  },
  events: [
    {
      id: 1,
      direction: 'mixed',
      importance: 'high',
      source: "Gadi Eisenkot via Times of Israel; Al Jazeera",
      event: "Eisenkot declares a 47-seat emergency government",
      summary:
        "Less than three hours before his mandate expired, Eisenkot told Herzog he has formed a minority government, saying there is no choice but to form an emergency government first and broaden it later. Ra'am and the Joint List, with 19 seats, are prepared to back it. The speaker must notify the Knesset, which then has seven days to vote.",
      impact:
        "The caretaker window narrows to days.",
    },
    {
      id: 2,
      direction: 'mixed',
      importance: 'medium',
      source: "Times of Israel; Al Jazeera",
      event: "UTJ stays out and threatens to vote against",
      summary:
        "UTJ chairman Yaakov Asher presented Eisenkot's proposal to Rabbis Moshe Hillel Hirsch and Dov Landau and reportedly said he needs several more days for rabbinic approval of a conscription framework; all UTJ MKs would vote against a minority government if a vote comes first. Eisenkot says talks with UTJ will continue.",
      impact:
        "Seven votes against do not sink 66.",
    },
    {
      id: 3,
      direction: 'escalating',
      importance: 'medium',
      source: "Times of Israel; Benjamin Netanyahu via Iran International liveblog",
      event: "Netanyahu vows to fight on as Eisenkot raises an Iran-strike charge",
      summary:
        "Eisenkot cited reports that Netanyahu pushed a renewed confrontation with Iran to derail the election and his coalition, warning that some leaders use military operations as a bargaining chip. Likud called his partners supporters of terrorism and urged his MKs to vote against; Smotrich threatened dissenters with history's black pages. Netanyahu wrote: we don't resign, we fight.",
      impact:
        "A caretaker strike now carries higher political cost.",
    },
    {
      id: 4,
      direction: 'de-escalating',
      importance: 'high',
      source: "CENTCOM via Reuters and Times of Israel; Sean Parnell and Hossein Mohebbi via Iran International liveblog",
      event: "CENTCOM attributes the F-16 loss to a US aircraft",
      summary:
        "CENTCOM's preliminary assessment says the F-16's pilot ejected on Friday after incorrect targeting by another US aircraft in a highly dynamic environment marked by IRGC drone and missile threats; the pilot is in good condition. Pentagon spokesman Sean Parnell says the term friendly fire is being retired. IRGC spokesman Mohebbi mocked the finding as a limited and precise strike.",
      impact:
        "No casus belli from the F-16.",
    },
    {
      id: 5,
      direction: 'escalating',
      importance: 'high',
      source: "CENTCOM via Iran International liveblog and Gulf News",
      event: "US aircraft disables the tanker Fogas in the Gulf of Oman",
      summary:
        "CENTCOM says a US aircraft struck the Angola-flagged M/T Fogas after its crew repeatedly disregarded warnings while trying to breach the blockade; no injuries were reported. CENTCOM says the blockade has redirected 166 vessels, disabled seven and kept more than $35 billion of 2026 crude exports from Tehran.",
      impact:
        "US enforcement by force continues.",
    },
    {
      id: 6,
      direction: 'escalating',
      importance: 'high',
      source: "Iranian Navy via Tasnim; IRGC Navy via Iran International liveblog; UKMTO via Gulf News",
      event: "Iran claims two mine strikes; UKMTO logs two incidents",
      summary:
        "Iran's navy says a tanker that switched off its transponder and entered a restricted zone hit a mine in the eastern strait; the IRGC Navy reports a second mine strike. UKMTO says a tanker at anchor near Hormuz was struck by an unknown projectile, crew safe, and reports an LPG tanker incident with unidentified military forces off Sohar.",
      impact:
        "Four incidents, no vessel named.",
    },
    {
      id: 7,
      direction: 'escalating',
      importance: 'medium',
      source: "Ali Ozmaei via Tasnim; hormuz.now",
      event: "IRGC Navy chief says Hormuz is effectively closed",
      summary:
        "IRGC Navy commander Ali Ozmaei says traffic has fallen to five or six vessels a day from about 130 and invites US officials who claim free passage to come and see. hormuz.now counts ten AIS-visible tanker crossings in seven days, 1.4 a day against 47.6, 55 in 30 days and no LNG or LPG carrier in seven days.",
      impact:
        "Both counts describe a shut strait.",
    },
    {
      id: 8,
      direction: 'escalating',
      importance: 'high',
      source: "Saudi civil defence and Turki al-Maliki via Times of Israel; Al Jazeera; Gulf News",
      event: "Houthi drone hits Riyadh's Al Faisaliah Tower",
      summary:
        "A drone struck the 267-metre tower on Sunday evening; Saudi civil defence reports limited damage and no injuries. Houthi spokesman Saree called it retaliation for coalition strikes on Sanaa, where the coalition says it hit a ballistic-missile launch platform and Houthi media report the al-Sabaha fuel station struck. GCC chief AlBudaiwi called it terrorism.",
      impact:
        "The second Riyadh tower hit in four days.",
    },
    {
      id: 9,
      direction: 'escalating',
      importance: 'low',
      source: "Hakan Fidan and Iranian Civil Aviation Authority via Gulf News; Times of Israel",
      event: "Turkey supplies Saudi air defence; Riyadh accuses Tehran",
      summary:
        "Turkish Foreign Minister Hakan Fidan says Ankara has given Saudi Arabia air-defence support under the Mecca Alliance. At the Doha Forum, Saudi envoy Manal Radwan accused Iran of facilitating the Houthis. Iran's aviation authority warned operators of misidentification risks over the Gulf of Oman and northern Arabian Sea until 10 January.",
      impact:
        "Regional states are drawn into Saudi defence.",
    },
    {
      id: 10,
      direction: 'escalating',
      importance: 'medium',
      source: "John Ratcliffe and Kpler via Iran International",
      event: "CIA chief says Iran's oil income ends by year-end",
      summary:
        "CIA Director John Ratcliffe told the Reagan National Defense Forum that Iran will lose all oil revenue by the end of 2026 for the first time in 47 years, that the IRGC effectively runs Iran and could remove Mojtaba Khamenei, and that Washington does not need an agreement. Kpler's Homayoun Falakshahi puts the cut-off at mid-December.",
      impact:
        "Washington bets on economic exhaustion.",
    },
    {
      id: 11,
      direction: 'mixed',
      importance: 'medium',
      source: "Abbas Araghchi and Ishaq Dar via Tasnim; Johann Wadephul via Iran International liveblog",
      event: "Araghchi says Iran's proposal is on the table and doctrine unchanged",
      summary:
        "Araghchi says Iran remains in the NPT and has not changed its nuclear doctrine despite internal debate, that its proposal is on the table, and that Iran would hit US bases rather than neighbours if attacked. He met Pakistan's Ishaq Dar in Doha. Germany's Wadephul says the sides appear to be moving toward common ground.",
      impact:
        "Talk of talks, no meeting.",
    },
    {
      id: 12,
      direction: 'escalating',
      importance: 'low',
      source: "Mostafa Izadi via Tasnim; Iran International",
      event: "IRGC claims strategic-level missile output; Croatia expels IRGC attaché",
      summary:
        "IRGC deputy commander Mostafa Izadi says missile and air-defence production has reached a strategic level and drone output exceeds operational needs. Iran International, citing Le Point, reports that Croatia expelled an IRGC colonel serving as military attaché in Zagreb over alleged sabotage plots in Europe; Iran summoned Azerbaijan's ambassador over Aliyev's White House remarks.",
      impact:
        "Reconstitution claims and European pushback.",
    },
    {
      id: 13,
      direction: 'mixed',
      importance: 'low',
      source: "Joseph Aoun via Times of Israel; Ghalibaf and Nabih Berri via Tasnim",
      event: "Aoun warns against escalation; Berri calls Hezbollah ties strategic",
      summary:
        "Aoun said free expression cannot come at the expense of security as pro-Hezbollah protests entered a fifth day; 13 people have been charged over a seized explosives cache and the interior minister says grenades were thrown at security forces. In a call with Ghalibaf, Berri called Amal-Hezbollah ties brotherly and strategic.",
      impact:
        "Tehran patches its Lebanese rift.",
    },
  ],
  casualties: {
    us: {
      cumulative: "KIA: 23 · WIA: 865 (Pentagon DCAS: Epic Fury 15 / 417 + overseas operations 8 / 448; a CBS-reported 11 enemy fire + 12 nonhostile split and the 18 Epic Fury dead cited by Hegseth and a Trump-posted chart are held apart)",
      delta: "+0 KIA, +0 WIA",
      status:
        "No change. CENTCOM says the F-16 pilot is in good condition. No Pentagon casualty update was located; the sixty-seventh cycle with no disclosure statement.",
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
        "No new official war toll. Iran reports no casualties with its mine claims; Mousavi's nearly 7,200 and Darzi's 5,000-plus stay held apart.",
    },
    other: {
      cumulative: "KIA: 3,719+ · WIA: 11,222+ (Yemen, Iraq, Gulf states, maritime)",
      delta: "+0 KIA, +0 WIA",
      status:
        "No adoption. No injuries at Al Faisaliah Tower, aboard the Fogas or on the UKMTO-reported tanker; no casualty figure accompanies the Sanaa strikes.",
    },
  },
  exec:
    "Gadi Eisenkot told President Isaac Herzog on Sunday, less than three hours before his mandate expired, that he has formed a government: a 47-seat minority \"emergency government\" that Ra'am and the Joint List, with 19 seats between them, are prepared to back in a confidence vote. United Torah Judaism has not joined; its chairman Yaakov Asher reportedly says its MKs would vote against if the vote comes before a deal. Eisenkot accused Benjamin Netanyahu's camp of pushing a renewed confrontation with Iran to derail him; Netanyahu replied, \"We don't resign, we fight.\" The Knesset must hold the vote within seven days of the speaker's notice. CENTCOM's preliminary assessment says the F-16 lost on 4 December went down after \"incorrect targeting by another US aircraft\"; the pilot is in good condition, and the Pentagon is retiring the term \"friendly fire\". At sea, CENTCOM says a US aircraft disabled the Angola-flagged tanker Fogas in the Gulf of Oman; Iran's navy and the IRGC say two more tankers hit mines; UKMTO reports a tanker struck by a projectile at anchor near Hormuz, crew safe. IRGC Navy commander Ali Ozmaei says the strait is \"effectively closed\"; hormuz.now counts 1.4 tanker crossings a day against 47.6 and no LNG carrier in seven days. A Houthi drone hit Riyadh's Al Faisaliah Tower after the Saudi-led coalition struck targets in Sanaa; Saudi civil defence reports limited damage and no injuries. CIA Director John Ratcliffe says Iran's oil revenue will dry up by year-end and that Washington does not need a deal; Abbas Araghchi says Iran's proposal is on the table and its nuclear doctrine unchanged. In Lebanon, President Joseph Aoun warned against escalation. The probability holds at 4.",
  implications: [
    {
      title: "Eisenkot's emergency government moves the Iran decision into a confidence vote",
      body:
        "Under the multi-clock framework, the active-deadline clock reset rather than expired. Eisenkot beat his mandate by less than three hours, and the decisive date is now the confidence vote: Knesset Speaker Matan Kahana must notify the plenum, which then has seven days, though the law sets no deadline for the notice itself. The arithmetic favours him: 47 seats plus the 19 of Ra'am and the Joint List make 66, above the 61-seat mark and enough for a simple majority even if UTJ's seven vote against, as Yaakov Asher reportedly threatens. The coalition-clock prior reaches its decisive stage. The weak points are internal: Chili Tropper reportedly weighed resigning over reliance on the Joint List, Likud urged Eisenkot's MKs to vote against rather than abstain, and Bezalel Smotrich promised dissenters \"the black pages\" of history. Netanyahu's \"We don't resign, we fight\" signals a campaign to peel off votes. For Iran policy, the caretaker-risk prior weakens again. Eisenkot publicly linked reports that Netanyahu pushed a renewed confrontation with Iran to the coalition fight, warning that some leaders use military operations \"as a bargaining chip\". That raises the political cost of a caretaker strike in the days before the vote; it does not remove the risk, it makes the window short and contested. No Iran policy has yet been stated by the incoming government. The security-establishment-restraint prior holds, and the Times of Israel's report of Iran-linked hackers threatening Eisenkot's daughter shows Tehran is not a bystander to the transition.",
    },
    {
      title: "The F-16 is closed as fratricide; the sea war is not",
      body:
        "The interceptor clock steadied while the energy-infrastructure clock worsened. CENTCOM's preliminary finding of \"incorrect targeting by another US aircraft\" settles Day 282's four competing stories in favour of the friendly-fire account and confirms the mutual-off-ramp prior: Washington chose an embarrassing admission over a casus belli. The IRGC's Hossein Mohebbi answered by parodying CENTCOM's format and labelling the loss a \"limited and precise strike\"; that is mockery rather than a claim Tehran is pressing, so the prior is retired as resolved. The sea moved the other way. In one day the US disabled the Fogas, Iran's navy and the IRGC claimed two mine strikes on tankers using routes Iran forbids, and UKMTO logged a projectile strike on an anchored tanker and an incident between an LPG carrier and unidentified military forces off Sohar. Both blockades are now enforced by force against third-party hulls, strengthening the mines-as-enforcement and blockade-as-trigger priors. Ozmaei's \"effectively closed\", five or six vessels a day against 130, sits above hormuz.now's AIS floor of 1.4 tankers a day; the gap reflects vessel types and dark transits, and both describe a shut strait. The economic-coercion-substitutes prior strengthens: Ratcliffe says Iran's oil income ends by December and that Washington needs no deal, and Kpler's Homayoun Falakshahi puts the cut-off at mid-December. Against that, Araghchi says Iran's proposal is on the table, and Germany's Johann Wadephul, per Iran International, sees movement toward common ground amid sequencing disputes. That is optimism without a meeting; the probability holds at 4.",
    },
    {
      title: "Taiwan: an AIS floor and a Riyadh skyline",
      body:
        "No fresh Taiwan-specific development today; prior assessments hold. hormuz.now counts ten AIS-visible tanker crossings in seven days, 1.4 a day against a 47.6 baseline, 55 in 30 days, and no LNG or LPG carrier in seven days, with two LNG crossings in 30; IMF PortWatch tonnage is still 0.6% of normal. No fresh Brent settlement was located this cycle; Friday's $91.63 is the last figure carried. The oil-priced-as-surplus versus gas-shut prior holds. Two developments matter for CPC and Taipower. First, the Houthi drone strike on Al Faisaliah Tower, the second Riyadh office tower hit in four days, keeps the second-chokepoint and energy-infrastructure priors live for Saudi supply that bypasses Hormuz; Turkey's Hakan Fidan says Ankara has supplied air-defence support. Second, Ratcliffe's year-end revenue cliff for Tehran raises the chance that Iran escalates against Gulf exports rather than accepts terms, the scenario in which Qatari LNG, which has no bypass, stays shut beyond the end-December force majeure. Markers: the Knesset confidence vote, the first LNG crossing in more than a week, a QatarEnergy update, the 11 December US funding date and Taiwan's unpassed supplementary budget.",
    },
  ],
  casualtyNotes: {
    us:
      "No change. CENTCOM's preliminary assessment attributes the F-16 loss to incorrect targeting by another US aircraft; the pilot is in good condition. The 11/12 split and the 18 Epic Fury dead (Hegseth; a Trump-posted chart) stay held apart from the 15/8 series. The Fogas strike caused no reported injuries.",
    israel:
      "No addition. No Iran-front or Lebanon-front casualty was located in this cycle. Israel says it killed Hamas commander Nafez Sabih in Gaza; Gaza is outside this series.",
    iran:
      "No new official war toll. Mousavi's nearly 7,200 dead, the Red Crescent's 428 children and Darzi's 5,000-plus are held apart. HRANA's series (at least 2,003 executions to 8 October) carries unmerged; no fresh HRANA update was located.",
    other:
      "No adoption. Saudi civil defence reports no injuries at Al Faisaliah Tower; UKMTO says the anchored tanker's crew are safe; no casualty figure accompanies the Sanaa strikes. Lebanon's injured security personnel (more than 80, per Prime Minister Salam) are domestic unrest, outside the war series.",
  },
};

export default data;
