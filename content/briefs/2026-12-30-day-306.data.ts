import type { BriefData } from '@/lib/brief-data';

const data: BriefData = {
  escalation: {
    direction: 'escalating',
    risk7d: 'critical',
    spillover: 'critical',
    rationale: {
      direction:
        "Escalating. Vance and Israel's security chief consult on what Channel 12 calls resuming the war on Iran, a seafarer is killed and a Qatari LNG carrier damaged in Hormuz, and Iran claims four more tankers mined.",
      risk7d:
        "Critical. A US official says Trump is 'seriously considering' renewing the war without a decision; US embassies in three Gulf states warn of a heightened threat of attack, and Jalili says Iran's healing depends on revenge.",
      spillover:
        "Critical. Projectiles now reach tankers off Iraq as well as Oman, the Houthis claim strikes on four Saudi targets including an Aramco station near Yanbu, and Baghdad moves against al-Nujaba as Kataib Hezbollah threatens.",
    },
  },
  events: [
    {
      id: 1,
      direction: 'escalating',
      importance: 'high',
      source: "KAN and Channel 12 via Anadolu; Times of Israel liveblog",
      event: "Vance and Alon consult on Iran",
      summary:
        "Vice President JD Vance and Israeli National Security Council chief Nitzan Alon, with envoy Steve Witkoff, were set to meet in Cincinnati on Tuesday evening. Channel 12's US sources said the agenda was \"resuming the war on Iran\"; a senior US official called it a \"routine meeting\". Israel's Eisenkot government seeks bilateral understandings with Washington.",
      impact:
        "Joint war planning on the table.",
    },
    {
      id: 2,
      direction: 'mixed',
      importance: 'high',
      source: "US official via Times of Israel liveblog; Donald Trump via Gulf News live; Esmaeil Baqaei via Anadolu",
      event: "Trump 'seriously considering' renewed war",
      summary:
        "A US official told Channel 12 that Trump is \"seriously considering\" renewing the war \"to finish the job\" but \"still hasn't made a decision\". Trump wrote that Iran is \"desperate\" for a deal and claimed 301% inflation. Channel 12 says Vance's written proposal went unanswered; Baqaei says Tehran replied promptly and calls direct talks \"meaningless\" without sanctions relief.",
      impact:
        "Threat and offer, no decision.",
    },
    {
      id: 3,
      direction: 'escalating',
      importance: 'high',
      source: "India's Ministry of External Affairs via Gulf News",
      event: "Indian seafarer killed on Ocean Freedom",
      summary:
        "Tudar Bellarmine Fernando died of injuries after a drone hit the Antigua and Barbuda-flagged MV Ocean Freedom near Hormuz on 28 December; the ship, with 17 Indian crew, diverted to Khor Fakkan. India condemned the attack \"in the strongest terms\" and called attacks on seafarers \"a matter of grave concern\". No attacker was named.",
      impact:
        "Shipping war turns lethal again.",
    },
    {
      id: 4,
      direction: 'escalating',
      importance: 'high',
      source: "Nakilat via Gulf News",
      event: "Qatari LNG carrier Bu Samra damaged",
      summary:
        "Qatar's Nakilat said several unidentified objects struck its LNG carrier Bu Samra in the Strait of Hormuz on Monday, causing damage but no crew injuries; environmental impact is being assessed. The company did not say where the vessel was bound. hormuz.now records no LNG carrier crossing on AIS in 30 days.",
      impact:
        "Gas fleet now in the line of fire.",
    },
    {
      id: 5,
      direction: 'escalating',
      importance: 'medium',
      source: "UKMTO via Anadolu and Gulf News",
      event: "Two more UKMTO incidents on Tuesday",
      summary:
        "UKMTO said a projectile exploded near a tanker's starboard side 42 nautical miles south of Iraq's Al Faw at 10:55 GMT, with no damage, and an inbound tanker was struck in Hormuz at 20:30 GMT, crew safe. It also logged a Monday port-side hit at 18:32 UTC; the fire was extinguished.",
      impact:
        "Attacks extend to Iraqi waters.",
    },
    {
      id: 6,
      direction: 'escalating',
      importance: 'medium',
      source: "IRGC Navy via Tasnim; Iranian army via IRIB and Anadolu",
      event: "Iran claims four more tankers mined",
      summary:
        "The IRGC Navy said three tankers on \"fabricated and unauthorized\" routes hit mines, one north of Khasab and two west of the strait, and claimed US aircraft gave them cover. Iran's army said a \"non-compliant\" tanker caught fire in the eastern strait. None was named; Iran now claims eleven since Sunday.",
      impact:
        "Claims keep outpacing confirmations.",
    },
    {
      id: 7,
      direction: 'escalating',
      importance: 'high',
      source: "US embassies in Kuwait, Bahrain and Saudi Arabia via Anadolu",
      event: "US embassies warn of attack threat",
      summary:
        "Security alerts urged Americans to heightened vigilance over \"the increased threat of armed attacks\" from the Houthis and Iranian efforts to target US officials and facilities. They said Iran had launched attacks affecting US assets in Bahrain and Kuwait, without detail, and warned hostilities \"could escalate rapidly\".",
      impact:
        "Washington flags imminent risk.",
    },
    {
      id: 8,
      direction: 'escalating',
      importance: 'medium',
      source: "Yahya Saree and Turki al-Maliki via Anadolu; Iran International liveblog",
      event: "Houthis claim four strikes on Saudi targets",
      summary:
        "Houthi spokesman Yahya Saree claimed attacks on energy storage sites in Najran and Jazan, an Aramco pumping station east of Yanbu and Abha airport, and the group urged evacuation of seven Saudi Red Sea ports. Riyadh confirmed none. Coalition spokesman Turki al-Maliki said missile and drone workshops and chemical facilities were destroyed.",
      impact:
        "Second chokepoint heats up.",
    },
    {
      id: 9,
      direction: 'escalating',
      importance: 'medium',
      source: "Abbas Araghchi, Hossein Mohebbi and Ali Jahanshahi via Tasnim; Saeed Jalili via Iran International liveblog",
      event: "Tehran: US 'threat to peace'; Jalili urges revenge",
      summary:
        "Araghchi said \"the root of the threat to international peace and security truly lies in the United States\". Saeed Jalili said healing \"depends on exacting the revenge that this nation demands\". IRGC spokesman Hossein Mohebbi wrote \"Tankers ablaze. Oil prices through the roof.\" Ground force commander Ali Jahanshahi promised a \"decisive response\".",
      impact:
        "Rhetoric stays maximal.",
    },
    {
      id: 10,
      direction: 'mixed',
      importance: 'medium',
      source: "Iraqi News Agency via Anadolu; Abbas Araghchi via IRNA, Anadolu and Al Jazeera",
      event: "Baghdad detaches units from al-Nujaba",
      summary:
        "Prime Minister Ali al-Zaidi ordered the PMF's Baghdad Belt Operations Command and 12th Brigade to cut ties with al-Nujaba; an INA source reported new understandings to fold factions into the PMF before end-June 2027. Araghchi conceded \"misunderstandings\" with Baghdad but denied any intent to interfere.",
      impact:
        "Proxy squeeze widens.",
    },
    {
      id: 11,
      direction: 'mixed',
      importance: 'medium',
      source: "Reuters via Gulf News; Times of Israel liveblog",
      event: "Israeli intelligence alleged Iranian drones in Cuba",
      summary:
        "Reuters reported that Trump was briefed in 2025 on Israeli intelligence alleging Iran supplied Cuba with attack drones that could reach Mar-a-Lago. US intelligence has not corroborated deliveries, and Reuters could not establish whether the material shaped Monday's Cuba strike.",
      impact:
        "Cuba and Iran cases linked.",
    },
    {
      id: 12,
      direction: 'mixed',
      importance: 'medium',
      source: "Vassily Nebenzia, Fu Cong and Andy Burnham via Al Jazeera",
      event: "Security Council spars over Cuba strike",
      summary:
        "Russia's Vassily Nebenzia said Washington treats Latin America as \"its own back yard\"; China's Fu Cong cited US operations against Venezuela and Iran and warned abusive force \"will only open Pandora's box\". US envoy Mike Waltz defended the strike. UK Prime Minister Andy Burnham said Britain \"can't support\" it.",
      impact:
        "Allied unease grows.",
    },
    {
      id: 13,
      direction: 'mixed',
      importance: 'medium',
      source: "Anadolu; AFP via Times of Israel liveblog",
      event: "Lebanon protests continue; sabotage suspected",
      summary:
        "Hezbollah supporters blocked Beirut's Ring Bridge with burning tyres in protests that began in early December. An informed source told AFP that Hezbollah suspects Israeli sabotage behind Monday's fire and blasts at a building housing drone and shoe factories; both sides denied airstrikes. No updated Health Ministry toll was located.",
      impact:
        "Hezbollah response still pending.",
    },
    {
      id: 14,
      direction: 'escalating',
      importance: 'medium',
      source: "Scott Bessent via Iran International liveblog; UANI via Iran International",
      event: "US squeezes IRGC travel; tankers stranded",
      summary:
        "Treasury Secretary Scott Bessent said IRGC members were stranded in Phuket after flights were grounded: \"Every Iranian traveling outside the Islamic Republic should expect this.\" UANI counts 53 laden Iranian tankers stranded by the blockade and 31 maritime incidents in December. Araghchi will post oil specialists to embassies to push exports.",
      impact:
        "Economic siege tightens.",
    },
    {
      id: 15,
      direction: 'escalating',
      importance: 'medium',
      source: "Hengaw",
      event: "Hengaw logs new sentences before anniversary",
      summary:
        "Hengaw reported a 15-year prison and exile sentence for Lor protest detainee Hossein Fakhrayi, a one-year term for Kurdish teacher Sayvan Ebrahimi and the rearrest of former political prisoner Rahim Azizi in Javanroud, ahead of the 8-9 January protest anniversary.",
      impact:
        "Repression tracked into January.",
    },
    {
      id: 16,
      direction: 'mixed',
      importance: 'medium',
      source: "hormuz.now; Trading Economics; Gulf News",
      event: "Tankers at 2.9 a day; Brent near $88.4",
      summary:
        "hormuz.now logs 20 tanker crossings in seven days, 2.9 a day against 47.6, among 56 commercial ships; no LNG carrier in 30 days; Ras Laffan at 12% of normal port calls. CENTCOM facilitated about 35 transits a day on 24-26 December. Trading Economics shows Brent near $88.42, down 1.3%.",
      impact:
        "Oil eases; gas shut.",
    },
  ],
  casualties: {
    us: {
      cumulative: "KIA: 23 · WIA: 865 (Pentagon DCAS: Epic Fury 15 / 417 + overseas operations 8 / 448; a CBS-reported 11 enemy fire + 12 nonhostile split and the 18 Epic Fury dead cited by Hegseth are held apart)",
      delta: "+0 KIA, +0 WIA",
      status:
        "No change. Embassy alerts cite Iranian attacks affecting US assets in Bahrain and Kuwait without reporting casualties; no Pentagon casualty update was located, the eighty-seventh cycle with no disclosure statement.",
    },
    israel: {
      cumulative: "KIA: 58 (Iran-front 47 + Lebanon-front 11) · WIA: 8,679+",
      delta: "+0",
      status:
        "No addition. No Iran-front or Lebanon-front Israeli casualty was located.",
    },
    iran: {
      cumulative: "MOH official ~3,559 · HRANA 3,636+ · Iran Foundation ~3,468 · WIA 27,400+",
      delta: "+0 official",
      status:
        "No new official war toll. HRA's annual figure of at least 3,620 war dead stays below the 3,636+ carried, which is kept pending reconciliation. Iran claims no casualties from the tanker incidents.",
    },
    other: {
      cumulative: "KIA: 3,727+ · WIA: 11,270+ (Yemen, Iraq, Gulf states, maritime)",
      delta: "+1 KIA, +0 WIA",
      status:
        "Indian seafarer Tudar Bellarmine Fernando died after the Ocean Freedom drone strike; he may be the crew member logged injured yesterday. Houthi-reported tolls for Mocha (37) and a Taiz market (12) and Lebanon's 4,397 dead stay held apart.",
    },
  },
  exec:
    "On the war's 306th day, Washington and Israel opened consultations that Israeli media say could plan a return to full-scale war on Iran, as the shipping war killed a seafarer and damaged a Qatari LNG carrier. Vice President JD Vance and Israel's National Security Council chief Nitzan Alon were set to meet in Cincinnati on Tuesday evening with envoy Steve Witkoff; Channel 12 quoted US sources saying the agenda was \"resuming the war on Iran\", and a US official said Trump is \"seriously considering\" it but \"still hasn't made a decision\". A senior US official called the meeting \"routine\", and Trump wrote that Iran is \"desperate\" for a deal. Foreign Minister Abbas Araghchi called the United States \"a threat to international peace and security\" after its Cuba strike, and Saeed Jalili said Iran's healing \"depends on exacting the revenge that this nation demands\". At sea, Indian seafarer Tudar Bellarmine Fernando died after a drone hit the MV Ocean Freedom on Monday; Qatar's Nakilat said unidentified objects damaged its LNG carrier Bu Samra in the strait; and UKMTO logged two more incidents on Tuesday, one 42 nautical miles south of Al Faw and one on an inbound tanker in Hormuz. The IRGC and Iran's army claimed four more tankers mined, none named. US embassies in Kuwait, Bahrain and Saudi Arabia warned of a heightened threat of attack from Iran and the Houthis, who claimed strikes on four Saudi targets that Riyadh has not confirmed. Baghdad ordered two militia units to cut ties with al-Nujaba as Araghchi acknowledged \"misunderstandings\". hormuz.now logs 2.9 tankers a day against 47.6, and Brent fell toward $88.4. The probability holds at 2.",
  implications: [
    {
      title: "Planning for war, talking about a deal",
      body:
        "Under the multi-clock framework, the active-deadline clock acquired machinery, though still no date. Trump ordered the Vance-Alon consultations after agreeing a joint approach with Prime Minister Gadi Eisenkot at Mar-a-Lago last week, and Channel 12's US sources say the agenda is \"resuming the war on Iran\"; a US official told the channel Trump is \"seriously considering\" it \"to finish the job\". The counter is also on the record: a senior US official called the meeting \"routine\", and no decision is reported. Trump's claim that Iran is \"desperate\" for a deal, with inflation at 301%, is his own figure; Iran International reports 94.9%. The sequencing-wall prior takes a new form: Channel 12 says Vance's written proposal went unanswered, while Baqaei says Tehran replied promptly and Washington ignored Iran's own proposal. Araghchi's calls with Oman and the UAE's Abdullah bin Zayed are courtesy contacts, not a channel with terms. The Israel's-independence prior needs qualifying: the Eisenkot government seeks bilateral understandings with Washington, which makes any renewed campaign likelier to be joint than unilateral. The political clock pushes back: Prime Minister Andy Burnham says Britain \"can't support\" the Cuba action, China's Fu Cong told the Security Council that abusive force \"will only open Pandora's box\", and Congress returns on 3 January. Reuters' report of uncorroborated Israeli intelligence on Iranian drones in Cuba links the two theatres in Washington's case. The 30-day deal probability holds at 2.",
    },
    {
      title: "The sea war turns lethal and reaches Qatari gas",
      body:
        "The energy-infrastructure clock worsened on three counts. The toll: Tudar Bellarmine Fernando died after a drone struck the Ocean Freedom on Monday, and India condemned the attack \"in the strongest terms\". The target set: Nakilat says its LNG carrier Bu Samra was damaged in the strait, days before Qatar's force majeure decision. The geography: UKMTO's 10:55 GMT incident 42 nautical miles south of Al Faw puts projectiles off Iraq as well as Oman. Against five to seven UKMTO or owner-reported incidents since Monday, some possibly overlapping, Iran claims eleven tankers mined since Sunday, none named; the IRGC now says US aircraft covered them and asks why Washington is \"forcing\" tankers through. The claim-inflation and mines-as-enforcement priors hold. UANI, via Iran International, counts 53 laden Iranian tankers stranded and 31 maritime incidents in December, second only to October. On land, US embassy alerts cite Iranian attacks \"affecting US assets in Bahrain and Kuwait\" without detail, and the Houthis claim strikes on Najran, Jazan, an Aramco pumping station east of Yanbu and Abha airport. Riyadh confirms none; coalition spokesman Turki al-Maliki says missile and drone workshops were destroyed. The second-chokepoint prior strengthens. Iraq keeps squeezing: al-Zaidi detached two PMF units from al-Nujaba, and Araghchi denies interference while conceding \"misunderstandings\"; the proxy-erosion prior holds. Lebanon is quieter: protests continue, and Hezbollah suspects Israeli sabotage behind Monday's Beirut blasts.",
    },
    {
      title: "Taiwan: the LNG carrier, not the price",
      body:
        "The fresh Taiwan-relevant development is the damage to Bu Samra. hormuz.now still logs no LNG carrier on AIS in 30 days, and Ras Laffan's port calls fell to 12% of normal from 17%. A Qatari carrier hit inside the strait implies a dark transit or positioning for one, and shows that any restart would sail into active fire. Tankers hold at 2.9 a day against 47.6, among 56 commercial crossings in seven days; IMF PortWatch data to 27 December puts tanker tonnage at effectively zero; Fujairah exports are at 81% of normal and Yanbu's at 2%. Crude keeps pricing surplus: Trading Economics shows Brent near $88.42, down 1.3%. The oil-priced-as-surplus versus gas-shut prior sharpens: crude treats the strait as manageable while gas logistics deteriorate. South Korea's parliament extended its anti-piracy unit's deployment near Hormuz, per an Anadolu headline, a sign that Asian importers are hedging militarily. The consultations add a munitions question: a probe reported by the Times of Israel found the US Air Force entered the war short-staffed and \"burned through munitions\", and a renewed campaign would draw again on stocks a Taiwan contingency needs; the interceptor-asymmetry prior holds. Markers: QatarEnergy's force majeure decision by 31 December, Nakilat's damage assessment, any LNG crossing on AIS and Taiwan's supplementary budget.",
    },
  ],
  casualtyNotes: {
    us:
      "No change. US embassy alerts in Kuwait, Bahrain and Saudi Arabia cite Iranian attacks affecting US assets in Bahrain and Kuwait but report no US casualties. No Pentagon casualty update was located. The Port Shuaiba figures, the 11/12 split and the 18 Epic Fury dead stay held apart.",
    israel:
      "No addition. No Iran-front or Lebanon-front Israeli casualty was located; Israel and Hezbollah both denied airstrikes in Monday's Beirut blasts. Domestic riot and stabbing injuries are not counted.",
    iran:
      "No new official war toll. HRA's preliminary annual report gives at least 3,620 war dead since 28 February, below the 3,636+ HRANA figure carried, which is kept pending reconciliation. Iran reports no casualties from the tanker incidents.",
    other:
      "+1 killed: Indian seafarer Tudar Bellarmine Fernando died after a drone struck the MV Ocean Freedom on 28 December. He may be the crew member UKMTO reported injured east of Kumzar, counted yesterday as wounded; wounded is held at 11,270 until reconciled. Bu Samra and Tuesday's UKMTO incidents caused no injuries. The IMO count of 32 seafarers killed is held apart. Houthi-run ministry tolls for Mocha (37 dead) and a Taiz market (12 dead, 40 injured) are unverified and held apart, as is Lebanon's Health Ministry toll of 4,397 dead and 12,450 wounded, for which no update was located.",
  },
};

export default data;
