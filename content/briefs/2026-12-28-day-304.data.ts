import type { BriefData } from '@/lib/brief-data';

const data: BriefData = {
  escalation: {
    direction: 'escalating',
    risk7d: 'critical',
    spillover: 'critical',
    rationale: {
      direction:
        "Escalating. Hezbollah confirms its military chief killed, Israel strikes the Bekaa, Trump says he approved the Beirut strike, a tanker is hit off Khasab and the Houthis strike a Jeddah power transformer.",
      risk7d:
        "Critical. Hezbollah has yet to answer the killing, Kataib Hezbollah's Baghdad ultimatum nears expiry, the JMIC calls more tanker attacks 'highly likely' and a US offer of direct talks sits unanswered with Trump's January decision ahead.",
      spillover:
        "Critical. Lebanon, Iraq, Saudi Arabia and the Gulf shipping lanes all saw incidents in one day; Aoun calls Israel's strikes 'a dangerous escalation' and Iraq keeps every force on maximum alert.",
    },
  },
  events: [
    {
      id: 1,
      direction: 'escalating',
      importance: 'high',
      source: "Lebanon's Health Ministry and Hezbollah via Anadolu; Gulf News",
      event: "Hezbollah confirms military chief killed near Beirut",
      summary:
        "Hezbollah confirmed that commander Mohammad Ali Sharaf (Hajj Abu Issa), appointed in 2025 to oversee military planning and rebuilding, was killed in Saturday's strike in Dohat al-Hoss. Lebanon's Health Ministry counts three dead, including a woman, and a child and his mother wounded. Israel names the target Bilal Abu Issa, chief of staff; the names are not reconciled.",
      impact:
        "Highest-ranking Hezbollah loss since 2025.",
    },
    {
      id: 2,
      direction: 'escalating',
      importance: 'high',
      source: "Al Jazeera; IDF via Times of Israel liveblog; Joseph Aoun via Gulf News",
      event: "Israel strikes the Bekaa; Aoun: 'dangerous escalation'",
      summary:
        "Israel struck what the IDF called a missile factory and weapons depot in the Bekaa, after the first displacement warning in Lebanon in months; civil defence workers were wounded in Nabi Chit. Aoun called it a \"flagrant violation\" of sovereignty. Eisenkot told his cabinet assassinations will continue; Channel 14 reports troops ordered to an offensive posture.",
      impact:
        "Lebanon front widens beyond the south.",
    },
    {
      id: 3,
      direction: 'escalating',
      importance: 'high',
      source: "Donald Trump via Al Jazeera liveblog and Iran International liveblog; Times of Israel",
      event: "Trump: he 'signed off on' the strike",
      summary:
        "Trump told Fox News he was told of Israel's operation beforehand, \"liked it\" and \"signed off on it\". He warned Iran it was entering \"very dangerous territory\", said indirect talks continue but Tehran is unreliable, and said he is focusing on economic pressure through the naval blockade. On Truth Social he questioned Iran's claim that nuclear work is \"stronger than before\".",
      impact:
        "US openly owns the Lebanon escalation.",
    },
    {
      id: 4,
      direction: 'mixed',
      importance: 'high',
      source: "Israel's Channel 12 via Anadolu; Iran International; Mohsen Rezaei",
      event: "US direct-talks letter surfaces, unanswered",
      summary:
        "A 5 December letter from JD Vance and Scott Bessent sought direct contact \"within days\" to avoid escalation, said the US would stop using mediators and ruled out upfront relief on sanctions or the blockade. Qatar reportedly refused to deliver it. A senior Iranian official told Reuters Tehran has not replied; Rezaei demands written acceptance of seven conditions first.",
      impact:
        "Channel exists; positions harden.",
    },
    {
      id: 5,
      direction: 'escalating',
      importance: 'high',
      source: "UKMTO via Anadolu; JMIC via Iran International liveblog; Gulf News",
      event: "Tanker hit off Khasab; JMIC warns of more",
      summary:
        "UKMTO said an inbound tanker was struck by an unidentified projectile 18 nautical miles north-east of Khasab at 19:02 GMT on Sunday; crew were safe. A tanker was also hit 69 nautical miles off Jubail on Saturday. The JMIC counts 16 vessels struck in the strait since 1 December and calls further attacks \"highly likely\".",
      impact:
        "Second confirmed hit in two days.",
    },
    {
      id: 6,
      direction: 'escalating',
      importance: 'medium',
      source: "IRGC Navy via Tasnim; Gulf News",
      event: "IRGC claims two more tankers mined",
      summary:
        "The IRGC Navy said two tankers engaged in ship-to-ship transfers and \"smuggling\" hit mines early Sunday, one north of Ghannam Island and one in the western strait, and that action against violators is not limited to where they occur. Iran's navy separately described two tankers hit east of the strait. None is named.",
      impact:
        "Claims outpace confirmations.",
    },
    {
      id: 7,
      direction: 'escalating',
      importance: 'medium',
      source: "Iranian army via Iran International liveblog",
      event: "Iran claims US MQM-170 drone downed near Qeshm",
      summary:
        "Iran's army said its air defences used domestically developed electronic warfare systems to bring down a US MQM-170 drone south of Qeshm Island, where it sank, and claimed another in the same area on Thursday. The United States has confirmed neither incident.",
      impact:
        "Unverified; air contact claims rising.",
    },
    {
      id: 8,
      direction: 'escalating',
      importance: 'medium',
      source: "Saudi-led coalition and Houthis via Anadolu; Iran International liveblog",
      event: "Houthis hit Jeddah transformer; claim more targets",
      summary:
        "The Saudi-led coalition said the Houthis attacked a transformer at a Jeddah power transmission station, without detailing damage, and intercepted three more drones, one aimed at Riyadh. The Houthis claimed Riyadh Power Station No. 8, four sites at Jeddah port and a brigade headquarters in Jazan. The coalition says it destroyed \"vital resources\" in Yemen.",
      impact:
        "Saudi grid now a standing target.",
    },
    {
      id: 9,
      direction: 'mixed',
      importance: 'medium',
      source: "Iraq's Counter-Terrorism Service via Anadolu; Al Jazeera and Al Arabiya via Iran International liveblog; Mohsen Rezaei via Tasnim",
      event: "Iraq deploys counter-terrorism forces nationwide",
      summary:
        "Iraq's counter-terrorism forces deployed nationwide, focused on Baghdad; Al Jazeera, cited by Iran International, reports 14 Kataib Hezbollah members arrested and Najaf's clerics easing tensions. Al Arabiya says the Amiri delegation urged Tehran to deal with Baghdad, not factions. Rezaei told it the US would not have left Iraq without the resistance.",
      impact:
        "Ultimatum expiry is the test.",
    },
    {
      id: 10,
      direction: 'escalating',
      importance: 'medium',
      source: "Mohammad Eslami via Tasnim; Gulf News",
      event: "Eslami: nuclear work 'even more strongly'; military budget 12.9%",
      summary:
        "Nuclear chief Mohammad Eslami said Iran's pace \"has not diminished\" and will continue \"even more strongly than before\", that the IAEA lacks a protocol for inspecting damaged sites and that NPT withdrawal is not his agency's decision. Pezeshkian's draft budget allocates 12.9% to the military, funding round-the-clock missile and drone production.",
      impact:
        "Rearmament signalled, verification blocked.",
    },
    {
      id: 11,
      direction: 'escalating',
      importance: 'medium',
      source: "RAND study via The New York Times and Anadolu",
      event: "RAND: Air Force burned twice the forecast munitions",
      summary:
        "A RAND study for Air Combat Command, reported by The New York Times, found the Air Force used twice the munitions CENTCOM forecast in under six weeks and that rebuilding stocks for a China contingency could take five to ten years. It also cites communications blackouts and the Kuwaiti downing of three F-15Es.",
      impact:
        "Long-term US stock strain.",
    },
    {
      id: 12,
      direction: 'mixed',
      importance: 'medium',
      source: "Lebanon's Internal Security Forces via Anadolu; Joseph Aoun and Nawaf Salam via Gulf News",
      event: "Hezbollah protests turn violent in Beirut",
      summary:
        "Hezbollah paused its airport-road sit-in for the funeral, then supporters blocked eight roads in Beirut and the Bekaa. The Internal Security Forces said a grenade thrown in Hamra injured eight personnel. Aoun and Prime Minister Nawaf Salam condemned the airport blockade; Hezbollah vowed protests \"with greater momentum\".",
      impact:
        "State-Hezbollah standoff deepens.",
    },
    {
      id: 13,
      direction: 'escalating',
      importance: 'medium',
      source: "HRANA via Iran International liveblog; Hengaw; UN News",
      event: "Execution fears on the protest anniversary",
      summary:
        "HRANA reports that Peyman Ganji and Amirhassan Akbari Monfared, whose death sentences were upheld, were moved to Ghezel Hesar, where it has recorded at least 69 executions this year. Hengaw reports new protest-related sentences, including 80 lashes for Hamed Ebrahimi. A UN fact-finding mission said on 23 December that repression has intensified.",
      impact:
        "Repression peaks on 28 December.",
    },
    {
      id: 14,
      direction: 'mixed',
      importance: 'medium',
      source: "hormuz.now; Trading Economics",
      event: "AIS shows 2.6 tankers a day; Brent near $90.5",
      summary:
        "hormuz.now logs 18 tanker crossings in seven days, 2.6 a day against 47.6, among 55 commercial ships, with tonnage at 1.9% of normal and no LNG carrier in 30 days. Trading Economics shows Brent between $90.40 and $90.59 as futures reopen after Christmas.",
      impact:
        "Flows flat; LNG at zero.",
    },
  ],
  casualties: {
    us: {
      cumulative: "KIA: 23 · WIA: 865 (Pentagon DCAS: Epic Fury 15 / 417 + overseas operations 8 / 448; a CBS-reported 11 enemy fire + 12 nonhostile split and the 18 Epic Fury dead cited by Hegseth and a Trump-posted chart are held apart)",
      delta: "+0 KIA, +0 WIA",
      status:
        "No change. No US casualties were reported; no Pentagon casualty update was located, the eighty-fifth cycle with no disclosure statement. Port Shuaiba's reported 6 killed and 43 wounded stay held apart.",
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
        "No new official war toll. HRA's annual figure of at least 3,620 war dead stays below the 3,636+ carried, which is kept pending reconciliation.",
    },
    other: {
      cumulative: "KIA: 3,726+ · WIA: 11,269+ (Yemen, Iraq, Gulf states, maritime)",
      delta: "+0 KIA, +0 WIA",
      status:
        "No addition. The Dohat al-Hoss strike (3 killed, 2 wounded, per Lebanon's Health Ministry) is held apart with the Lebanon front; no casualties were reported off Khasab or in Jeddah.",
    },
  },
  exec:
    "On the war's 304th day, Washington claimed a share of Israel's strike near Beirut while its offer of direct talks with Tehran surfaced unanswered. Hezbollah confirmed that its military commander, Mohammad Ali Sharaf (Hajj Abu Issa), was killed in Saturday's strike south of Beirut; Lebanon's Health Ministry put the toll at three dead and two wounded, and Israel, which names him Bilal Abu Issa, followed with strikes in the Bekaa that President Joseph Aoun called \"a dangerous escalation\". President Trump told Fox News he \"liked it\" and \"signed off on it\", warned Iran it was entering \"very dangerous territory\" and said he is focusing on economic pressure through the blockade. Israel's Channel 12, Axios and Fars reported a 5 December letter from Vice President JD Vance and Treasury Secretary Scott Bessent seeking direct contact \"within days\", with no upfront relief on sanctions or the blockade; a senior Iranian official told Reuters that Tehran has not replied, and security chief Mohsen Rezaei demands written acceptance of seven conditions first. At sea, UKMTO reported a tanker struck by an unidentified projectile off Khasab, Oman, with crew safe; the IRGC Navy claimed two more tankers mined, and the JMIC called further attacks \"highly likely\". Iran's army claimed it downed a US MQM-170 drone near Qeshm; there is no US confirmation. The Houthis hit a power transformer in Jeddah, the Saudi-led coalition said, and claimed more targets in Riyadh and Jazan. In Iraq, counter-terrorism forces deployed nationwide as Kataib Hezbollah's three-day ultimatum nears expiry. Nuclear chief Mohammad Eslami said work will continue \"even more strongly\", and Iran's draft budget gives 12.9% to the military. hormuz.now logs 2.6 tankers a day against 47.6. The probability holds at 3.",
  implications: [
    {
      title: "An offer and an assassination in the same weekend",
      body:
        "Under the multi-clock framework, the negotiation-capacity clock showed its first visible movement in weeks, but in a form that hardens positions. Israel's Channel 12, relayed by Anadolu, and Fars, via Iran International, describe a 5 December letter from JD Vance and Scott Bessent asking for direct contact \"within days\" to avoid escalation, saying Washington would stop using mediators and ruling out \"immediate, upfront relief on the sanctions or blockade\". Qatar reportedly refused to carry it; it went through an Emirati envoy and businessman Gaurav Srivastava. A senior Iranian official told Reuters Tehran received it and has not replied; Rezaei says the US must first accept Iran's seven conditions in writing. The White House declined comment without denying the report. The same weekend Trump said he approved Israel's killing of Hezbollah's military chief, called Tehran unreliable while saying indirect talks continue, and put the weight on the blockade. Under the claim-plus-counter rule, Trump's \"indirect talks continue\" sits beside Araghchi's 17 December remark that no serious negotiation is under way. An offer framed as the last stop before escalation, published beside a US-approved assassination, will read in Tehran as coercion; the sequencing-wall prior holds. Egypt's and Saudi Arabia's foreign ministers discussed reviving talks, but no mediator carries a live text. Ghalibaf's statement that ending \"neither war nor peace\" is the Supreme Leader's order is the only Iranian hint of movement, and it arrives with a budget giving 12.9% to the military.",
    },
    {
      title: "Lebanon reopens as a front; the sea war stays half-verified",
      body:
        "The humanitarian and energy-infrastructure clocks moved on two fronts. Lebanon's Health Ministry counts three killed, including a woman, and a child and his mother wounded in the Dohat al-Hoss strike; Hezbollah names the commander Mohammad Ali Sharaf, Israel names him Bilal Abu Issa, and the discrepancy is unresolved. On Sunday Israel struck what it called a missile factory and weapons depot in the Bekaa after the first displacement warning in months; Aoun called it \"a dangerous escalation\", Prime Minister Gadi Eisenkot told his cabinet assassinations will continue, and Channel 14 reports troops ordered to an offensive posture. Hezbollah has announced no military response; it paused its airport sit-in for the funeral, and in Beirut a grenade injured eight security officers. The Lebanon-gap and Israel's-independence priors now carry an explicit US endorsement. At sea, UKMTO confirmed a projectile hit near Khasab, after a Saturday hit 69 nautical miles off Jubail. The IRGC Navy claims two more mined tankers, unnamed; the JMIC counts 16 vessels struck in the strait since 1 December. The claim-inflation prior holds: confirmed hits rise, but well below Iran's counts. Iran's MQM-170 claim is unconfirmed. The Jeddah transformer attack keeps the second-chokepoint prior live.",
    },
    {
      title: "Taiwan: the munitions bill arrives",
      body:
        "One Taiwan-relevant development surfaced. The New York Times, relayed by Anadolu, reports a RAND study for Air Combat Command finding the Air Force used twice the munitions CENTCOM forecast in under six weeks, that replacing long-range cruise missiles and some air-to-air missiles for a China contingency could take five to ten years, and that the military \"will not be able to execute a China fight at the speed, scope and scale necessary\". The findings are secondhand and the Air Force declined comment, but they extend the interceptor-asymmetry prior from air defence to strike stocks. On energy, hormuz.now's 23:11 UTC update on 27 December logs 18 tanker crossings in seven days, 2.6 a day against 47.6 and up from 2.3, among 55 commercial ships; tonnage is 1.9% of normal, with no LNG carrier in 30 days and one LPG carrier. Ras Laffan stays at 17% of normal port calls. Trading Economics shows Brent between $90.40 and $90.59, with the page inconsistent, as futures reopen after Christmas. The oil-priced-as-surplus versus gas-shut prior holds. Markers: QatarEnergy's force majeure decision before 31 December, the first LNG crossing on AIS and Taiwan's supplementary budget.",
    },
  ],
  casualtyNotes: {
    us:
      "No change. No US casualties were reported in Lebanon, Iraq or at sea, and no Pentagon casualty update was located. Iran's claimed MQM-170 shoot-downs are unmanned and unconfirmed. The Port Shuaiba figures, the 11/12 split and the 18 Epic Fury dead stay held apart.",
    israel:
      "No addition. No Iran-front or Lebanon-front Israeli casualty was located; Hezbollah has announced no military response. Injuries at the Tel Aviv riots (13 officers per Anadolu, 31 per Gulf News) are domestic and not counted.",
    iran:
      "No new official war toll. HRA's preliminary annual report gives at least 3,620 war dead since 28 February, below the 3,636+ HRANA figure carried, so the carried figure is kept pending reconciliation. HRANA reports two political prisoners with upheld death sentences moved to Ghezel Hesar before the 28 December anniversary.",
    other:
      "No addition. Lebanon's Health Ministry reports 3 killed and 2 wounded in the Dohat al-Hoss strike, and civil defence workers were wounded in Nabi Chit; both are held apart with the Lebanon front. No casualties were reported in the Khasab or Jubail tanker hits or the Jeddah attack; Houthi and Saudi claims of casualties in Yemen and Jazan are unverified and held apart.",
  },
};

export default data;
