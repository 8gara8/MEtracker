import type { BriefData } from '@/lib/brief-data';

const data: BriefData = {
  escalation: {
    direction: 'escalating',
    risk7d: 'critical',
    spillover: 'critical',
    rationale: {
      direction:
        "Escalating. Explosions are reported in at least ten Iranian cities in what Axios, citing US and Israeli officials, calls joint US-Israeli strikes, including a reported Israeli attempt to kill a senior leader in Mashhad. No government has confirmed them on the record.",
      risk7d:
        "Critical. Iran has pre-committed to an 'immediate and unlimited response', Israel has sounded nationwide sirens, and Iranian media report launches toward Israel; Israeli assessments expect a US campaign of several days.",
      spillover:
        "Critical. Tehran threatens a global economic crisis as Iran's navies claim six more tankers, the coalition intercepts Houthi fire at Riyadh, and Israeli strikes continue in south Lebanon as UNIFIL withdraws.",
    },
  },
  events: [
    {
      id: 1,
      direction: 'escalating',
      importance: 'high',
      source: "Iranian state media, Fars, Sepah News and Jamaran via Iran International liveblog; Reuters via Arab News; Al Jazeera",
      event: "Explosions across Iran",
      summary:
        "From about 22:30 GMT on 1 January, Iranian state media and local outlets reported blasts in Tehran, Mashhad, Isfahan, Tabriz, Khorramabad, Karaj, Qom, Ahvaz and other cities; Jamaran counted at least 21 in eastern and southern Tehran, and air defences activated over the capital. Reuters says the extent and targets were unclear.",
      impact:
        "Widest strikes since July, if confirmed.",
    },
    {
      id: 2,
      direction: 'escalating',
      importance: 'high',
      source: "Axios via Iran International and Times of Israel; senior US official via Jerusalem Post; Channel 12 and Israel Hayom via Times of Israel and Türkiye Today",
      event: "Axios: joint US-Israeli strikes",
      summary:
        "Axios, citing US and Israeli officials, reported joint strikes on multiple targets, and a senior US official told the Jerusalem Post the two launched joint strikes. Channel 12 says targets include leaders and nuclear facilities; Israel Hayom is reported as saying the aim was to kill senior leaders. The Pentagon, CENTCOM and the IDF had not commented.",
      impact:
        "Campaign resumes, unconfirmed on record.",
    },
    {
      id: 3,
      direction: 'escalating',
      importance: 'high',
      source: "Axios and Al Arabiya via Times of Israel and Ynet; Iranian state TV via Türkiye Today; residents via Iran International",
      event: "Mashhad: reported assassination attempt",
      summary:
        "Axios, citing two sources, said the Mashhad strike was an Israeli attempt to assassinate a senior Iranian leader; Al Arabiya described a strike on a \"high-ranking official\". Iranian state TV said two civilian buildings were hit. Residents described shattered windows and black smoke. The target and outcome were not known.",
      impact:
        "Leadership targeting returns.",
    },
    {
      id: 4,
      direction: 'escalating',
      importance: 'high',
      source: "IDF Home Front Command via Times of Israel liveblog; Israeli officials via Ynet",
      event: "Sirens across Israel",
      summary:
        "Minutes after the strikes were reported, sirens sounded nationwide and the Home Front Command sent phone alerts; the IDF called it \"a proactive alert aimed at preparing the public for the possibility of missile fire\". An Israeli official told Ynet: \"We are on maximum alert,\" a level reached \"11 times before\".",
      impact:
        "Israel braces for reply.",
    },
    {
      id: 5,
      direction: 'escalating',
      importance: 'high',
      source: "Mohammad Akraminia and Abbas Araghchi via Tasnim; Mohsen Rezaei via Ynet; Iranian media via Türkiye Today",
      event: "Iran vows 'unlimited response'",
      summary:
        "Army spokesman Mohammad Akraminia said Iran will not accept a \"limited war\" and will decide \"the temporal and geographical scope of the war\"; Araghchi promised an \"immediate and decisive response\"; Mohsen Rezaei threatened an \"unprecedented global economic crisis\". Iranian media report missile launches toward Israel; no impact or Israeli confirmation was located.",
      impact:
        "Retaliation pre-committed.",
    },
    {
      id: 6,
      direction: 'escalating',
      importance: 'medium',
      source: "Iran's Red Crescent via Iran International liveblog",
      event: "Red Crescent on full alert",
      summary:
        "Iran's Red Crescent Society said in a statement carried by state media that it had placed \"all its emergency response and rescue teams on full alert\" after airstrikes in several parts of the country. No casualty figure from any Iranian ministry, the Red Crescent or HRANA was located when research closed.",
      impact:
        "Toll unknown.",
    },
    {
      id: 7,
      direction: 'de-escalating',
      importance: 'high',
      source: "Esmaeil Baqaei via Anadolu; Tasnim; IRIB via Gulf News live page",
      event: "Six-nation meeting set for Sunday",
      summary:
        "Baqaei said Iran will host the foreign ministers of Turkey, Pakistan, Egypt, Saudi Arabia and Qatar; IRIB and Tasnim put it on 3 January, a follow-up to a Doha Forum meeting. Tasnim says \"no initiative concerning negotiations between Iran and the US\" will be tabled. Egypt's Badr Abdelatty was due in Tehran on Saturday.",
      impact:
        "Mediation now under fire.",
    },
    {
      id: 8,
      direction: 'mixed',
      importance: 'medium',
      source: "US official via Times of Israel; Trump via Gulf News; UK Foreign Office via Iran International and Gulf News",
      event: "Denial, 'nothing imminent', embassy pull-out",
      summary:
        "A US official called reports of strikes on southern Iran \"Fake news. No US strikes\" early on 1 January; the IRGC Navy called blasts off Qeshm controlled explosions. Trump then said \"nothing imminent\" but Iran is \"misbehaving\". Hours before the strikes, the UK withdrew its staff from Tehran.",
      impact:
        "Signals misled; warnings were there.",
    },
    {
      id: 9,
      direction: 'escalating',
      importance: 'medium',
      source: "Gadi Eisenkot via Anadolu and Times of Israel liveblog; Channel 12 via Times of Israel",
      event: "Eisenkot: war 'has not yet ended'",
      summary:
        "Prime Minister Gadi Eisenkot said the war \"has not yet ended because its objectives have not yet been achieved on the various battlefronts\", and in a pre-Shabbat message promised Iran decisions with \"careful deliberation\". Channel 12 said Israel would join a US attack described as \"a smart and limited operation\", not regime change.",
      impact:
        "Israel frames limited aims.",
    },
    {
      id: 10,
      direction: 'escalating',
      importance: 'medium',
      source: "IRGC Navy and Iranian navy via Tasnim; UKMTO via Gulf News",
      event: "Six more tankers claimed",
      summary:
        "Iran's two navies said six tankers caught fire in separate incidents after unauthorised oil transfers or entering restricted waters; none was named. UKMTO reported an unidentified projectile landing near a tanker about 10 nautical miles north of Sohar, Oman, with the crew safe and no damage.",
      impact:
        "Claims outrun named ships.",
    },
    {
      id: 11,
      direction: 'escalating',
      importance: 'high',
      source: "UKMTO, NCAGS and JMIC via Gulf News; JMIC and Marisks via Gulf News; hormuz.now; Trading Economics",
      event: "Hormuz 75% down; Brent at $90.33",
      summary:
        "UKMTO counts 217 transits in seven days, about 75% below pre-conflict levels, and 14 incidents with no sinking; JMIC and Marisks count 44 vessels hit in December. hormuz.now logs 2.7 tankers a day against 47.6 and no LNG carrier in 30 days. Brent's last print, before the strikes, was $90.33.",
      impact:
        "Markets yet to price strikes.",
    },
    {
      id: 12,
      direction: 'escalating',
      importance: 'medium',
      source: "CENTCOM via Anadolu and Gulf News",
      event: "CENTCOM tallies the blockade",
      summary:
        "CENTCOM said US forces redirected 323 commercial vessels and disabled 17 under the blockade in 2026, with more than 20 warships in the Arabian Sea including USS Theodore Roosevelt: \"The US military's ironclad enforcement continues.\" It also said it seized nearly $475 million in Iran-linked cryptocurrency.",
      impact:
        "Siege formalised.",
    },
    {
      id: 13,
      direction: 'mixed',
      importance: 'medium',
      source: "Anwar Gargash and Saudi-led coalition via Gulf News live page",
      event: "Gargash urges diplomacy; Houthi fire",
      summary:
        "UAE presidential adviser Anwar Gargash said \"Diplomacy remains the best way to address differences with Iran\" and that attacks on ships and civilian facilities will not resolve the crisis. The Saudi-led coalition said it destroyed another explosives-laden Houthi boat in the southern Red Sea after intercepting fire aimed at Riyadh.",
      impact:
        "Gulf pleads, second front active.",
    },
    {
      id: 14,
      direction: 'escalating',
      importance: 'medium',
      source: "Lebanon's NNA via Anadolu; Lebanese army via Times of Israel and Gulf News",
      event: "Strikes in south Lebanon; soldiers hurt",
      summary:
        "Israeli warplanes, drones and artillery hit al-Mansouri near Tyre, the Nabatieh area and Khiam on New Year's Day, with no casualties reported. The Lebanese army said 24 soldiers and security personnel were wounded, two seriously, when a grenade was thrown during Hezbollah supporters' road-blocking protests in Beirut.",
      impact:
        "Buffer gone, state strained.",
    },
    {
      id: 15,
      direction: 'mixed',
      importance: 'low',
      source: "Hengaw; Iran International; Ahmad Vahidi via Gulf News",
      event: "Arrests before the anniversary",
      summary:
        "Hengaw logged arrests of Kurds, Lors and others on 1 January but no execution. Iran International reports IRGC security drills in Tehran and internet disruptions before the January massacre anniversary. IRGC chief Ahmad Vahidi said enemies now seek economic collapse after failing militarily.",
      impact:
        "Home front tightened.",
    },
  ],
  casualties: {
    us: {
      cumulative: "KIA: 23 · WIA: 865 (Pentagon DCAS: Epic Fury 15 / 417 + overseas operations 8 / 448; Washington Post-cited 25 / 888, a CBS 11/12 split and Hegseth's 18 are held apart)",
      delta: "+0 KIA, +0 WIA",
      status:
        "No change carried. No US casualty from the overnight strikes or any Iranian reply was located. Ninetieth cycle with no disclosure statement located.",
    },
    israel: {
      cumulative: "KIA: 58 (Iran-front 47 + Lebanon-front 11) · WIA: 8,679+",
      delta: "+0",
      status:
        "No addition. Sirens sounded nationwide as a precaution; no impact or casualty was located.",
    },
    iran: {
      cumulative: "MOH official ~3,559 · HRANA 3,636+ · Iran Foundation ~3,468 · WIA 27,400+",
      delta: "+0 official",
      status:
        "No figure yet for the overnight strikes; the Red Crescent is on full alert and state TV reports two civilian buildings hit in Mashhad.",
    },
    other: {
      cumulative: "KIA: 3,727+ · WIA: 11,270+ (Yemen, Iraq, Gulf states, maritime)",
      delta: "+0 KIA, +0 WIA",
      status:
        "No addition. No casualties in the Sohar projectile incident. Al Faya's three missing crew and Lebanon's 4,397 dead stay held apart.",
    },
  },
  exec:
    "On the war's 309th day, explosions were reported across Iran from about 22:30 GMT on Friday, 06:30 Saturday Taipei time, in what Axios, citing US and Israeli officials, called joint US-Israeli strikes on multiple targets. Iranian state media and local outlets reported blasts in Tehran, Mashhad, Isfahan, Tabriz, Karaj, Qom and other cities, and air defences activated over the capital. Axios, citing two sources, said the Mashhad strike was an Israeli attempt to assassinate a senior Iranian leader; Israel's Channel 12 says targets included leaders and nuclear sites. Neither the Pentagon nor the IDF had commented, and Reuters says the extent and targets were unclear. Iran's Red Crescent put all rescue teams on full alert; no casualty figure was located. Israel's Home Front Command sounded nationwide sirens as a \"proactive alert\" for possible missile fire, and Iranian media report launches toward Israel, unconfirmed. The strikes came less than a day after Trump said \"nothing imminent\" was planned, and after a US official had denied strikes on southern Iran the night before. They also landed about a day before Tehran was due to host the foreign ministers of Turkey, Saudi Arabia, Qatar, Egypt and Pakistan on Sunday; Tasnim says no US-Iran initiative was on that agenda. Earlier, army spokesman Mohammad Akraminia said Iran would not accept a \"limited war\". At sea, Iran's navies claimed six more tankers set ablaze; UKMTO counts 217 transits in seven days, about 75% below normal, while hormuz.now logs 2.7 tankers a day against 47.6. CENTCOM says it redirected 323 vessels in 2026. Brent last settled near $90.3 before the strikes. The probability falls to 1.",
  implications: [
    {
      title: "⭐ The strikes resume, a day before the meeting meant to stop them",
      body:
        "Under the multi-clock framework, the active-deadline clock has run out; the decision pending since the Mar-a-Lago meetings appears to have been taken. The evidence is strong on the fact of strikes and weak on their scale. Iranian state media, IRGC-linked outlets and residents reported blasts in at least ten cities. Axios and a senior US official quoted by the Jerusalem Post call them joint US-Israeli strikes, Channel 12 says targets include leaders and nuclear facilities, and Israel Hayom is reported as saying the aim was to kill senior leaders. Against that, the Pentagon, CENTCOM and the IDF had not spoken, Iran had named no target or casualty, and Reuters called the scope unclear, while noting that confirmed strikes would be the widest since at least July. The US denial of the night before, \"Fake news. No US strikes\", covered explosions near Bandar Abbas and Qeshm that the IRGC Navy called controlled blasts; it does not speak to Saturday's wave. The negotiation-capacity clock took the heavier blow. The strikes landed about a day before Iran was to host Turkey, Saudi Arabia, Qatar, Egypt and Pakistan, a format launched at the Doha Forum; Egypt's Badr Abdelatty was due in Tehran on Saturday. Tasnim had already said no US-Iran initiative would be tabled, and a diplomat cited by the Times of Israel said Washington was pressing mediators not to go. The mediator-as-co-belligerent prior faces its sharpest test: whether the five still travel. On the political clock, the strikes came two days before a Democratic Congress convenes. The 30-day deal probability falls to 1.",
    },
    {
      title: "\"Unlimited response\" meets a record sea war",
      body:
        "The interceptor and energy-infrastructure clocks now dominate. Tehran pre-committed loudly. Army spokesman Mohammad Akraminia said Iran would reject a \"limited war\" and decide \"the temporal and geographical scope\", Araghchi promised an \"immediate and decisive response\", and Mohsen Rezaei threatened an \"unprecedented global economic crisis\". The IDF judged retaliation likely enough to sound nationwide sirens. Iranian media report missile launches toward Israel, but no interception, impact or Israeli confirmation was located, so the claim is held apart. The proportional-reply prior suggests Iran's answer may run through shipping, Gulf infrastructure and proxies as much as through salvos, and Israeli assessments cited by Ynet expect a US campaign of several days, consistent with the short-war-decision prior. The sea war was already at record pace. Iran's navies claimed six more tankers set ablaze on Friday, none named, while UKMTO logged 14 incidents in seven days and no sinking. Gulf News, citing JMIC and Marisks, counts 44 vessels hit in December. CENTCOM says it redirected 323 ships and disabled 17 under the blockade. The AIS-floor prior shows in the gap between UKMTO's 217 corroborated transits and hormuz.now's 50 AIS-visible commercial ships. UAE adviser Anwar Gargash said diplomacy \"remains the best way\", as the coalition intercepted more Houthi fire at Riyadh. In Lebanon, Israeli strikes hit the Tyre and Nabatieh areas as UNIFIL withdraws; the Lebanon gap prior holds.",
    },
    {
      title: "Taiwan: a price test when markets reopen",
      body:
        "The fresh Taiwan-relevant development is that oil has not yet priced the strikes. Trading Economics' last Brent print, $90.33, reflected only the 31 December strike fears, and Rezaei's threat makes Gulf energy infrastructure an obvious reply target. For Taiwan, gas remains the larger exposure: hormuz.now still shows no LNG carrier in 30 days and Ras Laffan at 12% of normal calls, so an LNG price jump would compound a month-long outage rather than start one. The interceptor-asymmetry prior sharpens: a multi-day campaign against an Iran that kept most of its missiles, plus the defence of Israel and the Gulf, draws on the precision munitions and interceptors that underpin Taiwan contingency planning. The China resupply prior has no new evidence, and no Chinese statement dated this week was located. Markers: Brent and Asian LNG spot at the reopening; any strike on Ras Laffan, Fujairah or Gulf desalination; Hormuz transits; and Taiwan's supplementary budget.",
    },
  ],
  casualtyNotes: {
    us:
      "No change carried. No US casualty from the overnight strikes, or from any Iranian reply, was located. The Washington Post's figures of 25 dead and 888 wounded remain held apart from the 23 and 865 carried from DCAS. No disclosure statement was located, the ninetieth cycle.",
    israel:
      "No addition. The Home Front Command's nationwide sirens were a precautionary alert; no impact or casualty was located. IDF data counting 113 soldier deaths in 2026 from all causes, including 50 in operational activity across all fronts, is not comparable with the war tally and is held apart.",
    iran:
      "No figure located for the overnight strikes. Iran's Red Crescent put all rescue teams on full alert, and Iranian state TV said two civilian buildings were hit in Mashhad. No HRANA update was located; HRA's annual figure of at least 3,620 war dead still awaits reconciliation with the 3,636+ carried.",
    other:
      "No addition. UKMTO reports the crew safe after a projectile landed near a tanker off Sohar. The Al Faya's three missing crew remain held apart on a single source. The 24 Lebanese soldiers and security personnel wounded by protesters are not war casualties. Lebanon's Health Ministry toll of 4,397 dead and 12,450 wounded is held apart and unchanged this cycle.",
  },
};

export default data;
