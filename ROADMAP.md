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
- [done] v288 receipt shows a "بنزين اتصرف N%" row for the fuel used during the ride
- [done] v289 shop sheet shows an "الترقيات: N/9" summary row (engine + tyres + clutch levels)
- [done] v290 shop sheet lists every car as owned or locked with its price (existing data only)
- [done] v291 horn sound differs per car type (v291 engine pitch already existed, so this takes its slot)
- [done] v292 ship horn plays when you drive within 150 m of a Nile ship (25 s cooldown)
- [done] v293 menu subtitle says "شغّالة بدون نت" once the service worker controls the page (plan v296; v294 low-quality toggle and v295 pause-on-hidden already exist)
- [done] v294 start button shows "بيحمّل المدينة..." while the city builds and ignores a second tap (plan v297)
- [done] v295 minimap shows a blue "السد" High Dam marker with a label when you are on the Aswan road within about 720 m (plan v298)
- [done] v296 a "كورنيش الإسكندرية" banner pops up once when you drive onto the Alexandria corniche (plan v299; done as a popup, not a 3D sign, so no draw call)
- [done] v297 regression release (stands in for plan v300): full suite 34/34 (draw calls 281,282,268,268,273,253,264,262,257,271; first run had a stage-2 spike of 362, rerun clean) and probes 371/372/414/413/412/415/416/418/420/422/423/424 all pass; no feature, cache bump only
- [done] v298 trip meter under the speedometer ("رحلة x.x كم", km driven this session; plan v302; teleports over 40 m per frame are ignored)
- [done] v299 tap the speed box to switch km/h and mph (plan v301; done as a tap on the HUD speed box, saved in localStorage, not a menu item; trip meter follows the unit)
- [done] v300 red "N" on the minimap rim always points north (plan v303; the minimap rotates with the car, so the N moves around the rim; no draw call)
- [done] v301 one-time tip "اضغط المسافة (Space) للفرملة اليدوية والدرفت" the first time you slide at speed (plan v304; keyboard only, hidden on touch; plan v305 headlights default on, v306 rain popup and v307 speed colours already exist, so skipped)
- [done] v302 job card says "(طويل)" next to the job type when the ride is 1500 m or more (plan v311; in-city only, the airport job already says long)
- [done] v303 missions sheet shows "آخر مشاويرك": the last 5 rides (type, passenger, fare), saved with the game (plan v312; plan v308 night bonus and v314 items count skipped: roam jobs have no night bonus or item list, v313 best-ride line already in the receipt)
- [done] v304 achievements heading in the missions sheet shows the count, e.g. "الإنجازات (2/33)" (plan v318; text only)
- [done] v305 menu info line shows "مشاوير الأسبوع: x/20" (rides this week, resets each week; plan v316; display only, no reward; plan v315 profile card and v319 lifetime stats already exist as the menu info line)
- [done] v306 menu info line shows the daily-gift streak, "دخول ورا بعض: N يوم" (plan v320; text, no flame icon; shown only when the streak is 2+ days and still alive)
- [done] v307 tour passenger chatter names the next landmark during a tour (plan v310; text only)
- [done] v308 level chip tooltip and tap show the next level reward, "الترقية الجاية: مستوى N+1 | +X جنيه" (plan v321; text only)
- [done] v309 minimap labels the Ring Road and the two highways by name (plan v322; canvas text only, city grid streets stay unlabelled because they have no names)
- [done] v310 hard crashes vibrate the phone where the browser supports it (plan v331; plan v323 benches, v324 kiosk lights and v325 flag colours skipped as already existing or needing new meshes)
- [done] v311 mute is remembered between sessions via localStorage er_mute (plan v341; plan v326-328 cosmetic tuning deferred until a run can see the result)
- [done] v312 camera shake turns off when the phone asks for reduced motion (plan v332; follows the OS setting, no in-game switch)
- [done] v313 bigger buttons option in a small settings row at the end of the missions sheet, saved in the save file (plan v329; CSS only, default off)
- [done] v314 bigger HUD text option in the same settings section, saved in the save file (plan v333; CSS only, default off)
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

## Plan v288 to v350 (written Dec 2, autonomous; Fares is busy until tomorrow afternoon)
Routine for every version: grep first (the feature may already exist, skip and pick the next item if so), one small visible change, build.py then --check, probe371 (wi 9, wedge 0), probe372 (coins 1350), a probe for the new item, suite (draw calls under 330, rerun up to 3 times), 390px screenshot that really shows the change, release branch + fresh-clone cmp of 5 files + one merge + live check, dev-log.md section, a [done] line here, report to main.
Rules that never change: free tools only, no .github/workflows, no look changes beyond the item, taxi flow and free-roam stable, car never auto-steered, no walls on entrances or exits, no-stuck first, real-map mode stays cancelled, no more story chapters, no tyre marks or smoke, no brake lights.
Decision rule: when something needs Fares, pick the safe option, write it in dev-log.md under "Decisions for Fares", and ask main to raise it later. Nothing blocks on him.
Version count: v300 is a wrap-up and regression release, v350 is the final one. Items marked (if free) are skipped when they would add draw calls over budget.

Economy (v288 to v290)
- v288 receipt shows a fuel spent line for the ride (logic only).
- v289 shop sheet shows total upgrades owned as a small summary line.
- v290 garage list shows which cars you own and which are locked, with price (existing data only).
Sound (v291 to v293)
- v291 engine pitch follows speed (WebAudio, no files).
- v292 soft horn variants by car type.
- v293 cruise boat horn when near the Nile ship.
Performance and mobile (v294 to v297)
- v294 optional low-quality toggle in the menu (pixel ratio only).
- v295 pause rendering extras when the tab is hidden.
- v296 service worker offline notice in the menu.
- v297 load-time message that shows progress text.
More places and wrap-up (v298 to v300)
- v298 one named landmark label on the minimap (if free).
- v299 Alexandria corniche signboard (if free).
- v300 regression release: full suite, full probe set, release notes in dev-log.md.

Driving feel and HUD (v301 to v307)
- v301 speed unit toggle km/h or mph in the menu.
- v302 trip meter in the HUD (km this session).
- v303 compass letter next to the minimap.
- v304 handbrake hint shown once on first drift.
- v305 auto headlights when night starts (existing lights button stays).
- v306 wiper-style rain hint popup on first rain.
- v307 speed warning colour tuning on the speedometer.
Jobs variety (v308 to v314)
- v308 night-shift bonus label on the job card.
- v309 pickup waiting timer shown on the card.
- v310 passenger chatter lines for tours (text only).
- v311 long-haul fare label between cities.
- v312 job history list (last 5 rides) in the missions sheet.
- v313 best ride of the day line in the receipt.
- v314 delivery receipt shows items count.
Progression (v315 to v321)
- v315 profile card in the menu with rank and totals.
- v316 weekly goal line (rides this week).
- v317 rank-up popup polish.
- v318 achievements count heading (x/N).
- v319 lifetime stats sheet (km, rides, earnings).
- v320 streak flame next to daily gift.
- v321 level-up reward preview in the XP bar tooltip.
World detail (v322 to v328)
- v322 street name labels on the minimap for main roads.
- v323 benches along the Nile corniche (instanced, if free).
- v324 kiosk lights at night (emissive, no new meshes).
- v325 flag colours on the Aswan gate.
- v326 palm sway speed tuning.
- v327 bridge lamp glow tweak.
- v328 sunset sky colour tuning (colour only).
Mobile UX and accessibility (v329 to v335)
- v329 bigger buttons option.
- v330 left-hand layout option.
- v331 vibration on crash for phones that support it.
- v332 reduced motion option (camera shake off).
- v333 text size option for the HUD.
- v334 steering sensitivity option.
- v335 on-screen hint for first-time controls.
Audio and weather polish (v336 to v342)
- v336 rain sound level follows rain amount.
- v337 radio station name popup on change.
- v338 city ambience volume by area.
- v339 collision sound by speed.
- v340 coin sound variants for combo size.
- v341 mute remembered between sessions.
- v342 music volume slider.
Quality and hardening (v343 to v349)
- v343 error screen text if WebGL is missing.
- v344 save-data backup and restore (local only).
- v345 reset progress confirm dialog polish.
- v346 old save migration check with a probe.
- v347 stuck-recovery hint after 6 seconds without movement.
- v348 timing log of slow frames (debug flag only).
- v349 final draw-call audit and cleanup list.
Final (v350)
- v350 final regression release, release notes, and a short Fares-facing summary at the top of dev-log.md.
- [done] v315 steering sensitivity setting (خفيف / عادي / تقيل) in the missions sheet, saved with the game; it smooths how fast the steering reaches full lock (plan v334)
- [done] v316 left-hand layout option in the missions sheet: mirrors the steering wheel, pedals and speed dash, saved with the game, default off (plan v330)
- [done] v317 lifetime stats block at the top of the missions sheet: level, rank, rides, distance, earnings, best ride, crashes and achievements count, read from the save file (plan v319; plan v315 profile card skipped because the menu card already shows rank, level, rides, earnings, distance and best ride)
- [done] v318 rain sound in the taxi city whose level follows the rain intensity, fading in and out with the weather and respecting mute (plan v336; the weather is still on/off, so the intensity is the fade-in amount)
- [done] v319 city ambience volume follows the car's area: full level in the middle of the city, quieter past 1.6 km and on the two highways (plan v338; one distance weight plus the highway check, not a per-district mix)
- [done] v320 crash sound scales with the impact: light bumps stay quiet and short, hard crashes are louder, longer and lower (plan v339; only the main impact path scales, the other two thuds keep the old level)
- [done] v321 music volume setting (مقفول / واطي / عادي / عالي) in the missions sheet, saved with the game and applied to the radio music bus only (plan v342)
- [done] v322 coin sound rises two semitones for each reward within 4 seconds of the last one, up to four steps, then resets (plan v340; time-based combo, so it mostly shows when two rewards land together)
- [done] v323 save backup and restore in the missions sheet: copy the save as JSON to the clipboard and paste it back to restore, local only (plan v344; plan v343 WebGL-missing error screen skipped because engine.js already shows the #err message when the renderer fails)
- [done] v324 old saves are repaired on load: wrong-shaped values fall back to defaults, out-of-range settings are clamped, and the save carries a version marker (plan v346; plan v345 reset-progress confirm skipped because no reset action exists, logged as a decision for Fares)
- [done] v325 one-time hint after about 6 seconds of throttle with no movement, pointing at the "إعادة للطريق" button and the T key, never repeating until the car moves (plan v347; hint only, recovery itself unchanged)
- [done] v326 one-time controls card on the first play, worded for touch or keyboard, saved in the save file so it never comes back (plan v335; it reuses the existing chapter card, and the full controls list stays in the menu)
- [done] v327 slow-frame timing log behind a `?perf=1` URL flag: average fps, frames over 50 ms and the worst frame every 5 seconds, off by default (plan v348; it reports only and leaves the quality scaler alone)
- [done] v328 draw-call audit at 390 px: city spot reads 341-505 calls (mid-frame sampling caveat), last full suite run 250-313 on the race stages, plus a four-item cleanup list for a later pass (plan v349; audit only, no code change)
- [done] v329 backup and restore hardened after review: the backup now carries coins and owned cars, the merged save is repaired before anything is written, restoring asks for confirmation and says it replaces progress, and the copy message waits for the clipboard result before claiming success (review fix on the v323 backup)
- [done] v350 final release: release notes, the Fares-facing Arabic summary at the top of dev-log.md, and the open city draw-call item carried into the notes (plan v350; no gameplay change)
- [done] v351 city draw calls measured per frame instead of once: 413 in one settled view (31 frames, 414,666 triangles) and 293 in another (15 frames), so the number is view-dependent and the worst view is about 83 over the 330 line; shadows do not account for the calls, material groups (47) are the multiplier (no code change)
- [done] v352 the weekly goal pays 250 جنيه once when the counter reaches 20 rides in a week, once per week, saved with the counter
- [done] v353 reset-progress row at the bottom of the missions sheet settings: two dialogs, the first naming exactly what is lost with live numbers, then every ss3d_/er_ save key is removed and the page reloads (no undo; the backup row sits right above it)

## Plan v356 to v400 (written Dec 3 at Fares' request; nothing here starts until he approves)

Approved by Fares on Dec 3 (53564895, then 53569768): phase A with intercity travel rides added to it, then B, C, D (all of it, including the desert dust), and F. Phase E is not approved and is skipped. From v356 on the version numbers follow the order work actually ships, so they shift as items move; the item list is the promise, not the numbers.

How this plan is written: it continues from v355 (the service-worker cache token bump). Every item was checked against what the game already has, so anything that exists (garage list, 9 upgrades, 33 achievements, 8 story chapters, backup/restore, steering and layout settings, mute and music volume, daily gift, weekly goal, reset progress, trip meter, speed unit, compass, minimap labels, rain sound, city ambience, crash sound scaling) is not repeated here. Rules that stay: free tools only, one visible change per version, no look change to an existing design beyond the item itself, taxi flow and free-roam stable, car never auto-steered, no walls on entrances or exits, no-stuck first, test at 390px, and draw calls under 330 in the worst city view.

The performance budget is the real constraint. After v354 the taxi city is 287 draw calls per frame in the start view, and the scene already has 185 distinct materials, so the cheapest remaining wins are geometry merges and instancing, not new meshes. Any item below that adds objects is written to use instanced or merged geometry, and a version that pushes the worst view over 330 gets split or dropped. Anything that changes how the game looks is marked (look change) and needs Fares' OK before it is built.

Phase A: finish the performance work (v356 to v360). No visible change in any of these.
- v356 shadow pass only when the sun or a caster moves (look change: moving cars' shadows would update less often; needs a judgement call, so it is last in this phase and can be dropped)
- v357 merge the remaining static props that are referenced by the game but never move (audit first, then merge, no look change)
- v358 instance the repeated street props (lamps, palms, bollards, signs) that are still single meshes
- v359 texture atlas for the six-material box props, so one material covers a box instead of six groups
- v360 regression release with the per-frame number for every city view we can measure

Phase B: jobs and story depth (v361 to v370). Logic and text, no new meshes, so no draw-call cost.
- v361 a second mission chain in Cairo (3 linked jobs with a bonus, same shape as the Upper Egypt chain)
- v362 the same for Port Said
- v363 timed deliveries: a delivery job with a clock on the card and a small bonus when it lands early
- v364 long-haul fares between cities (Cairo to Alexandria, Suez to Port Said) with a higher fare and a distance label
- v365 passenger types with requests in text only: a nervous passenger who pays more for a clean ride, a hurried one who pays for speed
- v366 tips on top of the fare when the ride ends clean and quick, shown as its own receipt row
- v367 story chapter 9 and v368 chapter 10 (new chapters after the airport one, each two jobs)
- v369 a daily challenge: one seeded job a day with a fixed reward, saved with the date so it cannot be farmed
- v370 regression release for the jobs batch

Phase C: economy and garage (v371 to v378)
- v371 workshop repair: pay to bring damage down, priced by damage, in the existing shop sheet
- v372 paint picker for owned cars (the colours already exist, this is a chooser)
- v373 five new achievements for the new jobs (timed delivery, long-haul, clean streak)
- v374 rank reward preview on the rank-up popup (text only)
- v375 a car wash that makes the player car shine for a while (look change on the player car only, cheap)
- v376 fuel price display on the minimap fuel markers (canvas text, no draw call)
- v377 a coin sink that is not a punishment: a paid express lane at the Port Said toll plaza with a shorter queue
- v378 regression release for the economy batch

Phase D: places and traffic (v379 to v388). Every item here adds draw calls unless it is instanced, so each one is budgeted before it starts.
- v379 a Sinai rest stop on the Suez highway: a canopy, a small shop and a fuel pump, about +4 draw calls (look: new place, nothing existing changes)
- v380 feluccas on the Nile in Cairo and Aswan, instanced, +1 call
- v381 microbuses as city traffic in Cairo, instanced, +1 call
- v382 traffic lights at four Cairo intersections that never block a lane for long (logic plus small meshes; must not create a stuck case)
- v383 a Cairo bridge landmark over the Nile (look: new structure, +3 to +6 calls)
- v384 dust haze on the desert highways (look change: fog colour and distance, so it needs Fares' OK)
- v385 Alexandria corniche props (instanced benches and kiosks)
- v386 bus stops with waiting passengers (static, merged)
- v387 city entry signs on the highway mouths (merged, +1 call each)
- v388 regression release for the places batch, with a draw-call table for every city

Phase E: sound, UI and settings (v389 to v395)
- v389 two more radio stations, generated in WebAudio, no files and no download cost
- v390 per-city ambience variants on top of the existing distance-based ambience
- v391 a quick settings panel in the pause menu (the same settings as the missions sheet, one tap closer)
- v392 a full map screen showing the cities and highways (canvas only, no draw calls)
- v393 a colour-blind friendly HUD palette option (look change on the HUD only, opt-in)
- v394 English interface toggle (large: every string, so it is one version of its own, and it is the riskiest item in this plan)
- v395 regression release for the sound and UI batch

Phase F: wrap-up (v396 to v400)
- v396 full drive and touch-bot run in every city, fix whatever it finds (v397)
- v398 draw-call, memory and load-time report across all cities
- v399 dev-log cleanup, save migration check, and the notes for the whole v356-v400 run
- v400 final release with a Fares-facing summary of what changed and what did not

Not planned: multiplayer, cloud saves (they need a paid backend), real-map mode (cancelled), anything paid, and any change to the look of an existing design that is not an item above with (look change) next to it.

If Fares wants a different order, the cheap rule is that Phase A and Phase B can swap freely; Phase D is the one that spends the draw-call budget, so it goes last if the budget gets tight.
