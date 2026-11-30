import type { BriefData } from '@/lib/brief-data';

const data: BriefData = {
  escalation: {
    direction: 'mixed',
    risk7d: 'critical',
    spillover: 'critical',
    rationale: {
      direction:
        "Mixed. Trump publicly withholds a green light for an Israeli strike until a new government forms, while CENTCOM destroys an IRGC mine-laying drone boat and the Houthis hit a Saudi gas facility.",
      risk7d:
        "Critical, down from extreme. Washington reportedly waits until the new year, but Central Command stays on heightened readiness and the caretaker interval in Israel continues until a government is sworn in.",
      spillover:
        "Critical. Rezaei names Gulf data centres and US firms as targets, the Saudi-Houthi exchange continues, and Iraq's border and OPEC disputes put Baghdad under pressure from both sides.",
    },
  },
  events: [
    {
      id: 1,
      direction: 'de-escalating',
      importance: 'high',
      source: "Donald Trump via Times of Israel; Channel 12 and Prime Minister's Office via Times of Israel; Gulf News",
      event: "Trump says Israel should not strike Iran before a new government forms",
      summary:
        "Trump told Axios that Israel must first find out who the government is before striking Iran, and said he has given Netanyahu no green light. A senior US official told Channel 12 an unapproved strike would spell the end of the relationship. Central Command remains on heightened readiness; Axios reports Trump plans to wait until the new year.",
      impact:
        "The US decision window slides toward the new Congress.",
    },
    {
      id: 2,
      direction: 'mixed',
      importance: 'high',
      source: "Times of Israel; Gulf News; Jerusalem Post via Iran International liveblog",
      event: "Netanyahu denies pressing Eisenkot on a strike as coalition talks grind on",
      summary:
        "Netanyahu's office called reports that he pressed Eisenkot to back a strike totally false; the Jerusalem Post says Netanyahu reads Trump's delay as a decision against action. Yashar endorsed Trump's call for consensus. Eisenkot says Likud talks are at an impasse; Bennett agrees with Yashar on 90% of issues but awaits a draft deal with United Torah Judaism.",
      impact:
        "A narrow Eisenkot government remains the likeliest route to a cabinet.",
    },
    {
      id: 3,
      direction: 'escalating',
      importance: 'high',
      source: "CENTCOM via gCaptain and NewsNation; IRGC Navy and Hossein Mohebbi via Tasnim",
      event: "CENTCOM destroys an IRGC drone boat trying to lay mines in Hormuz",
      summary:
        "CENTCOM said US forces watched the IRGC launch an uncrewed surface vessel on 29 November and a US aircraft destroyed it with a precision munition before any mines were laid. It says primary transit routes remain clear and more than 4,000 vessels have crossed under US protection. The IRGC Navy says its control is absolute and the strait closed.",
      impact:
        "The mine threat is now evidenced by a US strike, not only Iranian claims.",
    },
    {
      id: 4,
      direction: 'escalating',
      importance: 'medium',
      source: "Mohsen Rezaei via Tasnim; Iran International",
      event: "Rezaei threatens US data centres and leaves Vance's letter unanswered",
      summary:
        "Supreme National Security Council secretary Mohsen Rezaei told CNN that a new US attack would bring a wider war on US economic targets in the region, including AI data centres. He said Trump must accept seven conditions, that Hormuz and the nuclear file are separate, and that he left a Vance letter unanswered. He predicted unrest and said Iranians may eat dirt but will not surrender.",
      impact:
        "Tehran widens its declared retaliation map while talks stay frozen.",
    },
    {
      id: 5,
      direction: 'escalating',
      importance: 'medium',
      source: "Scott Bessent and the Bank of England via Iran International liveblog; Iran International",
      event: "Bessent says Bank Sepah's UK arm has collapsed and promises more seizures",
      summary:
        "Treasury Secretary Scott Bessent said Bank Sepah's UK subsidiary had collapsed after UN and UK sanctions and that many more closures and seizures would follow over two weeks. The Bank of England said the subsidiary is unlikely to recover and will seek administration. Bessent compared the rial's slide past 3 million to the dollar to Weimar hyperinflation.",
      impact:
        "Financial pressure substitutes for strikes during the US pause.",
    },
    {
      id: 6,
      direction: 'escalating',
      importance: 'medium',
      source: "Yahya Saree and the coalition via Iran International liveblog; Al Jazeera liveblog; Gulf News",
      event: "Houthis hit a Khamis Mushait gas facility; coalition reports limited fire",
      summary:
        "Houthi spokesman Yahya Saree claimed a strike on a gas facility in Khamis Mushait causing large fires. The Saudi-led coalition said a drone caused a limited fire with no injuries and operations unaffected. Saudi Arabia issued and lifted two emergency alerts near the Yemen border. Mahdi al-Mashat set out Houthi peace terms relayed through Oman.",
      impact:
        "The second-chokepoint front keeps targeting Saudi energy sites.",
    },
    {
      id: 7,
      direction: 'mixed',
      importance: 'low',
      source: "Esmaeil Baghaei via GSM Global News and Gulf News; Sergei Shoigu via Newsquawk; Gulf News",
      event: "Iran welcomes Russia's Hormuz plan as Moscow offers to help",
      summary:
        "Foreign Ministry spokesman Esmaeil Baghaei welcomed Russia's proposal for Hormuz security arrangements without outside interference and referred to a possible Moscow meeting next month. Shoigu said Moscow had told the US and Iran it is willing to help. Pakistan's Ishaq Dar spoke with Abbas Araghchi; they agreed to meet at the ECO summit in Tehran.",
      impact:
        "Mediation offers multiply without a channel to Washington.",
    },
    {
      id: 8,
      direction: 'mixed',
      importance: 'medium',
      source: "Mohsen Al Mandalawi via Gulf News; Iraqi Oil Ministry via Shafaq News; Baghaei via Tasnim; Iran International",
      event: "Iraq denies OPEC suspension report as Tehran hardliners attack Baghdad",
      summary:
        "Reuters reported Iraq may suspend OPEC membership after Saudi officials rejected a 5.9 million barrel-a-day quota against an assessed 4.9 million; the Oil Ministry called the dispute purely technical. Hardline Iranian outlets compared Iraq's prime minister to Saddam over border closures. Baghaei said Iraqis are too wise to follow foreign wishes.",
      impact:
        "Baghdad is squeezed between Washington's land blockade and Tehran.",
    },
    {
      id: 9,
      direction: 'mixed',
      importance: 'low',
      source: "HRANA and Dadban via Iran International; Al Jazeera liveblog; Iran International liveblog",
      event: "Supreme Court upholds death sentence for blogger; blasts in Chabahar and Jask",
      summary:
        "HRANA and Dadban report Iran's Supreme Court upheld the death sentence of Bandar Abbas blogger Sevda Ebrahimi Shamsabadi, accused of photographing a missile impact site. Explosions were heard in Chabahar and Jask with no origin identified; Haalvsh reported a blast targeting three security-force vehicles near a Chabahar police station. No casualty figures were given.",
      impact:
        "Internal repression and southeastern insecurity both persist.",
    },
    {
      id: 10,
      direction: 'mixed',
      importance: 'medium',
      source: "IEA via Tasnim; Trading Economics; hormuz.now; EOS Risk Group via Al Jazeera",
      event: "IEA tallies the shock as AIS-visible crossings slip to 1.4 a day",
      summary:
        "The IEA's World Energy Outlook puts losses at about 2.8 billion barrels of oil and 60 billion cubic metres of gas. Brent quotes near $90.5 after a November loss near 19%. hormuz.now counts 10 tanker crossings in seven days against a 47.6-a-day baseline and one LNG carrier. EOS Risk Group counts six ships hit more than once.",
      impact:
        "Crude prices a surplus while visible strait traffic stays minimal.",
    },
  ],
  casualties: {
    us: {
      cumulative: "KIA: 23 · WIA: 865 (Pentagon DCAS: Epic Fury 15 / 417 + overseas operations 8 / 448; a CBS-reported 11 enemy fire + 12 nonhostile split and Hegseth's 18 Epic Fury dead are held apart)",
      delta: "+0 KIA, +0 WIA",
      status:
        "No change. No Pentagon casualty update was located. The sixty-first cycle with no disclosure statement.",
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
        "No new official war toll. The Chabahar blast on security vehicles carries no casualty figure; the Sirik fishing-boat owner, Mousavi's nearly 7,200 and Darzi's 5,000-plus stay held apart.",
    },
    other: {
      cumulative: "KIA: 3,719+ · WIA: 11,218+ (Yemen, Iraq, Gulf states, maritime)",
      delta: "+0 KIA, +0 WIA",
      status:
        "No change. The coalition reports no injuries from the Khamis Mushait drone fire.",
    },
  },
  exec:
    "Washington applied the brake on an Israeli strike. President Donald Trump told Axios that Israel should not strike Iran until a new government is in place (\"You have to find out who the government is\") and that caretaker Prime Minister Benjamin Netanyahu has no green light. A senior US official told Channel 12 that an unapproved Israeli strike would \"spell the end\" of Netanyahu's relationship with Trump; Netanyahu's office called reports that he pressed Gadi Eisenkot to back a strike \"totally false\". Central Command stays on heightened readiness, but Trump reportedly plans to wait until the new year. Eisenkot's Yashar endorsed Trump's position; Naftali Bennett said he agrees with Yashar on 90% of issues but will not sign before a draft deal with United Torah Judaism. At sea, CENTCOM said a US aircraft destroyed an IRGC uncrewed boat trying to lay mines on 29 November and that primary routes remain clear; the IRGC Navy replied that the strait is under its \"absolute\" control and closed. Security council secretary Mohsen Rezaei told CNN that Iran would hit US economic targets, including AI data centres, if attacked, and said he left a letter from Vice President JD Vance unanswered. Treasury Secretary Scott Bessent said Bank Sepah's UK arm has collapsed and promised more closures and seizures within two weeks. The Houthis struck a gas facility at Khamis Mushait; the coalition reported a limited fire and no injuries. Tehran welcomed Russia's Hormuz security proposal, and Iraq denied a report that it may suspend OPEC membership. hormuz.now counts 1.4 tanker crossings a day against 47.6 pre-crisis. No new casualties were adopted. Direction moves to mixed; the probability holds at 5.",
  implications: [
    {
      title: "Trump's brake moves the strike clock past the Israeli swearing-in and into the new year",
      body:
        "Under the multi-clock framework, the active-deadline clock slowed while the political-will clock tightened. Trump's condition that Israel first \"find out who the government is\" turns the coalition-clock prior into a stated US position, and his reported plan to wait until the new year pushes any decision toward the 3 January seating of a Democratic Congress; the Jerusalem Post reports Netanyahu reads the delay as effectively a decision against military action. The caretaker-risk prior does not retire. A senior US official's warning that an unapproved strike would \"spell the end\" of the relationship targets exactly that scenario, and Central Command stays on heightened readiness, so capability is unchanged while permission is withheld. Netanyahu's office denies pressing Eisenkot for a strike; the report and the denial are both claims. Eisenkot says talks with Likud are at an impasse, and Yashar backs Trump's call for broad consensus before war. Bennett says he agrees with Yashar on 90% of issues but will not sign before seeing a Yashar-United Torah Judaism draft; UTJ's rabbis will decide, and one Degel HaTorah leader is reportedly unimpressed. The mandate runs to 6 December, extendable by 14 days. A narrow Eisenkot government that defers to Washington would lower unilateral-strike risk; the security-establishment-restraint prior holds.",
    },
    {
      title: "CENTCOM hits a mine-layer as Tehran widens its target list to the US economy",
      body:
        "The energy-infrastructure clock moved on a US kinetic act rather than on Iranian claims. CENTCOM says it watched the IRGC launch an uncrewed surface vessel and destroyed it before any mines were laid, that primary routes remain clear, and that more than 4,000 vessels have crossed under US protection. The IRGC Navy's reply that its control is \"absolute\", and Hossein Mohebbi's line that ships running with transponders off do not make the strait open, restate the mines-as-enforcement prior. Neither account is independently verified; the gap between CENTCOM's protected transits and hormuz.now's 1.4 AIS-visible tankers a day suggests dark, escorted traffic. EOS Risk Group, cited by Al Jazeera, counts at least six ships hit more than once in two months, and King's College London's Alessio Patalano argues fewer transits make each target more exposed. Rezaei's CNN interview widens the retaliation-map prior to Gulf data centres, ties any deal to seven conditions and confirms the Vance letter went unanswered: the negotiation-capacity clock is stalled. Bessent's Bank Sepah announcement and promised two weeks of closures and seizures sharpen the economic-coercion-substitutes prior as Rezaei predicts unrest and concedes Iranians \"may eat dirt\". Shoigu's offer and Baghaei's welcome for Moscow's Hormuz plan add a mediator without leverage in Washington. The probability holds at 5.",
    },
    {
      title: "Taiwan: the IEA puts Asia at the centre of the shock as Brent slips near $90",
      body:
        "No fresh Taiwan-specific development today; prior assessments hold. The IEA's World Energy Outlook, relayed by Tasnim, puts losses so far at about 2.8 billion barrels of oil and 60 billion cubic metres of gas, and notes that roughly 80% of pre-crisis Hormuz oil and nearly 90% of its LNG went to Asia. Trading Economics quotes Brent near $90.5, and Iran International cites a February-contract settlement of $90.44 and a November loss near 19%; the step down from about $95 may partly reflect the contract roll, so the daily comparison is not clean. The oil-priced-as-surplus versus gas-shut prior holds: hormuz.now counts 10 tanker crossings in seven days, 65 in 30, one LNG carrier in seven days and two in 30, with Ras Laffan at 29% of normal to 20 November. Iraq's Oil Ministry calls its quota dispute \"purely technical\" after a Reuters report that it may suspend OPEC membership. For Taipower and CPC, Trump's wait-for-the-new-year posture places any US decision across January-to-February LNG cargo planning, while QatarEnergy's force majeure runs to end-December. Markers: crossings against 1.4 a day, Ras Laffan calls, Israel's government formation by 6 December, the 11 December US funding date and the unpassed supplementary budget.",
    },
  ],
  casualtyNotes: {
    us:
      "No change. No US casualty reported this cycle; the 11/12 split and Hegseth's 18 Epic Fury dead stay held apart from the 15/8 series.",
    israel:
      "No addition on the war series. No Lebanese toll or Iran-front Israeli casualty was located this cycle.",
    iran:
      "No new official war toll. The Chabahar blast on security-force vehicles is reported without casualties and held apart. Mousavi's nearly 7,200 dead (623 children), a Red Crescent child count of 428 and Darzi's 5,000-plus claim are held apart. HRANA's execution series (at least 2,003 to 8 October) carries unmerged; the Supreme Court upheld blogger Sevda Ebrahimi Shamsabadi's death sentence.",
    other:
      "No change. The coalition reports no injuries from the Khamis Mushait drone fire. Houthi-run Yemen counts from recent coalition strikes were not located.",
  },
};

export default data;
