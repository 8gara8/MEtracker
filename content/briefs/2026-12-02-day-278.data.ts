import type { BriefData } from '@/lib/brief-data';

const data: BriefData = {
  escalation: {
    direction: 'escalating',
    risk7d: 'critical',
    spillover: 'critical',
    rationale: {
      direction:
        "Escalating. The IRGC claims three tankers mined on the escorted southern exit from Hormuz, the Houthis fire cruise missiles at Riyadh, and Trump says Washington is not looking for an agreement with Iran.",
      risk7d:
        "Critical. Israel's coalition transition is closer to a confidence vote and Trump is aligning with Eisenkot, but the caretaker interval continues, Central Command stays ready and the mine claims invite a US response at sea.",
      spillover:
        "Critical. Houthi barrages reach Riyadh and the Eastern Province, AFP's sources report 60 Yemeni soldiers killed inside Saudi Arabia, and Iraq is pulled between Washington's arms-control push and Tehran.",
    },
  },
  events: [
    {
      id: 1,
      direction: 'mixed',
      importance: 'high',
      source: "Times of Israel; Roi Zur and Nimrod Flaschenberg via Al Jazeera; Benjamin Netanyahu via Times of Israel",
      event: "Eisenkot signs B'Yachad deal, completing agreements across his bloc",
      summary:
        "Yashar signed with Bennett and Lapid's B'Yachad, giving Eisenkot's four Jewish-led parties 48 of 120 seats. Ra'am and the Joint List, with 19, are expected to back or abstain. Channel 12 reports Bennett at finance, Lapid at foreign affairs and Liberman at defence. UTJ is reviewing draft conscription principles; Netanyahu called an Arab-backed coalition insanity.",
      impact:
        "A minority Eisenkot government is now the likeliest outcome.",
    },
    {
      id: 2,
      direction: 'mixed',
      importance: 'high',
      source: "Donald Trump via Iran International; Al Jazeera liveblog; Iran International",
      event: "Trump says he and Eisenkot are on the same wavelength and seeks no deal with Iran",
      summary:
        "After a call with Eisenkot, Trump said in the Oval Office that they are all on the same wavelength and share the view that Iran cannot have a nuclear weapon. He also said the US is not looking for an agreement with Iran and would not mind a change of leadership. AP reports Israel came a step away from striking this week.",
      impact:
        "Washington signals it will work with Netanyahu's successor.",
    },
    {
      id: 3,
      direction: 'escalating',
      importance: 'high',
      source: "IRGC Navy via Tasnim; The Hill via Yahoo News",
      event: "IRGC claims three tankers struck mines off Musandam",
      summary:
        "The IRGC Navy said two tankers struck mines early Tuesday north of Khasab and a third later caught fire, all on a southern route it calls unauthorized and under US air cover. It named no ship or flag and gave no casualties. The Hill reports UKMTO had not listed any of the three incidents.",
      impact:
        "Tehran targets the escorted southern exit, not only the main channel.",
    },
    {
      id: 4,
      direction: 'escalating',
      importance: 'high',
      source: "Turki Al Maliki via Gulf News; AFP via Times of Israel; Al Jazeera",
      event: "Houthi cruise missiles aimed at Riyadh; 60 Yemeni soldiers reported killed",
      summary:
        "Coalition spokesman Turki Al Maliki said two Houthi cruise missiles headed for Riyadh and six drones over the Eastern Province were intercepted. Three Yemeni military sources told AFP a missile strike on a unit training in al-Thuwaylah, inside Saudi Arabia, killed 60 and wounded 150. Yemen's government is pressing offensives in Marib and Taiz.",
      impact:
        "The Saudi front now draws Riyadh's air defences directly.",
    },
    {
      id: 5,
      direction: 'escalating',
      importance: 'medium',
      source: "Trading Economics; Reuters via Gulf News; Bloomberg via ZeroHedge; hormuz.now",
      event: "Brent jumps toward $94 on tanker claims as LNG transits hit zero",
      summary:
        "Brent's February contract rose about 2.8% to $92.93 by Reuters' count after trading up to 5% higher near $95; Trading Economics quotes $94.37. hormuz.now counts 11 AIS-visible tanker crossings in seven days, 1.6 a day against 47.6, no LNG or LPG carrier in seven days, and Ras Laffan port calls at 27% of normal.",
      impact:
        "A risk premium returns to crude while gas flows stay shut.",
    },
    {
      id: 6,
      direction: 'mixed',
      importance: 'medium',
      source: "Ibrahim Al Hashmi via Times of Israel; Gulf News",
      event: "Qatar says contacts to revive US-Iran talks continue",
      summary:
        "Qatari Foreign Ministry official Ibrahim Al Hashmi told a Doha briefing that communications among all parties aim to revive negotiations and that Qatar remains hopeful. Qatar and Pakistan lead mediation, but no date for formal talks has been set, and Trump's remarks the same day ruled out seeking an agreement.",
      impact:
        "Mediation persists without a principal willing to negotiate.",
    },
    {
      id: 7,
      direction: 'escalating',
      importance: 'medium',
      source: "Esmaeil Baghaei, Gholamhossein Darzi and Mehrdad Akhlaqi via Tasnim; Iran's navy commander via Gulf News",
      event: "Tehran answers Bessent and the Security Council, and threatens the blockade",
      summary:
        "Baghaei likened Bessent to Hitler over remarks on Iranians weighing worthless currency and called US policy economic terrorism. Darzi rejected US and Israeli allegations at the Security Council. Defence Minister Akhlaqi said Iran's defence industry was not seriously damaged. Iran's navy commander told Fars that Tehran could soon act against the US blockade.",
      impact:
        "Rhetoric hardens as sanctions pressure bites.",
    },
    {
      id: 8,
      direction: 'mixed',
      importance: 'medium',
      source: "OHCHR and Israeli Foreign Ministry via Times of Israel; Iran International liveblog",
      event: "UN finds possible war crimes by Israel and Hezbollah in Lebanon",
      summary:
        "The UN human rights office found reasonable grounds to believe both committed war crimes between 2 March and 15 June, citing 60 villages and 23,000 homes destroyed and over 300,000 still displaced. Israel's Foreign Ministry called it UN slop. A Lebanese soldier was killed by a vehicle at a Hezbollah-supporter protest in Beirut.",
      impact:
        "Lebanon's legal and internal fronts both sharpen.",
    },
    {
      id: 9,
      direction: 'mixed',
      importance: 'low',
      source: "Ali Al-Zaidi via Shafaq News; Abbas Araghchi via Tasnim; Iran International",
      event: "Trump backs al-Zaidi on state arms control as Araghchi courts Baghdad",
      summary:
        "Trump told Iraq's prime minister he supports bringing all weapons under state control and fighting oil smuggling; al-Zaidi thanked him. Araghchi met national security adviser Qasim al-Aboudi in Tehran, saying neighbors are Iran's priority. Iraq's foreign minister says Washington asked Baghdad to keep only two border crossings with Iran open.",
      impact:
        "The land-route squeeze on Iran tightens through Baghdad.",
    },
    {
      id: 10,
      direction: 'mixed',
      importance: 'low',
      source: "HRANA via Iran International; Iran International liveblog",
      event: "Death-row protester's family alleges abuse as Gulf repairs continue",
      summary:
        "The family of Taraneh Rahimi, 21, sentenced to death after January protests, says she was injured in prison and denied care. HRANA counts 104 femicides over the past year. EGA restored 75% of its Al-Taweelah refinery hit in March, and Saudi Arabia and Qatar signed a defence cooperation agreement.",
      impact:
        "Repression continues as Gulf states harden defences.",
    },
  ],
  casualties: {
    us: {
      cumulative: "KIA: 23 · WIA: 865 (Pentagon DCAS: Epic Fury 15 / 417 + overseas operations 8 / 448; a CBS-reported 11 enemy fire + 12 nonhostile split and Hegseth's 18 Epic Fury dead are held apart)",
      delta: "+0 KIA, +0 WIA",
      status:
        "No change. No Pentagon casualty update was located. The sixty-second cycle with no disclosure statement.",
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
        "No new official war toll. The IRGC's claimed tanker mine strikes carry no casualty figure; Mousavi's nearly 7,200 and Darzi's 5,000-plus stay held apart.",
    },
    other: {
      cumulative: "KIA: 3,719+ · WIA: 11,218+ (Yemen, Iraq, Gulf states, maritime)",
      delta: "+0 KIA, +0 WIA adopted",
      status:
        "No change adopted. AFP's three Yemeni military sources report 60 soldiers killed and over 150 wounded inside Saudi Arabia; unconfirmed by Riyadh or Yemen's government and held apart.",
    },
  },
  exec:
    "Israel's government transition and the Hormuz mine war both moved. Gadi Eisenkot's Yashar signed a coalition agreement with Naftali Bennett and Yair Lapid's B'Yachad, giving his four Jewish-led parties 48 of 120 seats; Channel 12 reports Bennett at finance, Lapid at foreign affairs and Avigdor Liberman at defence. Arab-led parties with 19 seats are expected to back or abstain, and United Torah Judaism's rabbis are reviewing Yashar's draft conscription principles; the mandate runs to 6 December. Caretaker Prime Minister Benjamin Netanyahu called an Arab-backed coalition \"insanity\" and summoned supporters to the Knesset. In the Oval Office, President Donald Trump said \"We are all on the same wavelength\" after speaking with Eisenkot, and said the US is \"not looking\" for an agreement with Iran. At sea, the IRGC Navy said three unnamed tankers struck mines off Oman's Musandam peninsula while using an \"unauthorized\" southern route under US air cover; UKMTO had listed none of the three and no authority has confirmed them. Brent rose roughly 3-5%, to about $93-94. The Saudi-led coalition said it intercepted two Houthi cruise missiles bound for Riyadh and six drones over the Eastern Province; three Yemeni military sources told AFP a Houthi missile strike killed 60 Yemeni soldiers inside Saudi Arabia, a figure neither Riyadh nor Yemen's government has confirmed. Qatar says contacts to revive US-Iran talks continue. A UN human rights office report found reasonable grounds to believe Israel and Hezbollah committed war crimes in Lebanon; Israel called it \"UN slop\". hormuz.now counts 1.6 tanker crossings a day against 47.6. No new casualties were adopted. Direction moves to escalating; the probability falls to 4.",
  implications: [
    {
      title: "Eisenkot's deal moves the coalition clock to the Knesset floor, and Trump aligns early",
      body:
        "Under the multi-clock framework, the political-will clock in Jerusalem is now the dominant timer on any renewed strike. Eisenkot's agreement with B'Yachad completes deals with every party in his bloc, at 48 seats; Ra'am and the Joint List, with 19, are expected to support or abstain, which would carry a minority government, and Yashar's Matan Kahana, as Knesset speaker, controls when the confidence vote is held. United Torah Judaism remains the swing: its rabbis received Yashar's draft conscription principles on Tuesday, B'Yachad's deal is conditional on UTJ backing a draft framework, and Essex University's Roi Zur, speaking to Al Jazeera, judges a UTJ deal \"still out of reach\". The coalition-clock prior therefore advances but may not resolve by the 6 December mandate date. Trump's Oval Office line that he and Eisenkot are \"on the same wavelength\", with an Israeli source's account that he called Eisenkot possibly \"tougher than Bibi\", signals Washington is preparing to work with the successor rather than the caretaker. The caretaker-risk prior holds while Netanyahu, who has not conceded, mobilises supporters against an Arab-backed government; an Associated Press account, relayed by Iran International, that Israel came \"a step away\" from striking this week is a regional official's claim. The security-establishment-restraint prior holds.",
    },
    {
      title: "IRGC mine claims and Houthi barrages widen the energy war as Trump disowns a deal",
      body:
        "The energy-infrastructure clock is worsening on claims that remain unverified. The IRGC Navy says three tankers struck mines off Musandam on a southern route it calls \"unauthorized\" and accuses them of relying on US air cover; it names no ship or flag, and The Hill reports UKMTO had listed none of the three. CENTCOM's line that primary routes are clear of mines stands against the claim, while its strike on a mine-laying drone boat shows the intent is real. The claim-inflation and mines-as-enforcement priors therefore both hold: Tehran's evident aim is to make the escorted southern exit uninsurable, not only the main channel. The second-chokepoint prior strengthens. Coalition spokesman Turki Al Maliki reports two cruise missiles bound for Riyadh and six drones intercepted, and AFP's three Yemeni military sources put 60 soldiers dead on the Saudi side of the border; that toll is held apart pending confirmation, as Yemen's government presses ground offensives in Marib and Taiz. The negotiation-capacity clock weakened: Trump says the US is \"not looking\" for an agreement and would not mind a change of leadership, while Qatar's Ibrahim Al Hashmi says contacts continue with no date set. The probability falls to 4.",
    },
    {
      title: "Taiwan: a mine-claim premium returns to Brent while LNG transits fall to zero",
      body:
        "No fresh Taiwan-specific development today; prior assessments hold, but the price signal moved. Brent's February contract rose about 2.8% to $92.93, per Reuters via Gulf News, after trading as much as 5% higher near $95 according to Bloomberg; Trading Economics quotes $94.37. The rebound from a three-month low near $89 on 23 November shows the market still prices tanker attacks despite Saudi October output of 10.5 million barrels a day, the highest since 2022. The gas side remains tighter than the oil side. hormuz.now counts 11 AIS-visible tanker crossings in seven days, 1.6 a day against a 47.6 baseline, no LNG or LPG carrier in seven days and two in 30, with Ras Laffan port calls at 27% of normal to 27 November. The oil-priced-as-surplus versus gas-shut prior holds. For CPC and Taipower, an IRGC campaign aimed at the escorted southern exit matters more than the Brent move: it targets the US-covered traffic that CENTCOM says has carried more than 4,000 transits, the remaining channel for any Qatari cargo. Markers: whether any mined tanker is named, LNG crossings above zero, Eisenkot's confidence vote, the 11 December US funding date and the unpassed supplementary budget.",
    },
  ],
  casualtyNotes: {
    us:
      "No change. No US casualty reported this cycle; the 11/12 split and Hegseth's 18 Epic Fury dead stay held apart from the 15/8 series.",
    israel:
      "No addition on the war series. No Lebanese toll or Iran-front Israeli casualty was located this cycle; the OHCHR report cites Israeli data of 29 soldiers and one contractor killed on the Lebanon front, a separate series not merged.",
    iran:
      "No new official war toll. Mousavi's nearly 7,200 dead (623 children), a Red Crescent child count of 428 and Darzi's 5,000-plus claim are held apart. HRANA's execution series (at least 2,003 to 8 October) carries unmerged; Taraneh Rahimi and Sevda Ebrahimi Shamsabadi remain on death row.",
    other:
      "No change adopted. AFP's sources report 60 Yemeni soldiers killed and over 150 wounded by a Houthi missile strike at al-Thuwaylah inside Saudi Arabia; held apart pending confirmation. A Lebanese soldier killed at a Beirut protest is not a war casualty.",
  },
};

export default data;
