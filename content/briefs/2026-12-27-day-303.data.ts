import type { BriefData } from '@/lib/brief-data';

const data: BriefData = {
  escalation: {
    direction: 'escalating',
    risk7d: 'critical',
    spillover: 'critical',
    rationale: {
      direction:
        "Escalating on land. Israel strikes Hezbollah's chief of staff south of Beirut, Houthi missile debris kills two in Riyadh, Kataib Hezbollah threatens the US embassy area in Baghdad, and Iran claims up to five more tankers mined.",
      risk7d:
        "Critical. Trump's strike decision stays parked in January, but Hezbollah may answer the Beirut strike, the Houthis vow escalation against Saudi Arabia and Kataib Hezbollah's three-day ultimatum in Baghdad runs out this week.",
      spillover:
        "Critical. Saudi Arabia, Lebanon and Iraq all saw escalation in one day; the GCC calls for decisive international action and Iraq puts every force on maximum alert.",
    },
  },
  events: [
    {
      id: 1,
      direction: 'escalating',
      importance: 'high',
      source: "Israeli army via Anadolu and DPA (Yahoo); Arab News; Iran International liveblog",
      event: "Israel strikes Hezbollah chief of staff south of Beirut",
      summary:
        "Israel's army said it struck a \"prominent terrorist\" in a Mount Lebanon hideout to \"remove an immediate threat\". Israeli media named Hezbollah chief of staff Bilal Abu Issa; DPA reports the army said he was killed. The strike hit an apartment in Dohat al-Hoss, the closest to Beirut since the June ceasefire. Israel reportedly informed the US; Hezbollah has not commented.",
      impact:
        "Lebanon front reopens near the capital.",
    },
    {
      id: 2,
      direction: 'escalating',
      importance: 'high',
      source: "Saudi Civil Defense via Anadolu and Al Jazeera; Yahya Saree via Anadolu",
      event: "Houthi missile debris kills two women in Riyadh",
      summary:
        "Saudi Civil Defense said debris from an intercepted Houthi missile killed two women, an Egyptian and a Syrian, and injured 24 people in Riyadh, the first deaths there from such attacks since October. Houthi spokesman Yahya Saree claimed strikes on two Riyadh power stations and a radar at Khamis Mushait and vowed escalation until Saudi operations and the \"blockade\" end.",
      impact:
        "Saudi-Houthi war reaches the capital.",
    },
    {
      id: 3,
      direction: 'escalating',
      importance: 'medium',
      source: "GCC via Iran International liveblog; Saudi-led coalition and Yemen's government via Al Jazeera; UN News",
      event: "GCC demands action; Taiz school hit",
      summary:
        "GCC Secretary-General Jasem Albudaiwi called for \"urgent and decisive international action\" against the Houthis. Coalition spokesman Turki al-Maliki said it acted against four ships supplying them. Yemen's government says a Houthi attack on a Taiz school sheltering displaced people killed seven and wounded 60. UN agencies count about 440,000 displaced by renewed fighting.",
      impact:
        "Yemen's civil war re-widens.",
    },
    {
      id: 4,
      direction: 'escalating',
      importance: 'high',
      source: "Al Jazeera; Gulf News; Iraq's commander-in-chief office via Anadolu",
      event: "Kataib Hezbollah threatens Baghdad; Iraq on maximum alert",
      summary:
        "Kataib Hezbollah told residents to stay 250 metres from the US embassy from 6pm Saturday and gave depositors at a bank it links to Prime Minister Ali al-Zaidi three days to withdraw funds. The commander-in-chief's office put all forces on maximum alert; the Interior Ministry deployed units across Baghdad and the counter-terrorism service promised an \"iron fist\".",
      impact:
        "Militia now threatens the Iraqi state.",
    },
    {
      id: 5,
      direction: 'mixed',
      importance: 'medium',
      source: "Hadi al-Amiri's office via Iran International liveblog; Iran International; Gulf News",
      event: "Iraqi delegation meets Rezaei, returns without agreement",
      summary:
        "A delegation led by Badr chief Hadi al-Amiri, including national security adviser Qasim al-Aboudi and PMF chairman Falih al-Fayyadh, met Supreme National Security Council secretary Mohsen Rezaei. Amiri's office reported a \"positive atmosphere\" but no details of agreements. Baghdad says tanker attacks have cost $700 million; Iran has not claimed them.",
      impact:
        "No visible deal on tankers.",
    },
    {
      id: 6,
      direction: 'mixed',
      importance: 'medium',
      source: "Abbas Araghchi via Tasnim; Iran International liveblog",
      event: "Araghchi urges restraint; ex-Quds commander named envoy",
      summary:
        "Araghchi told Iraqi Foreign Minister Fuad Hussein that Iraqi disputes should be settled through dialogue and offered to help. Iran named Abdolreza Mesgarian, former head of the Quds Force's Ramadan Headquarters and a Soleimani associate, as ambassador to Iraq. Iran International reports an SNSC directive telling media to frame the crisis as \"American sedition\".",
      impact:
        "Mediator posture, Quds Force channel.",
    },
    {
      id: 7,
      direction: 'escalating',
      importance: 'high',
      source: "Iranian Navy and IRGC Navy via Tasnim; Gulf News",
      event: "Iran claims up to five more tankers mined",
      summary:
        "Iran's navy said two tankers sailing with navigation systems off hit mines in the eastern strait on Friday night and a third on Saturday morning; the IRGC Navy said two more tankers smuggling oil \"under the protection of US military aircraft\" hit mines west of the strait. No vessel is named and no independent confirmation was found.",
      impact:
        "Unverified; enforcement beyond the strait.",
    },
    {
      id: 8,
      direction: 'escalating',
      importance: 'medium',
      source: "Lebanon's civil aviation authority via Anadolu; Al Hadath via Iran International liveblog",
      event: "Beirut airport road blocked; flights suspended",
      summary:
        "Hezbollah supporters protesting the government's disarmament decisions blocked the road to Beirut's airport. Aviation authorities suspended flights for six hours on Sunday morning; Middle East Airlines cancelled flights. Al Hadath reports the Lebanese army gave Hezbollah two hours to reopen the road, with clashes reported.",
      impact:
        "State-Hezbollah confrontation sharpens.",
    },
    {
      id: 9,
      direction: 'mixed',
      importance: 'medium',
      source: "Abbas Araghchi via Iran International",
      event: "Araghchi: nuclear fatwa unchanged",
      summary:
        "In an interview in Tashkent reported by IRNA, Araghchi said Supreme Leader Mojtaba Khamenei \"has not changed this fatwa to date\", reversing his 7 December remark that it no longer existed. He acknowledged debate over NPT membership. The IAEA says it cannot account for Iran's enriched-uranium stockpile, about 440.9 kg at 60%.",
      impact:
        "Nuclear signalling softens; no verification.",
    },
    {
      id: 10,
      direction: 'mixed',
      importance: 'medium',
      source: "Mohammad Bagher Ghalibaf via Iran International",
      event: "Ghalibaf tells Chinese media Iran 'no longer looks to the West'",
      summary:
        "In an interview with Xinhua, CCTV/CGTN and Phoenix TV, Ghalibaf proposed a Gulf security order with China and without the US and did not dispute that oil cooperation with China is near zero. Kpler found no evidence Iran's seaborne exports had resumed; China cut crude imports 14% this year.",
      impact:
        "China ties, but no oil flow.",
    },
    {
      id: 11,
      direction: 'mixed',
      importance: 'medium',
      source: "Tammy Duckworth via Tasnim; Iran International liveblog",
      event: "Duckworth: 'This quagmire must end'",
      summary:
        "Senator Tammy Duckworth marked the war's 300th day by calling it \"Trump's illegal war\" and saying military families face \"an empty seat at the table\". Separately, Trump told NBC he would decide within \"the next couple of weeks\" whether military action against Cuba is necessary, as a US warship appeared off the island.",
      impact:
        "Congressional pressure; divided US attention.",
    },
    {
      id: 12,
      direction: 'escalating',
      importance: 'medium',
      source: "Hengaw; Amnesty via Iran International liveblog",
      event: "Protest death sentences before the anniversary",
      summary:
        "Hengaw reports a death sentence for Amirhossein Toghiani over the January protests, with 21 years for his father, and the Supreme Court upholding Amirali Vesali's death sentence. Student Hesam Bakhshi received 26 years. Amnesty's secretary general wrote that 2026 began with authorities killing thousands of protesters during an internet shutdown.",
      impact:
        "Repression before 28 December.",
    },
    {
      id: 13,
      direction: 'mixed',
      importance: 'medium',
      source: "hormuz.now; Trading Economics",
      event: "AIS shows 2.3 tankers a day; Brent near $90.8",
      summary:
        "hormuz.now logs 16 tanker crossings in seven days, 2.3 a day against 47.6, among 52 commercial ships, with no LNG carrier in 30 days and Ras Laffan at 17% of normal. Trading Economics shows Brent at $90.80 on 24 December, down about 0.6% on the week, with futures closed for Christmas.",
      impact:
        "Flows flat; LNG at zero.",
    },
  ],
  casualties: {
    us: {
      cumulative: "KIA: 23 · WIA: 865 (Pentagon DCAS: Epic Fury 15 / 417 + overseas operations 8 / 448; a CBS-reported 11 enemy fire + 12 nonhostile split and the 18 Epic Fury dead cited by Hegseth and a Trump-posted chart are held apart)",
      delta: "+0 KIA, +0 WIA",
      status:
        "No change. No US casualties were reported; no Pentagon casualty update was located, the eighty-fourth cycle with no disclosure statement. Port Shuaiba's reported 6 killed and 43 wounded stay held apart.",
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
        "No new official war toll. HRA's annual figure of at least 3,620 war dead stays below the 3,636+ carried, which is kept pending reconciliation.",
    },
    other: {
      cumulative: "KIA: 3,726+ · WIA: 11,269+ (Yemen, Iraq, Gulf states, maritime)",
      delta: "+2 KIA, +24 WIA",
      status:
        "Two women killed and 24 people injured in Riyadh by Houthi missile debris, per Saudi Civil Defense. The Taiz school attack and the Israeli strike south of Beirut are held apart.",
    },
  },
  exec:
    "On the war's 303rd day, the pressure moved inland, to Baghdad, Riyadh and the edge of Beirut, while at sea Iran kept claiming mine strikes that nobody else has confirmed. Israel's military said it struck a senior Hezbollah commander in Dohat al-Hoss, just south of Beirut, to \"remove an immediate threat\"; Israeli media named him as chief of staff Bilal Abu Issa, and Iran International calls it the closest strike to the capital since the June ceasefire. Debris from an intercepted Houthi missile killed two women and injured 24 people in Riyadh, Saudi Civil Defense said; the Houthis claimed hits on two Riyadh power stations, and the GCC called for \"urgent and decisive\" international action. In Iraq, Kataib Hezbollah told residents to keep 250 metres from the US embassy and threatened Prime Minister Ali al-Zaidi's business partners; Baghdad put all forces on maximum alert. A delegation led by Hadi al-Amiri met Iran's security chief Mohsen Rezaei in Tehran and came home reporting a \"positive atmosphere\" but announced no agreement, as Iran named a former Quds Force commander ambassador to Baghdad and Foreign Minister Abbas Araghchi urged Iraqi parties to show restraint. Iran's navy and the IRGC Navy claimed up to five more tankers struck mines since Friday, in overlapping counts; none is named and no independent confirmation was found. hormuz.now logs 2.3 tankers a day against 47.6 and no LNG carrier in 30 days; Brent last settled near $90.8 before the Christmas close. Araghchi also said the nuclear fatwa still stands, reversing his 7 December remark that it no longer existed. The probability holds at 3.",
  implications: [
    {
      title: "Three fronts heat up at once, and none of them is the strait",
      body:
        "Under the multi-clock framework, the active-deadline clock stayed parked on Trump's January decision, but the energy-infrastructure and humanitarian clocks moved on land rather than at sea. Debris from an intercepted Houthi missile killed an Egyptian and a Syrian woman and injured 24 people in Riyadh, the first deaths there from such attacks since October, according to Al Jazeera and Saudi Civil Defense via Anadolu. Houthi spokesman Yahya Saree claimed two Riyadh power stations and a radar at Khamis Mushait, and vowed escalation until Saudi Arabia ends its operations and its \"blockade\"; the coalition said it \"dealt with\" four supply ships. GCC Secretary-General Jasem Albudaiwi asked for \"urgent and decisive international action\". Under the claim-plus-counter rule the power-station damage is a Houthi claim; the deaths are a Saudi official figure. In Lebanon, Israel's military said it struck a \"prominent terrorist\" in Mount Lebanon to \"remove an immediate threat\"; Israeli media named Hezbollah chief of staff Bilal Abu Issa, DPA reports the army said he was killed, and Israel reportedly informed Washington first. It is the first strike near Beirut under Prime Minister Gadi Eisenkot, landing as Hezbollah supporters block the airport road and flights are suspended for six hours on Sunday. Analyst Danny Citrinowicz, quoted by DPA, warns of significant escalation potential. The Lebanon-gap and Israel's-independence priors hold: Eisenkot's pressure-first doctrine restrains strikes on Iran, not on Hezbollah.",
    },
    {
      title: "Baghdad squeezed: militia threats at home, a Quds Force veteran as Iran's envoy",
      body:
        "The negotiation-capacity clock did not move between Washington and Tehran, but Iraq became the arena where both press hardest. Kataib Hezbollah told residents to stay 250 metres from the US embassy from 6pm Saturday and gave depositors at a bank it links to Prime Minister Ali al-Zaidi three days to withdraw their money. Baghdad answered in kind: the commander-in-chief's office put all forces on maximum alert, calling citizens' security \"a red line\", the Interior Ministry deployed units across the capital \"regardless of the party\", and the counter-terrorism service promised an \"iron fist\". Tehran's moves cut two ways. Araghchi told Fuad Hussein that Iraqis should settle disputes through dialogue and offered to mediate, while Iran named Abdolreza Mesgarian, former head of the Quds Force's Ramadan Headquarters, as ambassador. The Amiri delegation met Mohsen Rezaei and returned reporting a \"positive atmosphere\" but announced no agreement on the tanker attacks Baghdad says cost $700 million. Iran International reports a security-council directive telling Iranian media to frame the crisis as \"American sedition\". Under the claim-plus-counter rule Iran's restraint message sits beside ISW/CTP's and AFP-cited shipping experts' judgment that Iran or its allies are likely behind the tanker attacks; Iraqi analyst Omar Mohammed calls the crackdown \"more performance than an actual act\". The proxy-erosion, mediator-as-co-belligerent and deniable-host-strikes priors strengthen: the militia that claimed the Kuwait attack on Thursday now threatens the Iraqi state directly.",
    },
    {
      title: "Taiwan: AIS flat, LNG still at zero",
      body:
        "No fresh Taiwan-specific development surfaced; prior assessments are unchanged. hormuz.now's update at 23:12 UTC on 26 December logs 16 tanker crossings in seven days, 2.3 a day against 47.6 before the crisis and down from 2.4 a day earlier, among 52 commercial ships; there was no LNG or LPG carrier in seven days and no LNG carrier in 30 days. Ras Laffan port calls stay at 17% of normal and Yanbu exports at zero, on IMF PortWatch data to 18 December. Trading Economics still shows Brent at $90.80 from 24 December, with futures closed for Christmas, so the Riyadh power-station claims and the new mine claims have yet to meet an open market. Iran's navy and the IRGC Navy now claim up to five more tankers mined since Friday, with the IRGC warning that action against \"violators\" is not limited to the strait; under the claim-inflation prior none is named, and no UKMTO notice or CENTCOM rebuttal for these incidents was located. The oil-priced-as-surplus versus gas-shut prior holds. For Taiwan, which imports nearly all its energy, Iran International's account of Ghalibaf's interview with Chinese state media is a reminder that China cut crude imports 14% this year and drew on pre-war stocks, helping hold prices down. The marker remains QatarEnergy's force majeure, due to lapse on 31 December; Qatar's UN letters on Al Shamal make an extension likelier than a lifting. Markers: a QatarEnergy statement, the first LNG crossing on AIS and Taiwan's supplementary budget.",
    },
  ],
  casualtyNotes: {
    us:
      "No change. No US casualties were reported in Iraq, Kuwait or at sea, and no Pentagon casualty update was located. The Port Shuaiba figures, the 11/12 split and the 18 Epic Fury dead stay held apart.",
    israel:
      "No addition. No Iran-front or Lebanon-front casualty was located; Hezbollah has not responded to the strike south of Beirut.",
    iran:
      "No new official war toll. HRA's preliminary annual report gives at least 3,620 war dead since 28 February, below the 3,636+ HRANA figure carried, so the carried figure is kept pending reconciliation. Hengaw reports new protest-related death sentences before the 28 December anniversary.",
    other:
      "Two women, an Egyptian and a Syrian, were killed and 24 people injured in Riyadh by debris from an intercepted Houthi missile, per Saudi Civil Defense; added. Yemen's government reports 7 killed and 60 wounded in a Houthi attack on a Taiz school, held apart as part of Yemen's internal war. Casualties from the Israeli strike south of Beirut (at least one killed, per Lebanese sources cited by DPA) are held apart with the Lebanon front.",
  },
};

export default data;
