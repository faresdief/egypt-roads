# Egypt Roads roadmap, v204 to v300

Rules for every version: free tools only, one visible change per version, a 390px screenshot, draw calls under 330, no walls on entrances or exits, the car is never auto-steered, no-stuck first, honest limits, and never touch the real-map mode (cancelled) or .github/workflows.
Status is updated in dev-log.md. The plan can change when Fares asks.

Reading of Fares's note (Dec 1, 1:20 PM): "make it work on all ships, plan up to v250". Taken as: the paid ship ride to Cairo (about 50 EGP, refuse boarding below that) works from every big port and every ship in the game, not only Suez. Not yet confirmed with him.

## Phase 1: Ship ride to Cairo (v204 to v212)
- [done] v204 Suez port dock: a pier with a sign "ميناء السويس" and a boarding marker next to the moving ship
- [done] v205 Boarding prompt: stop on the marker, the fare (50 EGP) is shown, boarding refused with less
- [done] v206 Sailing screen: short crossing scene, then arrival
- [done] v207 Cairo dock on the Nile side of the main city, with a sign and a drop-off marker
- [done] v208 Alexandria port dock and a second ship in the Mediterranean
- [done] v209 Ride from Alexandria to Cairo (same fare rule)
- [done] v210 More ships: every ship in the game has a dock and a route (the "all ships" part)
- [done] v211 Redeem codes (OWNER = 50,000 EGP, haha = 5,000 EGP) (added at Fares request)
- [done] v212 Ticket HUD: fare, route name and trip time on the sailing screen
- [done] Ride regression (no code change; probe337): coins, taxi job state, fuel and position are right after each trip

## Phase 2: Third city, Port Said (v213 to v224)
- [done] v213 Port Said highway from Cairo with the gate sign (branch off the Suez highway at x=1505, gate at z=-2290)
- [done] v214 Street grid and corniche (north of the gate, z -2300 to -2690, sea strip beyond)
- [done] v215 Port Said lighthouse landmark (east end of the corniche, x 1762 z -2706)
- [done] v216 Suez Canal Authority building landmark (west end of the corniche, x 1285 z -2630)
- [done] v217 Harbour with ships and cranes (quay west of the main street end, z -2722)
- [done] v218 Toll plaza on the Port Said highway (z -1200, canopy over the road, pillars and booths outside the lanes)
- [done] v219 Taxi jobs in Port Said with tour stops (pickups on the city streets; tour stops at the lighthouse and the Canal Authority)
- [done] v220 Fuel stations (main street z -2340 and corniche x 1600, on the minimap)
- [done] v221 Lamps and palms (main street edges, corniche sea side)
- [done] v222 Port Said dock for the ship ride (pier off the corniche at x 1590, ride to Cairo for 50 EGP, not while a passenger is on board)
- [done] v223 Canal ship traffic: a second ship (tanker) sailing the other way in its own lane (x 3107)
- [done] v224 Port Said regression, minimap and road check (found and fixed: the corniche fuel station sat 10 m from the new dock and its refuel also boarded the ship; station moved to x 1700)

## Phase 3: Performance (v225 to v232)
- [done] v225 Measure draw calls per city and per stage, write the numbers in dev-log.md (max 280 calls in Cairo, 245 to 260 in the other cities)
- [done] v226 Hide far city meshes when far: tested, NOT shipped (saves only 5 to 9 draw calls of 245 to 280, below the 10-call target and not worth pop-in risk)
- v227 Merge small meshes where it is safe (measured, not shipped, see dev-log)
- v228 Cheaper night lights (checked, no dynamic lights exist, not shipped)
- v229 Lower memory use on first load (measured: 43 MB heap, 73 small textures, not shipped)
- v230 Faster first load (measured 10 s menu to ROAM in software GL, not shipped)
- [done] v231 Re-measure at 390px: all Phase 3 probes ran at 390px, 245 to 280 draw calls, 43 MB heap (see dev-log v225 to v230)
- v232 Cleanup of unused code: skipped, no provable gain and risk to stable flows (revisit at wrap-up)

## Phase 4: Polish (v233 to v243)
- [done] v233 South highway stub toward Luxor (road, mouth, minimap). Old v233 Lamp glow moved to Phase 4 later.
- [done] v234 Luxor gantry sign and welcome gate
- [done] v235 Traffic on the Luxor road
- [done] v236 Luxor street grid
- [done] v237 Luxor taxi jobs
- [done] v238 Luxor fuel station
- [done] v239 Karnak-style landmark in Luxor with tour jobs (tour kind now allowed in Luxor)
- [done] v240 Aswan road stub south from Luxor
- [done] v241 Aswan gate and signs
- [done] v242 Nile strip beside the Aswan road (traffic was already present)
- [done] v243 Aswan town blocks along the road
- [done] v244 High Dam landmark
- [done] v245 Aswan taxi jobs and tour stops
- [done] v246 Aswan fuel station
- [done] v247 Nile cruise Aswan-Luxor
- [done] v248 Aswan achievements (added to the existing list)
- [done] v249 Upper Egypt mission chain
- [done] v250 Regression and wrap-up summary (see dev-log.md)
- [done] v251 Aswan road lengthened to Cairo-Aswan about 6 km
- [done] v252 Aswan gate sign text
- [done] v253 Windows on Aswan town blocks
- [done] v254 Aswan side streets
- [done] v255 Fuel sign post moved out of the road strip
- [done] v256 Cruise boat model at both docks
- [done] v257 Luxor corniche (also moved the Luxor quay boat out of the town blocks)
- [done] v258 Luxor sandstone market stalls
- [done] v259 Date palms along the Aswan road
- [done] v260 Nubian village west of the Aswan road
- [done] v261 Train station prop
- [done] v262 Station name sign (theme 1 wrap-up)
- [done] v263 Wet-road look in the rain (roam is always night, so sunrise/sunset is dropped from theme 2)
- [done] v264 Nile mist on the Aswan stretch (headlights already exist, so no headlight change)
- [done] v265 four more car paint colours (white, turquoise, orange, maroon). Skid marks were tried and dropped: not visibly proven
- [done] v266 new story chapter 7 "ليلة الإنقاذ" (2 rescue jobs, 500 EGP) after the legend chapter
- [done] v267 story chapter 8 "مشوار المطار" (2 airport jobs, 700 EGP)
- [done] v268 five-star streak bonus on the trip receipt (+10% per extra 5-star trip in a row, max +30%)
- [done] v269 daily login bonus: +40 EGP on the first roam entry each day, +20 more per day in a row (max 6 extra days)
- [done] v270 taxi menu card shows total distance and best trip fare
- [done] v271 speed readout turns amber above 115 km/h and red above 150
- [done] v272 damage readout turns amber from 25% and red from 60%
- [done] v273 fuel readout turns amber below 40% (red below 20% as before)
- [done] v274 receipt shows the trip distance in km
- [done] v275 receipt shows the trip time (m:ss)
- [done] v276 receipt flags a new best fare
- [done] v277 low fuel popup when fuel drops under 20%
- [done] v278 heavy damage popup when damage reaches 60%
- [done] v279 new top speed popup
- [done] v280 bonus when all daily missions are done (+300 coins and a popup)
- [done] v281 idle mission line shows all missions done
- [done] v282 receipt row for daily missions done
- [done] v283 popup with mission progress after a ride (for example 2/4)
- [done] v284 missions sheet heading shows how many missions are done (2/3)
- [done] v285 job card shows the estimated fare (~65 ج) during pickup and ride
- [done] v286 fuel price varies by region: cheaper in Luxor/Aswan (سعر الصعيد), mid in Alex/Suez/Port Said
- [done] v287 partial refuel: with too few coins the station sells as much fuel as you can pay for
- v234 Ship wake on the water
- v235 Ship horn sound near the Canal
- v236 City names on the minimap
- v237 Taxi job variety for the new cities (airport-like trips from ports)
- v238 Weather touch: light haze near the Canal
- v239 Port and dock lights at night
- v240 Small traffic in Suez
- v241 Small traffic in Alexandria
- v242 Parked cars and boats near docks
- v243 Better road signs between the three cities

## Phase 4b: More cities and missions (added at Fares request, after Port Said)
Order is mine, one visible change per version. Version numbers shift the wrap-up phase later.
- Luxor: highway branch from Cairo, city streets, Karnak-style landmark, taxi jobs, fuel stations
- Aswan: road from Luxor, city, Nile corniche, High Dam landmark, taxi jobs, fuel stations
- Nile cruise ship ride between Luxor and Aswan (same ticket rule as the other ships)
- Achievements list with a screen (first ride, each city visited, 10 tours, 1000 EGP earned, ...)
- Mission chains per city (3 linked jobs with a bonus)
- Achievement toast and saved progress
- Regression, minimap and road check for the new cities

## Phase 5: Stability and wrap-up (v244 to v250)
- v244 Full drive test across all cities with the hold-gas bot
- v245 Fix whatever v244 finds
- v246 Touch-style bot test in every city
- v247 Draw-call and memory report
- v248 Final look check at 390px in every city
- v249 Notes and dev-log cleanup
- v250 Release summary for Fares: what was added since v196, honest limits

## Not planned
Real-map mode (cancelled), anything paid, changes to the look of existing designs beyond a requested feature.

## Phase 6: v252 to v300 proposals (written Dec 2 at Fares' request, not yet approved)
Order inside each theme is a plan, not a promise. One visible change per version. Draw-call cost is noted where a theme can add some. Each version still needs the drive bot (0 wedges), the suite (under 330 draw calls) and a 390px screenshot.

1. Luxor and Aswan polish (v252 to v262). The player gets cities that read as real places. Order: v252 gate sign text (done), v253 windows on the town blocks, v254 Aswan side streets, v255 sign post clipping fix, v256 cruise boat model, then v257 to v262: a Luxor corniche, a sandstone market, palm trees along the road, a Nubian village stop, a train station prop. Cost: windows and trees must be merged or instanced, about +1 draw call each. Risk: side streets need new drivable rects (ringD2 and psIn) and can create stuck spots, so they get a wedge test first.
2. Day, night and weather (v263 to v270). Better sunrise and sunset colours, headlights that matter at night, stars over the desert, dust and rain on the long roads, wet-road shine. Cost: low if done with shader tweaks and instancing; rain particles already exist. Risk: night visibility on small screens.
3. Cars and driving feel (v271 to v278). More car models and paint colours, a clearer handling difference between cars, a tow service when stuck, tire marks. Cost: each car model is a few draw calls and file size. Risk: handling changes can ruin the feel, so only changes proven better on the jerky touch bot ship.
4. Jobs and missions (v279 to v285). A second mission chain per city (Cairo, Port Said, Luxor, Aswan), long-haul fares between cities, timed deliveries, daily and weekly goals. Cost: logic only, no draw calls. Risk: old saves with existing counters can credit steps early.
5. Economy and upgrades (v286 to v290). Car upgrades with visible effects, a garage with a few owned cars, fuel price changes by city, a coin sink so rewards stay meaningful. Cost: logic only. Risk: balance, because rewards already grew a lot in v248 to v251.
6. Sound (v291 to v293). Engine sound that follows speed, city ambience per area, a cruise boat horn. Cost: audio only, but file size matters on mobile data. Risk: browsers need a tap before sound starts.
7. Performance and mobile (v294 to v297). A quality check on weak phones, smaller textures, lower load time, offline play through the service worker. Cost: reduces draw calls. Risk: lowering quality changes the look, so it stays optional.
8. More places (v298 to v300). One new small stop on the map, for example Alexandria's corniche or a Sinai rest stop, and the final wrap-up and regression release at v300. Cost: about +1 to +3 draw calls per stop. Risk: every new road needs the same no-wall, no-stuck checks as Luxor and Aswan.
Real-map mode stays cancelled.
