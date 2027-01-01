import type { EscalationGaugeProps } from '@/components/EscalationGauge';
import type { EventRow } from '@/components/EventsTable';
import type { CasualtiesTableProps } from '@/components/CasualtiesTable';

import day001 from '@/content/briefs/2026-02-28-day-001.data';
import day055 from '@/content/briefs/2026-04-23-day-055.data';
import day056 from '@/content/briefs/2026-04-24-day-056.data';
import day057 from '@/content/briefs/2026-04-25-day-057.data';
import day058 from '@/content/briefs/2026-04-26-day-058.data';
import day059 from '@/content/briefs/2026-04-27-day-059.data';
import day060 from '@/content/briefs/2026-04-28-day-060.data';
import day061 from '@/content/briefs/2026-04-29-day-061.data';
import day062 from '@/content/briefs/2026-04-30-day-062.data';
import day063 from '@/content/briefs/2026-05-01-day-063.data';
import day064 from '@/content/briefs/2026-05-02-day-064.data';
import day065 from '@/content/briefs/2026-05-03-day-065.data';
import day066 from '@/content/briefs/2026-05-04-day-066.data';
import day067 from '@/content/briefs/2026-05-05-day-067.data';
import day068 from '@/content/briefs/2026-05-06-day-068.data';
import day069 from '@/content/briefs/2026-05-07-day-069.data';
import day070 from '@/content/briefs/2026-05-08-day-070.data';
import day071 from '@/content/briefs/2026-05-09-day-071.data';
import day072 from '@/content/briefs/2026-05-10-day-072.data';
import day073 from '@/content/briefs/2026-05-11-day-073.data';
import day074 from '@/content/briefs/2026-05-12-day-074.data';
import day075 from '@/content/briefs/2026-05-13-day-075.data';
import day076 from '@/content/briefs/2026-05-14-day-076.data';
import day077 from '@/content/briefs/2026-05-15-day-077.data';
import day078 from '@/content/briefs/2026-05-16-day-078.data';
import day079 from '@/content/briefs/2026-05-17-day-079.data';
import day080 from '@/content/briefs/2026-05-18-day-080.data';
import day081 from '@/content/briefs/2026-05-19-day-081.data';
import day082 from '@/content/briefs/2026-05-20-day-082.data';
import day083 from '@/content/briefs/2026-05-21-day-083.data';
import day084 from '@/content/briefs/2026-05-22-day-084.data';
import day085 from '@/content/briefs/2026-05-23-day-085.data';
import day086 from '@/content/briefs/2026-05-24-day-086.data';
import day087 from '@/content/briefs/2026-05-25-day-087.data';
import day088 from '@/content/briefs/2026-05-26-day-088.data';
import day089 from '@/content/briefs/2026-05-27-day-089.data';
import day090 from '@/content/briefs/2026-05-28-day-090.data';
import day091 from '@/content/briefs/2026-05-29-day-091.data';
import day092 from '@/content/briefs/2026-05-30-day-092.data';
import day093 from '@/content/briefs/2026-05-31-day-093.data';
import day094 from '@/content/briefs/2026-06-01-day-094.data';
import day095 from '@/content/briefs/2026-06-02-day-095.data';
import day096 from '@/content/briefs/2026-06-03-day-096.data';
import day097 from '@/content/briefs/2026-06-04-day-097.data';
import day098 from '@/content/briefs/2026-06-05-day-098.data';
import day099 from '@/content/briefs/2026-06-06-day-099.data';
import day100 from '@/content/briefs/2026-06-07-day-100.data';
import day101 from '@/content/briefs/2026-06-08-day-101.data';
import day102 from '@/content/briefs/2026-06-09-day-102.data';
import day103 from '@/content/briefs/2026-06-10-day-103.data';
import day104 from '@/content/briefs/2026-06-11-day-104.data';
import day105 from '@/content/briefs/2026-06-12-day-105.data';
import day106 from '@/content/briefs/2026-06-13-day-106.data';
import day107 from '@/content/briefs/2026-06-14-day-107.data';
import day108 from '@/content/briefs/2026-06-15-day-108.data';
import day109 from '@/content/briefs/2026-06-16-day-109.data';
import day110 from '@/content/briefs/2026-06-17-day-110.data';
import day111 from '@/content/briefs/2026-06-18-day-111.data';
import day112 from '@/content/briefs/2026-06-19-day-112.data';
import day113 from '@/content/briefs/2026-06-20-day-113.data';
import day114 from '@/content/briefs/2026-06-21-day-114.data';
import day115 from '@/content/briefs/2026-06-22-day-115.data';
import day116 from '@/content/briefs/2026-06-23-day-116.data';
import day117 from '@/content/briefs/2026-06-24-day-117.data';
import day118 from '@/content/briefs/2026-06-25-day-118.data';
import day119 from '@/content/briefs/2026-06-26-day-119.data';
import day120 from '@/content/briefs/2026-06-27-day-120.data';
import day121 from '@/content/briefs/2026-06-28-day-121.data';
import day122 from '@/content/briefs/2026-06-29-day-122.data';
import day123 from '@/content/briefs/2026-06-30-day-123.data';
import day124 from '@/content/briefs/2026-07-01-day-124.data';
import day125 from '@/content/briefs/2026-07-02-day-125.data';
import day126 from '@/content/briefs/2026-07-03-day-126.data';
import day127 from '@/content/briefs/2026-07-04-day-127.data';
import day128 from '@/content/briefs/2026-07-05-day-128.data';
import day129 from '@/content/briefs/2026-07-06-day-129.data';
import day130 from '@/content/briefs/2026-07-07-day-130.data';
import day131 from '@/content/briefs/2026-07-08-day-131.data';
import day132 from '@/content/briefs/2026-07-09-day-132.data';
import day133 from '@/content/briefs/2026-07-10-day-133.data';
import day134 from '@/content/briefs/2026-07-11-day-134.data';
import day135 from '@/content/briefs/2026-07-12-day-135.data';
import day136 from '@/content/briefs/2026-07-13-day-136.data';
import day137 from '@/content/briefs/2026-07-14-day-137.data';
import day138 from '@/content/briefs/2026-07-15-day-138.data';
import day139 from '@/content/briefs/2026-07-16-day-139.data';
import day140 from '@/content/briefs/2026-07-17-day-140.data';
import day141 from '@/content/briefs/2026-07-18-day-141.data';
import day142 from '@/content/briefs/2026-07-19-day-142.data';
import day143 from '@/content/briefs/2026-07-20-day-143.data';
import day144 from '@/content/briefs/2026-07-21-day-144.data';
import day145 from '@/content/briefs/2026-07-22-day-145.data';
import day146 from '@/content/briefs/2026-07-23-day-146.data';
import day147 from '@/content/briefs/2026-07-24-day-147.data';
import day148 from '@/content/briefs/2026-07-25-day-148.data';
import day149 from '@/content/briefs/2026-07-26-day-149.data';
import day150 from '@/content/briefs/2026-07-27-day-150.data';
import day151 from '@/content/briefs/2026-07-28-day-151.data';
import day152 from '@/content/briefs/2026-07-29-day-152.data';
import day153 from '@/content/briefs/2026-07-30-day-153.data';
import day154 from '@/content/briefs/2026-07-31-day-154.data';
import day155 from '@/content/briefs/2026-08-01-day-155.data';
import day156 from '@/content/briefs/2026-08-02-day-156.data';
import day157 from '@/content/briefs/2026-08-03-day-157.data';
import day158 from '@/content/briefs/2026-08-04-day-158.data';
import day159 from '@/content/briefs/2026-08-05-day-159.data';
import day160 from '@/content/briefs/2026-08-06-day-160.data';
import day161 from '@/content/briefs/2026-08-07-day-161.data';
import day162 from '@/content/briefs/2026-08-08-day-162.data';
import day163 from '@/content/briefs/2026-08-09-day-163.data';
import day164 from '@/content/briefs/2026-08-10-day-164.data';
import day165 from '@/content/briefs/2026-08-11-day-165.data';
import day166 from '@/content/briefs/2026-08-12-day-166.data';
import day167 from '@/content/briefs/2026-08-13-day-167.data';
import day168 from '@/content/briefs/2026-08-14-day-168.data';
import day169 from '@/content/briefs/2026-08-15-day-169.data';
import day170 from '@/content/briefs/2026-08-16-day-170.data';
import day171 from '@/content/briefs/2026-08-17-day-171.data';
import day172 from '@/content/briefs/2026-08-18-day-172.data';
import day173 from '@/content/briefs/2026-08-19-day-173.data';
import day174 from '@/content/briefs/2026-08-20-day-174.data';
import day175 from '@/content/briefs/2026-08-21-day-175.data';
import day176 from '@/content/briefs/2026-08-22-day-176.data';
import day177 from '@/content/briefs/2026-08-23-day-177.data';
import day178 from '@/content/briefs/2026-08-24-day-178.data';
import day179 from '@/content/briefs/2026-08-25-day-179.data';
import day180 from '@/content/briefs/2026-08-26-day-180.data';
import day181 from '@/content/briefs/2026-08-27-day-181.data';
import day182 from '@/content/briefs/2026-08-28-day-182.data';
import day184 from '@/content/briefs/2026-08-30-day-184.data';
import day185 from '@/content/briefs/2026-08-31-day-185.data';
import day186 from '@/content/briefs/2026-09-01-day-186.data';
import day187 from '@/content/briefs/2026-09-02-day-187.data';
import day188 from '@/content/briefs/2026-09-03-day-188.data';
import day189 from '@/content/briefs/2026-09-04-day-189.data';
import day190 from '@/content/briefs/2026-09-05-day-190.data';
import day191 from '@/content/briefs/2026-09-06-day-191.data';
import day192 from '@/content/briefs/2026-09-07-day-192.data';
import day193 from '@/content/briefs/2026-09-08-day-193.data';
import day194 from '@/content/briefs/2026-09-09-day-194.data';
import day195 from '@/content/briefs/2026-09-10-day-195.data';
import day196 from '@/content/briefs/2026-09-11-day-196.data';
import day197 from '@/content/briefs/2026-09-12-day-197.data';
import day198 from '@/content/briefs/2026-09-13-day-198.data';
import day199 from '@/content/briefs/2026-09-14-day-199.data';
import day200 from '@/content/briefs/2026-09-15-day-200.data';
import day201 from '@/content/briefs/2026-09-16-day-201.data';
import day202 from '@/content/briefs/2026-09-17-day-202.data';
import day203 from '@/content/briefs/2026-09-18-day-203.data';
import day204 from '@/content/briefs/2026-09-19-day-204.data';
import day205 from '@/content/briefs/2026-09-20-day-205.data';
import day206 from '@/content/briefs/2026-09-21-day-206.data';
import day208 from '@/content/briefs/2026-09-23-day-208.data';
import day209 from '@/content/briefs/2026-09-24-day-209.data';
import day210 from '@/content/briefs/2026-09-25-day-210.data';
import day211 from '@/content/briefs/2026-09-26-day-211.data';
import day212 from '@/content/briefs/2026-09-27-day-212.data';
import day213 from '@/content/briefs/2026-09-28-day-213.data';
import day214 from '@/content/briefs/2026-09-29-day-214.data';
import day215 from '@/content/briefs/2026-09-30-day-215.data';
import day216 from '@/content/briefs/2026-10-01-day-216.data';
import day217 from '@/content/briefs/2026-10-02-day-217.data';
import day218 from '@/content/briefs/2026-10-03-day-218.data';
import day219 from '@/content/briefs/2026-10-04-day-219.data';
import day220 from '@/content/briefs/2026-10-05-day-220.data';
import day221 from '@/content/briefs/2026-10-06-day-221.data';
import day222 from '@/content/briefs/2026-10-07-day-222.data';
import day223 from '@/content/briefs/2026-10-08-day-223.data';
import day224 from '@/content/briefs/2026-10-09-day-224.data';
import day225 from '@/content/briefs/2026-10-10-day-225.data';
import day226 from '@/content/briefs/2026-10-11-day-226.data';
import day227 from '@/content/briefs/2026-10-12-day-227.data';
import day228 from '@/content/briefs/2026-10-13-day-228.data';
import day229 from '@/content/briefs/2026-10-14-day-229.data';
import day230 from '@/content/briefs/2026-10-15-day-230.data';
import day231 from '@/content/briefs/2026-10-16-day-231.data';
import day232 from '@/content/briefs/2026-10-17-day-232.data';
import day233 from '@/content/briefs/2026-10-18-day-233.data';
import day234 from '@/content/briefs/2026-10-19-day-234.data';
import day235 from '@/content/briefs/2026-10-20-day-235.data';
import day236 from '@/content/briefs/2026-10-21-day-236.data';
import day237 from '@/content/briefs/2026-10-22-day-237.data';
import day238 from '@/content/briefs/2026-10-23-day-238.data';
import day239 from '@/content/briefs/2026-10-24-day-239.data';
import day240 from '@/content/briefs/2026-10-25-day-240.data';
import day241 from '@/content/briefs/2026-10-26-day-241.data';
import day242 from '@/content/briefs/2026-10-27-day-242.data';
import day243 from '@/content/briefs/2026-10-28-day-243.data';
import day244 from '@/content/briefs/2026-10-29-day-244.data';
import day245 from '@/content/briefs/2026-10-30-day-245.data';
import day246 from '@/content/briefs/2026-10-31-day-246.data';
import day247 from '@/content/briefs/2026-11-01-day-247.data';
import day248 from '@/content/briefs/2026-11-02-day-248.data';
import day249 from '@/content/briefs/2026-11-03-day-249.data';
import day250 from '@/content/briefs/2026-11-04-day-250.data';
import day251 from '@/content/briefs/2026-11-05-day-251.data';
import day252 from '@/content/briefs/2026-11-06-day-252.data';
import day253 from '@/content/briefs/2026-11-07-day-253.data';
import day254 from '@/content/briefs/2026-11-08-day-254.data';
import day255 from '@/content/briefs/2026-11-09-day-255.data';
import day256 from '@/content/briefs/2026-11-10-day-256.data';
import day257 from '@/content/briefs/2026-11-11-day-257.data';
import day258 from '@/content/briefs/2026-11-12-day-258.data';
import day259 from '@/content/briefs/2026-11-13-day-259.data';
import day260 from '@/content/briefs/2026-11-14-day-260.data';
import day261 from '@/content/briefs/2026-11-15-day-261.data';
import day262 from '@/content/briefs/2026-11-16-day-262.data';
import day263 from '@/content/briefs/2026-11-17-day-263.data';
import day264 from '@/content/briefs/2026-11-18-day-264.data';
import day265 from '@/content/briefs/2026-11-19-day-265.data';
import day266 from '@/content/briefs/2026-11-20-day-266.data';
import day267 from '@/content/briefs/2026-11-21-day-267.data';
import day268 from '@/content/briefs/2026-11-22-day-268.data';
import day269 from '@/content/briefs/2026-11-23-day-269.data';
import day270 from '@/content/briefs/2026-11-24-day-270.data';
import day272 from '@/content/briefs/2026-11-26-day-272.data';
import day273 from '@/content/briefs/2026-11-27-day-273.data';
import day274 from '@/content/briefs/2026-11-28-day-274.data';
import day275 from '@/content/briefs/2026-11-29-day-275.data';
import day276 from '@/content/briefs/2026-11-30-day-276.data';
import day277 from '@/content/briefs/2026-12-01-day-277.data';
import day278 from '@/content/briefs/2026-12-02-day-278.data';
import day279 from '@/content/briefs/2026-12-03-day-279.data';
import day280 from '@/content/briefs/2026-12-04-day-280.data';
import day281 from '@/content/briefs/2026-12-05-day-281.data';
import day282 from '@/content/briefs/2026-12-06-day-282.data';
import day283 from '@/content/briefs/2026-12-07-day-283.data';
import day284 from '@/content/briefs/2026-12-08-day-284.data';
import day285 from '@/content/briefs/2026-12-09-day-285.data';
import day286 from '@/content/briefs/2026-12-10-day-286.data';
import day287 from '@/content/briefs/2026-12-11-day-287.data';
import day288 from '@/content/briefs/2026-12-12-day-288.data';
import day289 from '@/content/briefs/2026-12-13-day-289.data';
import day290 from '@/content/briefs/2026-12-14-day-290.data';
import day291 from '@/content/briefs/2026-12-15-day-291.data';
import day292 from '@/content/briefs/2026-12-16-day-292.data';
import day293 from '@/content/briefs/2026-12-17-day-293.data';
import day297 from '@/content/briefs/2026-12-21-day-297.data';
import day298 from '@/content/briefs/2026-12-22-day-298.data';
import day299 from '@/content/briefs/2026-12-23-day-299.data';
import day300 from '@/content/briefs/2026-12-24-day-300.data';
import day301 from '@/content/briefs/2026-12-25-day-301.data';
import day302 from '@/content/briefs/2026-12-26-day-302.data';
import day303 from '@/content/briefs/2026-12-27-day-303.data';
import day304 from '@/content/briefs/2026-12-28-day-304.data';
import day305 from '@/content/briefs/2026-12-29-day-305.data';
import day306 from '@/content/briefs/2026-12-30-day-306.data';
import day307 from '@/content/briefs/2026-12-31-day-307.data';
import day308 from '@/content/briefs/2027-01-01-day-308.data';
import day309 from '@/content/briefs/2027-01-02-day-309.data';

export type Implication = { title: string; body: string };

export type ActorCasualtyNotes = {
  us?: string;
  israel?: string;
  iran?: string;
  other?: string;
};

export type BriefData = {
  escalation: EscalationGaugeProps;
  events: EventRow[];
  casualties: CasualtiesTableProps;
  // v3 additions — optional so uncurated briefs fall back gracefully.
  exec?: string;
  implications?: Implication[];
  flash?: string;
  casualtyNotes?: ActorCasualtyNotes;
};

const briefDataBySlug: Record<string, BriefData> = {
  '2026-02-28-day-001': day001,
  '2026-04-23-day-055': day055,
  '2026-04-24-day-056': day056,
  '2026-04-25-day-057': day057,
  '2026-04-26-day-058': day058,
  '2026-04-27-day-059': day059,
  '2026-04-28-day-060': day060,
  '2026-04-29-day-061': day061,
  '2026-04-30-day-062': day062,
  '2026-05-01-day-063': day063,
  '2026-05-02-day-064': day064,
  '2026-05-03-day-065': day065,
  '2026-05-04-day-066': day066,
  '2026-05-05-day-067': day067,
  '2026-05-06-day-068': day068,
  '2026-05-07-day-069': day069,
  '2026-05-08-day-070': day070,
  '2026-05-09-day-071': day071,
  '2026-05-10-day-072': day072,
  '2026-05-11-day-073': day073,
  '2026-05-12-day-074': day074,
  '2026-05-13-day-075': day075,
  '2026-05-14-day-076': day076,
  '2026-05-15-day-077': day077,
  '2026-05-16-day-078': day078,
  '2026-05-17-day-079': day079,
  '2026-05-18-day-080': day080,
  '2026-05-19-day-081': day081,
  '2026-05-20-day-082': day082,
  '2026-05-21-day-083': day083,
  '2026-05-22-day-084': day084,
  '2026-05-23-day-085': day085,
  '2026-05-24-day-086': day086,
  '2026-05-25-day-087': day087,
  '2026-05-26-day-088': day088,
  '2026-05-27-day-089': day089,
  '2026-05-28-day-090': day090,
  '2026-05-29-day-091': day091,
  '2026-05-30-day-092': day092,
  '2026-05-31-day-093': day093,
  '2026-06-01-day-094': day094,
  '2026-06-02-day-095': day095,
  '2026-06-03-day-096': day096,
  '2026-06-04-day-097': day097,
  '2026-06-05-day-098': day098,
  '2026-06-06-day-099': day099,
  '2026-06-07-day-100': day100,
  '2026-06-08-day-101': day101,
  '2026-06-09-day-102': day102,
  '2026-06-10-day-103': day103,
  '2026-06-11-day-104': day104,
  '2026-06-12-day-105': day105,
  '2026-06-13-day-106': day106,
  '2026-06-14-day-107': day107,
  '2026-06-15-day-108': day108,
  '2026-06-16-day-109': day109,
  '2026-06-17-day-110': day110,
  '2026-06-18-day-111': day111,
  '2026-06-19-day-112': day112,
  '2026-06-20-day-113': day113,
  '2026-06-21-day-114': day114,
  '2026-06-22-day-115': day115,
  '2026-06-23-day-116': day116,
  '2026-06-24-day-117': day117,
  '2026-06-25-day-118': day118,
  '2026-06-26-day-119': day119,
  '2026-06-27-day-120': day120,
  '2026-06-28-day-121': day121,
  '2026-06-29-day-122': day122,
  '2026-06-30-day-123': day123,
  '2026-07-01-day-124': day124,
  '2026-07-02-day-125': day125,
  '2026-07-03-day-126': day126,
  '2026-07-04-day-127': day127,
  '2026-07-05-day-128': day128,
  '2026-07-06-day-129': day129,
  '2026-07-07-day-130': day130,
  '2026-07-08-day-131': day131,
  '2026-07-09-day-132': day132,
  '2026-07-10-day-133': day133,
  '2026-07-11-day-134': day134,
  '2026-07-12-day-135': day135,
  '2026-07-13-day-136': day136,
  '2026-07-14-day-137': day137,
  '2026-07-15-day-138': day138,
  '2026-07-16-day-139': day139,
  '2026-07-17-day-140': day140,
  '2026-07-18-day-141': day141,
  '2026-07-19-day-142': day142,
  '2026-07-20-day-143': day143,
  '2026-07-21-day-144': day144,
  '2026-07-22-day-145': day145,
  '2026-07-23-day-146': day146,
  '2026-07-24-day-147': day147,
  '2026-07-25-day-148': day148,
  '2026-07-26-day-149': day149,
  '2026-07-27-day-150': day150,
  '2026-07-28-day-151': day151,
  '2026-07-29-day-152': day152,
  '2026-07-30-day-153': day153,
  '2026-07-31-day-154': day154,
  '2026-08-01-day-155': day155,
  '2026-08-02-day-156': day156,
  '2026-08-03-day-157': day157,
  '2026-08-04-day-158': day158,
  '2026-08-05-day-159': day159,
  '2026-08-06-day-160': day160,
  '2026-08-07-day-161': day161,
  '2026-08-08-day-162': day162,
  '2026-08-09-day-163': day163,
  '2026-08-10-day-164': day164,
  '2026-08-11-day-165': day165,
  '2026-08-12-day-166': day166,
  '2026-08-13-day-167': day167,
  '2026-08-14-day-168': day168,
  '2026-08-15-day-169': day169,
  '2026-08-16-day-170': day170,
  '2026-08-17-day-171': day171,
  '2026-08-18-day-172': day172,
  '2026-08-19-day-173': day173,
  '2026-08-20-day-174': day174,
  '2026-08-21-day-175': day175,
  '2026-08-22-day-176': day176,
  '2026-08-23-day-177': day177,
  '2026-08-24-day-178': day178,
  '2026-08-25-day-179': day179,
  '2026-08-26-day-180': day180,
  '2026-08-27-day-181': day181,
  '2026-08-28-day-182': day182,
  '2026-08-30-day-184': day184,
  '2026-08-31-day-185': day185,
  '2026-09-01-day-186': day186,
  '2026-09-02-day-187': day187,
  '2026-09-03-day-188': day188,
  '2026-09-04-day-189': day189,
  '2026-09-05-day-190': day190,
  '2026-09-06-day-191': day191,
  '2026-09-07-day-192': day192,
  '2026-09-08-day-193': day193,
  '2026-09-09-day-194': day194,
  '2026-09-10-day-195': day195,
  '2026-09-11-day-196': day196,
  '2026-09-12-day-197': day197,
  '2026-09-13-day-198': day198,
  '2026-09-14-day-199': day199,
  '2026-09-15-day-200': day200,
  '2026-09-16-day-201': day201,
  '2026-09-17-day-202': day202,
  '2026-09-18-day-203': day203,
  '2026-09-19-day-204': day204,
  '2026-09-20-day-205': day205,
  '2026-09-21-day-206': day206,
  '2026-09-23-day-208': day208,
  '2026-09-24-day-209': day209,
  '2026-09-25-day-210': day210,
  '2026-09-26-day-211': day211,
  '2026-09-27-day-212': day212,
  '2026-09-28-day-213': day213,
  '2026-09-29-day-214': day214,
  '2026-09-30-day-215': day215,
  '2026-10-01-day-216': day216,
  '2026-10-02-day-217': day217,
  '2026-10-03-day-218': day218,
  '2026-10-04-day-219': day219,
  '2026-10-05-day-220': day220,
  '2026-10-06-day-221': day221,
  '2026-10-07-day-222': day222,
  '2026-10-08-day-223': day223,
  '2026-10-09-day-224': day224,
  '2026-10-10-day-225': day225,
  '2026-10-11-day-226': day226,
  '2026-10-12-day-227': day227,
  '2026-10-13-day-228': day228,
  '2026-10-14-day-229': day229,
  '2026-10-15-day-230': day230,
  '2026-10-16-day-231': day231,
  '2026-10-17-day-232': day232,
  '2026-10-18-day-233': day233,
  '2026-10-19-day-234': day234,
  '2026-10-20-day-235': day235,
  '2026-10-21-day-236': day236,
  '2026-10-22-day-237': day237,
  '2026-10-23-day-238': day238,
  '2026-10-24-day-239': day239,
  '2026-10-25-day-240': day240,
  '2026-10-26-day-241': day241,
  '2026-10-27-day-242': day242,
  '2026-10-28-day-243': day243,
  '2026-10-29-day-244': day244,
  '2026-10-30-day-245': day245,
  '2026-10-31-day-246': day246,
  '2026-11-01-day-247': day247,
  '2026-11-02-day-248': day248,
  '2026-11-03-day-249': day249,
  '2026-11-04-day-250': day250,
  '2026-11-05-day-251': day251,
  '2026-11-06-day-252': day252,
  '2026-11-07-day-253': day253,
  '2026-11-08-day-254': day254,
  '2026-11-09-day-255': day255,
  '2026-11-10-day-256': day256,
  '2026-11-11-day-257': day257,
  '2026-11-12-day-258': day258,
  '2026-11-13-day-259': day259,
  '2026-11-14-day-260': day260,
  '2026-11-15-day-261': day261,
  '2026-11-16-day-262': day262,
  '2026-11-17-day-263': day263,
  '2026-11-18-day-264': day264,
  '2026-11-19-day-265': day265,
  '2026-11-20-day-266': day266,
  '2026-11-21-day-267': day267,
  '2026-11-22-day-268': day268,
  '2026-11-23-day-269': day269,
  '2026-11-24-day-270': day270,
  '2026-11-26-day-272': day272,
  '2026-11-27-day-273': day273,
  '2026-11-28-day-274': day274,
  '2026-11-29-day-275': day275,
  '2026-11-30-day-276': day276,
  '2026-12-01-day-277': day277,
  '2026-12-02-day-278': day278,
  '2026-12-03-day-279': day279,
  '2026-12-04-day-280': day280,
  '2026-12-05-day-281': day281,
  '2026-12-06-day-282': day282,
  '2026-12-07-day-283': day283,
  '2026-12-08-day-284': day284,
  '2026-12-09-day-285': day285,
  '2026-12-10-day-286': day286,
  '2026-12-11-day-287': day287,
  '2026-12-12-day-288': day288,
  '2026-12-13-day-289': day289,
  '2026-12-14-day-290': day290,
  '2026-12-15-day-291': day291,
  '2026-12-16-day-292': day292,
  '2026-12-17-day-293': day293,
  '2026-12-21-day-297': day297,
  '2026-12-22-day-298': day298,
  '2026-12-23-day-299': day299,
  '2026-12-24-day-300': day300,
  '2026-12-25-day-301': day301,
  '2026-12-26-day-302': day302,
  '2026-12-27-day-303': day303,
  '2026-12-28-day-304': day304,
  '2026-12-29-day-305': day305,
  '2026-12-30-day-306': day306,
  '2026-12-31-day-307': day307,
  '2027-01-01-day-308': day308,
  '2027-01-02-day-309': day309,
};

export function getBriefData(slug: string): BriefData | null {
  return briefDataBySlug[slug] ?? null;
}
