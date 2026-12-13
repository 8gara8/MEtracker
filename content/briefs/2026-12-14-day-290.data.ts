import type { BriefData } from '@/lib/brief-data';

const data: BriefData = {
  escalation: {
    direction: 'mixed',
    risk7d: 'critical',
    spillover: 'critical',
    rationale: {
      direction:
        "Mixed. Trump sets a Mar-a-Lago meeting with Eisenkot for the week of 20 December and is reported to be weighing strikes, while Saudi Arabia urges de-escalation and Iraq floats a regional mediation delegation.",
      risk7d:
        "Critical. A joint US-Israeli decision point now sits about a week away, the IRGC claims five mined tankers and several drone kills, and CENTCOM calls the mine claim false; no talks are active.",
      spillover:
        "Critical. The coalition downs another Houthi drone headed for Riyadh, the Houthis claim a gas facility supplying the capital, and fighting around Taiz intensifies with dozens of Saudi-backed air attacks.",
    },
  },
  events: [
    {
      id: 1,
      direction: 'escalating',
      importance: 'high',
      source: "AP and Axios via Iran International liveblog; Times of Israel liveblog",
      event: "Trump to host Eisenkot at Mar-a-Lago; weighs renewed strikes",
      summary:
        "The AP reports Trump will host Gadi Eisenkot at Mar-a-Lago in the week of 20 December for talks on Iran and Gaza. Axios says Trump is weighing renewed strikes on Iran's nuclear programme and strategic sites before the meeting; he has said he will decide after the new year. Eisenkot declined a G20 invitation in Miami.",
      impact:
        "The decision point moves into December.",
    },
    {
      id: 2,
      direction: 'mixed',
      importance: 'medium',
      source: "Times of Israel liveblog; Iran International; Al Jazeera",
      event: "Eisenkot names Alon national security adviser",
      summary:
        "Eisenkot named Nitzan Alon, the former hostage point man, national security adviser and Rear Admiral Amir Farhi military secretary. Iran International notes envoy-designate Ron Prosor has said there can be no regional peace while the Islamic Republic remains. Yair Lapid pledged to confront Iran \"without hesitation\". An October 7 state inquiry goes to cabinet Monday.",
      impact:
        "A team is assembled for the meeting.",
    },
    {
      id: 3,
      direction: 'mixed',
      importance: 'low',
      source: "Times of Israel liveblog",
      event: "Ayalon arrests revised to 32; 16 more on Kaplan Street",
      summary:
        "Police said 32 people were arrested after right-wing protesters blocked the Ayalon highway for about five hours, revising the earlier count of 24; 16 more were arrested on Kaplan Street on Sunday night. Liberman set a 60-day timeline to draft a Haredi conscription bill after Zamir said the army needs more troops.",
      impact:
        "The coalition clock stays inward.",
    },
    {
      id: 4,
      direction: 'escalating',
      importance: 'high',
      source: "IRGC Navy via Tasnim and TASS; CENTCOM and JMIC via Gulf News",
      event: "IRGC claims five mined tankers; CENTCOM: false",
      summary:
        "The IRGC Navy said three tankers struck mines from Saturday night, one in the eastern strait and two north of Ghanam Island, while escorted by US fighter jets; two more followed Sunday. No ship was named. CENTCOM said no ship has hit a mine in the recognised lanes, which remain clear. JMIC says the claims are unconfirmed.",
      impact:
        "Claims rise; confirmation does not.",
    },
    {
      id: 5,
      direction: 'escalating',
      importance: 'medium',
      source: "Tasnim; Iran International liveblog; Times of Israel liveblog",
      event: "Iran claims MQ-9 and MQ-1 shoot-downs",
      summary:
        "The IRGC says it downed its 59th US MQ-9 over Bushehr province and a 21st MQ-1 south of Qeshm; Iran's army separately claims an MQ-9 over the eastern strait, and the IRGC says it captured an MQM-170. None could be independently verified and the Pentagon had not responded. IRGC spokesman Hossein Mohebbi mocked CENTCOM's mine denial.",
      impact:
        "Unverified attrition claims multiply.",
    },
    {
      id: 6,
      direction: 'mixed',
      importance: 'medium',
      source: "JMIC via Gulf News",
      event: "JMIC: four tankers struck since 1 December; 182 ships waiting",
      summary:
        "The Joint Maritime Information Center rates Hormuz \"severe\" and counts four tankers struck there since 1 December on official confirmation, 219 incidents since 1 March and about 182 ships at anchor east of the strait. It names the CAPTAIN LEON, hit near Khasab on 11 December, and cites 95 US-facilitated transits from 10 to 12 December.",
      impact:
        "An independent baseline for claims.",
    },
    {
      id: 7,
      direction: 'de-escalating',
      importance: 'medium',
      source: "Axios via Iran International and Times of Israel",
      event: "Saudi defence minister to urge Trump to de-escalate",
      summary:
        "Axios, citing a senior Saudi official, reports Khalid bin Salman was to carry Mohammed bin Salman's message to Trump in Miami urging de-escalation with Iran, citing Houthi attacks on Riyadh; the crown prince cancelled his G20 attendance. Axios also reports Riyadh and Abu Dhabi favour continued US economic pressure to bring Tehran back to talks.",
      impact:
        "Riyadh brakes the strike option.",
    },
    {
      id: 8,
      direction: 'escalating',
      importance: 'medium',
      source: "Saudi-led coalition and Yemeni armed forces via Al Jazeera; Houthi health ministry via Gulf News",
      event: "Houthi drone downed near Riyadh; Taiz battle intensifies",
      summary:
        "Coalition spokesman Turki al-Maliki said a Houthi drone headed for Riyadh was destroyed. Yemen's armed forces claimed 68 air attacks around Taiz on the fourth day of fighting. The Houthis claim strikes on a gas facility supplying Riyadh; their health ministry says Saudi strikes killed nine, including six children. Saba reports two children killed by Houthi shelling in Taiz.",
      impact:
        "The Saudi-Houthi war widens.",
    },
    {
      id: 9,
      direction: 'mixed',
      importance: 'medium',
      source: "EEAS; Bahrain FM via Iran International liveblog",
      event: "Kallas: 67 countries sign no-tolls pledge",
      summary:
        "Opening the EU-GCC ministerial in Brussels, Kaja Kallas said Iran continues to attack tankers and the Houthis attack Saudi Arabia \"indiscriminately\", and that 67 countries, including all six GCC states, have signed a no-tolls, no-fees pledge. The EU will set up a mission to train Lebanese forces. Bahrain's Al Zayani urged a \"shared\" response.",
      impact:
        "Legal front against tolls widens.",
    },
    {
      id: 10,
      direction: 'de-escalating',
      importance: 'medium',
      source: "Fuad Hussein via Iran International",
      event: "Iraq proposes regional delegation to Washington and Tehran",
      summary:
        "Iraqi Foreign Minister Fuad Hussein told Al Jazeera that Iraq has proposed sending a delegation of regional foreign ministers to Washington and Tehran to discuss ending the war, put Iraq's lost oil revenue at about $60 billion and called for a regional security pact including Iran. No US or Iranian response was located.",
      impact:
        "First mediation offer in weeks.",
    },
    {
      id: 11,
      direction: 'mixed',
      importance: 'medium',
      source: "Masoud Pezeshkian via Tasnim and Gulf News; AFP via Times of Israel",
      event: "Pezeshkian: adversaries failed by force, now exploit divisions",
      summary:
        "Pezeshkian told parliament Iran's adversaries had not achieved their goals through armed attacks and were trying to exploit internal divisions, and said attacks on energy infrastructure have strained power and gas. Labour Minister Ahmad Maydari survived impeachment. AFP reports gas was cut to Iran's largest shopping mall.",
      impact:
        "The energy squeeze reaches parliament.",
    },
    {
      id: 12,
      direction: 'mixed',
      importance: 'low',
      source: "Abbas Araghchi via Tasnim; IRNA via Iran International liveblog",
      event: "Araghchi tours Libya and the Sahel",
      summary:
        "Araghchi visited Tripoli, the first Iranian foreign minister's visit in 15 years, saying both sides reject aggression and want regional security without foreign forces. He then arrived in Niamey for a first joint meeting with the Alliance of Sahel States. No Gulf or US-facing diplomacy was reported.",
      impact:
        "Diplomacy aimed away from Washington.",
    },
    {
      id: 13,
      direction: 'mixed',
      importance: 'low',
      source: "Tammy Duckworth via Iran International liveblog",
      event: "Duckworth: 'very close' on Iran war-powers amendment",
      summary:
        "Senator Tammy Duckworth told CBS that negotiators are \"very close to an agreement\" on her amendment restricting Iran operations, held up by disputes over the $1.15 trillion defence bill, and that Democrats could pass it separately in January. The State Department urged Iran to account for unaffordable healthcare.",
      impact:
        "Congressional limits stay pending.",
    },
    {
      id: 14,
      direction: 'mixed',
      importance: 'medium',
      source: "hormuz.now; Trading Economics; FT via Iran International",
      event: "AIS crossings slip to 5.7 a day; Brent idle near $84.9",
      summary:
        "hormuz.now logged 40 tanker crossings in seven days, 5.7 a day against 47.6, latest MELONI II at 04:12 UTC on 13 December, with no LNG or LPG. Brent did not trade over the weekend; the indicative quote is near $84.9 after a 7% weekly fall. The FT says US officials urged shipowners to raise Hormuz shipments.",
      impact:
        "Crude calm; gas still shut.",
    },
  ],
  casualties: {
    us: {
      cumulative: "KIA: 23 · WIA: 865 (Pentagon DCAS: Epic Fury 15 / 417 + overseas operations 8 / 448; a CBS-reported 11 enemy fire + 12 nonhostile split and the 18 Epic Fury dead cited by Hegseth and a Trump-posted chart are held apart)",
      delta: "+0 KIA, +0 WIA",
      status:
        "No change. No Pentagon casualty update was located; the seventy-fourth cycle with no disclosure statement. Iran's drone claims concern uncrewed aircraft. Port Shuaiba's reported 6 killed and 43 wounded stay held apart.",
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
        "No new official war toll located. HRANA's 4,555 named protest dead and UN execution counts are separate series.",
    },
    other: {
      cumulative: "KIA: 3,719+ · WIA: 11,239+ (Yemen, Iraq, Gulf states, maritime)",
      delta: "+0",
      status:
        "No addition. Houthi-reported deaths in Saada and Hodeidah and Saba's two children killed in Taiz are held apart with the Yemen theatre; no crew casualties were reported for the claimed mine strikes.",
    },
  },
  exec:
    "Washington's decision clock has moved forward. The Associated Press, relayed by Iran International, reports that Donald Trump will host Gadi Eisenkot at Mar-a-Lago in the week of 20 December for talks on Iran and Gaza, and Axios reports Trump is weighing renewed strikes on Iran's nuclear programme and other strategic sites before that meeting, though he has said he will decide after the new year. Times of Israel says Eisenkot declined an invitation to the G20 in Miami to settle his government first. Saudi Defence Minister Khalid bin Salman was expected to urge Trump in Miami to de-escalate, Axios reports, as the coalition downed another Houthi drone headed for Riyadh. At sea, the IRGC Navy claims five tankers struck mines in 24 hours, three of them under US fighter escort, without naming any ship; CENTCOM calls the claim false and says the lanes are clear, and the Joint Maritime Information Center says the claims are unconfirmed. Iranian forces also claim to have downed US MQ-9 and MQ-1 drones; the Pentagon has not responded. In Brussels, Kaja Kallas told EU and Gulf ministers that Iran and the Houthis are destabilising the region and that 67 countries have signed a no-tolls pledge; Iraq's foreign minister proposed a regional ministerial delegation to Washington and Tehran. In Israel, Eisenkot named Nitzan Alon national security adviser and will put an October 7 state inquiry to cabinet today. Masoud Pezeshkian told parliament Iran's adversaries had failed by force and now exploit divisions. hormuz.now logs 5.7 tankers a day against 47.6, no LNG. The probability holds at 4.",
  implications: [
    {
      title: "The strike clock moves to Mar-a-Lago",
      body:
        "Under the multi-clock framework, the active-deadline clock on a renewed strike has moved forward by about two weeks. Friday's reporting pointed to a January Washington visit; the Associated Press now says Trump will host Gadi Eisenkot at Mar-a-Lago in the week of 20 December, and Axios says Trump is weighing renewed strikes on Iran's nuclear programme and other strategic sites before that meeting. Both are reports, not decisions: Trump has said he will decide after the new year, and Axios describes Eisenkot as favouring the removal of nuclear and strategic threats over regime change, which fits the security-establishment-restraint prior. What changes is the sequence: a joint US-Israeli decision point now sits about a week away, for the first time since Trump told Israel to wait. Eisenkot's appointments look like a team for that meeting: Nitzan Alon, who ran the hostage file, as national security adviser; Rear Admiral Amir Farhi as military secretary; and Ron Prosor, who has said there will be no regional peace while the Islamic Republic remains, in Washington. Yair Lapid pledged to confront Iran \"without hesitation\". The counterweight is Riyadh: Axios reports Khalid bin Salman was due to carry Mohammed bin Salman's message urging Trump to de-escalate, and the crown prince skipped the G20 over the Houthi fighting. The coalition clock stays inward-facing, with 32 arrests on the Ayalon highway, 16 on Kaplan Street and an October 7 state inquiry at today's cabinet. Seven-day strike risk rises from a low base.",
    },
    {
      title: "Five claimed mines, none confirmed, and a Gulf pushing both ways",
      body:
        "The energy-infrastructure clock is running on claims. The IRGC Navy says five tankers struck mines in 24 hours, three while escorted by US fighters, and Iranian forces claim MQ-9 and MQ-1 shoot-downs; no ship, flag or casualty is named. CENTCOM calls the mine claim false and says the primary lanes were cleared earlier this year; IRGC spokesman Hossein Mohebbi replied that \"it was the sea mines that struck the vessels\". The Joint Maritime Information Center counts four tankers struck in Hormuz since 1 December on official confirmation, including CAPTAIN LEON off Khasab on 11 December, and calls the mine claims unconfirmed. The claim-inflation prior applies: Iran's claimed tally since 7 December now passes a dozen unnamed ships. The mines-as-enforcement prior still holds in effect, because the audience is insurers and masters, and JMIC counts about 182 vessels waiting at anchor east of the strait. The AIS-floor prior matters too: JMIC cites 95 US-facilitated transits from 10 to 12 December, about 32 a day, against hormuz.now's 5.7 AIS-visible tankers a day; the gap most likely reflects non-tanker and dark traffic rather than a contradiction. The Gulf is pushing both ways. Saudi Arabia wants Trump to de-escalate, while Axios reports Riyadh and Abu Dhabi still favour economic pressure; Bahrain's Abdullatif Al Zayani asked Europe to share the response. Iraq's Fuad Hussein proposed a delegation of regional foreign ministers to Washington and Tehran, the first mediation offer located in weeks, citing about $60 billion in lost oil revenue. Kaja Kallas's 67-country no-tolls pledge strengthens the legal case against Iran's strait authority without moving a ship. The probability holds at 4.",
    },
    {
      title: "Taiwan: AIS traffic slips, gas still shut",
      body:
        "No fresh Taiwan-specific development was located. hormuz.now's 13 December update shows 40 tanker crossings in seven days, 5.7 a day against 47.6 before the crisis and down from 6.0, with MELONI II outbound at 04:12 UTC; there were no LNG or LPG crossings in seven days and two LNG in 30. PortWatch tonnage stays at 2.1% of normal and Ras Laffan calls at 24%, on data to 4-6 December. Brent did not trade over the weekend; Trading Economics' indicative quote sits near $84.9 after a weekly fall of about 7% on de-escalation hopes, record Gulf crude exports and surplus forecasts from the IEA, Goldman Sachs and JPMorgan. The oil-priced-as-surplus versus gas-shut prior stays at its widest, and Monday's open will show whether a pre-Christmas strike window is being priced. The Financial Times, relayed by Iran International, says US officials urged shipowners in London to raise Hormuz shipments; a mine scare aimed at the same owners works against that. For Taiwan the exposure remains LNG: Qatari force majeure runs to end-December with no AIS crossing this week, and a US-Israeli decision point around 20 December would land as that notice comes up for renewal. Markers: Brent's Monday open, a QatarEnergy update, the next UKMTO weekly, EU foreign ministers today and Taiwan's supplementary budget.",
    },
  ],
  casualtyNotes: {
    us:
      "No change. No Pentagon casualty update was located in this cycle. Iranian claims of MQ-9 and MQ-1 shoot-downs involve uncrewed aircraft and are unverified. The Port Shuaiba figures, the 11/12 split and the 18 Epic Fury dead stay held apart.",
    israel:
      "No addition. No Iran-front or Lebanon-front casualty was located in this cycle. Israeli defence officials suspect a drone shot down over southern Syria last week was launched from Iran; Iran denies it.",
    iran:
      "No new official war toll. HRANA's 4,555 named protest dead, against a revised government list of 3,038, and the UN's count of at least 770 executions in 2026 stay held apart, as do Darzi's 5,000-plus and Mousavi's nearly 7,200.",
    other:
      "No addition. The Houthi health ministry's nine killed, including six children, in Saudi strikes on Saada and Hodeidah, and Saba's two children killed and 17 injured by Houthi shelling in Taiz, are held apart with the Yemen theatre. No crew casualties were reported for any of the five claimed mine strikes.",
  },
};

export default data;
