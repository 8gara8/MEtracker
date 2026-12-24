import type { BriefData } from '@/lib/brief-data';

const data: BriefData = {
  escalation: {
    direction: 'escalating',
    risk7d: 'critical',
    spillover: 'critical',
    rationale: {
      direction:
        "Escalating at sea. Iran's army claims 11 vessels mined in two days, a projectile hits the Al Tarf off Oman with two crew missing, the IRGC claims a 60th MQ-9, and Israel is reported to be preparing a campaign to support the US blockade.",
      risk7d:
        "Critical. Trump's strike pause holds, but Iran says its demands will rise with escalation and threatens responses without geographic limits, Israel prepares to join the blockade, and Iran's revenge for Dhi Qar is still pending.",
      spillover:
        "Critical. Attacks reach Oman's coast at Shinas, Sohar and Khasab; Kuwait engages hostile drones; the Houthis claim strikes on Yanbu and Riyadh; and Iraq counts about $700 million in tanker losses after deadly blasts at Jurf al-Sakhar.",
    },
  },
  events: [
    {
      id: 1,
      direction: 'escalating',
      importance: 'high',
      source: "Iranian army via Tasnim; Al Jazeera liveblog; Scott Bessent via Iran International liveblog",
      event: "Iran claims 11 vessels mined in two days",
      summary:
        "Iran's army says four more tankers caught fire on mines between 10 pm Wednesday and early Thursday in the eastern strait and western Sea of Oman, bringing the two-day count to 11, and that the strait stays closed to \"non-compliant vessels\" until all Iran's demands are met. No vessel was named; the US disputes the claim and Bessent accused the IRGC of lying.",
      impact:
        "Mine coercion, still unverified.",
    },
    {
      id: 2,
      direction: 'escalating',
      importance: 'high',
      source: "India's Foreign Ministry via Al Jazeera; UKMTO via Gulf News live",
      event: "Al Tarf hit off Oman; two Indian crew missing",
      summary:
        "A projectile struck the Nicaragua-flagged tanker Al Tarf off Shinas; India's Foreign Ministry says eight crew were rescued, three injured and two are missing, and that \"these attacks must end\". UKMTO also logged a strike near Shinas, later corrected to a tug, multiple casualties 22 nautical miles north of Sohar and an attack north-east of Khasab.",
      impact:
        "Attacks spread along Oman's coast.",
    },
    {
      id: 3,
      direction: 'escalating',
      importance: 'medium',
      source: "IRGC via Tasnim and TASS",
      event: "IRGC claims 60th MQ-9 and fourth US unmanned boat",
      summary:
        "The IRGC Aerospace Force says a new air-defence system downed a 60th US MQ-9 over Jask, warning that distance from Iran's borders does not protect US forces. The IRGC Navy says it destroyed a US GARC unmanned surface vessel, the fourth seized or destroyed, and asks how the US can guarantee safe passage. No US confirmation.",
      impact:
        "Undisclosed-war prior extends.",
    },
    {
      id: 4,
      direction: 'escalating',
      importance: 'high',
      source: "Gadi Eisenkot and Roman Gofman via Iran International (Channel 12)",
      event: "Eisenkot readies Israel to support the US blockade",
      summary:
        "Channel 12 reports Eisenkot told his security cabinet Israel is preparing a military campaign to support the US naval blockade, prioritising target identification, after his first visit to Mossad headquarters, where director Roman Gofman said Israel is \"ready and want to fight\". Netanyahu says Likud would back forceful action; Eisenkot briefs him on Friday.",
      impact:
        "Israel joins the squeeze.",
    },
    {
      id: 5,
      direction: 'mixed',
      importance: 'medium',
      source: "Gadi Eisenkot and Lianne Pollak-David via Gulf News; Times of Israel liveblog",
      event: "Eisenkot: regime change 'cannot come from air strikes'",
      summary:
        "Eisenkot said a regime falls through \"economic pressure, a blockade and a process that must come from the people\", not air strikes; adviser Lianne Pollak-David told Fox News Israel's approach had been \"excessively military-focused\". Eisenkot held his first call with incoming Senate Majority Leader Chuck Schumer, whose Democrats want to end the war within 100 days.",
      impact:
        "Strategy shifts to pressure.",
    },
    {
      id: 6,
      direction: 'escalating',
      importance: 'high',
      source: "Senior security official and Reza Talaei-Nik via Tasnim; Mohsen Rezaei via Iran International liveblog",
      event: "Tehran says its demands will rise with escalation",
      summary:
        "A senior Iranian security official told Tasnim the 11 demands for resuming talks are \"neither fixed nor unchangeable\" and that Iran's response would be \"swift, firm and without limits\" against aggressors and hosts. Mohsen Rezaei warned of a response \"without geographic limits\"; Defence Ministry spokesman Reza Talaei-Nik rejected chemical-weapons allegations as a pretext.",
      impact:
        "Price of talks rises.",
    },
    {
      id: 7,
      direction: 'mixed',
      importance: 'medium',
      source: "Al Jazeera; US official via Iran International liveblog",
      event: "Five killed in blasts at Jurf al-Sakhar",
      summary:
        "Two vehicles exploded at Kataib Hezbollah's former stronghold of Jurf al-Sakhar, killing five, including group members, according to Reuters sources. AFP sources cite an air attack and Sabereen News blamed a US drone; a US official denied US involvement and Iraq's state news agency linked the blasts to a pipeline. Baghdad says 4,000 members have complied with disarmament.",
      impact:
        "Cause contested; proxy erosion continues.",
    },
    {
      id: 8,
      direction: 'mixed',
      importance: 'medium',
      source: "Iraqi government via Iran International and Times of Israel liveblogs; WSJ via Iran International",
      event: "Iraq counts $700 million in tanker losses",
      summary:
        "Iraq says tanker attacks have caused about $700 million in losses, involving 13 drones, and will send a delegation to Iran within two days. The WSJ reports Iranian oil smuggling is the top item in US Treasury talks with Baghdad; Michael Knights says Iran and its allies \"have to keep escalating\".",
      impact:
        "Baghdad squeezed from both sides.",
    },
    {
      id: 9,
      direction: 'escalating',
      importance: 'medium',
      source: "Kuwaiti General Staff and UAE Foreign Ministry via Gulf News live",
      event: "Kuwait engages drones; UAE backs Qatar over Al Shamal",
      summary:
        "Kuwait's General Staff said late on 24 December that air defences were countering hostile drone attacks and that explosions heard were interceptions. The UAE Foreign Ministry condemned the Iranian attack on the Qatari LNG carrier Al Shamal \"in the strongest terms\" as a grave threat to navigation and energy supplies.",
      impact:
        "Gulf front widens.",
    },
    {
      id: 10,
      direction: 'escalating',
      importance: 'medium',
      source: "Saudi-led coalition and Yahya Saree via Al Jazeera; Gulf News live",
      event: "Houthis claim Yanbu and Riyadh strikes",
      summary:
        "Coalition spokesman Turki al-Maliki said Saudi forces intercepted a ballistic missile aimed at the east and four drones aimed at Riyadh. Houthi spokesman Yahya Saree claimed hits on the Yanbu refinery, a Riyadh power station and a Riyadh refinery, and 156 Saudi air strikes. Taiz officials say Houthi attacks wounded 14 civilians.",
      impact:
        "Red Sea outlet threatened.",
    },
    {
      id: 11,
      direction: 'mixed',
      importance: 'low',
      source: "Emmanuel Macron and Masoud Pezeshkian via Gulf News live",
      event: "Macron presses Pezeshkian over 'hostile acts'",
      summary:
        "Macron said he conveyed France's \"strongest condemnation of Iran's hostile actions against France\" in a call with Pezeshkian, after Paris blamed the IRGC for cyberattacks. Pezeshkian's office called the allegations \"baseless and unfounded\".",
      impact:
        "European friction grows.",
    },
    {
      id: 12,
      direction: 'escalating',
      importance: 'medium',
      source: "UN Fact-Finding Mission via Iran International; Hengaw",
      event: "UN investigators accuse Iran of using war to crush dissent",
      summary:
        "Fact-finding mission chair Sara Hossain condemned Iran's \"instrumentalization of hostilities\" to deepen its crackdown; the mission says more than 130 protest-linked prisoners are on death row. Hengaw reports a new protest death sentence for Amirhossein Toghiani, the Supreme Court upholding Amirali Vesali's, and border guards killing a Baloch man.",
      impact:
        "Repression before the anniversary.",
    },
    {
      id: 13,
      direction: 'mixed',
      importance: 'medium',
      source: "Trading Economics; hormuz.now",
      event: "Brent near $90.5; AIS shows 2.1 tankers a day",
      summary:
        "Trading Economics shows Brent near $90.5 on 24 December, down about 0.1%, as the strike pause and a US crude build offset tanker attacks. hormuz.now logs 15 tanker crossings in seven days, 2.1 a day against 47.6, among 54 commercial ships, with no LNG carrier in 30 days.",
      impact:
        "Oil steady; LNG at zero.",
    },
  ],
  casualties: {
    us: {
      cumulative: "KIA: 23 · WIA: 865 (Pentagon DCAS: Epic Fury 15 / 417 + overseas operations 8 / 448; a CBS-reported 11 enemy fire + 12 nonhostile split and the 18 Epic Fury dead cited by Hegseth and a Trump-posted chart are held apart)",
      delta: "+0 KIA, +0 WIA",
      status:
        "No change. No US casualties were reported; no Pentagon casualty update was located, the eighty-second cycle with no disclosure statement. Port Shuaiba's reported 6 killed and 43 wounded stay held apart.",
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
        "No new official war toll and no HRANA update located. Protest-related death sentences and a Baloch man shot by border guards, reported by Hengaw, are held apart.",
    },
    other: {
      cumulative: "KIA: 3,724+ · WIA: 11,245+ (Yemen, Iraq, Gulf states, maritime)",
      delta: "+0 KIA, +3 WIA",
      status:
        "Three Al Tarf crew injured off Oman added. Two missing Al Tarf crew, the five killed at Jurf al-Sakhar (cause disputed), Houthi claims of dozens of casualties and 14 civilians wounded in Taiz are held apart.",
    },
  },
  exec:
    "On the war's 301st day, Iran's mine campaign and the attacks off Oman widened the shipping war while Israel's new government began preparing to join the US blockade. Iran's army claimed four more tankers caught fire on mines overnight, bringing to 11 the vessels it says were hit in two days, and said the strait stays closed to \"non-compliant vessels\" until all Iran's demands are met; no vessel was named, Al Jazeera reports the US disputes the mine claim, and Treasury Secretary Scott Bessent accused the IRGC of lying. Separately, a projectile hit the Nicaragua-flagged tanker Al Tarf off Shinas, Oman; India says three crew were injured and two are missing. The IRGC claimed its 60th MQ-9 drone over Jask and a fourth US unmanned boat; Washington has not confirmed either. Channel 12 reports Prime Minister Gadi Eisenkot told his security cabinet that Israel is preparing a military campaign to support the US blockade, after a Mossad visit, while he argued publicly that regime change \"cannot come from air strikes\". A senior Iranian security official said Tehran's 11 demands are \"neither fixed nor unchangeable\" and will rise with escalation. In Iraq, blasts killed five people at Kataib Hezbollah's former stronghold of Jurf al-Sakhar; a US official denied involvement, and Baghdad puts tanker-attack losses at about $700 million. Kuwait's air defences engaged hostile drones, and the Houthis claimed strikes on Saudi Arabia's Yanbu refinery and two Riyadh sites. Brent held near $90.5. hormuz.now logs 2.1 tankers a day against 47.6 and no LNG carrier in 30 days. The probability holds at 3.",
  implications: [
    {
      title: "Israel turns from strike-first to blockade-support, and Tehran raises its price",
      body:
        "Under the multi-clock framework, the negotiation-capacity clock worsened while the active-deadline clock stayed parked in January. Channel 12, relayed by Iran International, reports Eisenkot told his security cabinet that Israel is preparing a military campaign to support the US naval blockade, after a visit to Mossad headquarters. Under the claim-plus-counter rule this is a single-outlet report of cabinet remarks, not an announced operation; no Prime Minister's Office statement was located. Eisenkot's public line points the same way: he said regime change \"cannot come from air strikes\" but from \"economic pressure, a blockade and a process that must come from the people\", and his adviser Lianne Pollak-David told Fox News that Israel's approach had been \"excessively military-focused\". The security-establishment-restraint prior holds in form, with the blockade replacing a bombing campaign as the instrument, and the economic-coercion-substitutes prior strengthens. The coalition clock is steadier: Netanyahu says Likud would back Eisenkot if he acts forcefully, and Eisenkot held his first call with incoming Senate Majority Leader Chuck Schumer, whose Democrats want to end the war within 100 days of their majority. Tehran's answer was to raise its price. A senior security official told Tasnim the 11 demands are \"neither fixed nor unchangeable\", and Mohsen Rezaei warned of a response \"without geographic limits\". Defence Ministry spokesman Reza Talaei-Nik rejected the chemical-weapons allegations that underpin the US-Israeli red line. The sequencing wall holds.",
    },
    {
      title: "The mine war moves east of the strait, and Iraq becomes the second valve of the squeeze",
      body:
        "The energy-infrastructure clock worsened again. Iran's army now claims 11 tankers and other vessels caught fire on mines in two days, four of them overnight between the eastern strait and the western Sea of Oman, and says the waterway \"will not be reopened until all of Iran's demands are met\". Under the claim-inflation prior the count is unverified: Tasnim named no vessel, Al Jazeera reports the US disputes the mine claim and Bessent accused the IRGC of lying. What is documented sits east of Hormuz. UKMTO logged a projectile strike near Shinas, later corrected to a tug, a strike 22 nautical miles north of Sohar with multiple casualties and an attack 19 nautical miles north-east of Khasab; India's Foreign Ministry says three of the Al Tarf's crew were injured and two are missing, and that \"these attacks must end\". The mines-as-enforcement and second-chokepoint priors strengthen: the attacks fall on Oman's coast, beyond the strait itself. The IRGC's claims of a 60th MQ-9 over Jask and a fourth GARC unmanned boat, neither confirmed, extend the undisclosed-war prior. Iraq is the other valve. The WSJ, relayed by Iran International, reports Iranian oil smuggling is the top item in US Treasury talks with Baghdad, and Michael Knights says Iran and its allies \"have to keep escalating\". Baghdad counts about $700 million in tanker-attack losses from 13 drones and will send a delegation to Tehran. At Jurf al-Sakhar five people died in vehicle blasts that a US official says were not American and Iraq's state news agency links to a pipeline; Baghdad says 4,000 Kataib Hezbollah members have complied with disarmament. The proxy-erosion prior strengthens.",
    },
    {
      title: "Taiwan: oil steady, LNG at zero for a month",
      body:
        "No fresh Taiwan-specific development surfaced; prior assessments are unchanged, but the gas data worsened. hormuz.now's update at 23:11 UTC on 24 December logs 15 tanker crossings in seven days, 2.1 a day against 47.6 before the crisis, among 54 commercial ships, with no LNG or LPG carrier in seven days and no LNG carrier in 30 days. Ras Laffan port calls stay at 17% of normal and tanker tonnage at 1.9%. Trading Economics shows Brent near $90.5 on 24 December, down about 0.1%, as the US strike pause and an unexpected 0.828 million-barrel build in US crude stocks offset the tanker attacks. The oil-priced-as-surplus versus gas-shut prior holds in its sharpest form: a market that shrugs off 11 claimed mine strikes is pricing oil surplus, while LNG flows from the Gulf are at zero. Two points matter for Taiwan, which imports nearly all its energy: QatarEnergy's force majeure is due to lapse on 31 December, and with Qatar and the UAE now publicly blaming Iran for the Al Shamal attack an extension is likelier than a lifting; and the Houthi claim of a strike on Yanbu, unconfirmed by Riyadh, touches the Red Sea outlet that carries Saudi crude around Hormuz. Under the multi-clock framework the energy-infrastructure clock stays critical. Markers: a QatarEnergy statement, the first LNG crossing on AIS and Taiwan's supplementary budget.",
    },
  ],
  casualtyNotes: {
    us:
      "No change. No US casualties were reported, and no Pentagon casualty update was located. The Port Shuaiba figures, the 11/12 split and the 18 Epic Fury dead stay held apart. Iran's claimed 60th MQ-9 and fourth unmanned boat involve no personnel.",
    israel:
      "No addition. No Iran-front or Lebanon-front casualty was located.",
    iran:
      "No new official war toll and no HRANA update located. The UN Fact-Finding Mission reports more than 130 protest-linked prisoners on death row; Hengaw reports new protest death sentences and a Baloch man shot by border guards. These, HRANA's 4,555 named protest dead and the UN's at least 770 executions in 2026 stay held apart.",
    other:
      "Three Al Tarf crew injured off Shinas, Oman, are added (India's Foreign Ministry). Two missing Al Tarf crew are held apart pending confirmation. The five killed at Jurf al-Sakhar are held apart because the cause is disputed (air attack per AFP sources, pipeline incident per Iraq's state news agency, US involvement denied). Houthi claims of dozens of casualties from Saudi strikes and 14 civilians wounded in Taiz, inside Yemen's ground war, stay held apart.",
  },
};

export default data;
