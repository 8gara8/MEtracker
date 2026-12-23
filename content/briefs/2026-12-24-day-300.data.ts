import type { BriefData } from '@/lib/brief-data';

const data: BriefData = {
  escalation: {
    direction: 'escalating',
    risk7d: 'critical',
    spillover: 'critical',
    rationale: {
      direction:
        "Escalating at sea, paused in the air. Trump says no immediate strike is planned after meeting Eisenkot, but drones hit three tankers off Basra and halt Iraq's exports for a day, Iran claims seven tanker mine strikes, and Qatar blames Iran for the Al Shamal attack.",
      risk7d:
        "Critical. Trump's pause lowers the chance of a renewed US air campaign this week, but Iran still promises revenge for Dhi Qar, the IRGC claims mines against tankers under US air escort, and Qatar reserves the right to respond. A January decision is tied to Iran's surrender.",
      spillover:
        "Critical. Iraq's oil exports, Qatar's LNG fleet, Oman's waters and Saudi Arabia's border with Yemen are all touched; Baghdad sends a Badr-led delegation to Tehran, and in Lebanon Hezbollah supporters block Beirut's roads a week before UNIFIL's mandate ends.",
    },
  },
  events: [
    {
      id: 1,
      direction: 'de-escalating',
      importance: 'high',
      source: "Donald Trump via Iran International and Gulf News live; Times of Israel",
      event: "Trump rules out an immediate strike after meeting Eisenkot",
      summary:
        "After a two-hour Mar-a-Lago meeting, Trump said \"we are not looking for anything immediate\" and told Channel 12 \"there is nothing urgent\", while saying Iran \"has another week of oil left\" and that he would decide in January if Tehran does not effectively surrender. He said Netanyahu would not have struck without US approval.",
      impact:
        "Strike clock pushed to January.",
    },
    {
      id: 2,
      direction: 'mixed',
      importance: 'high',
      source: "Prime Minister's Office and Gadi Eisenkot via Times of Israel and Iran International liveblog",
      event: "US-Israel working group on Iran; chemical weapons a red line",
      summary:
        "Trump and Eisenkot agreed a joint strategic working group on Iran and on preventing unconventional weapons, and called Iranian chemical weapons a red line; Eisenkot warned of an \"unbearable price\". Netanyahu says he ordered strike preparations that Eisenkot cancelled; Eisenkot asked a Knesset panel to investigate. Eisenkot told UK Prime Minister Andy Burnham countering Iran is a shared interest.",
      impact:
        "Allies align on squeeze, not strikes.",
    },
    {
      id: 3,
      direction: 'escalating',
      importance: 'high',
      source: "Iraqi Security Media Cell via Al Jazeera; Iran International liveblog; Gulf News",
      event: "Drones hit three tankers off Basra; Iraq's exports halted",
      summary:
        "Iraq's Security Media Cell said drones hit the tankers Floria, Wildbeast and Stella near Basra on 23 December, causing material damage; a security official said Iraq could not export oil that day. UKMTO reported a tanker hit south of Basra with minor damage. A Basra committee found the attacks since 10 December came from outside Iraq.",
      impact:
        "Iraq's main revenue stream interrupted.",
    },
    {
      id: 4,
      direction: 'mixed',
      importance: 'medium',
      source: "Ali al-Zaidi's office via Al Jazeera and Iran International",
      event: "Baghdad sends Badr's al-Amiri to Tehran",
      summary:
        "Prime Minister Ali al-Zaidi formed two committees: one led by Hadi al-Amiri of the Badr Organisation will go to Tehran to examine the \"causes and motives\" of the tanker attacks, and one under National Security Adviser Qasim al-Aboudi has 24 hours to report. Baghdad has not accused Iran directly.",
      impact:
        "Iraq probes without naming Tehran.",
    },
    {
      id: 5,
      direction: 'escalating',
      importance: 'high',
      source: "IRGC Navy and Iranian army via Tasnim; TASS; Al Jazeera liveblog",
      event: "Iran claims seven tankers hit mines; 13th US drone seized",
      summary:
        "The IRGC Navy says two tankers under US air escort hit mines north of Khasab and east of Musandam and two more in ship-to-ship transfers caught fire, warning that air cover \"does not bring immunity at sea\". The army claims three more east of Hormuz. The IRGC says it seized a 13th US MQM-170 drone near Qeshm. No vessel was named.",
      impact:
        "Mine coercion, unverified.",
    },
    {
      id: 6,
      direction: 'escalating',
      importance: 'high',
      source: "Qatari Foreign Ministry; Gulf News live; Iran International liveblog",
      event: "Qatar blames Iran for Al Shamal attack",
      summary:
        "Qatar's Foreign Ministry condemned Iran's targeting of the Nakilat co-owned LNG carrier Al Shamal in the Gulf as a hostile act and a flagrant violation of international law, warned of a dangerous escalation, urged Iran to stop hostile acts against neighbours and reserved the right to take all necessary measures. No crew were injured.",
      impact:
        "Mediator state turns accuser.",
    },
    {
      id: 7,
      direction: 'escalating',
      importance: 'high',
      source: "IRGC and Mohsen Rezaei via Tasnim; Kazem Gharibabadi via Iran International",
      event: "Iran presses revenge line over Dhi Qar",
      summary:
        "The IRGC warned of a \"decisive and harsh response\" and demanded the withdrawal of US forces from Southwest Asia; Gharibabadi promised a \"proportionate and strong response\" and urged Iraq to go to the Security Council. Reuters names the dead as Quds Force officers Mojtaba Azimi, Yousef Porseh and Mostafa Seraj; Iran calls them pilgrims. Washington has not commented.",
      impact:
        "Retaliation still pending.",
    },
    {
      id: 8,
      direction: 'mixed',
      importance: 'medium',
      source: "Esmail Baqaei and CENTCOM via Iran International liveblog",
      event: "Iran alleges US weapon test on Lamerd; CENTCOM denies",
      summary:
        "Foreign Ministry spokesman Esmail Baqaei accused the US of using a residential area in Lamerd as a testing ground for a new weapon, a \"war crime\", and said strikes on Fars province have killed more than 270 people. CENTCOM denied striking within 30 miles of Lamerd that day and suggested the missile filmed was an Iranian Hoveyzeh.",
      impact:
        "Contested-count prior holds.",
    },
    {
      id: 9,
      direction: 'mixed',
      importance: 'medium',
      source: "Abbas Araghchi via Tasnim",
      event: "Araghchi presses UN on US and Israeli 'lawlessness'",
      summary:
        "Meeting UN Under-Secretary-General Jorge Moreira da Silva, Araghchi regretted Security Council inaction, said instability in Hormuz results from US and Israeli \"lawlessness\" and said Iran seeks regional security mechanisms free of outside powers. Moreira da Silva cited the Secretary-General's call to respect sovereignty and avoid the use of force.",
      impact:
        "Mechanism talks, no US channel.",
    },
    {
      id: 10,
      direction: 'escalating',
      importance: 'medium',
      source: "Ahmadreza Radan via Iran International liveblog; Hengaw",
      event: "Police chief vows to crush 'sedition' before anniversary",
      summary:
        "Police chief Ahmadreza Radan said \"we will not allow anyone to even entertain the thought of sedition\" days before the protest anniversary; Iran International reports relatives of slain protesters detained. Hengaw reports the arrest of two sisters of slain protesters and a death in custody at Ghezel Hesar, while the Supreme Court overturned one protester's death sentence.",
      impact:
        "Pre-anniversary crackdown.",
    },
    {
      id: 11,
      direction: 'escalating',
      importance: 'medium',
      source: "Al Jazeera liveblog; Saudi-led coalition via Gulf News live",
      event: "Strikes on Sanaa; Houthi attacks on Saudi Arabia",
      summary:
        "Al Jazeera's correspondent reports air strikes on factories, markets and homes in Sanaa causing \"dozens\" of casualties, with no official count. Saudi air defences intercepted a Houthi ballistic missile aimed at the east and drones targeting Riyadh on Tuesday, and the coalition later intercepted a cruise missile and a drone.",
      impact:
        "Saudi-Houthi front stays hot.",
    },
    {
      id: 12,
      direction: 'mixed',
      importance: 'medium',
      source: "Nawaf Salam via Al Jazeera; Gulf News live",
      event: "Hezbollah supporters block Beirut roads",
      summary:
        "Hezbollah supporters blocked roads in Beirut, Matn and the Bekaa, including access to the airport, protesting the referral of a smuggled-explosives case to the Judicial Council; Prime Minister Nawaf Salam said the actions sow \"strife\" and the army reopened the roads. Israel struck a suspected Hezbollah weapons site in the Bekaa.",
      impact:
        "Disarmament fight before UNIFIL exit.",
    },
    {
      id: 13,
      direction: 'mixed',
      importance: 'medium',
      source: "Gulf News live; TASS",
      event: "Ken G crew rescued; Shoigu warns of 'dangerous trend'",
      summary:
        "The Indian-flagged Desh Mahima rescued 13 of the Ken G's 23 crew after the US disabled the ship in the Gulf of Oman; the rest stayed aboard to fight the fire. TASS relays Russian Security Council secretary Sergei Shoigu describing \"a very dangerous trend\" in the region and Egypt's openness to work with Moscow on an Iran settlement.",
      impact:
        "Blockade costs fall on crews.",
    },
    {
      id: 14,
      direction: 'mixed',
      importance: 'medium',
      source: "Trading Economics; hormuz.now; Fatih Birol via Tasnim",
      event: "Brent falls to near $90.3; AIS shows 2.4 tankers a day",
      summary:
        "Trading Economics shows Brent down about 3.7% on 23 December to near $90.3 on Trump's remarks. hormuz.now logs 17 tanker crossings in seven days, 2.4 a day against 47.6, among 59 commercial ships, with no LNG carrier. IEA chief Fatih Birol says the shock could reshape energy markets for 25 years.",
      impact:
        "Oil eases; gas stays shut.",
    },
  ],
  casualties: {
    us: {
      cumulative: "KIA: 23 · WIA: 865 (Pentagon DCAS: Epic Fury 15 / 417 + overseas operations 8 / 448; a CBS-reported 11 enemy fire + 12 nonhostile split and the 18 Epic Fury dead cited by Hegseth and a Trump-posted chart are held apart)",
      delta: "+0 KIA, +0 WIA",
      status:
        "No change. No US casualties were reported; no Pentagon casualty update was located, the eighty-first cycle with no disclosure statement. Port Shuaiba's reported 6 killed and 43 wounded stay held apart.",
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
        "No new official war toll and no HRANA update located. Baqaei's figure of more than 270 killed in Fars province is a sub-total already inside the official series. The Dhi Qar dead stay under Other.",
    },
    other: {
      cumulative: "KIA: 3,724+ · WIA: 11,242+ (Yemen, Iraq, Gulf states, maritime)",
      delta: "+0",
      status:
        "No addition. No casualties were reported from the Basra tanker attacks, the claimed Hormuz mine strikes or the Ken G. Al Jazeera's report of dozens of casualties in Sanaa has no official count and is held apart.",
    },
  },
  exec:
    "On the war's 300th day, Donald Trump stepped back from an immediate strike on Iran after meeting Israeli Prime Minister Gadi Eisenkot at Mar-a-Lago, while the shipping war spread to Iraq's oil exports. Trump said \"we are not looking for anything immediate\", claimed Iran \"has another week of oil left\" and said he would decide in January if Tehran does not effectively surrender; the two leaders agreed a joint strategic working group on Iran and called Iranian chemical weapons a red line. Brent fell about 3.7% to near $90.3 on his remarks. At sea the picture worsened. Iraq's Security Media Cell said drones hit three tankers near Basra, a security official said Iraq could not export oil on Wednesday, and a Basra committee found the attacks since 10 December were launched from outside Iraq; Prime Minister Ali al-Zaidi sent a delegation led by Hadi al-Amiri to Tehran. The IRGC Navy claimed four tankers hit mines in the Strait of Hormuz, two of them under US air escort, and Iran's army claimed three more; no vessel was named and no US comment was located. Qatar's Foreign Ministry blamed Iran for the attack on the LNG carrier Al Shamal, calling it a hostile act, and reserved the right to take all necessary measures. Tehran kept its revenge line on the Dhi Qar killings: the IRGC demanded US forces leave the region and Deputy Foreign Minister Kazem Gharibabadi promised a \"proportionate and strong response\". Iran accused the US of testing a new weapon on Lamerd; CENTCOM denied striking near it. hormuz.now logs 2.4 tankers a day against 47.6 and no LNG. The probability holds at 3.",
  implications: [
    {
      title: "Trump pauses the strike clock, and Eisenkot's line prevails for now",
      body:
        "Under the multi-clock framework, the active-deadline clock moves back to January and the political-will clock now favours squeeze over bombing. Trump told reporters \"we are not looking for anything immediate\" and told Channel 12 \"I'm considering it. But there is nothing urgent\"; Times of Israel cites analysts who say Eisenkot persuaded him to hold off on a strike Netanyahu had pushed. Under the claim-plus-counter rule this is a deferral, not a renunciation: Trump tied a January decision to Iran's effective surrender, said Iran \"has another week of oil left\", and the two leaders set up a joint strategic working group and named Iranian chemical weapons a red line, with Eisenkot warning of an \"unbearable price\". The security-establishment-restraint prior holds, and the Israel's-independence prior keeps working as a brake. The dispute is now inside Israel: Netanyahu says he ordered preparations for a unilateral strike that Eisenkot cancelled, Eisenkot has asked a Knesset panel to investigate, and Trump says he does not think Netanyahu would have acted without US approval. The thousand-cuts caveat stands. Iran International links the slain Safadasht chemist to covert nuclear and missile work through unnamed sources and partly unverified documents; the experts it quotes split, with FDD's Andrea Stricker seeing a turn to unconventional weapons and the Washington Institute's Farzin Nadimi seeing no sign of major acceleration. Markets read the pause first: Brent fell about 3.7%. The marker is whether Tehran treats the pause as room to retaliate for Dhi Qar.",
    },
    {
      title: "The shipping war reaches Iraq's export valve and Qatar's patience",
      body:
        "The energy-infrastructure clock is now driven less by the strait than by the waters around it. Iraq's Security Media Cell named three tankers hit by drones near Basra on 23 December, Floria, Wildbeast and Stella, and a security official told Al Jazeera that Iraq could not export oil that day; oil supplies about 90% of government revenue. A Basra committee says the attacks from 10 to 22 December came from outside Iraq. Baghdad has not named Tehran, and al-Zaidi's choice of Badr's Hadi al-Amiri to examine \"causes and motives\" in Tehran shows a government squeezed by both sides; the mediator-as-co-belligerent and land-route-squeeze priors strengthen. Inside Hormuz the IRGC Navy claims four tankers hit mines, two under US air escort, and says air cover \"does not bring immunity at sea\"; the army claims three more east of the strait. Under the claim-inflation prior these remain unverified: no vessel was named and no CENTCOM statement was located. Qatar's Foreign Ministry blamed Iran for the Al Shamal attack and reserved the right to take \"all necessary measures\", the sharpest language yet from a state that has hosted mediation; the retaliation-map-widening prior strengthens. Tehran argues the reverse: Araghchi told UNOPS chief Jorge Moreira da Silva that Hormuz instability results from US and Israeli \"lawlessness\" and that Iran wants regional mechanisms free of outside powers. The probability holds at 3: Washington's pause removes one escalation path without opening a channel.",
    },
    {
      title: "Taiwan: cheaper oil, no gas, and a 25-year warning",
      body:
        "No fresh Taiwan-specific development surfaced, and the energy picture moved in two directions. Trading Economics shows Brent down about 3.7% on 23 December to near $90.3 after Trump's \"no immediate plans\" remarks, reversing the previous day's gain. The oil-priced-as-surplus prior recovers slightly, but the drop came on a strike pause, not on more supply, while Basra's exports stalled. Gas has not eased. hormuz.now's update at 23:12 UTC on 23 December logs 17 tanker crossings in seven days, 2.4 a day against 47.6 before the crisis, among 59 commercial ships, with no LNG carrier and one LPG carrier; there was one LNG crossing in 30 days, Ras Laffan calls are at 17% of normal and tanker tonnage at 1.9%. Qatar's accusation against Iran over Al Shamal, eight days before QatarEnergy's force majeure is due to lapse, makes an extension likelier than a lifting. IEA chief Fatih Birol, in a Financial Times interview relayed by Tasnim, said energy security has \"fired the starting pistol on a new energy world\" and that the shock could reshape markets for about 25 years as importers favour reliable suppliers over cheap ones. For Taiwan, which imports nearly all its energy, that argues for diversified LNG contracts and storage rather than waiting for Hormuz to reopen. Under the multi-clock framework the energy-infrastructure clock stays critical. Markers: a QatarEnergy statement before 31 December, Iraqi exports resuming, the first LNG crossing on AIS and Taiwan's supplementary budget.",
    },
  ],
  casualtyNotes: {
    us:
      "No change. No US casualties were reported, and no Pentagon casualty update was located. The Port Shuaiba figures, the 11/12 split and the 18 Epic Fury dead stay held apart. Iran's claimed seizure of a 13th MQM-170 target drone involves no personnel.",
    israel:
      "No addition. No Iran-front or Lebanon-front casualty was located.",
    iran:
      "No new official war toll and no HRANA update located. Iran's consul in Basra says all four Dhi Qar dead were Iranian; Reuters names three as Quds Force officers and IRNA names a Kataib Hezbollah commander as the fourth. They stay under Other with the Iraq theatre, and the fourth Iranian is held apart. Baqaei's figure of more than 270 killed in Fars province is a sub-total of the official series. HRANA's 4,555 named protest dead and the UN's at least 770 executions in 2026 stay held apart.",
    other:
      "No addition. No casualties were reported aboard the Floria, Wildbeast or Stella off Basra, the tanker hit south of Basra, the vessels Iran says hit mines, or the Ken G (13 of 23 crew rescued by the Desh Mahima). Al Jazeera's report of dozens of casualties in Sanaa has no official count and is held apart.",
  },
};

export default data;
