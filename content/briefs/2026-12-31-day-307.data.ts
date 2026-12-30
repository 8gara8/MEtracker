import type { BriefData } from '@/lib/brief-data';

const data: BriefData = {
  escalation: {
    direction: 'escalating',
    risk7d: 'critical',
    spillover: 'critical',
    rationale: {
      direction:
        "Escalating. Trump convenes his national security team to weigh resuming major combat against Iran, Israel prepares under joint plans with CENTCOM, and Iran claims six more tankers set ablaze.",
      risk7d:
        "Critical. No decision is reported, but reported timing has moved from weeks to days; Iran's army promises a 'crushing response' and US intelligence warns blockade pressure could push Tehran against Gulf allies.",
      spillover:
        "Critical. A tanker is hit at Saudi Aramco's Jazan refinery on the Red Sea, a Houthi projectile lands in Jazan, Israel strikes northern Lebanon for the first time since June and UNIFIL's mandate ends.",
    },
  },
  events: [
    {
      id: 1,
      direction: 'escalating',
      importance: 'high',
      source: "Axios; Iran International liveblog; US official via Times of Israel liveblog",
      event: "Trump convenes war cabinet on Iran",
      summary:
        "Trump met Vance, Rubio, Hegseth, General Dan Caine and CIA Director John Ratcliffe at Mar-a-Lago on Wednesday evening to weigh resuming major combat operations against Iran. A US official said Trump is weighing new strikes to bring Iran back to talks but \"hasn't made a decision yet\".",
      impact:
        "Decision format, no decision.",
    },
    {
      id: 2,
      direction: 'escalating',
      importance: 'high',
      source: "Gulf News",
      event: "Vance and Alon hold three-hour talks",
      summary:
        "Vance and Israeli national security adviser Nitzan Alon met for about three hours in Cincinnati with envoy Steve Witkoff, Treasury officials and military and intelligence staff. One source called it \"in-depth and serious\"; a US official called it \"routine coordination with Israel's new government\". No outcome was announced.",
      impact:
        "Joint planning continues.",
    },
    {
      id: 3,
      direction: 'escalating',
      importance: 'high',
      source: "Israeli Army Radio via Iran International liveblog",
      event: "Israel prepares for possible US strike",
      summary:
        "Army Radio said the Israeli military is preparing for a possible renewed US strike on Iran, under plans drawn up with US Central Command that envisage a joint offensive, with Israel taking part if Washington authorises it. The IDF has not confirmed the report.",
      impact:
        "Any campaign likely joint.",
    },
    {
      id: 4,
      direction: 'mixed',
      importance: 'high',
      source: "Washington Post via Iran International",
      event: "Post: Iran kept 70% of missiles",
      summary:
        "A Washington Post investigation says Iran kept more than 70% of its prewar missiles and mobile launchers and is rebuilding production underground; a US official said \"We think they're producing hundreds of Shaheds a month now.\" It cites 81 US aircraft severely damaged or destroyed and a $47.1bn cost.",
      impact:
        "Raises stakes of renewal.",
    },
    {
      id: 5,
      direction: 'escalating',
      importance: 'medium',
      source: "IRGC Navy and Iranian army via Press TV, ISNA and IRIB, via Anadolu",
      event: "Iran claims six tankers set ablaze",
      summary:
        "The IRGC Navy said two tankers smuggling oil on \"unauthorized routes\" exploded, one near Musandam; the army said four \"non-compliant\" tankers hit mines in a restricted area east of the strait, with transponders off, the sixth incident in 24 hours. None was named and no casualties were given.",
      impact:
        "Claims outpace confirmations.",
    },
    {
      id: 6,
      direction: 'escalating',
      importance: 'high',
      source: "UKMTO via Gulf News; Saudi-led coalition via Anadolu",
      event: "Tanker hit at Saudi Jazan refinery",
      summary:
        "UKMTO alert 280-26 said a tanker was struck by an unidentified projectile at Saudi Aramco's Jazan refinery at 05:46 UAE time; crew safe, no pollution. The coalition said a Houthi projectile landed at Al-Muwassam in Jazan, and Saudi Civil Defence issued, then lifted, alerts for Najran and Jazan.",
      impact:
        "Red Sea front confirmed.",
    },
    {
      id: 7,
      direction: 'escalating',
      importance: 'medium',
      source: "Qatar's Cabinet via Anadolu",
      event: "Qatar demands halt to Iranian attacks",
      summary:
        "Qatar's cabinet condemned the attack on the LNG carrier Al Shamal as a \"violation of international law\", called repeated attacks a \"dangerous escalation\", demanded an \"immediate halt to all Iranian hostile actions\" and reserved the right to take \"whatever measures are necessary\". Anadolu counts at least 150 vessels targeted since the war began.",
      impact:
        "Doha hardens its language.",
    },
    {
      id: 8,
      direction: 'mixed',
      importance: 'medium',
      source: "Masoud Pezeshkian, Mohammad Akraminia and Mohsen Rezaei via Tasnim",
      event: "Tehran mixes calm and threat",
      summary:
        "Pezeshkian wrote that \"the global economy's pulse runs through the Strait of Hormuz\" and that \"shared regional stability is the only path forward\". Army spokesman Mohammad Akraminia promised a \"crushing response\" to any new \"adventurism\". SNSC secretary Mohsen Rezaei said the Cuba strike exposed Washington's \"desperation\" over Iran.",
      impact:
        "Two registers, one strategy.",
    },
    {
      id: 9,
      direction: 'escalating',
      importance: 'medium',
      source: "Esmaeil Baqaei via Tasnim",
      event: "Iran warns Seoul over Hormuz mission",
      summary:
        "South Korea's parliament voted 215-14 to extend the Cheonghae naval unit to 31 December 2027 and widen its area to waters south of Oman. Foreign Ministry spokesman Esmaeil Baqaei said renaming the deployment does not change it and that Seoul \"will be held responsible for the consequences\".",
      impact:
        "Asian importer drawn in.",
    },
    {
      id: 10,
      direction: 'de-escalating',
      importance: 'medium',
      source: "Sabah al-Numan via INA and Anadolu; Ali al-Zaidi via Iran International liveblog",
      event: "Iraq folds Kataib Hezbollah into PMC",
      summary:
        "Spokesman Sabah al-Numan said Kataib Hezbollah will be integrated into the Popular Mobilization Commission and called oil facilities, embassies and territorial waters \"red lines\". Al-Zaidi welcomed commitments from four factions to state control of weapons. Reuters reports Iran has increased support and Kataib Hezbollah has not pledged to disarm.",
      impact:
        "Proxy squeeze, with caveats.",
    },
    {
      id: 11,
      direction: 'escalating',
      importance: 'medium',
      source: "Al Jazeera; IDF via Times of Israel liveblog",
      event: "Israel strikes bus in Tripoli",
      summary:
        "An Israeli drone fired three missiles at a Syrian-registered bus on Tripoli's Beddawi highway, the first attack on northern Lebanon since June; there were no injuries. Israel said it hit a Hezbollah arms shipment. The Lebanese army found no weapons and detained two Syrians. The IDF also struck a shaft in Zibqin.",
      impact:
        "Israeli fire moves north.",
    },
    {
      id: 12,
      direction: 'mixed',
      importance: 'medium',
      source: "António Guterres via Anadolu",
      event: "UNIFIL's mandate ends",
      summary:
        "UNIFIL ended its mandate and began a withdrawal expected to take about a year. Guterres called for a full cessation of hostilities, Israeli withdrawal from all areas north of the Blue Line and disarmament of all armed groups, and said attacks on peacekeepers may constitute war crimes.",
      impact:
        "Buffer thins as fire rises.",
    },
    {
      id: 13,
      direction: 'mixed',
      importance: 'medium',
      source: "Netanyahu's office via Al Jazeera",
      event: "Netanyahu denies Cuba intelligence role",
      summary:
        "Netanyahu's office said he \"never spoke to President Trump about any threat from Cuba\", calling contrary reports \"completely fake news\", after Reuters reported Israeli intelligence on Iranian drones in Cuba. Cuban President Miguel Diaz-Canel called US claims \"ridiculous\"; CNN says the IRGC has a limited presence in Cuba.",
      impact:
        "Cuba rationale contested.",
    },
    {
      id: 14,
      direction: 'escalating',
      importance: 'medium',
      source: "Senior US official via Iran International; CENTCOM via Iran International liveblog",
      event: "US presses Turkey to halt Iran flights",
      summary:
        "A senior US official said a Treasury delegation urged Turkey to suspend all flights between Iran and Turkey under the \"Economic Outcast\" campaign; 10 of 22 Iranian-airline arrivals at Istanbul were cancelled on Wednesday, cause unclear. CENTCOM said its aircraft have helped protect more than 4,500 vessels transiting Hormuz.",
      impact:
        "Siege widens to air travel.",
    },
    {
      id: 15,
      direction: 'escalating',
      importance: 'medium',
      source: "Hengaw; Baloch Human Rights Documentation Network via Iran International",
      event: "Rights monitors log sentences and killings",
      summary:
        "Hengaw reported a three-year sentence for Arab protest detainee Oday Janami, asset seizures from five Baha'i families in Isfahan and new arrests. A Baloch rights network counted at least 103 fuel carriers killed in 2026, 28 of them by security-force gunfire or chases.",
      impact:
        "Repression into anniversary.",
    },
    {
      id: 16,
      direction: 'escalating',
      importance: 'medium',
      source: "Rashad al-Alimi via Anadolu; Al Jazeera",
      event: "Yemen war deepens around Taiz",
      summary:
        "Rashad al-Alimi said Houthi escalation since July has displaced more than 500,000 people; UN agencies put it near 450,000. Local authorities said Houthi shelling in Taiz killed one and wounded more than 50. The Houthis claim strikes on a Riyadh power station and Jeddah and Jazan ports, unconfirmed.",
      impact:
        "Southern front burns.",
    },
    {
      id: 17,
      direction: 'mixed',
      importance: 'medium',
      source: "hormuz.now; Trading Economics; Reuters via Gulf News",
      event: "Tankers at 2.7 a day; Brent near $85.4",
      summary:
        "hormuz.now logs 19 tankers in seven days, 2.7 a day against 47.6, among 52 commercial ships; no LNG carrier in 30 days; Ras Laffan at 12% of normal calls, Yanbu exports at 2%. Trading Economics shows Brent at $85.44, down 2%, on a US stock build and oversupply expectations.",
      impact:
        "Oil eases; gas shut.",
    },
  ],
  casualties: {
    us: {
      cumulative: "KIA: 23 · WIA: 865 (Pentagon DCAS: Epic Fury 15 / 417 + overseas operations 8 / 448; Washington Post-cited 25 / 888, a CBS 11/12 split and Hegseth's 18 are held apart)",
      delta: "+0 KIA, +0 WIA",
      status:
        "No change carried. The Washington Post cites updated Pentagon figures of 25 dead and 888 wounded; held apart until verified on a Pentagon page. Eighty-eighth cycle with no disclosure statement located.",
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
        "No new official war toll. State media name a second victim of the 20 December car bombing near Tehran; covert killings are not added. HRA's 3,620 annual figure awaits reconciliation.",
    },
    other: {
      cumulative: "KIA: 3,727+ · WIA: 11,270+ (Yemen, Iraq, Gulf states, maritime)",
      delta: "+0 KIA, +0 WIA",
      status:
        "No addition. The Tripoli bus strike and the Jazan refinery tanker hit caused no injuries. Taiz shelling tolls and Lebanon's 4,397 dead stay held apart; the Fernando/Kumzar overlap is unresolved.",
    },
  },
  exec:
    "On the war's 307th day, President Trump convened his senior national security team at Mar-a-Lago to weigh resuming major combat operations against Iran, a day after Vice President JD Vance and Israeli national security adviser Nitzan Alon held three hours of talks in Cincinnati. Axios reported that Vance, Marco Rubio, Pete Hegseth, General Dan Caine and John Ratcliffe were expected; a US official said Trump is weighing new strikes to bring Iran back to talks but \"hasn't made a decision yet\". Israeli Army Radio said the military is preparing for a possible US strike, under joint plans drawn up with US Central Command. A Washington Post investigation says Iran kept more than 70% of its prewar missiles and launchers, quoting a US official: \"We think they're producing hundreds of Shaheds a month now.\" At sea, Iran's army and the IRGC Navy claimed six more tankers set ablaze in 24 hours, none named; UKMTO's only new confirmed hit was a tanker struck by a projectile at Saudi Aramco's Jazan refinery on the Red Sea, crew safe. Qatar's cabinet demanded an \"immediate halt to all Iranian hostile actions\". President Masoud Pezeshkian wrote that \"the global economy's pulse runs through the Strait of Hormuz\", while army spokesman Mohammad Akraminia promised a \"crushing response\" to any new \"adventurism\". Baghdad said Kataib Hezbollah will be folded into the Popular Mobilization Commission. Israel struck a bus in Tripoli, its first attack in northern Lebanon since June; the Lebanese army found no weapons aboard. UNIFIL's mandate ended. hormuz.now logs 2.7 tankers a day against 47.6, and Brent fell about 2%, to near $85.4. The probability holds at 2.",
  implications: [
    {
      title: "From consultation to a decision meeting",
      body:
        "Under the multi-clock framework, the active-deadline clock moved from consultation to a decision-making format, though still without a date. Trump's Mar-a-Lago meeting with Vance, Rubio, Hegseth, Caine and Ratcliffe followed a three-hour Vance-Alon session that one source called \"in-depth and serious\" and a US official called \"routine coordination with Israel's new government\". Reported timing has drifted from weeks to days, and Israeli Army Radio says joint plans with CENTCOM already exist. The counter-evidence is real: a week ago Trump said strikes were not urgent, the official framing is coercive (strikes \"to bring Iran back to talks\"), and no decision is reported. The Washington Post investigation cuts both ways. If Iran retains more than 70% of its missiles and launchers and builds Shaheds by the hundreds each month, a renewed campaign looks more urgent to hawks and costlier to everyone. The same report says intelligence warned that blockade pressure could push Tehran to escalate against Gulf allies, which is the blockade-as-trigger prior in official language. The sequencing wall holds: Tehran wants sanctions relief and an end to the blockade first, terms Washington excludes. Washington keeps widening the siege, pressing Turkey to halt all flights to and from Iran, per a senior US official. On the political clock, Congress returns on 3 January, and Netanyahu's denial of the Cuba drone intelligence story leaves the Havana strike's rationale contested inside Israel too. The 30-day deal probability holds at 2; the 7-day risk of renewed US strikes rises to moderate.",
    },
    {
      title: "Six claimed, one confirmed, and the Red Sea joins in",
      body:
        "The energy-infrastructure clock worsened in geography more than in confirmed volume. Iran's army and the IRGC Navy claim six tankers caught fire in 24 hours, calling them \"non-compliant\" and accusing ships of using \"unauthorized routes\" with transponders off; none is named, and UKMTO's only new confirmed strike was on the Red Sea, at Saudi Aramco's Jazan refinery. The claim-inflation prior holds: Iranian claims since Sunday reach roughly seventeen against a handful of independently logged hits. Yet the Jazan hit, a coalition-confirmed Houthi projectile at Al-Muwassam and Houthi threats to seven Saudi ports put the second chokepoint under fire while Yanbu's exports sit at 2% of normal; the second-chokepoint prior strengthens. Qatar's cabinet, reserving \"whatever measures are necessary\", spoke more sharply than Doha has this month. Tehran runs two registers: Pezeshkian writes that \"shared regional stability is the only path forward\", while Akraminia threatens a \"crushing response\" and Baqaei warns Seoul it \"will be held responsible\" for extending its naval unit toward Hormuz. The proxy map keeps shrinking. Baghdad says Kataib Hezbollah, al-Nujaba and two other factions committed to state control of weapons, though Reuters, via Iran International, says Iran has increased support and Kataib Hezbollah has not pledged to disarm; the proxy-erosion prior holds with that caveat. In Lebanon, the Tripoli bus strike extends Israeli fire north as UNIFIL ends its mandate, and Guterres calls for Israeli withdrawal from all areas north of the Blue Line. The Lebanon gap prior holds.",
    },
    {
      title: "Taiwan: munitions and a Korean hedge",
      body:
        "Two Taiwan-relevant points are fresh. First, munitions: the Post's finding that Iran retains most of its arsenal, alongside a Congressional Research Service count of at least 81 US aircraft severely damaged or destroyed and a $47.1bn Pentagon cost estimate from October, means a renewed campaign would draw again on precision munitions and interceptors a Taiwan contingency needs; the interceptor-asymmetry prior hardens. Second, South Korea's parliament voted 215-14 to extend its Cheonghae unit to 31 December 2027 and widen its area south of Oman, and Tehran answered with a warning. An Asian energy importer now holds a naval stake near the strait and a named Iranian grievance. On energy, nothing improved: hormuz.now logs no LNG carrier on AIS in 30 days, Ras Laffan port calls at 12% of normal and 19 tankers in seven days. Crude still prices surplus, with Trading Economics showing Brent near $85.44, down 2%, on a US inventory build and expectations of 2027 oversupply; the oil-priced-as-surplus versus gas-shut prior holds. Markers: QatarEnergy's force-majeure decision, due by today and not located this cycle; any LNG crossing on AIS; and Taiwan's supplementary budget.",
    },
  ],
  casualtyNotes: {
    us:
      "No change carried. A Washington Post investigation, relayed by Iran International, cites updated Pentagon figures of 25 US service members dead and 888 wounded, against the 23 and 865 carried from DCAS. The higher figures are held apart until a Pentagon page can be checked; if confirmed, the count rises by 2 killed and 23 wounded. No disclosure statement was located, the eighty-eighth cycle.",
    israel:
      "No addition. No Iran-front or Lebanon-front Israeli casualty was located. Domestic riot injuries are not counted.",
    iran:
      "No new official war toll. Iranian state media name Basij member and scientist Ali-Asghar Abhari as a second victim of the 20 December car bombing in Malard, near Tehran, which they blame on Israel; covert killings are not added to the war count. HRA's annual figure of at least 3,620 war dead stays below the 3,636+ carried, pending reconciliation.",
    other:
      "No addition. Israel's strike on a bus in Tripoli and the projectile hit on a tanker at Jazan caused no injuries. Taiz shelling (1 killed, more than 50 wounded, per local authorities) and a Houthi claim of 12 killed in Al-Dhalea are Yemen ground-war tolls held apart, as is Lebanon's Health Ministry toll of 4,397 dead and 12,450 wounded, which was not updated this cycle. Whether seafarer Tudar Bellarmine Fernando is the crew member injured east of Kumzar remains unresolved.",
  },
};

export default data;
