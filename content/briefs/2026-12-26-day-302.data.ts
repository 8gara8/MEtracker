import type { BriefData } from '@/lib/brief-data';

const data: BriefData = {
  escalation: {
    direction: 'escalating',
    risk7d: 'critical',
    spillover: 'critical',
    rationale: {
      direction:
        "Escalating at sea and in rhetoric. A tanker is hit off Saudi Arabia's Al Jubail, Iran claims more mine strikes, a Kataib Hezbollah drone attack targets a US base in Kuwait, and the IRGC threatens US AI data centres and a multi-year Gulf energy shutdown.",
      risk7d:
        "Critical. Trump says there is no immediate plan to strike but warns Iran 'won't be around very long'; Iran's revenge for the 21 December strike in Iraq is under way through militias, and Israel and the US are setting up a strategic forum on war goals.",
      spillover:
        "Critical. Attacks now reach Saudi Arabia's Gulf coast, Kuwait blames drones launched from Iraq, Saudi Arabia, Bahrain and Jordan condemn the attack, and air strikes hit Yemen's Ras Isa port.",
    },
  },
  events: [
    {
      id: 1,
      direction: 'escalating',
      importance: 'high',
      source: "UKMTO via Anadolu Agency",
      event: "Tanker hit 66 nautical miles off Al Jubail",
      summary:
        "UKMTO says a tanker was struck by an unknown projectile at about 12:30 GMT on 25 December, 66 nautical miles north-east of Saudi Arabia's Al Jubail. The resulting fire was extinguished, all crew are safe and no environmental impact was reported. The vessel was not named and no one has claimed the attack.",
      impact:
        "Attacks reach Saudi Arabia's Gulf coast.",
    },
    {
      id: 2,
      direction: 'escalating',
      importance: 'high',
      source: "Iranian Army and IRGC Navy via Tasnim; Scott Bessent via Gulf News and Breitbart; AFP via Iran International liveblog",
      event: "Iran claims more tankers struck mines",
      summary:
        "Iran's army says \"non-compliant\" tankers concealing their positions struck mines in the eastern strait on Thursday night; the IRGC Navy says two tankers hit mines in the eastern strait and north of Ghannam Island while smuggling oil, and that leaving the strait does not end violators' responsibility. No vessel is named; Bessent rejects the claims and an AFP analysis found no evidence of mine strikes.",
      impact:
        "Enforcement framed as anti-smuggling; unverified.",
    },
    {
      id: 3,
      direction: 'escalating',
      importance: 'high',
      source: "Kuwaiti, Saudi, Bahraini and Jordanian governments via Iran International liveblog; Times of Israel liveblog",
      event: "Kataib Hezbollah claims drone attack on US base in Kuwait",
      summary:
        "Kataib Hezbollah claimed a drone attack on a US base in Kuwait in response to \"recent American aggression against Iraq\". Kuwait's Foreign Ministry called it \"heinous\", said the drones were launched from Iraqi territory and urged Baghdad to act. Saudi Arabia called it \"a dangerous escalation\", Bahrain \"terrorist attacks\"; Jordan and the Muslim World League also condemned it.",
      impact:
        "Militia retaliation for the 21 December strike.",
    },
    {
      id: 4,
      direction: 'escalating',
      importance: 'high',
      source: "Hossein Mohebbi, Ahmad Vahidi and the IRGC via Tasnim; Iran International",
      event: "IRGC threatens AI data centres and a Gulf energy shutdown",
      summary:
        "IRGC spokesman Hossein Mohebbi said renewed strikes would halt 25 million barrels of oil and 2 billion cubic metres of gas a day for two to three years and turn US AI centres \"to ashes\"; he said US carriers stay 700 km away. IRGC commander Ahmad Vahidi promised a \"crushing and swift response\". The IRGC also issued a Christmas message to Americans.",
      impact:
        "Deterrence by threatened energy denial.",
    },
    {
      id: 5,
      direction: 'mixed',
      importance: 'high',
      source: "Donald Trump via the Mirror (AOL) and Breitbart",
      event: "Trump: Iran 'won't be around very long', but no immediate plan",
      summary:
        "At a Christmas Eve event at Mar-a-Lago, Trump said \"we control the Hormuz Strait\" and that if Iran does not behave \"they won't be around very long\", while saying \"there's no immediate plan\". He dismissed reports of Nvidia chips in Iranian drones. Breitbart notes CENTCOM disabled an eighth blockade-runner on 22 December, with 175 ships redirected.",
      impact:
        "Threats rise; strike decision still January.",
    },
    {
      id: 6,
      direction: 'mixed',
      importance: 'medium',
      source: "Gadi Eisenkot via Iran International; Times of Israel liveblog",
      event: "Israel and US to set up strategic forum on war goals",
      summary:
        "Eisenkot said Israel and the US agreed a strategic forum on war objectives after his Mar-a-Lago talks, and that his government will reassess objectives on all fronts \"in the coming weeks\". Ynet reports they agreed nuclear, missile and chemical red lines and excluded regime change. Defence Minister Avigdor Liberman asked the attorney general to examine Netanyahu's last-minute Iran strike directive.",
      impact:
        "Coordination tightens; strikes deferred.",
    },
    {
      id: 7,
      direction: 'mixed',
      importance: 'medium',
      source: "Abbas Araghchi via Tasnim and TASS; Masoud Pezeshkian via Tasnim",
      event: "Araghchi: Hormuz reopens when the war ends",
      summary:
        "In Tashkent, Araghchi said Iran \"cannot be blockaded or isolated\", that the strait reopens \"once the aggression stops\" and that the US-based regional security architecture \"has collapsed\". Pezeshkian told Macron that \"a situation of neither war nor peace\" cannot support negotiations, rejected the French cyberattack allegations and offered expert-level talks with Europeans.",
      impact:
        "No movement on terms.",
    },
    {
      id: 8,
      direction: 'mixed',
      importance: 'medium',
      source: "Gholamhossein Darzi via Tasnim; Iran International liveblog",
      event: "Iran asks UN to condemn 21 December US strike in Iraq",
      summary:
        "Iran's UN ambassador Gholamhossein Darzi wrote to the Security Council and Secretary-General calling the 21 December US drone strike in southern Iraq a \"cowardly terrorist act\" that killed four Iranians and one Iraqi, and demanding reparations. Axios, citing a US official, reported four Iranians killed; the Pentagon declined to comment.",
      impact:
        "Legal case for retaliation.",
    },
    {
      id: 9,
      direction: 'mixed',
      importance: 'medium',
      source: "Ali al-Zaidi via Al Jazeera; Haider al-Aboudi and ISW/CTP via Iran International",
      event: "Iraq deploys forces nationwide; delegation to Tehran",
      summary:
        "Prime Minister Ali al-Zaidi said security forces will be \"present throughout Iraq\" and aims to end uncontrolled weapons within six months. A delegation led by Hadi al-Amiri is due in Tehran, though Amiri's office says he was not consulted. ISW and CTP judge Iran or allied militias likely behind at least seven tanker attacks since 15 December; activists call a protest at Iran's embassy.",
      impact:
        "Baghdad squeezed from both sides.",
    },
    {
      id: 10,
      direction: 'escalating',
      importance: 'medium',
      source: "Saudi-led coalition and Al Masirah via Iran International and Times of Israel liveblogs",
      event: "Air strike hits fuel ship at Ras Isa",
      summary:
        "An air strike hit a vessel unloading fuel at the Houthi-held Ras Isa port, according to Yemeni military sources cited by Reuters; Houthi-run Al Masirah says two were killed and ten wounded and blames the coalition. The coalition said it struck Houthi missile and drone assembly sites and destroyed a drone heading for Riyadh.",
      impact:
        "Saudi-Houthi front active.",
    },
    {
      id: 11,
      direction: 'escalating',
      importance: 'medium',
      source: "Human Rights Activists in Iran via Iran International; Hengaw",
      event: "HRA counts 1,303 executions in 2026",
      summary:
        "HRA's preliminary annual report counts at least 1,303 executions in 2026, 41 linked to the January protests, and 258 death sentences, up 53.6%. It puts war dead since 28 February at 3,620, including 1,634 civilians and 381 children. Hengaw reports a 26-year sentence for student Hesam Bakhshi over the protests.",
      impact:
        "Repression before the anniversary.",
    },
    {
      id: 12,
      direction: 'mixed',
      importance: 'medium',
      source: "Trading Economics; hormuz.now",
      event: "Brent near $90.8; AIS shows 2.4 tankers a day",
      summary:
        "Trading Economics shows Brent at about $90.8 on 24 December, down about 0.6% on the week, with futures closed for Christmas. hormuz.now logs 17 tanker crossings in seven days, 2.4 a day against 47.6, among 55 commercial ships, with no LNG carrier in 30 days and Ras Laffan at 17% of normal.",
      impact:
        "Oil steady; LNG at zero.",
    },
  ],
  casualties: {
    us: {
      cumulative: "KIA: 23 · WIA: 865 (Pentagon DCAS: Epic Fury 15 / 417 + overseas operations 8 / 448; a CBS-reported 11 enemy fire + 12 nonhostile split and the 18 Epic Fury dead cited by Hegseth and a Trump-posted chart are held apart)",
      delta: "+0 KIA, +0 WIA",
      status:
        "No change. No US casualties were reported in the Kuwait drone attack; no Pentagon casualty update was located, the eighty-third cycle with no disclosure statement. Port Shuaiba's reported 6 killed and 43 wounded stay held apart.",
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
        "No new official war toll. HRA's preliminary annual report gives at least 3,620 war dead, including 1,634 civilians, below the 3,636+ carried; the carried figure is kept pending reconciliation.",
    },
    other: {
      cumulative: "KIA: 3,724+ · WIA: 11,245+ (Yemen, Iraq, Gulf states, maritime)",
      delta: "+0 KIA, +0 WIA",
      status:
        "No addition. The Jubail tanker crew are safe. Al Masirah's 2 killed and 10 wounded at Ras Isa and the four Iranians and one Iraqi killed in the 21 December strike in Iraq are held apart.",
    },
  },
  exec:
    "On the war's 302nd day, the shipping war crept up the Gulf's western shore while Washington and Tehran traded threats and Israel formalised a joint planning forum with the US. A tanker was hit by an unknown projectile 66 nautical miles north-east of Saudi Arabia's Al Jubail on 25 December, according to UKMTO via Anadolu; the fire was put out and the crew are safe. Iran's army and the IRGC Navy claimed more tankers struck mines, two of them north of Ghannam Island and, the IRGC says, smuggling oil; none was named, Gulf News reports Iran now counts 12 or 14 vessels in two days, and Treasury Secretary Scott Bessent rejected the claims. Kataib Hezbollah claimed a drone attack on a US base in Kuwait in revenge for a US strike in southern Iraq; Kuwait said the drones came from Iraq, and Saudi Arabia, Bahrain and Jordan condemned the attack. IRGC spokesman Hossein Mohebbi threatened US AI data centres in the region and warned that renewed strikes would halt 25 million barrels a day of Gulf oil for two to three years. President Trump said Iran \"won't be around very long\" if it does not \"behave\", but repeated there is \"no immediate plan\" to strike. Prime Minister Gadi Eisenkot said Israel and the US will set up a strategic forum on war goals. Foreign Minister Abbas Araghchi said Hormuz reopens only when the war ends. Iraq's prime minister said security forces will deploy nationwide as a delegation prepares to go to Tehran. Brent last settled near $90.8 before the Christmas close; hormuz.now logs 2.4 tankers a day against 47.6 and no LNG carrier in 30 days. The probability holds at 3.",
  implications: [
    {
      title: "Threats without a trigger: both capitals escalate in words while the strike clock stays parked in January",
      body:
        "Under the multi-clock framework, the active-deadline clock stayed parked in January while both capitals raised the rhetorical temperature. President Trump told a Christmas Eve event at Mar-a-Lago that Iran \"won't be around very long\" if it does not \"behave\" and that the US controls \"the Hormuz Strait\", yet repeated there is \"no immediate plan\" to strike; the Mirror and Breitbart carry the same remarks. Tehran answered in kind. IRGC spokesman Hossein Mohebbi said renewed strikes would cost the region 25 million barrels of oil and 2 billion cubic metres of gas a day, and 75 million tonnes of fertiliser a year, for two to three years, and threatened to turn US AI data centres \"to ashes\"; IRGC commander Ahmad Vahidi promised a \"crushing and swift response\". Under the claim-plus-counter rule these are threats, not demonstrated capabilities, though Iran International notes drones hit Amazon data centres in the UAE and Bahrain in March. The negotiation-capacity clock did not move. Foreign Minister Abbas Araghchi said in Tashkent that Hormuz reopens \"once the aggression stops\", that Iran \"cannot be blockaded\" and, per TASS, that the US-based security architecture \"has collapsed\". President Masoud Pezeshkian told Emmanuel Macron that \"a situation of neither war nor peace\" cannot support negotiation, while offering expert-level talks with Europe. The sequencing-wall and deterrence-instead-of-deal priors hold: each side states terms the other must accept first, and no channel was reported.",
    },
    {
      title: "The squeeze spreads up the Gulf, and Baghdad is struck from one side and pressed from the other",
      body:
        "The energy-infrastructure clock worsened. UKMTO, relayed by Anadolu, reports a tanker hit by an unknown projectile 66 nautical miles north-east of Al Jubail, carrying the attacks up Saudi Arabia's Gulf coast; the fire was put out, the crew are safe and no one claimed it. Iran's army said \"non-compliant\" tankers hiding their positions struck mines in the eastern strait, and the IRGC Navy said two tankers north of Ghannam Island were smuggling oil, warning that leaving the strait does not end \"violators' responsibility\". Under the claim-inflation prior the count stays unverified: no vessel is named, Bessent rejects the claims, and an AFP analysis of about 200 attacks, cited by Iran International, found no evidence of mine strikes. The toll-institutionalization prior takes a sharper form: Iran now frames enforcement as policing smuggling, beyond the strait itself. Iraq is the second front. Kataib Hezbollah claimed a drone attack on a US base in Kuwait in revenge for the 21 December US strike that, Iran's UN envoy says, killed four Iranians and one Iraqi; Kuwait said the drones came from Iraqi territory, and Saudi Arabia called it \"a dangerous escalation\". Prime Minister Ali al-Zaidi replied that security forces will be \"present throughout Iraq\" and uncontrolled weapons will end within six months, while ISW and CTP judge Iran or its militias likely behind at least seven tanker attacks since 15 December. The proxy-erosion and mediator-as-co-belligerent priors strengthen.",
    },
    {
      title: "Taiwan: tanker flow up slightly, LNG still at zero",
      body:
        "No fresh Taiwan-specific development surfaced; prior assessments are unchanged. hormuz.now's update at 23:12 UTC on 25 December logs 17 tanker crossings in seven days, 2.4 a day against 47.6 before the crisis and up from 2.1 a day earlier, among 55 commercial ships; there was no LNG or LPG carrier in seven days and no LNG carrier in 30 days. Ras Laffan port calls stay at 17% of normal and tanker tonnage at 1.9%. IMF PortWatch data to 18 December, shown on the same page, put exports from Yanbu, Saudi Arabia's Red Sea outlet, at zero. Trading Economics shows Brent at about $90.8 on 24 December, down about 0.6% on the week, with futures closed for Christmas. The oil-priced-as-surplus versus gas-shut prior holds: the IRGC's threat of a multi-year Gulf shutdown met a closed holiday market, while Gulf LNG flows stay at zero. For Taiwan, which imports nearly all its energy, the marker remains QatarEnergy's force majeure, due to lapse on 31 December; Qatar's letter to the UN Security Council calling the Al Shamal attack \"a hostile act\" makes an extension likelier than a lifting. Markers: a QatarEnergy statement, the first LNG crossing on AIS and Taiwan's supplementary budget.",
    },
  ],
  casualtyNotes: {
    us:
      "No change. No US casualties were reported in the Kataib Hezbollah drone attack on a US base in Kuwait, and no Pentagon casualty update was located. The Port Shuaiba figures, the 11/12 split and the 18 Epic Fury dead stay held apart. Iran's claimed MQM-170 downing involves no personnel.",
    israel:
      "No addition. No Iran-front or Lebanon-front casualty was located.",
    iran:
      "No new official war toll. HRA's preliminary annual report gives at least 3,620 war dead since 28 February, including 1,634 civilians and 381 children; that is below the 3,636+ HRANA figure carried, so the carried figure is kept pending reconciliation. HRA also counts at least 1,303 executions in 2026, 41 protest-linked. The four Iranians Iran says died in the 21 December US strike in Iraq stay held apart.",
    other:
      "No addition. The crew of the tanker hit off Al Jubail are safe. Houthi-run Al Masirah's 2 killed and 10 wounded at Ras Isa, blamed on the coalition, and the Iraqi killed in the 21 December US strike, per Iran's UN letter, stay held apart pending confirmation.",
  },
};

export default data;
