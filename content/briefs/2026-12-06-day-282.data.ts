import type { BriefData } from '@/lib/brief-data';

const data: BriefData = {
  escalation: {
    direction: 'escalating',
    risk7d: 'critical',
    spillover: 'critical',
    rationale: {
      direction:
        "Escalating. The IRGC claims five more tankers ablaze and the capture of a US drone boat, India reports a named tanker hit, and Ghalibaf talks of military ways to break the blockade, while a US F-16 loss stays unexplained.",
      risk7d:
        "Critical. Eisenkot may be sworn in within days, moving the strike decision to a new government, and Trump says the US will strike again without a lasting deal, though Araghchi says a solution is within reach.",
      spillover:
        "Critical. The Saudi-led coalition orders a Sanaa fuel depot evacuated, a Houthi missile hits a Farasan pier and the Houthis threaten Riyadh towers; Hezbollah vows indefinite protests as Berri snubs Tehran's envoys.",
    },
  },
  events: [
    {
      id: 1,
      direction: 'mixed',
      importance: 'high',
      source: "Times of Israel; Al Jazeera",
      event: "Eisenkot readies a 47-seat declaration as his mandate ends",
      summary:
        "Hebrew media report Eisenkot will not seek a two-week extension. If UTJ's rabbis have not approved the conscription framework by the end of Sunday, he will tell Herzog he can form a 47-seat government and keep negotiating with UTJ after a swearing-in. Rabbi Dov Lando reportedly urged UTJ to keep talking; the Joint List backs the effort.",
      impact:
        "The caretaker window could close this week.",
    },
    {
      id: 2,
      direction: 'mixed',
      importance: 'medium',
      source: "Times of Israel",
      event: "B'Yachad defectors join Yashar; Bennett attacks a minority government",
      summary:
        "All six B'Yachad MKs who broke with Bennett are joining Yashar, bringing it level with Likud, and one, Liran Avisar Ben Horin, is slated for finance minister. Bennett says he wants Netanyahu out but that a minority government endangers the existence of the state, calling it an alliance of draft evaders.",
      impact:
        "Eisenkot's bloc consolidates as Bennett exits.",
    },
    {
      id: 3,
      direction: 'escalating',
      importance: 'high',
      source: "CENTCOM via Gulf News; Washington Post via Times of Israel; Iran International",
      event: "F-16 loss splinters into rival explanations",
      summary:
        "CENTCOM says the pilot ejected near the Oman coast on 4 December, was rescued and is in good condition; the cause is under investigation. The Washington Post, CBS and CNN cite initial indications of an Iranian missile; Air & Space Forces Magazine and the WSJ say another US fighter likely hit it. Trump says nobody knows yet.",
      impact:
        "Washington has not blamed Iran.",
    },
    {
      id: 4,
      direction: 'mixed',
      importance: 'medium',
      source: "Ebrahim Zolfaqari via Tasnim; Iran International",
      event: "Tehran blames a US jet after Mehr retracts a shootdown claim",
      summary:
        "Khatam al-Anbiya spokesman Ebrahim Zolfaqari says air-defence data show another US F-16 fired the missile, calling it a major operational error and misidentification by CENTCOM. Mehr had first said Iran's 15 Khordad system downed the jet, then withdrew the report. Nour News concedes no independent technical evidence has emerged.",
      impact:
        "Tehran passes up a shootdown claim.",
    },
    {
      id: 5,
      direction: 'escalating',
      importance: 'medium',
      source: "IRGC Navy via Tasnim; WSJ via Iran International liveblog",
      event: "IRGC claims capture of the US drone boat used in the rescue",
      summary:
        "The IRGC Navy says it captured an American unmanned vessel in the Strait of Hormuz the previous night, caught in a trap, and Gulf News identifies it as the Saronic Corsair that took part in the pilot's rescue. The WSJ says the US is checking the boat's status. The claim is unverified.",
      impact:
        "A possible loss of US naval drone technology.",
    },
    {
      id: 6,
      direction: 'escalating',
      importance: 'high',
      source: "IRGC Navy via AP and Times of Israel; Indian shipping ministry via Gulf News",
      event: "IRGC claims five tankers ablaze; India reports Desh Viraat hit",
      summary:
        "The IRGC Navy says five tankers exploded and caught fire using unauthorized routes, linking the blasts to ship-to-ship transfers; state television aired footage AP could not verify, and no vessel was named. India's shipping ministry says the Indian-flagged crude tanker Desh Viraat was struck by an unidentified projectile near Hormuz on 5 December; all 33 crew are safe.",
      impact:
        "Five claimed, one named.",
    },
    {
      id: 7,
      direction: 'mixed',
      importance: 'high',
      source: "Abbas Araghchi via Al Jazeera and Times of Israel; UK government via Times of Israel",
      event: "Araghchi says a solution is within reach but no-war-no-peace cannot last",
      summary:
        "At the Doha Forum, Araghchi said the US achieved none of its goals, Tehran has submitted a proposal and a diplomatic solution is within reach, but any moment things can go out of control. He called sanctions the cost of sovereignty and said Iran does not care who runs Israel. London denied a reported Iranian approach to Jonathan Powell.",
      impact:
        "Optimism from one side only.",
    },
    {
      id: 8,
      direction: 'de-escalating',
      importance: 'medium',
      source: "Iran International liveblog; Badr Abdelatty via Tasnim",
      event: "Six foreign ministers meet in Doha; four back Pakistani and Qatari mediation",
      summary:
        "Araghchi met Saudi Foreign Minister Faisal bin Farhan, and the foreign ministers of Saudi Arabia, Iran, Qatar, Egypt, Pakistan and Turkey met in Doha. Saudi Arabia, Egypt, Pakistan and Turkey backed Pakistani and Qatari mediation and urged de-escalation. Araghchi and Egypt's Abdelatty called for regional coordination to prevent further escalation.",
      impact:
        "Mediators keep a channel open.",
    },
    {
      id: 9,
      direction: 'escalating',
      importance: 'medium',
      source: "Donald Trump and Pete Hegseth via Iran International liveblog and Gulf News; Mohammad Bagher Ghalibaf via Iran International",
      event: "Trump vows to strike again without a lasting deal; Ghalibaf vows to keep the grip",
      summary:
        "Trump said the US will strike Iran again without a lasting agreement and claimed the blockade has kept over $30 billion from Tehran. Hegseth said Iran will never get a nuclear weapon. Ghalibaf said loosening Iran's grip on Hormuz would turn victory into defeat and that Iran would soon pursue military ways to break the blockade.",
      impact:
        "Both capitals harden their public terms.",
    },
    {
      id: 10,
      direction: 'escalating',
      importance: 'low',
      source: "IRGC Aerospace Force via Tasnim; Gholamhossein Darzi via Tasnim",
      event: "IRGC displays a networked Paveh cruise missile; Iran presses UN over blockade",
      summary:
        "Tasnim says the IRGC Aerospace Force displayed an upgraded Paveh cruise missile in Mashhad with a claimed 1,650km range, a 200kg warhead and in-flight data links for swarm attacks. Separately, it reports UN envoy Darzi's demand that the Security Council condemn the US blockade as aggression under Article 2(4).",
      impact:
        "Reconstitution claims, unverified.",
    },
    {
      id: 11,
      direction: 'escalating',
      importance: 'medium',
      source: "Saudi-led coalition and Houthis via Times of Israel; Iran International liveblog",
      event: "Coalition orders Sanaa depot evacuated; Houthis threaten Riyadh towers",
      summary:
        "Coalition spokesman Turki al-Malki announced a decisive response and told civilians to leave the al-Sabaha fuel depot near Sanaa; a Houthi missile hit a Farasan port pier with limited damage. Saree threatened Aramco's Riyadh headquarters and Al Faisaliah Tower, declared Saudi airspace unsafe and claimed 91 Saudi strikes in 24 hours. The GCC condemned the Farasan attack.",
      impact:
        "The Saudi-Houthi front widens to economic targets.",
    },
    {
      id: 12,
      direction: 'mixed',
      importance: 'low',
      source: "Naim Qassem and Nawaf Salam via Times of Israel; Al Arabiya via Iran International",
      event: "Berri snubs Iranian envoys as Hezbollah vows indefinite protests",
      summary:
        "Al Arabiya reports Speaker Berri refused to meet an Iranian delegation sent to mend his rift with Hezbollah; LBCI says it included deputy foreign minister Mehdi Sobhani. Qassem vowed protests indefinitely and said Hezbollah is in a defensive posture regarding its existence. Prime Minister Salam says 80 soldiers and security personnel have been hurt since Tuesday.",
      impact:
        "Tehran's Lebanese leverage erodes.",
    },
    {
      id: 13,
      direction: 'mixed',
      importance: 'low',
      source: "Congressional Research Service and Richard Aboulafia via Al Jazeera; Jimmy Panetta via Iran International",
      event: "US aircraft tally reaches 82 as Democrats eye war limits",
      summary:
        "Al Jazeera, from Congressional Research Service figures, counts at least 82 US aircraft lost or damaged, including 45 Reapers and 12 F-15Es; analyst Richard Aboulafia calls it a low-level forever war. Representative Jimmy Panetta said limits on the Iran war could secure Democratic support for the Pentagon budget.",
      impact:
        "The political-will clock tightens.",
    },
    {
      id: 14,
      direction: 'mixed',
      importance: 'medium',
      source: "Shafaq News; hormuz.now",
      event: "Basrah drops 8% on the week as crossings stay near zero",
      summary:
        "Brent futures settled Friday at $91.63, down 1.4%, and WTI at $83.15; Basrah Heavy fell to $53.22, down 8% on the week. hormuz.now counts nine AIS-visible tanker crossings in seven days, 1.3 a day against 47.6, 58 in 30 days and no LNG or LPG carrier; PortWatch tonnage is 0.6% of normal.",
      impact:
        "Crude eases while gas flows stay shut.",
    },
  ],
  casualties: {
    us: {
      cumulative: "KIA: 23 · WIA: 865 (Pentagon DCAS: Epic Fury 15 / 417 + overseas operations 8 / 448; a CBS-reported 11 enemy fire + 12 nonhostile split and Hegseth's 18 Epic Fury dead are held apart)",
      delta: "+0 KIA, +0 WIA",
      status:
        "No change. CENTCOM says the F-16 pilot is in good condition and receiving medical care. No Pentagon casualty update was located; the sixty-sixth cycle with no disclosure statement.",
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
        "No new official war toll. No casualty figure accompanies the drone-boat capture or the five-tanker claim; Mousavi's nearly 7,200 and Darzi's 5,000-plus stay held apart.",
    },
    other: {
      cumulative: "KIA: 3,719+ · WIA: 11,222+ (Yemen, Iraq, Gulf states, maritime)",
      delta: "+0 KIA, +0 WIA",
      status:
        "No adoption. The Desh Viraat's 33 crew are safe and the Farasan pier strike caused no injuries; Lebanon's 80 hurt security personnel are domestic unrest, held apart.",
    },
  },
  exec:
    "Israel's coalition endgame and a disputed US aircraft loss framed Saturday. Gadi Eisenkot's mandate expires at the end of Sunday; Hebrew media, relayed by the Times of Israel, say he will not seek an extension and will declare he can form a government with 47 seats if United Torah Judaism's rabbis have not said yes, negotiating with them after a swearing-in. All six B'Yachad MKs who broke with Naftali Bennett are joining Yashar; Bennett says a minority government \"endangers the existence of the state\". The F-16 lost near Hormuz on 4 December produced rival stories: CENTCOM confirms the pilot ejected near Oman and was rescued, cause under investigation; the Washington Post and CBS cite an Iranian missile; Air & Space Forces Magazine says another US jet likely hit it; Iran's Khatam al-Anbiya headquarters blames a US F-16, after Mehr retracted a claim of an Iranian shootdown. The IRGC Navy says it seized the drone boat used in the rescue, and claims five tankers exploded using \"unauthorized routes\", naming none; India says the Indian-flagged tanker Desh Viraat was hit by a projectile near Hormuz, all 33 crew safe. At the Doha Forum, Abbas Araghchi said the US achieved none of its goals, that a solution is \"within reach\" and that Iran cannot continue with \"no war and no peace\"; he met Saudi Arabia's Faisal bin Farhan, and Saudi, Egyptian, Pakistani and Turkish ministers backed Pakistani and Qatari mediation. President Donald Trump said the US will strike again without a lasting deal. In Yemen, the Saudi-led coalition ordered a Sanaa fuel depot evacuated; the Houthis threatened Aramco's Riyadh headquarters. Brent closed the week at $91.63; hormuz.now counts 1.3 tanker crossings a day. The probability holds at 4.",
  implications: [
    {
      title: "The 47-seat gambit closes the caretaker window and moves the strike decision",
      body:
        "Under the multi-clock framework, the active-deadline clock now has hours, not days, to run. Hebrew media, relayed by the Times of Israel, report Eisenkot will not ask President Isaac Herzog for the two-week extension discussed on Friday; if UTJ's rabbis have not approved the conscription framework by Sunday, he will declare a 47-seat government and keep negotiating with UTJ after a swearing-in. The Joint List's Yousef Jabareen says his whole party backs the effort without saying whether it will vote for the government or abstain; Al Jazeera notes Ra'am has pledged coalition discipline on security. The coalition-clock prior advances: the six B'Yachad defectors bring Yashar level with Likud, and Bennett's warning that a minority government \"endangers the existence of the state\" now comes from outside the bloc. For Iran policy, the caretaker-risk prior weakens further. A swearing-in early this week would end the window in which Benjamin Netanyahu could order a strike alone, and the security chiefs reportedly oppose striking without the US. That does not make a strike unlikely; it moves the decision. Al Jazeera notes Eisenkot has backed past attacks on Iran, and Trump says the US will strike again absent a lasting deal. Araghchi's \"We don't care who is running Israel\" signals that Tehran will not adjust its terms to a change of government. The security-establishment-restraint prior holds; it retires only on a security-cabinet Iran vote.",
    },
    {
      title: "An F-16 nobody will own, and tanker claims nobody can name",
      body:
        "The interceptor and energy-infrastructure clocks both worsened, but the information war around them is the finding. The F-16 loss now has four explanations: an Iranian surface-to-air missile (the Washington Post, CBS and CNN, citing initial assessments), friendly fire (Air & Space Forces Magazine and the WSJ, citing the initial US review), mechanical failure (which Trump allowed), and a US missile misfired through a CENTCOM error (Khatam al-Anbiya spokesman Ebrahim Zolfaqari). Mehr's original Iranian-shootdown claim was withdrawn as inaccurate. The divergence is itself information: Tehran passed up a shootdown claim, and Washington has not blamed Iran, which in June led to US airstrikes. Al Jazeera's Congressional Research Service-based count of 82 US aircraft lost or damaged, and the IRGC's claimed capture of the Saronic drone boat, feed the undisclosed-war and interceptor-asymmetry priors; analyst Richard Aboulafia calls it \"a low-level forever war unless something changes\". At sea, claim inflation holds: the IRGC's five burning tankers, blamed on \"unauthorized routes\" and ship-to-ship transfers, are unnamed, and AP could not verify the footage; the one named strike is India's Desh Viraat. Ghalibaf's warning that loosening the grip would turn victory into defeat, and his talk of military ways to break the blockade, reinforce the toll-institutionalization and blockade-as-trigger priors. The negotiation-capacity clock flickered: Araghchi says a proposal is with Washington, and Saudi, Egyptian, Pakistani and Turkish ministers back Pakistani and Qatari mediation, but London denies a reported Iranian approach to Jonathan Powell. That is single-actor optimism; the probability holds at 4.",
    },
    {
      title: "Taiwan: Basrah slides while the gas route stays shut",
      body:
        "No fresh Taiwan-specific development today; prior assessments hold. Brent futures fell 1.4% to $91.63 in Friday's session and WTI to $83.15, while Basrah Heavy fell 4.9% to $53.22, down 8% on the week, per Shafaq News' Reuters-based report. The oil-priced-as-surplus versus gas-shut prior holds: crude keeps easing while hormuz.now counts nine AIS-visible tanker crossings in seven days, 1.3 a day against 47.6, 58 in 30 days, and no LNG or LPG carrier in seven days, with two LNG crossings in 30. IMF PortWatch tanker tonnage is 0.6% of normal and Ras Laffan port calls are at 27%. The IRGC's campaign against ship-to-ship transfers matters for CPC because it targets the workarounds rather than only the strait, and the Desh Viraat strike shows Asian-flagged crude carriers are not exempt. Qatari LNG has no bypass, so the AIS zero matters more to Taiwan's power sector than Brent at $92. Markers: Eisenkot's declaration to Herzog and the Knesset confidence vote, a QatarEnergy force majeure update, the first LNG crossing in more than a week, the 11 December US funding date and Taiwan's unpassed supplementary budget.",
    },
  ],
  casualtyNotes: {
    us:
      "No change. The F-16 pilot was picked up by an unmanned Saronic Corsair boat and is receiving medical care; the cause of the loss is under investigation. The 11/12 split and Hegseth's 18 Epic Fury dead stay held apart from the 15/8 series. Aircraft losses (82 lost or damaged, per Al Jazeera's CRS-based count) are equipment, not casualties.",
    israel:
      "No addition. No Iran-front or Lebanon-front casualty was located in this cycle.",
    iran:
      "No new official war toll. Mousavi's nearly 7,200 dead, the Red Crescent's 428 children and Darzi's 5,000-plus are held apart. Iran International reports a 20-year-old became the third defendant sentenced to death over the Isfahan broadcaster fire during the January protests. HRANA's series (at least 2,003 executions to 8 October) carries unmerged.",
    other:
      "No adoption. India says all 33 Desh Viraat crew are safe; the Saudi-led coalition reports no injuries at Farasan. Prime Minister Salam's 80 Lebanese soldiers and security personnel hurt in Hezbollah protests since Tuesday are domestic unrest, outside the war series. The four Syrian officers stay held apart pending the Saudi-Syrian investigation.",
  },
};

export default data;
