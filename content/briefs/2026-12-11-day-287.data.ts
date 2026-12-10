import type { BriefData } from '@/lib/brief-data';

const data: BriefData = {
  escalation: {
    direction: 'escalating',
    risk7d: 'critical',
    spillover: 'critical',
    rationale: {
      direction:
        "Escalating. Iran bars ships that call at Israeli ports from Hormuz for 24 months from January, the IRGC claims a second US underwater drone, and Saudi Arabia and the Houthis trade heavier blows over Sanaa and Riyadh.",
      risk7d:
        "Critical. Eisenkot's new government calls Iran 'a very grave threat' and Netanyahu urges him to strike; US funding lapses Friday night with no deal on the war-related defence supplemental.",
      spillover:
        "Critical. Yemen's government reports 133 air strikes on Sanaa in a day, the UAE condemns the Riyadh tower strike, Hezbollah supporters block Beirut's cabinet for a tenth day, and Iraq courts Tehran.",
    },
  },
  events: [
    {
      id: 1,
      direction: 'mixed',
      importance: 'high',
      source: "Times of Israel liveblog; TASS",
      event: "Knesset approves Eisenkot's government 58-50",
      summary:
        "The Knesset approved Gadi Eisenkot's coalition 58-50 on Thursday evening, with the rest abstaining or absent, and the 38th government was sworn in, making him Israel's 15th prime minister. Avigdor Liberman is defence minister and Yair Lapid foreign minister. Netanyahu moves to opposition; the two will hold a brief handover meeting without a ceremony.",
      impact:
        "The caretaker period is over.",
    },
    {
      id: 2,
      direction: 'escalating',
      importance: 'high',
      source: "Gadi Eisenkot via Times of Israel",
      event: "Eisenkot: Iran 'a very grave threat'",
      summary:
        "In his Knesset speech Eisenkot said Iran \"still poses a very grave threat\" and pledged to deny the regime nuclear capability \"as well as additional strategic capabilities\". He said the war's arenas remain open and its objectives \"have not yet been achieved\", called the US alliance \"a central pillar\" of Israel's security and said the IDF is short of combat troops.",
      impact:
        "Aims widen to missiles, not regime change.",
    },
    {
      id: 3,
      direction: 'mixed',
      importance: 'medium',
      source: "Donald Trump via Times of Israel liveblog and Al Jazeera; State Department via Times of Israel liveblog",
      event: "Trump congratulates Eisenkot; Rubio is Lapid's first call",
      summary:
        "Trump, who said before the vote that Eisenkot would \"be excellent\" and that they are \"on the same wavelength\" on Iran, phoned to congratulate him; Eisenkot is expected in Washington in the coming weeks. The State Department confirmed Rubio's call to Lapid, his first as foreign minister. The UAE invited Lapid to visit.",
      impact:
        "The Iran decision moves to a Washington meeting.",
    },
    {
      id: 4,
      direction: 'escalating',
      importance: 'medium',
      source: "Benjamin Netanyahu via Times of Israel liveblog; Israel Katz via Iran International liveblog",
      event: "Netanyahu: 'not too late' to strike Iran",
      summary:
        "In his first interview as opposition leader, on Channel 14, Netanyahu said it is \"not too late\" to attack Iran, \"I told them to go for it\", and that Israel should act alone if it must. He called the government doomed and the election stolen. Outgoing defence minister Katz told Eisenkot: \"If you act, you will have our full public and parliamentary support.\"",
      impact:
        "The opposition defines success as attack.",
    },
    {
      id: 5,
      direction: 'mixed',
      importance: 'medium',
      source: "Tasnim; Mohsen Rezaei via Iran International liveblog; Esmail Baghaei via Iran International",
      event: "Tehran claims Netanyahu's fall as its victory",
      summary:
        "Tasnim's \"Regime change; this time in Israel\" said Israelis had \"brought down the cause of the defeat\" and called Eisenkot \"another Pharaoh\". Rezaei said defeat against Iran ended Netanyahu's \"expansionist dreams\". Baghaei said Israel's leader makes no difference to Tehran. Tasnim denied Hebrew-media reports of a drone launched from Iran towards Israel.",
      impact:
        "Victory claimed, no softening offered.",
    },
    {
      id: 6,
      direction: 'escalating',
      importance: 'high',
      source: "Persian Gulf Strait Authority via Iran International liveblog",
      event: "Iran bars Israel-calling ships from Hormuz for two years",
      summary:
        "Iran's Persian Gulf Strait Authority said on X late Thursday that vessels calling at Israeli ports from 1 January 2027 will be barred from the Strait of Hormuz for 24 months. Existing restrictions on ships linked to Israel by origin, destination, ownership or charter stay in place. No shipping-industry or US response was located.",
      impact:
        "Wartime control written as standing rule.",
    },
    {
      id: 7,
      direction: 'de-escalating',
      importance: 'medium',
      source: "CBS News; Washington Times; Iran International",
      event: "House votes 213-208 to end the war; Senate deadline Friday",
      summary:
        "The House passed Thomas Massie's war powers resolution 213-208, its fourth rebuke of the war, with Republicans Massie, Davidson, Fitzpatrick and Mace joining Democrats; the administration calls the War Powers Resolution unconstitutional. The Senate failed 45-50 to advance a broader funding package; funding lapses Friday night with no deal on the war-related defence supplemental.",
      impact:
        "Symbolic rebuke; money is the real lever.",
    },
    {
      id: 8,
      direction: 'mixed',
      importance: 'medium',
      source: "Marco Rubio via Gulf News; CENTCOM via Iran International (FT)",
      event: "Rubio sets terms; CENTCOM asks shippers to take risk",
      summary:
        "Rubio said pressure continues until Iran surrenders its enriched uranium and stops funding Hezbollah, and that the White House opposes limits on strikes. At a closed CENTCOM forum in London, Rear Admiral Adan Cruz urged about 100 industry representatives to take more risk or sell ships, pledging protection for ship-to-ship transfers but no extra cover in Hormuz.",
      impact:
        "Pressure without new naval cover.",
    },
    {
      id: 9,
      direction: 'mixed',
      importance: 'medium',
      source: "IMF via Iran International liveblog; Ali-Asghar Shafieian via Iran International; Iran International",
      event: "IMF: Iran's seaborne exports zero; adviser seeks talks powers",
      summary:
        "IMF spokesperson Julie Kozack said Iran's seaborne oil exports are at zero, from about 1.8 million barrels a day pre-war, with inflation above 80% for seven months. Pezeshkian's adviser Ali-Asghar Shafieian called for wider negotiating powers and better access to Mojtaba Khamenei; hardliners pushed back. Blackouts are cutting heating and home oxygen machines.",
      impact:
        "The squeeze reaches the leadership question.",
    },
    {
      id: 10,
      direction: 'escalating',
      importance: 'medium',
      source: "Rafael Grossi via Iran International; Mai Sato and UN rights office via Iran International",
      event: "Grossi: IAEA has lost track of the stockpile",
      summary:
        "IAEA chief Rafael Grossi told Fox News the agency has \"lost the continuity of knowledge\" over Iran's enriched uranium, including about 440 kg at 60%, and cannot inspect struck sites. On Human Rights Day, UN rapporteur Mai Sato saluted Iranian protesters' families; the UN rights office counts at least 770 executions this year.",
      impact:
        "No verification, no deal anchor.",
    },
    {
      id: 11,
      direction: 'escalating',
      importance: 'medium',
      source: "Al Jazeera; UAE MoFA via Gulf News",
      event: "Saudi strikes on Sanaa intensify; UAE condemns Riyadh attack",
      summary:
        "Yemen's internationally recognised government reported 133 air strikes on Houthi targets in Sanaa in 24 hours; Houthi spokesman Yahya Saree counted 68 Saudi strikes across nine governorates. A Taiz health centre was destroyed, with no injuries reported. The UAE foreign ministry called the Kingdom Tower strike \"a violation of Saudi Arabia's sovereignty\".",
      impact:
        "The Saudi-Houthi front keeps widening.",
    },
    {
      id: 12,
      direction: 'mixed',
      importance: 'low',
      source: "Abbas Araghchi and Ali Faleh al-Zaidi via Tasnim; Fuad Hussein via Gulf News",
      event: "Araghchi in Kurdistan; Iraq widens its mediation offer",
      summary:
        "In Iraqi Kurdistan, Araghchi met the three Barzanis and called border insecurity a \"red line\". Iraqi PM Ali Faleh al-Zaidi stressed cooperation with Iran to contain the crisis. Fuad Hussein, besides a regional ministers' mission to Tehran and Washington, proposed a meeting of Iran, Iraq and the six GCC states on regional security.",
      impact:
        "An offer grows; no taker yet.",
    },
    {
      id: 13,
      direction: 'escalating',
      importance: 'low',
      source: "IRGC Navy via TASS; DPA via TASS",
      event: "IRGC claims US drone; Germany pulls Hormuz ships",
      summary:
        "The IRGC Navy says it seized a second US REMUS 600 underwater drone with acoustic gear, giving no location; no US response was located. DPA reports Germany is bringing the minesweeper Fulda and support ship Rhein home to Kiel from a standby position for a possible Hormuz mission, a move coordinated with allies.",
      impact:
        "Fewer mine-clearance assets on call.",
    },
    {
      id: 14,
      direction: 'mixed',
      importance: 'low',
      source: "Times of Israel",
      event: "Hezbollah protests block Lebanon's cabinet for a tenth day",
      summary:
        "Hezbollah supporters rallied outside the Grand Serail for a tenth day, forcing Nawaf Salam to postpone a cabinet session on a Qatari energy initiative. The army arrested 77 people after Wednesday's road blockades; President Aoun said there is \"no going back\" on referring an explosives case to the Judicial Council.",
      impact:
        "Disarmament stalls inside Lebanon.",
    },
    {
      id: 15,
      direction: 'mixed',
      importance: 'medium',
      source: "hormuz.now; Trading Economics",
      event: "AIS count flat at 5.1 a day; Brent near $89.5",
      summary:
        "hormuz.now counts 36 tanker crossings in seven days, 5.1 a day against 47.6, and 80 in 30 days, with the latest logged on 9 December; still no LNG or LPG carrier. Brent traded near $89.5 on Thursday, slightly lower, after a fifth weekly US crude build and forecasts of a 2027 surplus.",
      impact:
        "Crude follows stocks; gas stays shut.",
    },
  ],
  casualties: {
    us: {
      cumulative: "KIA: 23 · WIA: 865 (Pentagon DCAS: Epic Fury 15 / 417 + overseas operations 8 / 448; a CBS-reported 11 enemy fire + 12 nonhostile split and the 18 Epic Fury dead cited by Hegseth and a Trump-posted chart are held apart)",
      delta: "+0 KIA, +0 WIA",
      status:
        "No change. No Pentagon casualty update was located; the seventy-first cycle with no disclosure statement.",
    },
    israel: {
      cumulative: "KIA: 58 (Iran-front 47 + Lebanon-front 11) · WIA: 8,679+",
      delta: "+0",
      status:
        "No addition. No Iran-front or Lebanon-front casualty was located; Tasnim denies reports of a drone launched from Iran.",
    },
    iran: {
      cumulative: "MOH official ~3,559 · HRANA 3,636+ · Iran Foundation ~3,468 · WIA 27,400+",
      delta: "+0 official",
      status:
        "No new official war toll. Mousavi's nearly 7,200 and Darzi's 5,000-plus stay held apart; the UN's 770 executions are a separate series.",
    },
    other: {
      cumulative: "KIA: 3,719+ · WIA: 11,239+ (Yemen, Iraq, Gulf states, maritime)",
      delta: "+0",
      status:
        "No addition. Yemen's government reports 133 air strikes on Sanaa in 24 hours, but no casualty figure was located; a Taiz health centre was destroyed with no injuries reported.",
    },
  },
  exec:
    "Gadi Eisenkot is Israel's prime minister. The Knesset approved his government 58-50 on Thursday evening and the 38th government was sworn in, ending Benjamin Netanyahu's tenure; Avigdor Liberman takes defence and Yair Lapid foreign affairs. In his Knesset speech Eisenkot called Iran \"a very grave threat\" and pledged to deny it nuclear and \"additional strategic capabilities\". Donald Trump, who had said Eisenkot would \"be excellent\", phoned to congratulate him, and Marco Rubio's was the first call Lapid took as foreign minister. Netanyahu, in his first interview as opposition leader, said it is \"not too late\" to attack Iran and that he would fully support Eisenkot doing so, alone if necessary. Tehran claimed the change as a victory: Tasnim headlined \"Regime change; this time in Israel\", Mohsen Rezaei spoke of the end of Netanyahu's \"expansionist dreams\", and spokesman Esmail Baghaei said the identity of Israel's leader makes no difference. Iran's Persian Gulf Strait Authority announced that ships calling at Israeli ports from 1 January will be barred from Hormuz for 24 months. In Washington the House passed Thomas Massie's war powers resolution 213-208, its fourth rebuke of the war, while the Senate faces Friday's funding deadline without a deal on the war-related defence supplemental. The IMF says Iran's seaborne oil exports are at zero, and the IAEA's Rafael Grossi says the agency can no longer account for Iran's enriched uranium. Yemen's government reports 133 air strikes on Sanaa in a day. hormuz.now holds at 5.1 tanker crossings a day against 47.6, with no LNG. The probability holds at 4.",
  implications: [
    {
      title: "Eisenkot takes office; the strike question changes hands",
      body:
        "Under the multi-clock framework, the active-deadline clock that dominated the past fortnight has closed. The Knesset approved the 38th government 58-50, one vote short of the Times of Israel's 59 projection, and the caretaker-risk prior retires with it. The coalition-clock prior moves from signing to governing: a government resting on abstentions, with a UTJ exit right that runs ten days from swearing-in and a Basic Law: Service due within 90 days. On Iran, the speech went further than the guidelines: denying Iran nuclear \"and additional strategic capabilities\" reaches beyond the bomb towards missiles, and Eisenkot said the war's objectives \"have not yet been achieved\". Yet the security-establishment-restraint prior holds. Eisenkot has said the regime's collapse would be welcome but is not a war aim, Yair Golan calls regime change unrealistic, and Beni Sabti, quoted by Iran International, expects him to seek British and French backing before any new round. Netanyahu's offer of full support for a strike, echoing Israel Katz's \"if you act\" post, is an opposition attempt to define success as attack; Liberman at defence is the cabinet's regime-change voice. Trump's \"same wavelength\" line and a planned visit move the decision to a Washington meeting. Tehran's framing, from Tasnim's \"regime change\" headline to Baghaei's indifference, fits the arguing-to-third-parties prior: it claims a victory while denying Israeli politics matter. Strike risk is reset rather than reduced: lower over the next fortnight, undiminished beyond it.",
    },
    {
      title: "Congress votes, Iran regulates the strait, and the squeeze deepens",
      body:
        "The political-will clock moved, but its binding lever is money, not war powers. The House's 213-208 vote carried four Republicans, three of them leaving Congress; the administration calls the 1973 law unconstitutional and the Senate rejected the last such measure, so it stays symbolic until January's Democratic majorities, still short of a veto override. The Senate's 45-50 failure on the broader package and the unresolved defence supplemental, which includes munitions spent in the war, tie the interceptor clock to Friday night's lapse. Rubio's terms, pressure until Iran gives up its enriched uranium and stops funding Hezbollah, keep the sequencing-wall prior intact. Iran's reply is institutional: the Persian Gulf Strait Authority's 24-month ban on ships that call at Israeli ports turns wartime control into a published rule, strengthening the toll-institutionalization prior. In London, CENTCOM asked shipowners to take more risk or sell hulls to operators who will, offering protection for ship-to-ship transfers but no extra cover inside Hormuz; the economic-coercion-substitutes prior holds in naval form. The IMF's zero seaborne exports and seven months of inflation above 80%, against Hamid Bovard's earlier denial, and blackouts reaching home oxygen machines show the exhaustion strategy biting. Ali-Asghar Shafieian's call for wider negotiating powers and better access to Mojtaba Khamenei is a rare public hint from the presidency that the leader is the bottleneck; the hardline backlash shows the limit. Grossi's lost \"continuity of knowledge\" over about 440 kg of 60% uranium keeps the stockpile question open. The probability holds at 4.",
    },
    {
      title: "Taiwan: no crossing since 9 December; LNG still zero",
      body:
        "No fresh Taiwan-specific development today. hormuz.now's seven-day count is unchanged at 36 tankers, 5.1 a day against 47.6, with 80 in 30 days, and its latest crossing logged at 21:36 UTC on 9 December; there were no LNG or LPG crossings in seven days and two LNG in 30. PortWatch tonnage stays at 2.1% of normal and Ras Laffan port calls at 24%, against Fujairah exports at 102%; the AIS-floor prior holds. Brent traded near $89.5 on Thursday, a fraction lower, with Trading Economics citing a fifth weekly US crude build and an expected 2027 surplus outweighing tanker attacks; the oil-priced-as-surplus versus gas-shut prior holds. Two items bear on Taiwan's gas cover. CENTCOM wants to end ship-to-ship transfers in the Gulf of Oman, which Kpler analysts say have stretched shipping times out of the Gulf to 18 days. Germany is bringing home the minesweeper Fulda and its support ship, removing a European mine-clearance asset held for a possible Hormuz mission and lengthening the mine-clearance prior. Neither reopens Qatari LNG, under force majeure to end-December. Markers: the Senate vote before Friday's lapse, Eisenkot's handover briefing and first security cabinet, Saturday's anti-government protest, any QatarEnergy update, the first LNG crossing in more than a week and Taiwan's unpassed supplementary budget.",
    },
  ],
  casualtyNotes: {
    us:
      "No change. No Pentagon casualty update was located in this cycle. The 11/12 split and the 18 Epic Fury dead (Hegseth; a Trump-posted chart) stay held apart from the 15/8 series.",
    israel:
      "No addition. No Iran-front or Lebanon-front casualty was located in this cycle. Tasnim denies Hebrew-media reports of a drone launched from Iran; no IDF statement on it was located.",
    iran:
      "No new official war toll. Mousavi's nearly 7,200 dead, the Red Crescent's 428 children and Darzi's 5,000-plus are held apart. The UN rights office counts at least 770 executions this year and more than 200 people facing death sentences on security charges.",
    other:
      "No addition. Yemen's government reports 133 air strikes on Sanaa in 24 hours and the Houthis 68 strikes across nine governorates; neither gave a casualty figure that was located. A Taiz health centre was destroyed with no injuries reported.",
  },
};

export default data;
