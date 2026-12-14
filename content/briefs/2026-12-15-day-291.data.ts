import type { BriefData } from '@/lib/brief-data';

const data: BriefData = {
  escalation: {
    direction: 'escalating',
    risk7d: 'critical',
    spillover: 'critical',
    rationale: {
      direction:
        "Escalating. The IRGC claims a failed US strike on Hengam Island and answers with a claimed strike on Kuwait's Ali Al Salem base, while Trump says the US may \"go offensive and just finish it all off\".",
      risk7d:
        "Critical. A first Trump-Eisenkot meeting at Mar-a-Lago is reported for next week, Rezaei threatens any country hosting strikes, Iranian mine claims reach eight and no talks are active.",
      spillover:
        "Critical. Kuwait is struck again and condemns Iran with GCC, UAE and Saudi backing; the Houthis declare Jeddah port a legitimate target as another drone headed for Riyadh is downed.",
    },
  },
  events: [
    {
      id: 1,
      direction: 'escalating',
      importance: 'high',
      source: "IRGC via Tasnim; Al Jazeera",
      event: "IRGC: US airstrike on Hengam Island tower failed",
      summary:
        "The IRGC says US forces violated Iranian airspace over Hengam Island late on 13 December and made an unsuccessful airstrike on one of the island's communications towers. No casualties or damage were described, and no CENTCOM or Pentagon statement on the incident was located.",
      impact:
        "A claimed US strike on Iranian soil.",
    },
    {
      id: 2,
      direction: 'escalating',
      importance: 'high',
      source: "IRGC via Tasnim; Kuwait Foreign Ministry and army via Al Jazeera and Gulf News",
      event: "IRGC claims strike on Ali Al Salem; Kuwait intercepts drones",
      summary:
        "The IRGC says \"heavy and successful\" missile and drone strikes destroyed a US drone communications centre at Kuwait's Ali Al Salem air base in retaliation for Hengam. Kuwait's army said air defences intercepted hostile drones; the Foreign Ministry condemned \"repeated, criminal Iranian attacks\" and reserved its right to self-defence. No casualties were reported.",
      impact:
        "Reprisal lands on a Gulf host.",
    },
    {
      id: 3,
      direction: 'mixed',
      importance: 'medium',
      source: "GCC, UAE and Saudi Arabia via Gulf News and Iran International; Esmaeil Baqaei via Tasnim",
      event: "Gulf condemns attack on Kuwait; Tehran rebuffs GCC chief",
      summary:
        "The GCC Secretary-General called the drone attacks on Kuwait a \"dangerous escalation\"; the UAE condemned them \"in the strongest terms\" and Saudi Arabia joined. Foreign Ministry spokesman Esmaeil Baqaei rejected Jasem Albudaiwi's Brussels call for Europe to confront Iran as \"outdated illusions\", saying regional security needs Iran's participation.",
      impact:
        "Gulf-Iran rhetoric hardens.",
    },
    {
      id: 4,
      direction: 'escalating',
      importance: 'high',
      source: "Donald Trump via Gulf News and Iran International; Times of Israel liveblog",
      event: "Trump: US 'may go offensive and just finish it all off'",
      summary:
        "Trump said he would probably veto a defence bill restricting Iran operations because \"we may go offensive and just finish it all off\", said Iran has \"no oil\" and \"no money\" and must never have a nuclear weapon, but said he wants a deal and that Israel would decide on further strikes. Times of Israel reports a first Eisenkot meeting at Mar-a-Lago next week.",
      impact:
        "Threat and deal talk in tandem.",
    },
    {
      id: 5,
      direction: 'escalating',
      importance: 'high',
      source: "Mohsen Rezaei via Gulf News and Iran International",
      event: "Rezaei: no optimism on talks; launch sites will be targeted",
      summary:
        "Mohsen Rezaei, secretary of the Supreme National Security Council, said Tehran is no longer optimistic about talks and will keep its seven conditions, and that Iran will \"immediately target\" any base, location or country used for US or Israeli strikes on Iran.",
      impact:
        "Host states named as targets.",
    },
    {
      id: 6,
      direction: 'escalating',
      importance: 'high',
      source: "Iranian Navy via Tasnim and TASS; Fars via Gulf News; Al Jazeera liveblog; Mohebbi via Tasnim and Iran International",
      event: "Iranian mine claims climb to eight; CENTCOM: false",
      summary:
        "Iran's navy said three tankers struck mines and caught fire early Monday in a restricted area east of the strait, raising the count to five later in the day; Fars reported a sixth and Al Jazeera cites eight. IRGC spokesman Hossein Mohebbi posted images he says show the tanker ACERS burning. CENTCOM calls the claims false.",
      impact:
        "Claims rise; names do not.",
    },
    {
      id: 7,
      direction: 'escalating',
      importance: 'medium',
      source: "UKMTO via Gulf News; Indian Embassy in Muscat via Gulf News",
      event: "UKMTO: tanker hit by projectile off Limah; dhow crew missing",
      summary:
        "UKMTO advisory 241-26 reports an outbound tanker hit on its starboard side by an unknown projectile about 11 nautical miles north-east of Limah, Oman, at 00:05 UTC on 14 December, causing a fire; no casualties were reported. Separately, six of 11 Indian crew of the dhow MSV Emirates 5 were rescued near Khasab; two are missing.",
      impact:
        "The one confirmed hit.",
    },
    {
      id: 8,
      direction: 'mixed',
      importance: 'medium',
      source: "Israeli cabinet via Al Jazeera; Times of Israel liveblog; Gulf News",
      event: "Eisenkot cabinet approves October 7 state inquiry",
      summary:
        "Eisenkot's cabinet unanimously approved a state commission of inquiry into October 7, reaching back to 2014; Eisenkot called it \"the best way to begin providing answers\". Likud called it a \"biased, political commission\". Eisenkot set an 18-month target to dismantle or disarm Hamas; Lapid spoke of Israel's \"greatest diplomatic crisis\".",
      impact:
        "The coalition clock stays inward.",
    },
    {
      id: 9,
      direction: 'escalating',
      importance: 'medium',
      source: "IDF via Times of Israel and Iran International; Hassan Fadlallah via Al Jazeera",
      event: "IDF strikes Hezbollah sites in the Beqaa",
      summary:
        "The IDF said it struck underground Hezbollah weapons sites in the Beqaa, including a former missile production site near Janta, the first confirmed Lebanon strike since Eisenkot took office. In Beirut, Hezbollah MP Hassan Fadlallah warned nearly two weeks of road-blocking protests could expand \"with greater momentum\".",
      impact:
        "Lebanon front reactivates under Eisenkot.",
    },
    {
      id: 10,
      direction: 'mixed',
      importance: 'medium',
      source: "Council of the EU and Kaja Kallas via Al Jazeera; Times of Israel liveblog",
      event: "EU sanctions IRGC cyber unit; Kallas heads to Israel",
      summary:
        "The EU imposed asset freezes and travel bans on the IRGC's Shahid Kaveh cyber unit and three officers over sabotage campaigns, including October attacks on French supermarket refrigeration. Kaja Kallas travels to Israel to meet Lapid, saying the Eisenkot government \"gives a chance for a change\"; foreign ministers took no formal Iran decisions.",
      impact:
        "Europe pressures Tehran, courts Jerusalem.",
    },
    {
      id: 11,
      direction: 'escalating',
      importance: 'medium',
      source: "Houthis, Saudi-led coalition and Trump via Gulf News; Al Jazeera liveblog; Bloomberg via Iran International",
      event: "Houthis declare Jeddah port a target; Riyadh drone downed",
      summary:
        "Houthi spokesman Yahya Saree declared Jeddah port a \"legitimate target\" and urged ships to leave; the coalition downed a drone aimed at a Riyadh landmark. The Houthis say a Saudi strike on Bajil hospital killed seven. Trump said Houthi attacks on Saudi Arabia are unacceptable. Bloomberg reports the IMF sees a 3.3% Saudi contraction.",
      impact:
        "Second-chokepoint pressure grows.",
    },
    {
      id: 12,
      direction: 'mixed',
      importance: 'medium',
      source: "Fatemeh Mohajerani and Jerusalem Post via Iran International; Masoud Pezeshkian via Tasnim",
      event: "Tehran: closures hinge on gas; shock 'a year away'",
      summary:
        "Government spokeswoman Fatemeh Mohajerani said further closures depend on weather and gas, each saving 25 million cubic metres, calling it an \"existential war\". Pezeshkian said the economy must not depend on oil and gas. Western officials cited by the Jerusalem Post put a regime-threatening economic shock at least a year away, with the rial near 3 million.",
      impact:
        "Energy squeeze without collapse.",
    },
    {
      id: 13,
      direction: 'escalating',
      importance: 'low',
      source: "Wall Street Journal via Iran International",
      event: "WSJ: US hardens European bases against Iranian threat",
      summary:
        "The Wall Street Journal reports the Pentagon has added counter-drone systems at US bases in Europe after a suspected plot against RAF Fairford and a move of aircraft from Mildenhall; incoming House Intelligence chair Jim Himes called the intent \"very serious\". British officials doubt some links. Iran denies involvement.",
      impact:
        "The retaliation map extends to Europe.",
    },
    {
      id: 14,
      direction: 'mixed',
      importance: 'medium',
      source: "hormuz.now; Trading Economics; Al Ghais via Al Jazeera; Fuad Hussein via TASS",
      event: "AIS crossings slip to 5.4 a day; Brent near $84.5",
      summary:
        "hormuz.now logged 38 tanker crossings in seven days, 5.4 a day against 47.6, with no LNG or LPG. Brent eased about 0.3% to near $84.5. OPEC's Haitham Al Ghais doubts the IEA's 2027 surplus. Iraq's Fuad Hussein says exports through Hormuz have resumed at 3.2 million barrels a day; tonnage data do not show it.",
      impact:
        "Crude calm; gas still shut.",
    },
  ],
  casualties: {
    us: {
      cumulative: "KIA: 23 · WIA: 865 (Pentagon DCAS: Epic Fury 15 / 417 + overseas operations 8 / 448; a CBS-reported 11 enemy fire + 12 nonhostile split and the 18 Epic Fury dead cited by Hegseth and a Trump-posted chart are held apart)",
      delta: "+0 KIA, +0 WIA",
      status:
        "No change. No casualties were reported from the claimed strike on Ali Al Salem; no Pentagon casualty update was located, the seventy-fifth cycle with no disclosure statement. Port Shuaiba's reported 6 killed and 43 wounded stay held apart.",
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
        "No new official war toll located. The IRGC reported no casualties from the claimed US strike on Hengam. HRANA's protest and execution counts are separate series.",
    },
    other: {
      cumulative: "KIA: 3,719+ · WIA: 11,239+ (Yemen, Iraq, Gulf states, maritime)",
      delta: "+0",
      status:
        "No addition. Two Indian crew missing and three injured from the dhow MSV Emirates 5 near Khasab are held apart pending the cause; the Houthi-claimed seven killed at Bajil hospital stay with the Yemen theatre.",
    },
  },
  exec:
    "The war moved back toward direct fire on Monday. The IRGC says US aircraft violated Iranian airspace over Hengam Island late on Sunday and made an unsuccessful strike on a communications tower; within hours it claimed missile and drone strikes that destroyed a US drone communications centre at Kuwait's Ali Al Salem air base. Kuwait said its air defences intercepted hostile drones, condemned \"repeated, criminal Iranian attacks\" and reserved its right to self-defence; the GCC, the UAE and Saudi Arabia joined the condemnation. No casualties were reported, and no US statement on Hengam was located. Donald Trump said he would probably veto a defence bill limiting Iran operations because \"we may go offensive and just finish it all off\", while saying he wants a deal; Times of Israel reports a first meeting with Gadi Eisenkot at Mar-a-Lago next week. Mohsen Rezaei said Tehran is no longer optimistic about talks and would immediately target any base or country used for strikes on Iran. At sea, Iranian navy statements raised Monday's claimed mine strikes from three to five, Fars reported a sixth and Al Jazeera cites Iranian forces claiming eight; only one ship, ACERS, is named, and CENTCOM calls the claims false. The one confirmed hit is UKMTO's: an outbound tanker struck by an unknown projectile off Limah, Oman, and set on fire. In Israel, Eisenkot's cabinet unanimously approved an October 7 state inquiry and the IDF struck Hezbollah sites in the Beqaa. The EU sanctioned an IRGC cyber unit. hormuz.now logs 5.4 tankers a day against 47.6, with no LNG, and Brent sits near $84.5. The probability holds at 4.",
  implications: [
    {
      title: "Direct fire returns, and Kuwait is the stage",
      body:
        "Under the multi-clock framework, the active-deadline clock is now running on events as well as on the calendar. The Hengam strike is an IRGC claim with no US confirmation, but Tehran treated it as real and answered within hours on Ali Al Salem, its first claimed strike on Kuwait since the late-November attack that killed two Italian workers. That is the deniable-host-strikes and retaliation-map-widening priors in their plainest form: Iran replies not at the US Navy but at the Gulf state hosting the asset. Mohsen Rezaei's warning that Iran will \"immediately target\" any base or country used for strikes turns every host into a hostage before the Mar-a-Lago meeting, and the Wall Street Journal's report that US bases in Europe are adding counter-drone defences shows Washington already pricing that map beyond the region. Trump's own line is split. He says the US \"may go offensive and just finish it all off\" and would veto limits on Iran operations, yet he says he wants a deal and, per Iran International, that Israel would decide on further strikes. Under the claim-plus-counter rule, neither the threat nor the deal talk is a decision. The political-will clock is the brake: a veto threat aimed at the Duckworth language invites the new Democratic Congress to make it a January fight. Saudi restraint is visible only in Trump's remark, after meeting Khalid bin Salman, that Houthi attacks on Saudi Arabia are unacceptable; no Saudi readout was located. Seven-day risk stays critical; direction moves to escalating.",
    },
    {
      title: "Claims multiply at sea; the confirmed record is one projectile",
      body:
        "The energy-infrastructure clock is running on two tracks. On claims, Monday's Iranian tally rose from three to four to five in navy statements carried by Tasnim and TASS, Fars reported a sixth and Al Jazeera cites eight; the IRGC's Hossein Mohebbi posted satellite images he says show the tanker ACERS burning, the first name offered. CENTCOM calls the claims false and says more than 4,500 vessels have transited under US protection. The claim-inflation prior is now strong. On the record, UKMTO advisory 241-26 confirms an outbound tanker hit on its starboard side by an unknown projectile 11 nautical miles north-east of Limah, with fire and no casualties, and India says two crew are missing from a dhow near Khasab. The mines-as-enforcement prior holds because one confirmed fire is enough to keep owners at anchor. Iraq's Fuad Hussein says Iraq is again exporting about 3.2 million barrels a day through Hormuz; PortWatch's 47,000 tonnes a day of tanker deadweight, about 2.1% of normal, cannot hold that volume, so the claim stays unverified. Tehran's home front is the slower clock: Fatemeh Mohajerani calls this an \"existential war\" and says closure days save 25 million cubic metres of gas each, while Western officials cited by Iran International put a regime-threatening economic shock at least a year away. The negotiation-capacity clock worsens: Rezaei sees no reason for optimism, Esmaeil Baqaei dismisses the GCC chief's appeal to Europe as \"outdated illusions\", and Iraq's delegation offer has no answer. The probability holds at 4.",
    },
    {
      title: "Taiwan: Gulf host risk rises, gas still shut",
      body:
        "No fresh Taiwan-specific development was located. hormuz.now's 14 December update shows 38 tanker crossings in seven days, 5.4 a day against 47.6 before the crisis and down from 5.7, with MIRAAN inbound at 16:43 UTC; there were no LNG or LPG crossings in seven days and two LNG in 30. Ras Laffan calls stay at 24% of normal on data to 4 December. Brent eased about 0.3% to near $84.5 on Monday, so the market did not price the Kuwait strike or Trump's \"finish it all off\". OPEC's Haitham Al Ghais takes the IEA's 2027 surplus forecast \"with a great pinch of salt\" and sees 2.4 million barrels a day of demand growth, while Bloomberg reports Houthi attacks are eroding Saudi investor confidence, with the IMF expecting a 3.3% Saudi contraction. The oil-priced-as-surplus versus gas-shut prior stays at its widest. For Taiwan the exposure remains LNG: Qatar's force majeure runs to end-December, and the Kuwait strike shows that Gulf host infrastructure is now inside Iran's declared reprisal map if a US-Israeli decision follows the Mar-a-Lago meeting. Markers: a CENTCOM word on Hengam, the meeting date, a QatarEnergy update, the next UKMTO weekly and Taiwan's supplementary budget.",
    },
  ],
  casualtyNotes: {
    us:
      "No change. No casualties were reported from the IRGC's claimed missile and drone strike on Ali Al Salem; Kuwait describes intercepts. No Pentagon casualty update was located. The Port Shuaiba figures, the 11/12 split and the 18 Epic Fury dead stay held apart.",
    israel:
      "No addition. No Iran-front or Lebanon-front casualty was located in this cycle; the IDF's Beqaa strikes reported no Israeli losses.",
    iran:
      "No new official war toll. The IRGC described the claimed US strike on Hengam as unsuccessful and reported no casualties. HRANA's 4,555 named protest dead, the UN's count of at least 770 executions in 2026, Darzi's 5,000-plus and Mousavi's nearly 7,200 stay held apart.",
    other:
      "No addition. The Indian Embassy in Muscat says six of 11 Indian crew of the dhow MSV Emirates 5 were rescued near Khasab, three injured and two missing; the cause is unstated, so they are held apart. The Houthi-claimed seven killed and nine injured at Bajil hospital stay with the Yemen theatre. No casualties were reported on the tanker hit off Limah.",
  },
};

export default data;
