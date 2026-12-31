import type { BriefData } from '@/lib/brief-data';

const data: BriefData = {
  escalation: {
    direction: 'escalating',
    risk7d: 'critical',
    spillover: 'critical',
    rationale: {
      direction:
        "Escalating. Trump says 'no decisions yet' but US officials say a campaign could begin 'at any moment'; Israel raises readiness, and Iran claims 17 tankers set ablaze while saying its forces are 'loaded and locked'.",
      risk7d:
        "Critical. A strike order could come at any point before or after the Soleimani anniversary on 3 January; the reported Sunday visit by five regional foreign ministers is the main near-term brake, and none of the five governments has confirmed it.",
      spillover:
        "Critical. The Saudi-led coalition intercepts Houthi fire aimed at Riyadh and clears 26 drifting mines from the southern Red Sea, a blast is heard in Riyadh, and UNIFIL begins withdrawing as Israeli strikes reach beyond its area.",
    },
  },
  events: [
    {
      id: 1,
      direction: 'escalating',
      importance: 'high',
      source: "Trump and US officials via Axios, via Anadolu",
      event: "Trump: 'no decisions yet' on strikes",
      summary:
        "A day after meeting his national security team at Mar-a-Lago, Trump told Axios: \"We haven't made a decision. No decisions yet.\" Two US officials said the meeting reviewed options, the naval blockade, the pressure campaign and the risk that Tehran strikes first; Axios says a campaign could begin \"at any moment\".",
      impact:
        "Decision pending, window open.",
    },
    {
      id: 2,
      direction: 'escalating',
      importance: 'high',
      source: "Haaretz and Maariv via Anadolu; Avigdor Liberman via Times of Israel liveblog; Netanyahu via Iran International liveblog",
      event: "Israel raises readiness",
      summary:
        "Haaretz said Israel raised readiness across its security agencies over renewed US action or a preemptive Iranian strike, and warned Hezbollah could join. Defence Minister Avigdor Liberman said home-front guidelines are unchanged and Israel is \"prepared for any development\". Former prime minister Netanyahu said he prepared the IDF to act with the US or alone.",
      impact:
        "Israel ready to join.",
    },
    {
      id: 3,
      direction: 'escalating',
      importance: 'high',
      source: "Abbas Araghchi via Gulf News (AFP) and Anadolu; Hossein Mohebbi via Tasnim; Amir Hatami via Al Jazeera",
      event: "Tehran: 'loaded and locked'",
      summary:
        "Araghchi said in Minab that \"our powerful armed forces are loaded and locked to confront any new aggression\" and promised a \"prompt and decisive response\". IRGC spokesman Hossein Mohebbi warned of \"serious costs\" to US regional interests and energy investments. Army chief Amir Hatami said pressure has made Iran \"more determined than ever\".",
      impact:
        "Deterrent signalling peaks.",
    },
    {
      id: 4,
      direction: 'de-escalating',
      importance: 'high',
      source: "Esmaeil Baqaei via Anadolu; Axios via Iran International liveblog",
      event: "Regional ministers to visit Tehran",
      summary:
        "Baqaei said Tehran will host a meeting of regional countries in the coming days and that Iran will keep talking but is \"not going to beg\". Axios, citing two Arab officials, reports the foreign ministers of Qatar, Turkey, Saudi Arabia, Egypt and Pakistan plan to visit Tehran on Sunday to break the deadlock.",
      impact:
        "First mediation movement in weeks.",
    },
    {
      id: 5,
      direction: 'de-escalating',
      importance: 'medium',
      source: "Sheikh Tamim via QNA, via Anadolu",
      event: "Qatar's emir calls Trump",
      summary:
        "Sheikh Tamim bin Hamad Al Thani and Trump discussed efforts to safeguard regional security and freedom of navigation; the emir urged prioritising \"dialogue and diplomacy\" to spare the region \"the consequences of military escalation\". The call followed Qatar's cabinet demand on Wednesday for a halt to Iranian attacks.",
      impact:
        "Doha lobbies against strikes.",
    },
    {
      id: 6,
      direction: 'escalating',
      importance: 'high',
      source: "Iranian navy and IRGC Navy via Anadolu and Tasnim",
      event: "Iran claims 17 tankers set ablaze",
      summary:
        "Iran's army navy said seven tankers hit mines overnight and two more by midday in a \"forbidden\" zone east of the strait, a two-night total of 13. The IRGC Navy said four more tankers smuggling oil caught fire and warned of action \"without geographical limits\". No vessel was named; Anadolu says the claims are unverified.",
      impact:
        "Claims at record volume.",
    },
    {
      id: 7,
      direction: 'escalating',
      importance: 'medium',
      source: "Gulf News live page",
      event: "Tanker Al Faya attacked; three missing",
      summary:
        "Gulf News reported that the Liberia-flagged oil tanker Al Faya, with 13 Indian seafarers aboard, was attacked in the Strait of Hormuz late on 31 December; three crew, including two Indians, are unaccounted for and search and rescue is under way. No second report was located.",
      impact:
        "Only named vessel this cycle.",
    },
    {
      id: 8,
      direction: 'escalating',
      importance: 'medium',
      source: "Martin Kelly (Orbital Risk Intelligence) and UANI via Gulf News",
      event: "December a record month for ship strikes",
      summary:
        "Martin Kelly of Orbital Risk Intelligence counts 49 ships struck in December, against 33 in October and 35 in November, with attacks on 11 consecutive days from 20 to 30 December. UANI says at least 53 tankers with Iranian cargo are stranded by the US blockade. Attribution of every incident to Iran is unverified.",
      impact:
        "Campaign real beyond claims.",
    },
    {
      id: 9,
      direction: 'escalating',
      importance: 'high',
      source: "Saudi-led coalition via Anadolu and Gulf News",
      event: "Houthi fire on Riyadh; Red Sea mines",
      summary:
        "The coalition said it destroyed a Houthi cruise missile and a drone aimed at Riyadh, a drone aimed at western Saudi Arabia and an explosive boat in the southern Red Sea. It said it removed 26 drifting mines, calling them \"maritime terrorism\". An explosion was heard in Riyadh after an aerial-threat alert.",
      impact:
        "Second chokepoint mined.",
    },
    {
      id: 10,
      direction: 'escalating',
      importance: 'high',
      source: "Trading Economics; Gulf News; hormuz.now",
      event: "Brent jumps 7% to near $90",
      summary:
        "Trading Economics shows Brent at $90.19, up about 7% on the day and about 48% over 2026, on fears of renewed US strikes and shipping disruption. hormuz.now logs 19 tankers in seven days, 2.7 a day against 47.6, no LNG carrier in 30 days, Ras Laffan at 12% and Yanbu exports at 2%.",
      impact:
        "Surplus pricing breaks.",
    },
    {
      id: 11,
      direction: 'escalating',
      importance: 'medium',
      source: "Iran International; Gulf News (AFP); US Treasury via Iran International",
      event: "Rial passes three million",
      summary:
        "Black-market trackers put the dollar above three million rials, a record low. Iran International reports Pezeshkian saying Iran can no longer sell oil or import gasoline, with inflation above 100%. The US Treasury says it has sanctioned more than 319 Iran-linked targets since August.",
      impact:
        "Siege bites at home.",
    },
    {
      id: 12,
      direction: 'mixed',
      importance: 'medium',
      source: "Stephane Dujarric via Anadolu; IDF via Times of Israel liveblog",
      event: "UNIFIL drawdown begins",
      summary:
        "UN spokesperson Stephane Dujarric voiced concern over Israeli airstrikes beyond UNIFIL's area, including the Bekaa, southern Beirut and Tripoli, as the force began a withdrawal to finish within a year. More than 280,000 Lebanese remain displaced. The IDF says it will stop Hezbollah exploiting the pullout.",
      impact:
        "Buffer leaves, fire spreads.",
    },
    {
      id: 13,
      direction: 'escalating',
      importance: 'medium',
      source: "Anadolu; Iran International liveblog",
      event: "Hezbollah supporters block Beirut roads",
      summary:
        "Hezbollah supporters blocked roads in Beirut's southern suburbs with burning tyres on New Year's Eve, protesting the referral of an explosives case to the Judicial Council. Organisers vowed to expand protests nationwide; the army announced \"exceptional security measures\". Haaretz notes Hezbollah's \"unsettled score\" over its slain military chief.",
      impact:
        "State-Hezbollah standoff hardens.",
    },
    {
      id: 14,
      direction: 'escalating',
      importance: 'medium',
      source: "Yemeni army and Taiz officials via Anadolu",
      event: "Yemeni army claims 142 Houthis killed",
      summary:
        "The army's Taiz Military Axis said more than 33 airstrikes killed at least 142 Houthi fighters on Wednesday, unverified. Provincial officials said Houthi missiles hit Taiz, where the toll from a Wednesday strike rose to three killed and 59 injured; Houthi spokesman Yahya Saree denied firing at the city.",
      impact:
        "Southern front intensifies.",
    },
    {
      id: 15,
      direction: 'mixed',
      importance: 'medium',
      source: "Chris Murphy via Iran International liveblog",
      event: "Senate Democrats oppose new strikes",
      summary:
        "Senator Chris Murphy called a resumption of major strikes \"illegal, unhinged, and totally counterproductive\" and said they \"would not destroy their drone or ballistic missiles or nuclear program\". The new Congress convenes on 3 January with Democrats holding both houses.",
      impact:
        "War Powers fight ahead.",
    },
    {
      id: 16,
      direction: 'mixed',
      importance: 'medium',
      source: "Abbas Araghchi via Tasnim; Hengaw",
      event: "Minab message; new sentences",
      summary:
        "Araghchi, speaking outside the Minab school struck on 28 February, demanded accountability: \"power does not replace responsibility\". Hengaw logged new prison sentences for protest detainees, including Hamid Kalantari, and an IRGC arrest in Dehdasht; no execution was listed in its latest reports.",
      impact:
        "Repression before anniversary.",
    },
  ],
  casualties: {
    us: {
      cumulative: "KIA: 23 · WIA: 865 (Pentagon DCAS: Epic Fury 15 / 417 + overseas operations 8 / 448; Washington Post-cited 25 / 888, a CBS 11/12 split and Hegseth's 18 are held apart)",
      delta: "+0 KIA, +0 WIA",
      status:
        "No change carried. The Washington Post-cited 25 dead and 888 wounded stay held apart until verified on a Pentagon page. Eighty-ninth cycle with no disclosure statement located.",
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
        "No new official war toll and no HRANA update located. HRA's 3,620 annual figure still awaits reconciliation.",
    },
    other: {
      cumulative: "KIA: 3,727+ · WIA: 11,270+ (Yemen, Iraq, Gulf states, maritime)",
      delta: "+0 KIA, +0 WIA",
      status:
        "No addition. Three Al Faya crew are unaccounted for (single source, held apart). Taiz tolls and Lebanon's 4,397 dead stay held apart; the Fernando/Kumzar overlap is unresolved.",
    },
  },
  exec:
    "On the war's 308th day, President Trump told Axios he had made \"no decisions yet\" on resuming major strikes on Iran, a day after meeting his national security team at Mar-a-Lago; Axios, citing US officials, said a campaign could begin \"at any moment\". Haaretz reported that Israel raised readiness across its security agencies, and Defence Minister Avigdor Liberman said Israel is \"prepared for any development\". Foreign Minister Abbas Araghchi said Iran's forces are \"loaded and locked\", and IRGC spokesman Hossein Mohebbi warned of \"serious costs\" to US regional interests. Yet spokesman Esmaeil Baqaei said Tehran will host a regional meeting, and Axios, citing two Arab officials, reported that the foreign ministers of Qatar, Turkey, Saudi Arabia, Egypt and Pakistan plan to visit on Sunday. Qatar's emir called Trump to urge \"dialogue and diplomacy\". At sea, Iran's army navy claimed 13 tankers set ablaze by mines over two nights and the IRGC Navy claimed four more; none was named. Gulf News reported the Liberia-flagged tanker Al Faya attacked in the strait with three crew unaccounted for, two of them Indian. The Saudi-led coalition intercepted a Houthi cruise missile, two drones and an explosive boat, and said it removed 26 drifting mines from the southern Red Sea. Brent jumped about 7% to near $90.2, ending 2026 up about 48%, while hormuz.now still logs 2.7 tankers a day against 47.6. The rial passed three million to the dollar. In Lebanon, UNIFIL begins its drawdown as the UN voices concern over Israeli strikes beyond its area. The probability holds at 2.",
  implications: [
    {
      title: "No decision, and a visit that could become a brake",
      body:
        "Under the multi-clock framework, the active-deadline clock is running without a published deadline. Trump's \"no decisions yet\" came a day after a meeting that two US officials say reviewed options, the blockade and the risk that Tehran strikes first. Axios says a campaign could begin \"at any moment\", Haaretz says Israel raised readiness across its agencies, and former prime minister Benjamin Netanyahu says he prepared the IDF to act with the US or, if necessary, alone. Against that, the negotiation-capacity clock moved for the first time in weeks. Baqaei announced a regional meeting in Tehran, and Axios, citing two Arab officials, reports that the foreign ministers of Qatar, Turkey, Saudi Arabia, Egypt and Pakistan plan to visit on Sunday; Qatar's emir pressed Trump on diplomacy the same day. One outlet reports the visit and none of the five governments has confirmed it. The sequencing wall also stands: Baqaei says Iran rejected December's US message because it showed \"no intention to discuss sanctions and the economic blockade\", adding \"we are not going to beg\". Araghchi's line, that those seeking escalation want \"to undermine the current regional initiatives\", presents the visit as a shield against strikes, not a concession. On the political clock, Senator Chris Murphy called renewed strikes \"illegal, unhinged, and totally counterproductive\" before Congress returns on 3 January. The 30-day deal probability holds at 2. The 7-day risk of renewed strikes stays moderate, and a Sunday visit is now a near-term brake on it.",
    },
    {
      title: "Record claims, one named ship, and a price that finally moved",
      body:
        "The energy-infrastructure clock worsened on both claimed and market measures. Iran's army navy says 13 tankers were set ablaze over two nights in a \"forbidden\" zone east of the strait. The IRGC Navy adds four it accuses of ship-to-ship smuggling and warns of action \"without geographical limits\". Anadolu says it is unclear whether the counts overlap, and none can be verified. The claim-inflation prior holds: Iranian claims since 27 December now run well past two dozen against one newly named vessel, the Liberia-flagged Al Faya, which Gulf News reports with three crew unaccounted for. The gap does not prove fabrication. Orbital Risk Intelligence's Martin Kelly counts 49 ships struck in December, against 33 in October and 35 in November, so the campaign is real even where specific claims are not. The second chokepoint keeps widening. The coalition intercepted a cruise missile and two drones aimed at Riyadh and western Saudi Arabia and an explosive boat in the southern Red Sea. It also removed 26 drifting mines there, which its spokesman called \"maritime terrorism\", and a blast was heard in Riyadh after an aerial-threat alert. Brent rose about 7% on the strike reports. Inside Iran, the rial passed three million to the dollar, and Pezeshkian says Iran can no longer sell oil or import gasoline. In Lebanon, Hezbollah supporters blocked Beirut roads as UNIFIL's drawdown began, and the IDF says it will stop Hezbollah exploiting the pullout. The Lebanon gap prior holds.",
    },
    {
      title: "Taiwan: an oil spike on top of a gas outage",
      body:
        "The fresh Taiwan-relevant development is price. Brent's jump of about 7%, to near $90.2, interrupts the oil-priced-as-surplus prior for at least a day. Trading Economics attributes the move to fears of renewed US action and shipping disruption, and notes that forecasts of a 2027 surplus may cap gains. For Taiwan, crude is the smaller exposure. hormuz.now still shows no LNG carrier on AIS in 30 days, Ras Laffan calls at 12% of normal and 19 tankers in seven days, so the gas-shut half of the prior is unchanged, and spot LNG would likely move harder than Brent if strikes resume. Yesterday's munitions point stands: a renewed campaign against an Iran that US intelligence says kept most of its missiles would draw on precision munitions and interceptors relevant to a Taiwan contingency, and the interceptor-asymmetry prior holds. Sunday's ministerial visit matters to Taiwan's energy planners only if it produces a navigation formula, and nothing yet suggests one. Markers: whether Brent holds near $90 after the New Year holiday; any LNG crossing on AIS; QatarEnergy's force-majeure position, again not located this cycle; and Taiwan's supplementary budget.",
    },
  ],
  casualtyNotes: {
    us:
      "No change carried. The Washington Post's figures of 25 US service members dead and 888 wounded, relayed on Day 307, remain held apart from the 23 and 865 carried from DCAS until a Pentagon page can be checked. No disclosure statement was located, the eighty-ninth cycle.",
    israel:
      "No addition. No Iran-front or Lebanon-front Israeli casualty was located. A driver shot at Ben Gurion Airport by security guards is not a war casualty.",
    iran:
      "No new official war toll and no HRANA update located. Iran's navy and IRGC tanker claims give no casualties. HRA's annual figure of at least 3,620 war dead stays below the 3,636+ carried, pending reconciliation.",
    other:
      "No addition. Gulf News reports three crew of the Liberia-flagged tanker Al Faya, two of them Indian, unaccounted for after an attack in the strait; this rests on one report and is held apart. Taiz provincial officials put Wednesday's missile toll at 3 killed and 59 injured, and the Yemeni army claims 142 Houthi fighters killed; both are Yemen ground-war figures held apart, as is Lebanon's Health Ministry toll of 4,397 dead and 12,450 wounded, unchanged this cycle.",
  },
};

export default data;
