import type { BriefData } from '@/lib/brief-data';

const data: BriefData = {
  escalation: {
    direction: 'escalating',
    risk7d: 'critical',
    spillover: 'critical',
    rationale: {
      direction:
        "Escalating. A strike that US officials attribute to the US kills a Kataib Hezbollah commander and three Iranians in Iraq, Kuwait's air defences engage missiles and drones, and the IRGC repeats its blockade-break and base-strike threats, with no channel for talks located.",
      risk7d:
        "Critical. Eisenkot meets Trump on 22 December with Iran the main item while Netanyahu's strike-order dispute plays out; Iran has promised a multi-pronged move on the blockade and now has its own dead in Iraq to answer for.",
      spillover:
        "Critical. Iraq becomes a direct US-Iran arena, Kuwait comes under fire again, Houthi drones head for Riyadh, and Lebanon faces UNIFIL's 31 December exit with Israel's defence minister ruling out an extension.",
    },
  },
  events: [
    {
      id: 1,
      direction: 'escalating',
      importance: 'high',
      source: "Iraqi government and Kataib Hezbollah via Iran International liveblog; Gulf News live; Times of Israel",
      event: "Strike in Dhi Qar kills Kataib Hezbollah commander and three Iranians",
      summary:
        "A strike on a vehicle in Iraq's Dhi Qar province killed four people, whom Kataib Hezbollah named; Iran's consul in Basra confirmed three Iranians among them and IRGC-linked Sabereen News called Yousef Porseh an IRGC intelligence officer. Axios and Al-Monitor, citing US officials, say the US carried it out. No US statement was located.",
      impact:
        "US-Iran contact moves onto Iraqi soil.",
    },
    {
      id: 2,
      direction: 'escalating',
      importance: 'medium',
      source: "Ali al-Zaidi via Al Jazeera liveblog and Times of Israel; Iran International liveblog; Esmaeil Baqaei via Gulf News live",
      event: "Baghdad condemns strike; Tehran demands explanation",
      summary:
        "Iraq's government called the strike a \"flagrant violation of international laws and norms\" and Prime Minister Ali al-Zaidi ordered an immediate investigation; his office called it a \"criminal attack\". Iran demanded an official explanation from Iraq over the deaths of its nationals. Spokesman Esmaeil Baqaei had earlier accused the US of meddling in regional governments.",
      impact:
        "Baghdad squeezed between its partners.",
    },
    {
      id: 3,
      direction: 'escalating',
      importance: 'medium',
      source: "Kuwaiti military via Iran International liveblog; Khaleej Times",
      event: "Kuwait's air defences engage missiles and drones",
      summary:
        "Kuwait's military said its air defences were responding to hostile missile and drone attacks late on 21 December, attributing explosions heard to interceptions. No damage, casualties or claim of responsibility were located. Kuwait condemned a \"dangerous escalation\" after an Iranian drone attack on 14 December that IRNA said targeted Ali Al Salem air base.",
      impact:
        "Host-state front reopens.",
    },
    {
      id: 4,
      direction: 'escalating',
      importance: 'medium',
      source: "Hossein Mohebbi, IRIB and Esmaeil Baqaei via Tasnim",
      event: "IRGC: any base used against Iran will be struck; Mirage footage aired",
      summary:
        "IRGC spokesman Hossein Mohebbi said that if action is taken against Iran from any base, \"we will strike that base\", answering retired Emirati general Khalid al-Mazrouei, who said UAE jets flew 20-25 nightly sorties against Iran. IRIB aired footage it says shows an Emirati Mirage downed south of Qeshm. Baqaei says the UAE must answer. No UAE response was located.",
      impact:
        "UAE cast as co-belligerent.",
    },
    {
      id: 5,
      direction: 'escalating',
      importance: 'high',
      source: "Hossein Mohebbi and Iranian army via Gulf News live; Al Jazeera",
      event: "Blockade-break threat repeated; 500-missile claim",
      summary:
        "Mohebbi repeated that the IRGC will challenge the US blockade through a \"multi-pronged operation\", warned of a \"crushing response\" to any attack and claimed 500 missiles fired in the past week. Iran's army says it downed a US MQM-170 drone west of Hormuz. CENTCOM says it keeps an \"ironclad blockade\"; no attack on a US ship was located.",
      impact:
        "Threat repeated; no action located.",
    },
    {
      id: 6,
      direction: 'escalating',
      importance: 'medium',
      source: "IRGC Navy and Iranian army via Iran International liveblog and TASS; analysts via Gulf News; UKMTO via Al Jazeera",
      event: "Iran claims three more tankers hit mines",
      summary:
        "The IRGC Navy says two tankers struck mines in the eastern and western strait, and the army says another hit a mine in the east; no vessel was named. CENTCOM has said no ships struck mines in recognised lanes, AFP's review of about 200 attacks found no mine strike, and analysts note damage above the waterline.",
      impact:
        "Claim-inflation persists.",
    },
    {
      id: 7,
      direction: 'escalating',
      importance: 'medium',
      source: "Turki al-Maliki via Iran International liveblog; Saudi Energy Ministry and Houthi media via Gulf News live",
      event: "Houthi drones head for Riyadh; missile aimed at the east",
      summary:
        "Coalition spokesman Turki al-Maliki said Saudi air defences destroyed two Houthi drones launched toward the Riyadh region and earlier intercepted a ballistic missile aimed at eastern Saudi Arabia. The Energy Ministry had reported a Filipino worker killed at Jazan port, already counted; Houthi media report nine killed by Saudi airstrikes in 24 hours.",
      impact:
        "Houthi reach extends to the capital.",
    },
    {
      id: 8,
      direction: 'mixed',
      importance: 'high',
      source: "Channel 12 via Iran International; Avigdor Liberman and Yashar via Times of Israel",
      event: "Strike-order dispute: White House knew of no plan",
      summary:
        "Channel 12 reports Netanyahu told chief of staff Eyal Zamir on 9 December to prepare a major strike within days, with or without the US, and did not tell Eisenkot. Liberman calls it a \"manifestly illegal order\"; Yashar calls Netanyahu's account lies. A White House official said Washington knew of no concrete plan; CENTCOM got no December orders.",
      impact:
        "Washington distances itself from Netanyahu.",
    },
    {
      id: 9,
      direction: 'mixed',
      importance: 'high',
      source: "Gadi Eisenkot via Gulf News; Prime Minister's Office via Times of Israel",
      event: "Eisenkot meets Trump with Iran 'the main issue'",
      summary:
        "Eisenkot meets Trump at Mar-a-Lago on 22 December, calling Iran \"the main issue on the agenda\" and the visit \"very short and focused\". The PMO says talks cover Iran's nuclear programme and options, and that the regime \"can't be toppled from the air\". He will seek a 5-10 year US aid extension; Gaza, Saudi normalisation and Lebanon are also listed.",
      impact:
        "Options reviewed; no decision expected.",
    },
    {
      id: 10,
      direction: 'mixed',
      importance: 'medium',
      source: "Donald Trump via Gulf News live; Liran Avisar Ben Horin via Times of Israel",
      event: "Trump: Iran 'losing badly'; defence bill blame",
      summary:
        "On Truth Social Trump said Iran is \"losing badly and desperate to surrender, or make a deal\", and blamed Democrats for blocking the defence authorisation bill, saying it \"will cost us time and lives\". No mediator movement or US reply to Iran's two-day plan was located. Israel's finance minister reports a multibillion-shekel defence budget hole.",
      impact:
        "Claim of advantage, no channel.",
    },
    {
      id: 11,
      direction: 'escalating',
      importance: 'medium',
      source: "Iran International; Sabereen News via Iran International; Mai Sato via Iran International liveblog",
      event: "Iran shuts down again; blast victim named; death sentence upheld",
      summary:
        "Iran closed government offices on 22 December, its third energy shutdown this month. Sabereen named Reza Shahrabi Farahani, head of a firm making the dual-use chemical thionyl chloride, among two killed in the Safadasht car blast; others named elsewhere deny being victims. The Supreme Court upheld artist Homayoun Shabankar's death sentence despite a UN rapporteur's appeal.",
      impact:
        "Home-front strain and targeted killings.",
    },
    {
      id: 12,
      direction: 'mixed',
      importance: 'medium',
      source: "Emmanuel Macron, Joseph Aoun and the Lebanese Red Cross via Al Jazeera; Avigdor Liberman and the IDF via Times of Israel",
      event: "Macron visits UNIFIL; Liberman rules out extension",
      summary:
        "Macron is visiting French UNIFIL troops and meeting Joseph Aoun, Nawaf Salam and Nabih Berri before the mandate ends on 31 December. Liberman accuses UNIFIL of collaborating with Hezbollah and rules out an extension. The Lebanese Red Cross says Sunday's rally shooting killed one and injured 23. The IDF says it killed two Hezbollah operatives in the south.",
      impact:
        "Post-UNIFIL vacuum looms.",
    },
    {
      id: 13,
      direction: 'mixed',
      importance: 'medium',
      source: "hormuz.now; Trading Economics; Marco Rubio via Gulf News live",
      event: "AIS shows 3.0 tankers a day; Brent near $90.7",
      summary:
        "hormuz.now logged 21 tanker crossings in seven days to 21 December, 3.0 a day against 47.6, among 62 commercial ships, with one LPG and no LNG carrier; Ras Laffan calls are 17% of normal. Rubio says traffic is \"80%\" restored. Trading Economics shows Brent near $90.7, up about 6% last week and almost 50% this year.",
      impact:
        "Flows flat at the floor.",
    },
  ],
  casualties: {
    us: {
      cumulative: "KIA: 23 · WIA: 865 (Pentagon DCAS: Epic Fury 15 / 417 + overseas operations 8 / 448; a CBS-reported 11 enemy fire + 12 nonhostile split and the 18 Epic Fury dead cited by Hegseth and a Trump-posted chart are held apart)",
      delta: "+0 KIA, +0 WIA",
      status:
        "No change. No US casualties were reported; no Pentagon casualty update was located, the seventy-ninth cycle with no disclosure statement. Port Shuaiba's reported 6 killed and 43 wounded stay held apart.",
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
        "No new official war toll located and no HRANA update. Three Iranians killed in Iraq's Dhi Qar strike are counted in the Iraq theatre under Other; the two Safadasht blast dead stay held apart.",
    },
    other: {
      cumulative: "KIA: 3,724+ · WIA: 11,242+ (Yemen, Iraq, Gulf states, maritime)",
      delta: "+4 KIA, +1 WIA",
      status:
        "Four killed, including a Kataib Hezbollah commander and three Iranians, and a driver hospitalised in the Dhi Qar vehicle strike (Iraqi government; security sources via Gulf News). Houthi-reported tolls stay held apart.",
    },
  },
  exec:
    "The war's shadow campaign moved onto land in Iraq as Iran's threats against the US blockade kept building without a first shot at a US warship. A vehicle strike in Iraq's Dhi Qar province killed four people, including a Kataib Hezbollah commander and three Iranian nationals; Kataib Hezbollah named the dead, IRGC-linked Sabereen News called one an IRGC intelligence officer, and Axios, citing a US official, said the US carried it out. Iraqi Prime Minister Ali al-Zaidi called it a \"flagrant violation\" and ordered an investigation, and Tehran demanded an explanation from Baghdad. The same night Kuwait's military said its air defences were engaging hostile missiles and drones, and the Saudi-led coalition said it destroyed two Houthi drones heading for Riyadh and a ballistic missile aimed at the east. IRGC spokesman Hossein Mohebbi repeated that a \"multi-pronged\" blockade-break is coming, claimed 500 missiles fired in a week, and warned that any base used against Iran will be struck; Iran aired footage of what it says was an Emirati Mirage shot down during the spring fighting. At sea, the IRGC Navy and army claimed three more tankers hit mines, a claim AFP's review of about 200 attacks does not support; hormuz.now logs 3.0 tankers a day against 47.6, and no LNG. In Israel, the strike-order dispute deepened: Avigdor Liberman called Netanyahu's 9 December order \"manifestly illegal\", and a White House official said Washington knew of no concrete plan. Eisenkot meets Trump at Mar-a-Lago on Tuesday afternoon, Florida time, with Iran \"the main issue\". Trump says Iran is \"losing badly\". Brent is near $90.7. The probability holds at 3.",
  implications: [
    {
      title: "The shadow war moves onto Iraqi soil while the blockade-break stays verbal",
      body:
        "Under the multi-clock framework, the active-deadline clock produced its newest kinetic act on land, not at sea, and by the US account it was American. Axios and Al-Monitor, citing US officials, say the US struck the vehicle in Dhi Qar that killed a Kataib Hezbollah commander and three Iranians, one named by Sabereen News as an IRGC intelligence officer. Under the claim-plus-counter rule, the attribution rests on unnamed officials; no CENTCOM or Pentagon statement was located, and Iraq's government condemned a \"flagrant violation\" without naming a culprit. The proxy-erosion and land-route-squeeze priors gain a new instrument, targeted killing alongside siege, and Iran now has its own dead in Iraq to answer for. That raises the odds that the promised blockade-break, still verbal after a week, takes a deniable form. Mohebbi's line, \"should any action be taken against Iran from any base, we will strike that base\", and the same night's Kuwaiti air-defence alert fit the deniable-host-strikes and retaliation-map-widening priors, though no damage or claim was located. The Emirati Mirage footage is messaging: it answers a retired UAE general's boast and builds Iran's case against Abu Dhabi as a co-belligerent. At sea the claim-inflation prior holds: three more claimed mine strikes, no named ship, and analysts cited by Gulf News noting damage above the waterline. Mohebbi's 500 missiles in a week is unverified; if even partly true, it would sharpen the interceptor-asymmetry prior. Seven-day risk stays critical.",
    },
    {
      title: "Mar-a-Lago opens on a disputed strike order",
      body:
        "The political-will clock runs through Tuesday's meeting, set for about 75 minutes including a one-on-one, according to the Prime Minister's Office via Times of Israel. The pre-meeting record weakens Netanyahu's campaign for a strike. Channel 12, reported by Iran International and Times of Israel, quotes a White House official saying Washington knew of no concrete Israeli plan and warning that a unilateral attack would destroy Netanyahu's relationship with Trump; a US military official says CENTCOM received no December orders. Liberman calls Netanyahu's 9 December order \"manifestly illegal\", and Eisenkot's Yashar party calls his account lies. The security-establishment-restraint prior holds, and Israel's independence from the US framework now works as a brake: the PMO says the regime \"can't be toppled from the air\", and Eisenkot's list runs to uranium, a 5-10 year aid extension and Saudi normalisation, with a White House official saying Trump will ask what Israel would give in return. Trump's post that Iran is \"losing badly and desperate to surrender, or make a deal\" is a claim, not evidence of a channel; on the negotiation-capacity clock no mediator move or reply to Iran's two-day plan was located. Domestic clocks are tight in all three capitals: Trump blames Democrats for the stalled defence bill, Israel's finance minister reports a defence budget hole of \"many billions of shekels\", and Iran shut its offices again. The likeliest outcome is deferral with strike options kept open into January. The probability holds at 3.",
    },
    {
      title: "Taiwan: the gas count stays at zero as the war map widens",
      body:
        "No fresh Taiwan-specific development was located; prior assessments are unchanged. hormuz.now's update at 23:12 UTC on 21 December logs 21 tanker crossings in seven days, 3.0 a day against 47.6 before the crisis, among 62 commercial transits, with one LPG and no LNG carrier in seven days and one LNG in 30; Ras Laffan calls stand at 17% of normal and tanker tonnage at 0.4%. Rubio's \"80%\" and the AIS floor still diverge, but for Taiwan the gas figure decides, and it sits near zero nine days before QatarEnergy's force majeure is due to lapse at the end of December. Trading Economics puts Brent near $90.7 on 21 December, up about 6% the previous week and almost 50% this year, as attacks spread from Hormuz to Iraqi waters and Jazan; the oil-priced-as-surplus prior keeps weakening, although the same page notes analysts expecting a 2027 surplus. Two new risks touch Asian buyers. The Dhi Qar strike invites militia retaliation near Basra, where drones have already hit tankers this month, and a Kuwaiti air-defence alert puts another Gulf exporter in the line of fire. Under the multi-clock framework the energy-infrastructure clock is now driven by several fronts at once, not one strait. Markers: Mar-a-Lago's Iran language, any Iranian move against a US ship, a QatarEnergy statement before 31 December, the first LNG crossing on AIS and Taiwan's supplementary budget.",
    },
  ],
  casualtyNotes: {
    us:
      "No change. No US casualties were reported in this cycle and no Pentagon casualty update was located. The Port Shuaiba figures, the 11/12 split and the 18 Epic Fury dead stay held apart. Iran's claims of a downed MQM-170 and more than 90 US drones downed or captured since February are unverified.",
    israel:
      "No addition. No Iran-front or Lebanon-front casualty was located. An IDF soldier seriously injured in a West Bank vehicle incident is outside the war series.",
    iran:
      "No new official war toll and no HRANA update located. Three Iranian nationals killed in the Dhi Qar strike in Iraq, one named by Sabereen as an IRGC intelligence officer, are counted under Other with the Iraq theatre. The two Safadasht blast dead stay held apart; Sabereen names one as chemist Reza Shahrabi Farahani. HRANA's 4,555 named protest dead and the UN's at least 770 executions in 2026 stay held apart.",
    other:
      "Four killed and one hospitalised in the Dhi Qar vehicle strike in Iraq, attributed to the US by unnamed US officials. Accounts of the Iranian dead vary between two and three. Houthi claims of nine killed in Saudi airstrikes are unverified. Lebanese deaths (the Beirut rally shooting, two Hezbollah operatives the IDF says it killed) are held apart.",
  },
};

export default data;
