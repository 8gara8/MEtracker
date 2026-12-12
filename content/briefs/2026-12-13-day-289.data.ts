import type { BriefData } from '@/lib/brief-data';

const data: BriefData = {
  escalation: {
    direction: 'mixed',
    risk7d: 'critical',
    spillover: 'critical',
    rationale: {
      direction:
        "Mixed. Israel's army chief briefs the new defence minister on Iran plans while Trump sets no date for Eisenkot's visit, and Iran meets the blockade with UN letters and mine claims rather than talks.",
      risk7d:
        "Critical. The IRGC claims a mined supertanker, UKMTO reports a projectile strike off Khasab, and the US blockade continues with no pause and no mediator move located.",
      spillover:
        "Critical. The coalition intercepts two ballistic missiles at Riyadh, the Houthis claim Jeddah port and an East-West pipeline pumping station, and Houthi media report 55 killed in a Saudi strike on Saada.",
    },
  },
  events: [
    {
      id: 1,
      direction: 'mixed',
      importance: 'high',
      source: "Channel 12 via Iran International liveblog; Times of Israel liveblog",
      event: "Zamir presents Iran plans to Liberman",
      summary:
        "IDF chief Eyal Zamir presented operational plans for possible action against Iran to Defence Minister Avigdor Liberman, saying readiness involves close coordination with the US and that more troops are needed; the army expects to seek three-year conscription. Eisenkot held his first working meeting with Liberman at Shin Bet headquarters. There was no IDF statement.",
      impact:
        "The strike option is kept warm.",
    },
    {
      id: 2,
      direction: 'de-escalating',
      importance: 'medium',
      source: "Gadi Eisenkot via Al Jazeera; Mike Huckabee via Iran International liveblog; White House via Gulf News",
      event: "Eisenkot names Ron Prosor ambassador to Washington",
      summary:
        "Eisenkot named Ron Prosor, ambassador to Germany and a former UN envoy, to replace Yechiel Leiter in Washington, calling the US alliance a \"central pillar\" of security. Huckabee said the administration will work with the new government \"without so much as a hiccup\". Trump has invited Eisenkot to the White House; no date is set.",
      impact:
        "The US channel is being rebuilt.",
    },
    {
      id: 3,
      direction: 'mixed',
      importance: 'low',
      source: "David Makovsky via Iran International",
      event: "Makovsky: Eisenkot would favour shipping uranium out",
      summary:
        "Washington Institute analyst David Makovsky judged that Eisenkot would back a deal removing Iran's highly enriched uranium from the country, would strike if material were being moved, and doubts another campaign would topple the regime. \"The initiative has to come from Trump,\" he said. Araghchi has ruled out sending the stockpile abroad.",
      impact:
        "A deal shape exists; Tehran rejects it.",
    },
    {
      id: 4,
      direction: 'mixed',
      importance: 'low',
      source: "Times of Israel liveblog",
      event: "Netanyahu rally; 24 arrests on Ayalon highway",
      summary:
        "Netanyahu told thousands of supporters in Tel Aviv to \"rise up\" against a \"government of deception\". Protesters blocked the Ayalon highway; police used a water cannon and made 24 arrests, with five officers hurt. Ben Gvir said protest must include \"disturbing public order\"; Public Security Minister Yair Golan called \"Death to Arabs\" chants a red line.",
      impact:
        "The coalition clock turns inward.",
    },
    {
      id: 5,
      direction: 'escalating',
      importance: 'high',
      source: "IRGC Navy via Tasnim",
      event: "IRGC: supertanker hits mine south of Hormuz",
      summary:
        "The IRGC Navy said a supertanker carrying more than two million barrels of crude struck a mine on Friday night after taking an \"unauthorised route\", causing an explosion, fire and severe engine-room damage. It accused \"American smugglers\" of telling tankers not to report incidents. No name, flag, casualties or independent confirmation was located.",
      impact:
        "Mine enforcement continues; unverified.",
    },
    {
      id: 6,
      direction: 'escalating',
      importance: 'medium',
      source: "UKMTO via Iran International liveblog and Gulf News",
      event: "UKMTO: projectile hits tanker off Khasab",
      summary:
        "UKMTO reported that an unknown projectile struck the port side of an outbound tanker about 15 nautical miles northeast of Khasab, Oman, at 15:35 UTC on 11 December. All crew were safe and no environmental impact was reported. The report was delayed; it is unclear whether this is the IRGC's supertanker.",
      impact:
        "An independent incident report, no attribution.",
    },
    {
      id: 7,
      direction: 'escalating',
      importance: 'high',
      source: "Saudi-led coalition via Gulf News; Houthis via Times of Israel (Reuters)",
      event: "Riyadh missiles intercepted; Houthis claim Jeddah port and pipeline",
      summary:
        "The Saudi-led coalition said it intercepted two ballistic missiles fired at Riyadh on Saturday. The Houthis then claimed five operations against Saudi targets, including Jeddah port and a pumping station on the East-West pipeline that carries crude to Yanbu, bypassing Hormuz. Saudi Arabia had not commented at our last check.",
      impact:
        "The Hormuz bypass becomes a target.",
    },
    {
      id: 8,
      direction: 'escalating',
      importance: 'medium',
      source: "Saba and Reuters via Iran International liveblog; Al Jazeera; Gulf News",
      event: "Saba: Saudi strike kills 55 in Saada; four killed in Aden",
      summary:
        "Houthi-run Saba said Saudi airstrikes on a detention facility in Saada killed at least 55 and wounded 27; Reuters located the site but could not verify the toll. Aden authorities said a Houthi attack on the coastguard headquarters killed four and injured three. Al-Masirah said a Saudi strike on Sanaa killed one.",
      impact:
        "The Yemen war escalates on both sides.",
    },
    {
      id: 9,
      direction: 'escalating',
      importance: 'medium',
      source: "Gholamhossein Darzi, Esmail Baghaei and Abolfazl Shekarchi via Tasnim",
      event: "Iran tells UNSC the blockade is aggression",
      summary:
        "UN envoy Darzi wrote to the Security Council that the US blockade is an act of aggression under resolution 3314 and called Bahrain \"complicit\". Baghaei called Bessent's sanctions boasts \"white-collar\" crime and said a leaked letter from CENTCOM's Brad Cooper shows doubts about the war. Shekarchi said it makes \"no difference\" who governs Israel.",
      impact:
        "Arguing to third parties, not talks.",
    },
    {
      id: 10,
      direction: 'mixed',
      importance: 'medium',
      source: "Scott Bessent via Iran International liveblog; Chinese customs via Iran International",
      event: "Bessent mocks 'national holidays'; China trade collapses",
      summary:
        "Bessent said Iran calls economic shutdowns \"national holidays\" and that the blockade has effectively halted its oil exports to China. Chinese customs data show Iran's non-oil exports to China down nearly 70% to $816 million in ten months; Kpler says the last Iranian oil reached China in October. An Iranian health official said no US medicine offer was received.",
      impact:
        "Coercion bites; blame war continues.",
    },
    {
      id: 11,
      direction: 'escalating',
      importance: 'medium',
      source: "Fars via Iran International liveblog; Gulf News (AFP); Health Ministry via Iran International",
      event: "Fars: power-plant fuel reserves falling",
      summary:
        "Fars warned power-plant fuel reserves are below desirable levels and outages will rise. Universities stay closed with no return date, schools are online and AFP cites a winter gas shortfall of up to 430 million cubic metres. The Health Ministry counts 98 carbon monoxide deaths since late September, 22 since 9 December.",
      impact:
        "The energy cliff deepens.",
    },
    {
      id: 12,
      direction: 'mixed',
      importance: 'low',
      source: "Iran's Vienna mission via Tasnim",
      event: "Iran's Vienna mission attacks Grossi",
      summary:
        "Iran's mission in Vienna said Rafael Grossi should condemn attacks on safeguarded facilities, not call the 12-day war \"a success, militarily\", and reserved the right to pursue legal channels. Grossi's spokesperson said he did not consider the attacks a \"waste of time\".",
      impact:
        "IAEA access recedes further.",
    },
    {
      id: 13,
      direction: 'mixed',
      importance: 'low',
      source: "Al Jazeera; Al Jazeera via Iran International liveblog",
      event: "Beirut protests day 12; Iraq denies S-400 interest",
      summary:
        "Hezbollah supporters rallied in Beirut for a 12th day; PM Nawaf Salam refuses to reverse the explosives referral. A Lebanese official said Washington delivered a \"Lebanon Sovereignty Initiative\" to disarm Hezbollah. Iraq's military spokesman Sabah al-Numan called reports it seeks S-400s \"entirely unfounded\" after Trump said Iraq was looking at them.",
      impact:
        "Proxy erosion contested on two fronts.",
    },
    {
      id: 14,
      direction: 'mixed',
      importance: 'medium',
      source: "Al Jazeera; Times of Israel",
      event: "Trump signs stopgap after 82-14 Senate vote",
      summary:
        "The Senate passed the stopgap 82-14 after a 344-74 House vote, and Trump signed it, funding most agencies to March. Al Jazeera's report does not address Iran war money; the military supplemental had been dropped before the vote. Trump said of Netanyahu's exit, \"It was time, don't you think?\"",
      impact:
        "No shutdown; war money still unfunded.",
    },
    {
      id: 15,
      direction: 'de-escalating',
      importance: 'medium',
      source: "Trading Economics; hormuz.now",
      event: "Brent ends week near $84.8; 42 crossings in seven days",
      summary:
        "Brent closed Friday near $84.77, down 6% on the day and about 7% on the week, on de-escalation hopes, record Gulf crude shipments and surplus forecasts. hormuz.now logged 42 tanker crossings in seven days, 6.0 a day against 47.6, latest the crude tanker TAUR at 10:19 UTC on 12 December, with no LNG or LPG.",
      impact:
        "Crude prices calm; gas stays shut.",
    },
  ],
  casualties: {
    us: {
      cumulative: "KIA: 23 · WIA: 865 (Pentagon DCAS: Epic Fury 15 / 417 + overseas operations 8 / 448; a CBS-reported 11 enemy fire + 12 nonhostile split and the 18 Epic Fury dead cited by Hegseth and a Trump-posted chart are held apart)",
      delta: "+0 KIA, +0 WIA",
      status:
        "No change. No Pentagon casualty update was located; the seventy-third cycle with no disclosure statement. Port Shuaiba's reported 6 killed and 43 wounded stay held apart.",
    },
    israel: {
      cumulative: "KIA: 58 (Iran-front 47 + Lebanon-front 11) · WIA: 8,679+",
      delta: "+0",
      status:
        "No addition. No Iran-front or Lebanon-front casualty was located; police hurt at the Tel Aviv protest are not counted.",
    },
    iran: {
      cumulative: "MOH official ~3,559 · HRANA 3,636+ · Iran Foundation ~3,468 · WIA 27,400+",
      delta: "+0 official",
      status:
        "No new official war toll. The Health Ministry's 98 carbon monoxide deaths since late September are a separate series.",
    },
    other: {
      cumulative: "KIA: 3,719+ · WIA: 11,239+ (Yemen, Iraq, Gulf states, maritime)",
      delta: "+0",
      status:
        "No addition. Saba's 55 killed in Saada, four killed in Aden and one in Sanaa are held apart with the Yemen theatre; UKMTO says the Khasab tanker crew is safe.",
    },
  },
  exec:
    "Israel's new defence leadership has had its first Iran briefing, while Washington has set no date for a decision. Channel 12, relayed by Iran International, reported that Chief of Staff Eyal Zamir presented operational plans for possible action against Iran to Defence Minister Avigdor Liberman, saying readiness depends on close coordination with the US and that more troops are needed; Gadi Eisenkot held his first working meeting with Liberman at Shin Bet headquarters and named Ron Prosor ambassador to Washington. Trump has invited Eisenkot but no date is set. In Tel Aviv, Benjamin Netanyahu told thousands of supporters to rise against a \"government of deception\"; police made 24 arrests as protesters blocked the Ayalon highway. At sea, the IRGC Navy says a supertanker carrying over two million barrels struck a mine south of the strait on Friday night, with no name or flag given, and UKMTO reports a projectile hit an outbound tanker 15 nautical miles northeast of Khasab, with the crew safe. The Saudi-Houthi front widened: the coalition intercepted two ballistic missiles fired at Riyadh, and the Houthis claim five operations including Jeddah port and an East-West pipeline pumping station, without Saudi comment. Houthi media say a Saudi strike on a Saada detention site killed 55. Iran's UN envoy told the Security Council the blockade is an act of aggression; Esmail Baghaei called Scott Bessent's sanctions boasts \"white-collar\" crime, and Bessent mocked Tehran's fuel-saving \"national holidays\". Iran's universities stay closed indefinitely. Trump signed the stopgap after an 82-14 Senate vote. hormuz.now logs 6.0 tankers a day against 47.6, no LNG; Brent ended the week near $84.8. The probability holds at 4.",
  implications: [
    {
      title: "Planning starts in Tel Aviv; the trigger stays in Washington",
      body:
        "Under the multi-clock framework, the active-deadline clock on a renewed strike now runs inside the new Israeli government, but Washington still sets its pace. Channel 12's report, relayed by Iran International, that Eyal Zamir presented Iran plans to Avigdor Liberman and tied readiness to close coordination with the US is routine for a new defence minister, but it confirms the option is being kept warm rather than shelved. Eisenkot's first working meeting with Liberman at Shin Bet headquarters, and his choice of Ron Prosor, a veteran of the UN, London and Berlin posts, to replace Yechiel Leiter, point to a government rebuilding the US channel that Netanyahu ran personally. Mike Huckabee says the administration will work with it \"without so much as a hiccup\". David Makovsky, speaking to Iran International, judges that Eisenkot would favour a deal that ships Iran's highly enriched uranium abroad, would strike if material were being moved, and doubts another campaign would topple the regime: \"the initiative has to come from Trump\". That fits the security-establishment-restraint prior and Friday's reported January timing. Tehran's line is uniform: armed forces spokesman Abolfazl Shekarchi says it makes \"no difference\" who governs Israel. Netanyahu's rally, with 24 arrests on the Ayalon highway and Itamar Ben Gvir saying protest must include \"disturbing public order\", keeps the coalition clock turned inward, and the IDF's expected request to extend conscription to three years will test it. Seven-day strike risk stays below its January level.",
    },
    {
      title: "Two enforcement regimes at sea, and a Saudi second front",
      body:
        "The energy-infrastructure clock moved more than the negotiation-capacity clock. At sea the mines-as-enforcement prior holds and the claim-inflation prior applies: the IRGC Navy says a supertanker with more than two million barrels hit a mine after taking an \"unauthorised route\", and accuses \"American smugglers\" of telling tankers not to report incidents, but it gives no name or flag. UKMTO separately reports a projectile hit an outbound tanker northeast of Khasab, crew safe; whether the two reports describe one ship is unclear. Iran's UN envoy Gholamhossein Darzi tells the Security Council the blockade is aggression under General Assembly resolution 3314 and calls Bahrain \"complicit with the aggressor\": arguing to third parties, not negotiating. The second-chokepoint prior strengthened. The coalition intercepted two ballistic missiles fired at Riyadh, and the Houthis claim Jeddah port and a pumping station on the East-West pipeline, which carries Saudi crude to Yanbu around Hormuz. Riyadh has not commented; Reuters located the Saada site but could not verify the Houthi toll of 55. If the pipeline claim holds, the main Saudi bypass of Hormuz is now a Houthi target. The economic-coercion-substitutes prior holds on both sides: Bessent says the blockade has halted Iran's oil sales to China, Chinese customs show Iran's non-oil exports there down almost 70% in ten months, and Fars warns power-plant fuel reserves are falling. No mediator move was located. The probability holds at 4.",
    },
    {
      title: "Taiwan: crude stays cheap, LNG stays at zero",
      body:
        "No fresh Taiwan-specific development was located. hormuz.now's 12 December update shows 42 tanker crossings in seven days, 6.0 a day against 47.6 before the crisis and up from 39 on Friday, with the Antigua-flagged crude tanker TAUR outbound at 10:19 UTC. There were still no LNG or LPG crossings in seven days and only two LNG in 30. PortWatch tonnage stays at 2.1% of normal and Ras Laffan calls at 24%, on data ending 4-6 December, so the AIS-floor prior applies. Brent closed Friday near $84.77, down 6% on the day and about 7% on the week, which Trading Economics ties to hopes that political change in Israel and Washington eases the war, record Gulf crude shipments and surplus forecasts from the IEA, Goldman Sachs and JPMorgan. The oil-priced-as-surplus versus gas-shut prior stays at its widest. The Houthi claim on the East-West pipeline is the crude risk to watch for Asian buyers, because Red Sea exports from Yanbu are part of why Gulf supply has held up. For Taiwan the gap remains gas: Qatari force majeure runs to end-December and no LNG has crossed by AIS this week. Lower crude eases the import bill but does not replace cargoes. Markers: any Saudi statement on the pipeline, the next UKMTO weekly, a QatarEnergy update, the EU-GCC Joint Council in Brussels today, EU foreign ministers on Monday and Taiwan's supplementary budget.",
    },
  ],
  casualtyNotes: {
    us:
      "No change. No Pentagon casualty update was located in this cycle. The Port Shuaiba figures, the 11/12 split and the 18 Epic Fury dead stay held apart.",
    israel:
      "No addition. No Iran-front or Lebanon-front casualty was located in this cycle. Five police officers hurt at Saturday's Tel Aviv protest are not war casualties.",
    iran:
      "No new official war toll. The Health Ministry's 98 carbon monoxide deaths since late September, linked to heating during the gas shortage, are a separate series. HRANA's 4,555 named protest dead, Mousavi's nearly 7,200 and Darzi's 5,000-plus stay held apart.",
    other:
      "No addition. Saba's claim of 55 killed and 27 wounded in a Saudi strike on a Saada detention facility (toll unverified by Reuters), four killed and three injured in the Houthi attack on Aden's coastguard headquarters, and one killed in Sanaa are held apart with the Yemen theatre, as Sanaa strikes have been. UKMTO says the crew of the tanker hit off Khasab is safe.",
  },
};

export default data;
