import type { BriefData } from '@/lib/brief-data';

const data: BriefData = {
  escalation: {
    direction: 'escalating',
    risk7d: 'extreme',
    spillover: 'critical',
    rationale: {
      direction:
        "Escalating. The IRGC claims two more mined tankers and a downed US drone, Heidari says any launch point anywhere is a legitimate target, and Netanyahu reportedly ties his rotation offer to an Iran-linked security incident.",
      risk7d:
        "Extreme. Netanyahu and Eisenkot meet on Sunday with the mandate running to 6 December; the reported US wait for an Israeli government and Netanyahu's reported condition both point at the coming weeks.",
      spillover:
        "Critical and unchanged. Three Houthi ballistic missiles are intercepted over Saudi Arabia, Tehran and Washington pull Iraq in opposite directions, and suspected Iran-linked drones are reported at a US base in England.",
    },
  },
  events: [
    {
      id: 1,
      direction: 'mixed',
      importance: 'high',
      source: "Benjamin Netanyahu and Gadi Eisenkot via Times of Israel; Ynet via Times of Israel liveblog",
      event: "Netanyahu offers Eisenkot the first turn as prime minister",
      summary:
        "Caretaker Prime Minister Benjamin Netanyahu said he would serve second, as alternate prime minister, in a unity government led first by Gadi Eisenkot and including UTJ and Shas. Eisenkot gave Likud 24 hours and the two agreed to meet in Herzliya on Sunday morning. Ynet reports Netanyahu wants to stay first through a potential Iran-linked security incident; Eisenkot reportedly rejects that.",
      impact:
        "Israeli coalition timing and the strike window are now openly linked.",
    },
    {
      id: 2,
      direction: 'escalating',
      importance: 'high',
      source: "IRGC Navy via Tasnim; Iran International liveblog",
      event: "IRGC claims two more tankers exploded on mines",
      summary:
        "The IRGC Navy said two tankers using unauthorized routes with positioning systems off exploded and caught fire after striking mines, one near the entrance to Khasab port and one east of the strait, and warned that US air support would not save such ships. Iran's navy separately said three tankers entered a prohibited zone and two turned back. No vessel, flag or casualty was named.",
      impact:
        "Mine claims multiply without a single confirmed hull.",
    },
    {
      id: 3,
      direction: 'escalating',
      importance: 'medium',
      source: "Kiomars Heidari and Ahmad Vahidi via Tasnim; Iranian army and Mohseni Ejei via Iran International liveblog",
      event: "Iran claims a downed US drone and threatens any launch point",
      summary:
        "Iran's army said its air defences downed a US reconnaissance drone over the Strait of Hormuz; no US confirmation was located. Deputy armed forces chief Kiomars Heidari said any place Iran is fired on from will be a legitimate target and that Trump's deadlines play no part in planning. IRGC chief Ahmad Vahidi used Navy Day to urge closer naval coordination.",
      impact:
        "Tehran's declared retaliation map now has no geographic limit.",
    },
    {
      id: 4,
      direction: 'mixed',
      importance: 'medium',
      source: "Mohammad Mokhber via Iran International; Qasim al-Aboudi via Shafaq News; Iran International liveblog",
      event: "Mokhber warns Iraq; Baghdad rejects interference and sends an envoy",
      summary:
        "Supreme Leader adviser Mohammad Mokhber urged Baghdad not to become a tool of the enemies of Islam or of Trump's policies after Iraq closed Sheikh Saleh, Bashta and other crossings. Iraq's government spokesman rejected the interference. National Security Adviser Qasim al-Aboudi, in Tehran as Ali al-Zaidi's envoy, told Mohsen Rezaei Iraq would not let its territory or airspace be used against Iran.",
      impact:
        "Baghdad tries to satisfy Washington and Tehran at once.",
    },
    {
      id: 5,
      direction: 'escalating',
      importance: 'medium',
      source: "Coalition to Support Legitimacy in Yemen and Makkah defence committee via The Peninsula; Yahya Saree via Iran International liveblog",
      event: "Coalition intercepts three Houthi ballistic missiles fired at Saudi Arabia",
      summary:
        "The Saudi-led coalition said it destroyed two Houthi ballistic missiles aimed at the kingdom's south and a third bound for Al Shuqayq, with no civilian casualties from debris. Houthi spokesman Yahya Saree claimed five operations in 48 hours, including Riyadh's airport, the Jazan refinery and power stations; the claims are unverified. The Makkah defence committee pledged to expand support for Saudi security.",
      impact:
        "The second front keeps its daily tempo.",
    },
    {
      id: 6,
      direction: 'mixed',
      importance: 'low',
      source: "UN spokesperson Stéphane Dujarric (QNA) via The Peninsula; Nawaf Salam via Times of Israel; Ofcom via Iran International",
      event: "Guterres condemns the Kuwait attack; Lebanon seeks a UNIFIL bridge",
      summary:
        "UN Secretary-General António Guterres, through his spokesperson, condemned the drone attack on Kuwait that killed two Italians, urged restraint and said dialogue remained the only viable path. Lebanese Prime Minister Nawaf Salam said France is preparing a Security Council text letting UNIFIL keep mine clearance, convoy and monitoring tasks after 31 December. Ofcom revoked Lualua TV's licence over content glorifying Iran-backed groups.",
      impact:
        "International bodies add pressure but no new mechanism.",
    },
    {
      id: 7,
      direction: 'escalating',
      importance: 'medium',
      source: "Financial Times and US Air Force via Iran International; Washington Post via Iran International liveblog; USA Today via Iran International",
      event: "Suspected Iran-linked drones reported at RAF Lakenheath",
      summary:
        "The Financial Times reports US forces drove off about six drones suspected of Iran links at RAF Lakenheath on 13 November; the US Air Force confirms only unauthorised drone activity, with nothing affected. The Washington Post reports a CENTCOM assessment that Iran used Starlink to coordinate attacks in March; the Pentagon said it was unaware of it. Several senior officials now live on military bases.",
      impact:
        "Washington treats the Iranian threat as reaching beyond the Gulf.",
    },
    {
      id: 8,
      direction: 'escalating',
      importance: 'low',
      source: "Institute for Science and International Security via Times of Israel",
      event: "Imagery shows a hardened site between Pickaxe Mountain and Isfahan",
      summary:
        "The Institute for Science and International Security, using Vantor imagery, says Iran is building a buried, hardened facility into a mountain near Behjatabad, midway between Pickaxe Mountain and the Isfahan nuclear site, with a second tunnel since June and a new perimeter barrier. It says the purpose is unclear but a nuclear one cannot be ruled out. No Iranian response was located.",
      impact:
        "Reconstitution evidence lengthens any future target list.",
    },
    {
      id: 9,
      direction: 'mixed',
      importance: 'low',
      source: "IDF via Times of Israel",
      event: "IDF strikes Hezbollah rockets in the Beqaa",
      summary:
        "The IDF said its aircraft struck dozens of rockets and launchers at a Radwan Force training camp near Ayn al-Tina in the Beqaa Valley, about 25 kilometres north of the border, on Thursday evening. No injuries were reported and no Lebanese government response was located. The strike predates this cycle but was first located today.",
      impact:
        "The Lebanon front stays active as UNIFIL's exit nears.",
    },
    {
      id: 10,
      direction: 'mixed',
      importance: 'medium',
      source: "Reuters, Rystad and IEA via Iran International; Trading Economics; hormuz.now",
      event: "OPEC+ nears a quota hold as AIS crossings slip to 1.6 a day",
      summary:
        "OPEC+ has a preliminary deal to keep output targets unchanged for the first quarter of 2027 at Sunday's meeting, though Iraq disputes its 4.9 million barrels-a-day capacity figure. Trading Economics quotes Brent at $94.00; Reuters, via Iran International, gives $95.44. hormuz.now counts 11 tanker crossings in seven days against a 47.6-a-day baseline, and one LNG carrier.",
      impact:
        "Crude prices a surplus while measured strait traffic keeps falling.",
    },
    {
      id: 11,
      direction: 'mixed',
      importance: 'low',
      source: "Abdolnaser Hemmati via Shabtab News; Iran International liveblog; Iran Human Rights and Iran-HRM via Shabtab News",
      event: "Rial nears 3 million to the dollar as Tehran rations heat",
      summary:
        "The open-market dollar reached about 294,000 tomans, up roughly 158% in a year, as central bank governor Abdolnaser Hemmati pledged to protect purchasing power and blamed sanctions and the blockade. Tehran's governor set 18°C for offices and moved meetings online. Iran Human Rights said journalist Mahdi Mahmoudian was tortured in custody; Iran-HRM reports a death sentence for protester Ilya Ben-Rashid.",
      impact:
        "The blockade's domestic cost deepens alongside repression.",
    },
  ],
  casualties: {
    us: {
      cumulative: "KIA: 23 · WIA: 865 (Pentagon DCAS: Epic Fury 15 / 417 + overseas operations 8 / 448; a CBS-reported 11 enemy fire + 12 nonhostile split and Hegseth's 18 Epic Fury dead are held apart)",
      delta: "+0 KIA, +0 WIA",
      status:
        "No change. The US Air Force says no personnel were affected at Lakenheath and no Pentagon update was located. The fifty-ninth cycle with no disclosure statement.",
    },
    israel: {
      cumulative: "KIA: 58 (Iran-front 47 + Lebanon-front 11) · WIA: 8,679+",
      delta: "+0",
      status:
        "No addition on the war series. The IDF's Beqaa strike reported no injuries and no Israeli casualty was located this cycle.",
    },
    iran: {
      cumulative: "MOH official ~3,559 · HRANA 3,636+ · Iran Foundation ~3,468 · WIA 27,400+",
      delta: "+0 official",
      status:
        "No new official war toll. Iran's tanker and drone claims report no casualties; Mousavi's nearly 7,200 and Darzi's 5,000-plus stay held apart.",
    },
    other: {
      cumulative: "KIA: 3,719+ · WIA: 11,218+ (Yemen, Iraq, Gulf states, maritime)",
      delta: "+0 KIA, +0 WIA",
      status:
        "No change. The coalition reports no civilian casualties from three intercepted missiles, and no crew loss from the claimed tanker blasts was named.",
    },
  },
  exec:
    "Israel's coalition fight moved to the centre of the war's timing. Caretaker Prime Minister Benjamin Netanyahu offered Gadi Eisenkot the first turn as prime minister in a unity government, with himself as alternate; Eisenkot gave Likud 24 hours and they meet in Herzliya on Sunday. Ynet, via the Times of Israel, reports that Netanyahu wants to stay on first, for an undefined period, to oversee a potential Iran-linked \"security incident\"; Eisenkot reportedly rejected the condition. At sea, the IRGC Navy claimed two more tankers exploded on \"unauthorized routes\", one near the entrance to Khasab and one east of the strait, after hitting mines; Iran's army claimed it downed a US reconnaissance drone over Hormuz. Neither claim names a vessel or carries independent confirmation. Deputy armed forces chief Kiomars Heidari said any place Iran is fired on from becomes a legitimate target. Supreme Leader adviser Mohammad Mokhber warned Iraq not to become a \"tool of the enemies of Islam\" over its border closures; Baghdad rejected the interference, and its national security adviser, Qasim al-Aboudi, told Mohsen Rezaei in Tehran that Iraq will not let its territory be used against Iran. The Saudi-led coalition said it intercepted three Houthi ballistic missiles fired at the kingdom's south, while the Mecca alliance pledged to expand support. UN Secretary-General António Guterres condemned the drone attack on Kuwait. The FT reports US forces drove off suspected Iran-linked drones at RAF Lakenheath on 13 November. OPEC+ has a preliminary deal to hold quotas through the first quarter; Brent stands near $94, and hormuz.now counts 1.6 tanker crossings a day against 47.6 pre-crisis. The rial neared 3 million to the dollar. No new casualties were adopted. Direction stays escalating; the probability holds at 5.",
  implications: [
    {
      title: "Netanyahu's rotation offer arrives with a reported Iran \"security incident\" condition",
      body:
        "Under the multi-clock framework, the active-deadline and political-will clocks now run through Herzliya. Netanyahu's offer to serve second in a rotation under Eisenkot, with UTJ and Shas inside and a conscription deal promised, is his largest concession since the 27 October election, in which Likud won 27 seats to Yashar's 21. Eisenkot set a 24-hour test and a Sunday meeting; his four-party bloc holds 48 seats, and his mandate runs to 6 December. The war-relevant detail is Ynet's report, via the Times of Israel, that Netanyahu wants to remain prime minister first, for an undefined period, to oversee a potential Iran-linked \"security incident\" expected \"in the near future\"; Eisenkot reportedly rejects the condition. This is a single-sourced negotiating demand, not evidence of an operational decision, and the threat may serve Netanyahu's case for staying. But it fits the coalition-clock prior: the reported US wait for an Israeli government, Trump's extra carrier and Pickaxe Mountain named as a target. The caretaker-risk prior strengthens, because the days before any handover are now plausibly the most dangerous, by Netanyahu's own framing. Bennett's advice to \"suspect him — and then suspect him again\" suggests the offer may fail; if it does, Eisenkot needs 13 more seats from UTJ or Ra'am by 6 December. The security-establishment-restraint prior holds until a cabinet vote.",
    },
    {
      title: "Iran widens its threat map while Iraq is squeezed from both sides",
      body:
        "The energy-infrastructure clock moved on claims, not confirmed hulls. The IRGC Navy says two more tankers exploded on \"unauthorized routes\" with transponders off, one near the entrance to Khasab and one east of the strait, and warns that US air cover will not save ships from mines; Iran's navy says three tankers entered a prohibited zone and two turned back. No vessel, flag or casualty is named, and no CENTCOM or UKMTO confirmation was located; the mines-as-enforcement and claim-inflation priors hold, as hormuz.now's count slips to 11 tanker crossings in seven days. Heidari's line that \"wherever in the world we are fired upon from\" becomes a legitimate target extends the retaliation-map-widening prior, and the FT's account of suspected Iran-linked drones at RAF Lakenheath, which the US Air Force confirms only as unauthorised drone activity, sits beside it. The land-route-squeeze prior is now contested in public. Mokhber's warning drew a rebuke from Iraq's government spokesman, while al-Aboudi told Rezaei that Iraq would not let its territory or airspace be used against Iran and would fully implement their security agreement. Baghdad is trying to satisfy Task Force Iron Gate on the border and Tehran on airspace at once. On negotiation capacity, Guterres's call for restraint after Kuwait and the Mecca alliance's pledge to expand Saudi support add voices, not terms; the Saudi-Houthi front, with three ballistic missiles intercepted, stays the busiest. The probability holds at 5.",
    },
    {
      title: "Taiwan: OPEC+ holds and crude sits near $94 as Hormuz LNG stays near zero",
      body:
        "No fresh Taiwan-specific development today; prior assessments hold. Trading Economics quotes Brent at $94.00 after Friday's 2.5% fall, with the monthly loss near 16%; Iran International, citing Reuters, puts Friday's price at $95.44, down 1.2%, and the two are reported side by side. OPEC+ ministers meet Sunday with a preliminary agreement to hold targets through the first quarter of 2027, while Iraq disputes a 4.9 million barrels-a-day capacity figure. Rystad sees a 2027 surplus of about 5 million barrels a day even with partial Gulf recovery, and the IEA counts 2.8 billion barrels of Gulf supply lost to the war. The oil-priced-as-surplus versus gas-shut prior holds: hormuz.now counts 1.6 tanker crossings a day against 47.6 pre-crisis, one LNG carrier in seven days and two in 30, and Ras Laffan port calls at 29% of normal to 20 November, with QatarEnergy's force majeure running to end-December. For Taipower and CPC, the exposure remains winter LNG rather than crude. A strike window that Netanyahu's reported condition places \"in the near future\", and that Trump reportedly sequences after an Israeli government, falls across December-to-February cargo planning. Markers: the OPEC+ outcome, crossings against 1.6 a day, Ras Laffan calls, the Herzliya talks, the 6 December deadline and the unpassed supplementary budget.",
    },
  ],
  casualtyNotes: {
    us:
      "No change. No US casualty reported this cycle; the 11/12 split and Hegseth's 18 Epic Fury dead stay held apart from the 15/8 series.",
    israel:
      "No addition on the war series. The IDF reported no injuries in Thursday's Beqaa strike; no Lebanese toll was located.",
    iran:
      "No new official war toll. Mousavi's nearly 7,200 dead (623 children), a Red Crescent child count of 428 and Darzi's 5,000-plus claim are held apart. HRANA's execution series (at least 2,003 to 8 October) carries unmerged; Iran-HRM's report of Ilya Ben-Rashid's death sentence is a judicial case, not a war death.",
    other:
      "No change. The coalition reports no civilian casualties from debris; the IRGC's tanker claims name no crew. The Jazan refinery death and the Saudi-Houthi series stay held apart.",
  },
};

export default data;
