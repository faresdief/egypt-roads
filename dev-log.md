# Egypt Roads — dev log

Notes kept so a restart loses nothing. Update this file with every shipped version.

## ملخص لصالح (v288 → v350)

- الإعدادات بقت في ورقة "المهام": حساسية الدركسيون (خفيف / عادي / تقيل)، وضع اليد الشمال، أزرار أكبر، خط HUD أكبر، مستوى الموسيقى، والكتم بيتفضل محفوظ بين الجلسات.
- الصوت بقى حي: صوت مطر بيخف مع الجو، دوشة المدينة بتقل بره البلد وعلى الطرق السريعة، صوت الخبطة بيكبر مع السرعة، وصوت العملة بيطلع نغمة أعلى مع الكومبو.
- الحفظ بقى أأمن: الحفظ القديم بيتصلح لوحده، فيه نسخة احتياطية بالنسخ واللصق (بتشمل الفلوس والعربيات)، والاسترجاع بيسأل قبل ما يستبدل تقدمك.
- لو العربية اتحشرت، بعد ثواني بتظهرلك رسالة تقولك اضغط "إعادة للطريق". وأول مرة تلعب بيظهر كارت صغير بيشرح التحكم.
- فيه مفتاح تشخيص اختياري `?perf=1` بيوري fps والفريمات البطيئة على الشاشة، عشان تعرف لو الأداء تعب على موبايل معين.
- الحاجة المفتوحة: على مسارات السباق الرسم تحت الحد بأمان (آخر تشغيل كامل لـ v350: أقصى 282 من حد 330، والاختبارات كلها نجحت 34 من 34). لكن في المدينة الرسم بيعمل 341-505 نداء رسم على 390px، يعني حوالين الحد أو فوقه، والقياس ده مش دقيق لأن المتصفح في السيرفر بيشتغل بطيء. فيه لستة تنظيف مكتوبة في قسم v328.
- قرارات مستنية رأيك: مكافأة "هدف الرحلات الأسبوعي" بتدي فلوس بس من غير بونص عملات، وزرار "مسح التقدم" مش موجود في اللعبة فمسألتك عنهوش.

## Build and publish

- `index.html` is generated. `python3 build.py` splices `styles.css` and the 10 module
  scripts (order is in `build.py`) into it; `python3 build.py --check` verifies it is in
  sync. Never edit `index.html` by hand.
- Bump `CACHE` in `sw.js` on every release. Current: `er-v350`.
- Publish: upload `index.html` + any changed module + `sw.js` through the GitHub web
  uploader on a new branch, open the PR, merge, wait ~60 s for Pages, then verify the
  live `sw.js` cache name and that the live `index.html` matches the local build byte
  for byte.
- Never touch `.github/workflows`.

## Map constants (`roam.js`)

- `NB=11` street grid, `PITCH=120`, `sc(i)=(i-NB/2)*PITCH`, street half width `HWN=8`,
  boulevard row `BLV=6` with half width `HWB=15`.
- City bounds and the perimeter wall are `this.bounds`. Buildings and other solid
  footprints go into `this.bl[i*100+j]` through `rects(i,j)`; collision walks the 3x3
  blocks around the player.
- Desert: sand road west from street `j=1` (`sc(1)`) to the pyramids; Nile water strip
  just outside the west wall at x -694..-774; pyramids gate on the far bank at x -812.
- `Geo` is the merged-geometry helper (boxes + quads, vertex colours, one mesh = one
  draw call). Use it for anything repeated.

## Version log

- v45–v49: street name signs, Pyramids road, Giza pyramids + minimap marker, shop fronts.
- v50: standalone Giza desert, sand road, pyramids gate.
- v51: traffic 16 → 20 with a 40% bias to the boulevard row (draw calls 208 → 298).
- v52: traffic concentrated near the player — 16 cars (10 coarse / 6 low), spawn 80–250 m
  from the player, recycle past 330 m, sub-mesh detail LOD at 50 m. Draw calls back to
  ~208.
- v53: Nile bridge (tied arches over the river on the desert road) and two footbridges
  over the boulevard, all merged into 2 meshes (+2 draw calls). Pyramids gate moved to
  the far bank; median trees leave a gap where the footbridges land; footbridge towers
  and stairs got collision rects.
- v54: gentle curves. `WR(x,z)` in `roam.js` bends the world by up to ~4 m with two long
  sine waves (period ~450 m and ~1000 m). Every static mesh is warped once at build time
  (instanced meshes through their instance position), long planes and boxes are
  tessellated so they bend smoothly, and the camera, moon light, cars, peds, job markers,
  incidents and rain are warped in JS. Physics, collision and the minimap stay on the
  straight grid: the road bends visually, the driving line stays straight. Dynamic cars
  only warp while roam is running (`S.WRon`), so the garage preview is unaffected.
  Cost: +11k triangles from tessellation, draw calls unchanged.

## Performance rules

- Draw calls are the metric that gets checked. Measure the delta of a feature by hiding
  its meshes and re-rendering (`probe.mjs`: reads `renderer.info.render.calls` with the
  meshes on and off).
- A traffic car costs ~12 draw calls. Keep the car count and the LOD radius capped.
- Test at 390x844 (mobile width).

## Next

- v55: minimap roads, cars, lights and markers drawn through `WR` (roads are 40 m polylines), so the minimap curves like the world.
- v56: lit rails on footbridges and lit end posts on the Nile bridge (merged into the existing LIT mesh, +0 draw calls).
- v57: outer districts get distinct tints (NE cool blue-grey, SW terracotta, S/SE soft green); core, mid, old and Zamalek tints untouched. Tint only, +0 draw calls.
- v58: Nile bridge gets lit hanger lamps along both arches and a thin lit strip under each deck edge (merged into the existing LIT mesh, +0 draw calls).
- v59: nine feluccas (hull, mast, two sails) float on the Nile, merged into one mesh (+1 draw call, static, culled by frustum). Decorative only, no collision.
- v60: riverside lamps every 40 m along the Nile bank (pole + lit head, merged into the bridge meshes, +0 draw calls). Decorative, no collision.
- v61: free-look camera. Drag on the 3D view (touch or mouse) orbits the chase camera around the car (yaw, plus a little pitch). It eases back behind the car 1.2 s after release. Only active in chase view and only on the canvas, so the wheel and buttons keep their own pointers. +0 draw calls.
- v62: double-tap on the 3D view brings the free-look camera back behind the car right away (a short tap that did not drag; a single tap does nothing). +0 draw calls.
- v63: each felucca gets a small lit lantern on its mast top (merged into the bridge LIT mesh, +0 draw calls).
- v64: feluccas bob gently on the water (mesh y +-0.1 m, sine on game time). The mast lanterns live in the bridge LIT mesh and stay still, which is under 10 cm of drift. +0 draw calls.
- v65: mouse wheel over the 3D view zooms the chase camera (0.65x to 2.2x of the normal distance, stays until changed). Chase view only. +0 draw calls.
- v66: two-finger pinch on the 3D view zooms the chase camera (same 0.65x to 2.2x range as the wheel). A pinch never orbits; orbit resumes after all fingers lift. +0 draw calls.
- v67: the chase-camera zoom (wheel or pinch) is remembered in localStorage key `er_camz` and restored on the next visit (validated to 0.65-2.2, falls back to 1). +0 draw calls.
- v68: one-time hint popup ("drag the screen to look around the car") 25 s into the first roam session, then never again (localStorage `er_camhint`). Uses the existing popup. +0 draw calls.
- v69: desktop key V resets the free-look camera: swings back behind the car fast and sets zoom to 1x (and saves it). KeyV was unused (C view, T unstick, R repair, J skip). +0 draw calls.
- v70: six more feluccas on the Nile (15 total), same merged mesh and same lantern/bob, so +0 draw calls (a few hundred triangles).
- v71: README gets a short camera-controls section (docs only, game files unchanged, live stays er-v70).
- v72: a moon in the night sky (one soft sprite, fixed sky direction, follows the camera, fog off). +1 draw call.
- v73: 700 faint stars in the night sky (one Points object, fixed seed, follows the camera horizontally, fog off, 2.6 px). +1 draw call.
- v74: occasional shooting star (one sprite, streaks across the upper sky for ~1 s every 12-28 s). +1 draw call.
- v75: blinking red aviation beacon on top of the Cairo Tower (one glow sprite, blinks about every 2 s). +1 draw call.
- v76: soft clouds drifting in the night sky (26 soft puffs in one Points object, follows the camera, spins very slowly). +1 draw call.
- v77: red blinking roof beacons on the tallest towers (buildings 66 m and up, one Points object, offset blink from the Cairo Tower beacon). +1 draw call.
- v78: golden light-show beams over the three big Giza pyramids (one additive Points object, gentle pulse). +1 draw call.
- v79: stars twinkle (the 700 stars are split into two Points objects that fade in opposite phase over about 3.7 s). +1 draw call.
- v80: moonlit glints on the Nile (900 small points on the water, one additive Points object, gentle pulse). +1 draw call.
- v81: Egyptian flag on a pole at the top of the Cairo Tower (one plane, waves gently). +1 draw call.
- v82: small flags on the opera, mosque, taxi hub and airport tower (four quads merged into one mesh, static). +1 draw call.
- v83: camel caravan of six camels beside the Giza pyramids (boxes merged into one static mesh, one collision rect). +1 draw call.
- v84: rooftop neon signs (6 on the tallest towers, four words from one canvas atlas) on the tallest towers, one merged emissive mesh. +1 draw call.
- v85: the camel caravan now walks slowly back and forth (about 0.9 m/s over 12 m, turns around at each end, small bob). +0 draw calls.
- v86: rooftop neon signs flicker now and then (material opacity only, brief dips about every 9 s, gentle shimmer between). +0 draw calls.
- v87: strings of warm festival lights hung across 16 streets in the old district (glow points in one Points object, soft shimmer, height 6.6-8.2 m so cars pass under). +1 draw call.
- v88: drifting sand dust over the Giza plateau (140 soft tan points in one Points object, slow wind drift with a gentle rise and fall, wraps inside a 200x120 m box). +1 draw call.
- v89: a flock of 36 pigeons circling over the old district (one Points object, slow orbits at 15-24 m with a wing-beat bob). +1 draw call.
- v90: steam rising from street vents at about 30 intersections (4 soft puffs each in one Points object, rise 5.5 m and fade, CPU-updated). +1 draw call.
- v91: pedestrians strolling along the sidewalks (about 90 simple figures in one InstancedMesh, each walks back and forth along one block side at 0.7-1.4 m/s, small bob). +1 draw call.
- v92: fireflies along the Giza sand road (160 yellow-green points near the ground in one Points object, each wanders and twinkles on its own beat). +1 draw call.
- v93: lit Ferris wheel on the west bank of the Nile (96 rim lights, 12 spokes and 12 coloured gondolas as glow points in one Points object, radius 34 m, turns once in about 52 s). +1 draw call.
- v94: lit cruise boat sailing along the Nile (deck windows, hull lamps, mast and red stern light, about 60 glow points in one Points object, 5 m/s, wraps far away at the ends). +1 draw call.
- v95: paper scraps tumbling along the streets (450 small flat quads in one InstancedMesh, each drifts 1.2-3 m/s along a street edge, hops and tumbles, scales in and out so it never pops). +1 draw call.
- v96: moths fluttering around the street lamps (about 1500 small bright points in one Points object, three per lamp on every third lamp, only lamps within 150 m of the camera are updated). +1 draw call.
- v97: stray cats trotting along the curbs (about 70 small orange boxes in one InstancedMesh, each walks a block side back and forth with eased pauses at the ends and a tiny bob). +1 draw call.
- v98: occasional light rain shower around the car (280 thin streaks in one LineSegments object that follows the camera, a shower of about 45 s every 5 min that fades in and out, otherwise hidden). +1 draw call only while it rains.
- v99: bouncing orange balls near the street edges (one InstancedMesh, 90 balls, sphere 10x8, bounce along z). +1 draw call.
- v100: drifting colored balloons above the street edges (one InstancedMesh, 72 balloons, per-instance colour, unlit). +1 draw call.
- v101: cyclists riding along the sidewalks (one InstancedMesh, 54 boxy riders, per-instance colour, back and forth). +1 draw call.
- v102: puddles on the road surface (one InstancedMesh, 240 flat blue-grey discs, static). +1 draw call.
- v103: amber road studs (cat's eyes) every 12 m beside each street's centre line (one InstancedMesh, 828 studs). +1 draw call.
- v104: wind-blown sand specks drifting across the road near the camera (one Points object, 140 specks). +1 draw call.
- v105: painted lane arrows before each junction (one InstancedMesh of flat arrow shapes). +1 draw call.
- v106: warm light pools on the road under every street lamp (one additive InstancedMesh). +1 draw call.
- v107: pedestrians walking across the zebra crossings (one InstancedMesh, ~430 walkers, per-instance colour). +1 draw call.
- v108: colored confetti drifting down around the street near the camera (one Points object, 160 pieces). +1 draw call.
- v109: delivery scooters riding along the road shoulders (one InstancedMesh, 90 boxy scooters, bright per-instance colours). +1 draw call.
- v110: vendor carts rolling slowly along the curbs (one InstancedMesh, 54 boxy carts, bright per-instance colours). +1 draw call.
- v111: passengers hopping at the curb to hail the taxi (one InstancedMesh, 108 tall bright figures, bobbing). +1 draw call.
- v112: orange pulsing traffic cones at junction corners (one InstancedMesh, 4 per junction). +1 draw call.
- v113: coloured barrels rolling along the road shoulders (one InstancedMesh, 63 barrels). +1 draw call.
- v114: wobbling inflatable tube dancers near junction corners (one InstancedMesh, per-instance colour). +1 draw call.
- v115: street-corner market umbrellas (pole + canopy, one InstancedMesh, per-instance colour, static). +1 draw call.
- v116: colourful street kiosks at junction corners (one static InstancedMesh, per-instance colour/height). +1 draw call.
- v117: kerbside market stalls along block sides (one static InstancedMesh, per-instance colour/height). +1 draw call.
- v118: street-corner sign boards on poles (one static InstancedMesh, per-instance colour). +1 draw call.
- v119: spinning cross-arm pinwheel poles at street corners (one InstancedMesh, per-instance colour, CPU spin). +1 draw call.
- v120: gameplay: collectible gold coins along the avenues (+5 each, respawn after 30 s, one InstancedMesh, only coins within 150 m shown). +1 draw call.
- v121: coin combo: collecting coins within 4 s of each other builds a streak, x2 from 5 coins, x3 from 9 coins. No new draw calls.
- v122: daily mission "collect N gold coins" (N=20/30/40, reward 140) added to the daily mission pool; coin pickups count toward it. No new draw calls.
- v123: gold coins shown as small yellow dots on the minimap (only uncollected, within 240 m). No new draw calls.
- v124: blue coin-magnet orbs (every 13th coin spot, bigger, respawn 60 s): pick one up and coins within 45 m are collected automatically for 15 s. No new draw calls.
- v125: lifetime coin counter (d.coinsN) with two new achievements: 100 coins (+150) and 500 coins (+400). No new draw calls.
- v126: near-miss bonus: passing within ~2-3.5 m of traffic at speed (>7) pays +4 جنيه (3 s cooldown). No new draw calls.
- v127: daily login gift: first session each day pays 20 جنيه x streak day (max 7 days = 140), popup after 5 s. No draw calls.
- v128: drift bonus: a sustained slide (side speed >2.5 at speed >8) of 1.2 s or more pays about 8 جنيه per second, max 60, popup when the slide ends. No draw calls.
- v129: checkpoint rings: a glowing pink ring (one Mesh) appears ~190 m ahead on the nearest avenue; drive through for +30 جنيه and the next one spawns. +1 draw call.
- v130: ring streak (rings within 40 s of each other add +10 each, max +50) and a pink ring marker on the minimap. No new draw calls.
- v100 candidates: more distinct districts, or a second Nile crossing (needs a road to it).
- v131: achievements for rings (20/100) and 130 km/h top speed.
- v132: daily mission 'pass N rings' added to the mission pool.
- v133: near-miss achievements (25 / 100 near passes).
- v134: daily missions 'N near passes' and 'N drifts' in the mission pool.
- v135: drift achievements (20 drifts, one 5 s drift).
- v136: clean-driving streak bonus: every 45 s of driving without a collision pays +25, rising to +75.
- v137: achievement for 3 minutes of clean driving (4 streak steps).
- v138: magnet 5 s warning popup and a 10-magnets achievement.
- v139: login streak achievements (3 days, 7 days).
- v140: coin chain achievements (12 and 25 coins within 4 s gaps).
- v141: rain bonus: coins pay double while it rains.
- v142: fix: hailers and dancers are now small person figures (legs, torso, arms, head, one merged geometry); removed rolling barrels, drifting litter squares and flat spinners that looked like stray boxes and cylinders.

## Ring Road / highways plan (v143+)
Findings: grid is 11 blocks, pitch 120, half-size 660; streets 16 wide, boulevard (z=sc(6)=60) 30 wide. Player is boxed by this.bounds (x0 about -682, x1 about 667, z about +-682). West of x0 is the Nile and a desert road (this.desR, collide() clamps the player to the rect list D). Traffic agents (this.ag) are full car meshes on grid lines, 16 at most, so dense traffic needs instanced cars, not agents.
Plan: build the Ring Road outside the east edge as a straight N-S carriageway at x=780 (z from -700 to 700), 3 lanes each way (3.7 m lanes, 4 m median, shoulders, guard rails, gantry signs 'الدائري'), joined to the city by 3 connector roads on the east ends of avenues. Extend bounds with a D-rect list like the west desert road. North and south arms follow as later steps. Traffic: instanced cars (about 60), one InstancedMesh per body type, moving at 20-28 m/s, lane keeping, no stops.
v143 road + signs + connectors + minimap; v144 dense flowing instanced traffic; v145 north/south arms and ramps; v146 highways to other cities.

## v143 Ring Road step 1
East Ring Road at x=780 (z -700..700): 3 lanes each way, yellow-lined median with rails, edge rails, 24 median light poles, 3 gantries with 'الدائري' signs, 3 connectors (avenues j=2, boulevard 6, 9). Player clamped to ring+connectors (collide), median rail collision, walls with gaps, minimap lines. +8 draw calls. No traffic yet (v144).

## v144 Ring Road traffic
156 instanced cars (one draw call, 26 per lane, 6 lanes, 20-27 m/s, right-hand traffic, positions are a pure function of time so they never stop), only updated when the player is within 480 m of the ring; player collision; minimap dots. Cars fade out (scale 0) at the ends of the strip and reappear at the other end.

## v145 Ring Road north/south arms
North (z=-780) and south (z=+780) arms 30 m wide (3 lanes each way, median, rails) joined to the east strip (extended to z +-795); 3 N/S connectors each (avenues 2, 5, 8); 'مخرج نزلة' exit signs on posts before each connector (east, north, south); arm traffic 264 cars (one instanced mesh, time-function positions); collision, minimap lines and dots. West end stops at x=-675 (v146: elevated viaduct over the Nile to close the loop). ~+4 draw calls.

## v146 Ring Road closed (west bridge strip)
West strip at x=-735 over the Nile: same 3+3 lanes, median, rails, poles, bridge slab and 72 piers in the water, traffic (156 cars, instanced). Arms now run x -720..765 and open into it, so the loop is closed (O). Deck is level with the road (flat physics). No exits on the west. collide(): ring clamp also covers x<B.x0 near the strip, desert-road crossing at z=-540 kept. About +8 draw calls.

## v147 Highways
Two 2.2 km highways: Alexandria desert road north from the north arm at x=-60 (z -795..-3000) and Suez road east from the east strip at z=60 (x 795..3000). 3+3 lanes, median, rails, poles; gantry signs (Alexandria 220 km / Suez 134 km / Cairo return), speed-limit signs every 500 m (decor), welcome gates with end walls, 288 instanced cars (one mesh, time-function positions, 25-31 m/s), collisions, minimap. Four draw calls (road, furniture, signs, cars). Distances on signs are the real-world ones; the roads are short.

## v148 Laps + entrance fix
Ring lap counter (sector tracking E,N,W,S,E), achievements lap1/lap5/lap20, daily mission 'lap', rewards +150 first lap then +60. Fix: ring medians were collision walls blocking the Pyramids desert road (west strip, z=-540) and the Alexandria/Suez highway mouths; medians now have gaps (visual and collision). Measured ring surface y=0.3 vs ground -0.03 (ground level). No draw-call change.

## v149 Highway speed-run
Time trial on the Suez (east) and Alexandria (north) highways: enter the highway mouth at speed to start, reach the far end (2.1 km) within 75 s. Reward 150 + 4 per spare second; progress popups every 20 s; cancels if you leave the road or turn back. Achievements hw1 (finish) and hw60 (under 60 s), daily mission 'hw', best time saved. Logic only, no new geometry, draw calls unchanged.

## v150 Ring Road crossings
The medians were continuous collision walls on all four sides, so you could not reach the opposite carriageway. Added 20 m U-turn/crossing gaps every ~200 m (east 7+Suez, north/south arms 6 each, west strip 6+Pyramids), in the visual median, median rails and collision. Probe: crossing the median at each gap is clear (only edge nudges), non-gap controls are blocked. Draw calls unchanged.

## v151 Wide highways
Alexandria and Suez highways widened from 3+3 to 6+6 lanes (50 m, was 30 m): new lane texture, rails, gantries, signs (18 m wide), end gates, minimap width, ring outer walls/median gaps opened to the new mouth (86 m wide), collision clamp. Traffic doubled to 576 cars (still one instanced mesh, 24 per lane, speeds 24 to 32 m/s). Probe: lateral scans at 3 distances open exactly across the 51 m road, long drives down the centre and both mouths are clear, draw calls unchanged.

## v152 Rounded corners (real O)
The ring corners are now quarter circles (R 150 m centre line, 30 m road) instead of 90 degree squares. Straights trimmed to z +-630 (east, west) and x -585..630 (north, south arms); four arcs join them. Arc road, median, rails, poles/lamps, 120 instanced cars (own mesh), minimap strokes, radial collision (inner/outer edge, median), car collision, lap sectors by angle. Probe: every lane on every arc clear, median/edges blocked, crossing gaps/highways unchanged, lap counter still counts a full loop. About +5 draw calls near corners only (road, median, rails, poles, lamps, cars). Next: raise the loop on the city edge with ramps, angled on-ramps, highway slip road.

## v153 - Raised Ring Road
- Ring loop lifted 6 m on piers/pillars; climbing ramps on connectors and on the Alexandria/Suez highway starts (skirt walls on ramps).
- New height support: roam.hY(x,z) drives player/agent car y and camera. Car does not pitch on ramps; skid fx stay at ground level.
- +2 draw calls. Next: angled merge ramps + small right-turn slip onto highways.

## v154 - Angled merge on-ramps (east side)
- The three east connectors (z -420, 60, 420) now bend about 33 degrees over the last ~72 m and meet the raised ring at an angle instead of 90 degrees (roam.conZ). Road mesh, collision (stepped 4 m rects), height (hY) and ramp skirts all follow the bend.
- Probe160: every sample inside the bent road is clear, every sample outside is blocked. Draw calls unchanged.
- Remaining: north/south connectors still meet the ring at 90 degrees; small right-turn slip onto Alexandria/Suez highways.

## v155 - Angled merge on-ramps (north/south)
- The N/S connectors (x -420, -60, 300, both arms) now bend about 33 degrees over their last ~73 m (roam.conN) and meet the raised ring arms at an angle. Mesh, stepped collision rects, hY and skirts follow the bend.
- Probe161: inside the bent road 0 blocked, outside blocked. Draw calls unchanged.
- Remaining: small right-turn slip onto Alexandria/Suez highways.

## v156 - Parallel slip lanes (east ring connectors)
- East connectors (z -420, 60, 420) now fork at x=700 into two 10 m lanes (one each way, so both entrance and exit exist) that curve (R=60) and run alongside the raised ring on its inner side for ~80 m, then taper into the ring edge. Climb is spread over the trunk and the curve (about 5.5 percent). Built from sample points: this.rampS (height), this.rampD (collision rects), this.rampSK (skirt walls, skipped on the ring-facing edge).
- Probe162: all 354 lane samples clear, trunk clear, outside blocked. +1 draw call.
- Remaining: same treatment for N/S connectors and the Alexandria/Suez entries; traffic braking.

## v157 - Parallel slip lanes (north/south ring connectors)
- The six N/S connectors (x -420, -60, 300 on both arms) use the same fork-and-curve parallel slip lane layout as v156 (replaced the v155 bend). Shared lists rampS/rampD/rampSK. Probe163: 1062 lane samples all clear, trunks clear, outside blocked. Laps probe still counts a lap.
- Remaining: Alexandria/Suez highway entries; traffic braking.

## v158 - Parallel slip lanes onto Alexandria and Suez highways
- Each highway now has two slip lanes (one each side of its mouth, so entrance and exit): they start beside the ring's outer edge (deck height), run ~70 m parallel to the ring, then curve (R=80) outward and merge into the 6+6 highway at a shallow angle, tapering to nothing inside the highway. Their height follows the highway start ramp so they meet it. The ring's outer wall was opened along the lane section (z -115..235 on the east, x -235..115 on the north).
- Probe163: 1290 lane samples clear. Laps probe still counts a lap. Note: straight through-travel from a city connector into the ring is blocked at the fork (x=700 / |z|=700) by design since v156; use the lanes.
- Remaining: traffic braking.

## v159 - Traffic braking on ring, arms, highways
- Ring (east, west, N/S arms), highway and corner-arc cars were pure functions of time. Added roam.brk(): each lane car has a static leader (same-speed lanes keep order); a car slows smoothly (starts at 16 m, stops at ~3 m gap) for the car ahead or, on ring/arm/highway lanes, for the player standing within 2.4 m of its lane. Implemented by shifting the car's phase, so no new objects, no draw calls.
- Probe164: player parked in a ring lane: the cars stop about 7 m (centre to centre) in front, followers queue at >=7.6 m, they resume when the player leaves. Laps probe still counts a lap.
- Not changed: city agent cars already brake for the player and cars ahead (agStep); they still enter 'ghost' mode after a 3.5 s stall. Corner arcs brake car-to-car only. Queues stay bunched after releasing (no relaxation yet).

## v160 - Minimap shows the slip lanes
- Minimap (east ring area): connectors are drawn up to the fork (x=700) and the parallel slip lanes are drawn from the rampS samples within view. No extra draw calls (canvas only).
- Remaining ideas: N/S arm minimap lanes, ghost-mode back-off for city cars, queue spacing recovery, Suez gantry pillar.

## v161 - Traffic spacing recovery
- roam.brk: after a queue releases, cars whose gap to the car ahead is under 80 percent of the lane's even spacing drift 10 percent slower until it recovers, so platoons spread out again (probe164: min gap 7.6 m back to 17.6 m in 60 s). Laps probe still counts a lap.

## v162 - Arm minimap shows slip lanes
- North/south arm minimap draws connectors up to the fork and the parallel slip lanes (and the Alexandria entry lanes) from rampS. Canvas only.
- Left as is on purpose: city-car ghost mode (it resolves intersection deadlocks; changing it risks gridlock).

## v163
- Cars now pitch to follow ring ramps and the raised ring (world.js updCar, slope sampled 3 m ahead/behind, smoothed). City cars unaffected (no extra work off the ring).

## v164 - Fork assist and road-end barriers
- Fares could not get past barriers. Driving straight into any ring fork (3 east, 3 north, 3 south, including the boulevard) stopped dead at the gore tip. New roam.forkAssist(): the car is guided along the slip lane onto the ring, on the side it already leans to, else the steered side. Straight drives from all 10 test starts now end on the ring at speed.
- City avenues with no ring connector ran into the ring wall; now a road-end barrier (1 instanced mesh, solid) stops the car at the city edge (x or z = +-663).
- Test: /downloads/t/suite.mjs 34 checks, probe176 straight-drive from every connector.

## v165
- Boulevard median (z=60) is now drawn in separate pieces with open gaps at every cross street. Before, one long slab was drawn across the gaps, so it looked like a barrier across the road even though physics was open (66 of 66 crossing drives pass).
- Fork assist only runs when the player is not steering (steer < 0.3), so it never fights the wheel.
- Suite 34/34, draw calls 244-264.

## v166
- Removed the fork assist completely: the road never steers the car. The player steers.
- Wall and zone-edge contact now rotates the car along the wall a little (wallAlign), so a car scraping a wall slides on instead of wedging at an angle.
- Test: a bot that only steers (pure pursuit, angled and offset starts, both slip lanes, 3 east connectors) reaches the ring 180/180. Suite rerun for draw calls.
- Known: driving straight into the divider tip of a fork still stops the car there (needs a steer to one lane).

## v167
- Fork lips fixed: where each connector trunk meets its first slip-lane rect, the lane edge was 0.6 m inside the trunk wall, so a car scraping the wall caught on a step. Filled for the 3 east and 6 N/S connectors.
- Wall slide: wallAlign keeps one tangent side while in contact (no flip-flop), rotation allowed up to speed 25.
- Tests: angled wall scrapes (hold gas, no steer) N/S 0 of 96 stuck, east 2 of 48 stuck (was 33 of 48). Steering-only bot reaches the ring 180/180. Suite 34/34, draw calls 244-312.
- Known: driving dead straight into the divider tip still bumps and crawls past (about 5 s), with no steering help.

## v168
- Safety net (stuckNet): if the gas is held and the car moves less than 3.5 m in 1.6 s inside a ring fork zone, it hops 9 m along the nearer slip lane at speed 8 and shows a short popup. Outside forks it only helps when the car has not moved 1.2 m, is almost stopped and just touched a wall: it pushes it 3 m off the wall and along it.
- Touch-like test: gas held, taps of 0.1-0.35 s at random plus pursuit steering, 180 starts (3 east connectors, offsets -6..6, angles -0.3..0.3, both lanes): 0 stay stuck (8 before the net). Angled scrapes: east 0/48, N/S 1/96 (a building).
- Tried an open gore ramp between the lanes (hY + mesh + collision). The ring embankment visuals did not match, so I removed it. Divider tip is unchanged.

## v169 (fork junction rebuilt without divider)
- Fares: the white divider/gore at the ring fork still blocked him. The gore between the two slip lanes is now a real road surface (one mesh, same height as the lanes), with matching ground height and collision. No divider, no tip, no step: the connector opens into one wide road that splits into the two slip lanes.
- Fork-zone teleport hop in stuckNet removed (the road never moves the car). Only the generic wall-push remains.
- Touch-like bot 0/180 stuck. Angled scrapes: N/S 1/96 (a building), east 1/48 (traffic on ring).

## v170 (open ring median at the ramps, smooth fork walls)
- Fares: the ring median still closed the ramp entrances/exits. The median is now cut open across the full width of every connector (east z=-420, 60, 420; N/S x=-420, -60, 300) and the Alexandria/Suez highway junctions, visual and collision.
- The slip-lane outer edge was a staircase of squares that caught the car at shallow angles. It is now a smooth circular wall (R 55 around the lane centre), so the car slides along it. Ring-to-city stuck cases in a straight-gas probe dropped 102/162 to 48/162, and nearly all of the rest end outside the fork.
- Touch-like bot 0/180, angled scrapes N/S 1/96 (building), east 0/48.

## v171 (Pyramids road under the west ring)
- Fares: the road toward the Pyramids rises into the Ring Road and he crashes into it.
- Cause 1: the ring's west deck height (6 m) applied to the whole deck footprint, including the Pyramids road that passes underneath at z=-540. The car was lifted to deck height under the ring. The road corridor (+-9.6 m) now stays at ground level.
- Cause 2: the west median gap was only 20 m wide, and its ends caught a car that drifted to the road edge. The gap is now 80 m wide (z -580..-500), visual and collision.
- Drive test with a touch-like bot along the road: median contacts 139 to 0. Remaining contacts are the normal road-edge walls of the 16 m corridor.

## v172 (west ring passable at the Pyramids road crossing)
- Fares: on the ring itself near the Pyramids road he could not pass and crashed.
- Cause: the Pyramids road corridor (z -549..-531) is clamped to +-8 m of the road for any car at the west ring's x range, and v171 dropped the ring's height to 0 inside the corridor. A car ON the ring deck therefore hit an invisible wall across the ring at z=-548/-532 and was dropped to ground height.
- Fix: the game now tracks whether the car is on the ring deck (entered the deck footprint outside the road corridor). A car on the deck keeps deck height (6 m) across the crossing and skips the road-corridor clamp and the bridge wall rects. A car coming along the road stays on the ground and under the ring.
- Touch-like bot driving the ring through z=-540, both directions, 30 runs: before 30/30 stopped near z=-533; after 26/30 pass, the others are random-jerk runs. Traces show hY 6 across the crossing.

## v173 (roadmap item 179) - road names in Real Cairo mode
- Real Cairo mode now shows the name of the road you are on (from the OpenStreetMap data already in realmap-data.json, 217 named roads) in a small pill above the speed box. DOM only, no new draw calls. Shows nothing when off road or the road has no name.
- Roam (the city) already had green street-name boards, Pyramids road board and Ring gantry signs, so nothing was added there.
- Roadmap items 173 to 178 (driving checks) found no hard wedges and shipped no code. See ROADMAP.md.

## v174 (roadmap item 180) - minimap position marker
- The orange position triangle on the minimap now has a thin white outline so it stands out from the white traffic dots on the Ring Road. Canvas only, nothing else on the minimap changed (ring, ramps and streets were already clear in a 390px check).

## v175 (roadmap item 181) - Pyramids car park bays
- The Pyramids car park (circle at x -1345 beside the Pyramids road) now has painted parking bay lines on both sides of the road: one flat transparent plane (canvas texture), no collision, road corridor left clear. Gate with the "الأهرامات" board, palms, lamps, Sphinx and pyramids were already there and are unchanged. Real site layout was not traced from a map, this is a small visual touch only.

## v176 (roadmap item 183) - real-map edge lines
- Real-map mode: wide roads now have thin white edge lines next to the existing centre line. Same merged mesh, no extra draw calls, no collision change. Kerbs were skipped (bridges already have parapets; plain kerbs would change the look).

## v177 (roadmap items 194 and 195) - lighter first install
- Item 194: scene audit at the free-roam spawn (795 meshes, about 400k triangles before culling, 333 draw calls). Triangles are spread over many small instanced props with no single large contributor, so any cut would change the look. No change.
- Item 195: the service worker no longer precaches og-image.jpg (social preview only) and realmap-data.json (228 KB, only used by the cancelled real-map mode). First install downloads about 340 KB less. Both are still cached on first use if ever requested, and the game shell, three.js and index.html are cached as before.
- ROADMAP.md updated: real-map mode cancelled, remaining items are main game only.

## v178 (roadmap items 197 and 198)
- Item 197: car colours already exist (paint swatches in the workshop, saved per car), so no change.
- Item 198: free-roam has a new "صورة" button in the right-hand tools column. It captures the current game frame (no HUD) as a PNG: the phone share sheet when available, otherwise a file download. Capture happens right after the frame is rendered, so there is no extra render and no draw-call change.

## v179 (roadmap items 199 and 200) - ramp tip pocket fix and regression
- Found by the city bot (hold gas, then reverse and steer like a player): the tapered end of the slip lanes made a row of small 6 m high height blocks about 3 m apart with gaps under 1 m, a pocket where a car at street level (e.g. around x 429, z -759) got jammed and could not reverse out. The tiny tip blocks (lane half width under 1.9 m) are no longer added to the deck height list, so there is no pocket. The visible ramp mesh is unchanged.
- Before and after, same seeds 5 to 10 (420 drives): 4 real wedges (car moved under 3 m after 3 reverse and steer tries) before, 1 after (near x 360, z 599, not yet investigated, probably another spot).
- Item 199: the main menu already has the options (manual gearbox, ABS, TCS, steering assist, low quality, tilt steering, invert tilt), mute works in game, and quality.js auto-scales render quality. Steering sensitivity was not added because it would change the driving feel. No code change for that item.
- Item 200 regression on this build (390px, touch-style bots): suite 34/34, draw calls 245 to 265; fork bot 0 stuck of 180; ring laps 8 of 8 (both directions, 4 start points); taxi jobs 12 of 12.
- Roadmap v173 to v200 summary: v173 road name pill (real-map, cancelled), v174 minimap marker outline, v175 Pyramids car park bays, v176 real-map edge lines (cancelled mode), v177 lighter first install, v178 screenshot button, v179 ramp tip pocket fix. The other items were checked and were already fine or already built.

## v180 - building alley wedge fix
- The city bot (hold gas, reverse and steer) found cars jammed across 4 m wide gaps between two neighbouring buildings (e.g. around x 360, z 599 and x -96, z 137): a car is 4.3 m long, so across a 4 m alley it cannot turn or reverse out.
- Lots in each city block now keep at least 3.2 m from the lot edge (was 1.5 to 3.5 m, random), so gaps between neighbouring buildings are at least 6.4 m. Same random sequence, same building heights and colours, only slightly narrower footprints on some lots.
- Measured on the building rectangles: gaps under 6 m between neighbouring lots 391 before, 4 after (smallest 4.25 m, not yet traced). Suite 34/34, draw calls 245 to 313 (first-stage spike counted as noise as before). Bot seeds diverge after any change, so the 420-drive wedge count is a signal only: before the change seeds 9 and 11 each had an alley wedge, after it those two are gone, but seed 7 showed two other spots (one at the side of a ramp tip near x -319, z -758, one beside a block corner near x -502, z 138) that are still open.

## v181 (roadmap v201) - YouTube radio
- New "يوتيوب" button under the radio button in free-roam. It opens a small panel (top left under the minimap): paste a YouTube video link or a public playlist link, then play, next (playlists) or close. Closing stops playback. The last link is remembered on the device.
- Uses only the official YouTube IFrame Player API. The API script is loaded the first time the panel is used, never at startup, so load time is unchanged. The service worker still only caches this site and cdnjs, never YouTube.
- Accepted links: watch?v=, youtu.be/, shorts/embed/live, playlist?list=, watch?v=...&list=..., on youtube.com, m.youtube.com, music.youtube.com and youtu.be. Anything else is refused with a message. The built-in radio is turned off while YouTube plays.
- Limits (YouTube rules and browsers): the player stays visible at 216x216 with nothing drawn over it while playing; phones usually need a tap on the player to start; playback normally stops when the screen locks or the app is in the background; videos that block embedding are skipped in a playlist (up to 5 in a row) or reported; private playlists do not load; needs internet.
- Tested here: link parsing (10 cases), panel layout at 390px, the "can't load YouTube" path (network blocked in the test browser), close. Real playback was NOT tested: the test browser cannot reach YouTube. Untested on a real phone.

## v182 (roadmap v202): Suez city
- New merged mesh `suezcity182` at the east end of the Suez highway (x 2620..2975): two rows of mid-rise buildings each side, set back 66 m or more from the road centre, a Suez Canal strip and two port cranes behind the end gate (x 3030..3140). One draw call, about 2k triangles.
- Honest limits: buildings and cranes have no collision (they sit off the road, but a car driven off the highway can pass through them). The highway end gate still blocks the road. Only visible at the far end of the highway, so spawn view is unchanged.

## v183 (roadmap v203): Alexandria city
- New merged mesh `alexcity183` at the north end of the Alexandria highway (z -2620..-2975): two rows of lighter mid-rise buildings each side, a sea strip and corniche wall behind the end gate, and a small fort with a lighthouse tower in the middle of it (a simple stand-in for Qaitbay, not a model of it). One draw call.
- Honest limits: no collision on buildings or fort; the end gate still blocks the road; night lighting is dim.

## v184 check (no change shipped): city collision
- Tried adding collision for the Suez and Alexandria buildings. A teleport test showed the car is held on the highway (z about 34 for the Suez side, 25 m from the centre line) even inside a building footprint, so the buildings and the fort cannot be reached by driving. Collision would add nothing, so it was reverted. Live build stays v183. Limit corrected: the "no collision" note in v182/v183 is harmless, the buildings are unreachable.

## v184 (Fares): gas stations
- Existing stations (3, at city intersections): (-420,300), (300,-420), (-60,-540). Orange light beam plus an orange sign. Stop within 10 m at under 5 km/h and the tank fills (0.6 EGP per percent, needs 8% or more missing). They had no minimap marker.
- New: two Ring Road stations, east ring outer lanes at (788,-170) and west ring outer lanes at (-743,200), same beam and sign (post at the deck edge, sign above the road). No walls: the car just stops in its lane. Refuel logic shared with the old stations.
- New: minimap shows an orange square with a white dot for all 5 stations (clamped to the edge of the minimap when far, like the Pyramids marker).
- Tested: teleport + fuelStep at all 5 stations fills the tank (30% to 100%, coins 200 to 158) and the car is not moved. Limit: driving-in by hand on the ring not bot-tested; no collision objects were added.

## v185: fuel burn halved
- fuelStep divisor 5500 to 11000. One full tank was about 5.5 km of driving (18.2% per km), now about 11 km (9.1% per km, measured 9.09%/km holding gas). At about 210 km/h flat out that is roughly 95 s before and 190 s after. Upgrades still scale it (fcap). Refuel price unchanged (0.6 EGP per percent).

## v186: Alexandria toll plaza (كارتة)
- Toll plaza on the Alexandria highway at z -2450 (just before the Alexandria city block): canopy over the road, 10 booth islands between the lanes (low curbs plus small booths and posts), white stripes before and after, "كارتة / Toll Gate 5 EGP" sign facing both directions. Two draw calls (mesh `tollplaza186` and the signs).
- Fee: crossing the plaza line in any lane takes 5 EGP, once per crossing. With under 5 coins you pass free ("عدّيت ببلاش"). No speed forcing, no steering help, no collision objects.
- Test (traffic removed so the bot is not blocked by cars): hold-gas bot in all 12 lanes, both directions, coins 100 and 0: 48 of 48 passed, 0 damage, no stall; fee 5 exactly once with 100 coins, 0 with 0 coins. With normal traffic the bot starting from rest can rear-end slower cars, which is the existing highway behaviour.
- Limit: booths are visual only (a car can clip through a booth); the toll also triggers if you cross the line in reverse.

## v187: fix floating cities and toll plaza
- Bug found while preparing the drivable Alexandria: the ring block lifts every scene object created after it by 6 m (the raised ring) unless its name starts with "hwy". My v182 Suez city, v183 Alexandria city and v186 toll plaza meshes were not named that way, so they floated 6 m above the ground (plaza booths and canopy 6 m above the road). Renamed to hwy* (hwysuezcity182, hwyalexcity183, hwytollplaza186, hwytollsign186). Checked y offsets now 0 (sign 8.2 = its own height).
- Lesson: any new object near the highways must have a name starting with "hwy".

## v188: drivable Alexandria
- The highway now leads into a city. The highway continues past z -3000 (the low gate bar across the road is removed for the Alexandria highway only; the "Welcome to Alexandria" gantry stays above the road). Streets: an east-west street at z -2800 (T-junctions on both sides of the highway, outer rails removed there), two north-south streets at x -250 and x 130, and a corniche along the sea at z -3028. Roads are added to the drivable rect list (ringD2) with asphalt, white edge lines (cut at junctions) and yellow centre dashes. Six blocks of mid-rise buildings fill the blocks between the streets (the v183 rows are replaced). Sea strip, quay wall and the small fort stay at the end. The streets show on the minimap.
- Tests (highway traffic removed): touch-style waypoint bot (steering by heading error, speed capped 9 to 16 m/s) drove toll plaza, corniche east and west, up x -250, along the z -2800 street through the highway, down x 130: 12 of 12 waypoints, 0 recoveries, 0 wedges. Hold-gas-only runs from 8 starts (highway, corniche, each street, junction): all end against an edge without stalling more than 0.7 s and all recover with reverse and steer.
- Limits: building footprints have no collision and cars cannot leave the roads anyway; there is no traffic or pedestrians on the city streets yet; triangles went up by about 27k (to roughly 485k at the test spots), draw calls up by 0 to 1.

## v189 Qaitbay Citadel
- Stylised fort at (200,-3150) on the Alexandria sea: walls with merlons, 4 corner towers, keep, lighthouse. Stone pier, causeway and apron (drivable) reach it from the corniche. Sign on the corniche.
- Wedge-free waypoint bot 6/6 (corniche, causeway, apron, back). Fort walls have no collision; cars stop at the apron edge.

## v190 Bibliotheca Alexandrina
- West block of Alexandria (x -330, z -2915): granite drum, tilted disc roof with glass, front glass panel, plaza. Replaces one generic building block. Sign on the corniche.
- Streets untouched. The building has no collision (cars stay on streets via the road union).

## v191 Alexandria taxi jobs
- When the taxi is in Alexandria, fare/rush/gentle/tour jobs use 8 fixed street points (corniche, N-S streets, ES street, Qaitbay apron), all on the drivable rects (40 random jobs checked: pickup and drop-off always on the road union). Tour stops are Qaitbay and the Bibliotheca. Outside Alexandria nothing changed.
- Teleport sim: a tour ran pickup, ride, both stops and finish. A plain fare teleport test did not board within 9 s in headless (slow frames), not re-verified with a real drive.

## v192 Alexandria fuel stations
- Two stations in Alexandria: ES street (-170,-2800) and corniche (60,-3028), same orange marker, sign and refuel as the others, and shown on the minimap. Fare flow in Alexandria re-checked (a headless run boarded after about 14 s, the game just runs slow there).

## v193 Corniche street lamps
- Traffic in Alexandria was skipped: city and highway traffic are tied to the grid and highway descriptors, a new system would add draw calls and collision risk. Instead: 21 street lamps along the sea-side kerb of the corniche, merged into the city mesh (no extra draw calls). Not drivable area, no collision.

## v194 Fishing boats
- 8 static fishing boats (hull, cabin, mast) on the Alexandria sea, merged into the city mesh (no extra draw calls). They are off the road area, no collision, not animated.

## v195 Corniche palms
- 22 stylised palm trees (trunk, crossed fronds, crown) on the sea-side kerb between the lamps, merged into the city mesh (no extra draw calls). Off the road, no collision.

## Alexandria hold-gas regression (no version)
- 10 hold-gas starts (causeway, apron corners, corniche both ends, N-S streets, ES street, highway junction): max stuck 0.2 to 0.9 s, reverse moved the car up to 11 m. Two runs returned "not recovered" in the first pass only because reversing and then driving forward went back to the same wall; a repeat of those two starts recovered. No geometry change needed.

## v196 Drivable Suez
- Replaced the ribbon of Suez buildings with a street grid like Alexandria: highway continuation to x 3030, a corniche along the Canal (x 3012..3036, z -300..420), a cross street at x 2800 (split around the highway), two E-W streets at z -120 and z 240, six building blocks, asphalt with edge lines and dashes. Suez highway gate bar removed, outer rails skipped at the junction. Roads shown on the minimap (suezRoads).
- Tests: waypoint bot 14/14, 0 wedges. Hold-gas from 10 starts all moved on (one "not recovered" reading was the bot driving back into the same wall; repeat recovered, reverse moved 7 to 9 m).

## v197: Suez Canal ship and Port Tawfik memorial
Stylised cargo ship (hull, containers, bridge) on the Canal at z 300 and an obelisk memorial on the west quay at z 330, in the merged Suez city mesh (no extra draw calls). No collision (off the drivable area). Not an exact copy of the real memorial.

## v198: Al-Arbaeen Mosque (Suez)
Stylised mosque (hall, stepped green dome, four minarets) on the block south of the highway at x 2910 z 165. Block kept free of random buildings. In the merged Suez mesh, no extra draw calls, no collision. Not a replica.

## v199: Suez toll plaza
Kaarta plaza on the Suez highway at x 2450 (mirror of v186 on the x axis): islands, booths, canopy, signs both ways. 5 EGP once per crossing, free pass if coins<5. No walls across lanes. Stylised, the real Cairo-Suez toll amount is not verified.

## v200: Suez taxi jobs
Taxi jobs inside Suez (p.x>2600) use 9 street pickup/drop points on the corniche, the cross street, E-W streets and the highway (mirror of v191). Tour jobs stop at the Port Tawfik memorial (stand-off on the corniche) and Al-Arbaeen Mosque (stand-off on the south street). Stylised: stops are on the road, not at the building door.

## v201: Suez fuel stations
Two fuel stations on the Suez corniche at z -20 and z 290 (orange road marker, sign and pole on the quay side, same refuel rule as Alexandria: stop within 10 m below 5 speed). Stylised, no canopy or pumps.

## v202: Suez lamps and palms
Street lamps and palms on the Canal-side kerb of the corniche (every 30 m, skipping the fuel signs, crane legs and memorial), and six palms in front of the mosque. Merged into the Suez city mesh, no extra draw calls, no collision.

## v203: moving Suez Canal ship
The cargo ship is now its own mesh (hwycanalship203, +1 draw call) that sails along the Canal at 5 m/s between z -200 and z 330 and turns around at the ends. Off the road, no collision. Stylised: turns around instead of leaving the map.

## Roadmap (from Fares, Dec 1): ride the ship
Idea, not built: board the ship at a big port and ride it to Cairo for about 50 EGP. Propose after v203 (moving ship).

## v204: Suez port dock
A wooden pier into the Canal at z 110..130, a "ميناء السويس / Suez Port" sign facing the corniche, and a blue boarding marker on the corniche at (3024,120). No boarding logic yet (v205). +1 draw call for the sign and the marker.

## v205: Suez boarding prompt
Stopping at the blue marker at the Suez port shows a popup: the 50 EGP ship ride to Cairo is "coming soon" with 50+ coins, or "need 50 EGP" below that. Nothing is charged yet, there is no trip yet (sailing screen is v206).

## v206: Suez sailing screen
Stopped at the Suez port marker with 50+ coins, a 5 s full-screen sailing overlay shows and the car is held still. Nothing is charged (no Cairo dock yet; the trip arrives in v207). Below 50 coins the need-50 popup stays.

## v207: Cairo port dock
A wooden pier into the Nile at the west bank (x -714..-692, z -190..-170, merged into the bridge mesh, +0 draw calls), a "ميناء القاهرة / Cairo Port" sign facing the city, and a blue marker at (-684,-180). No boarding yet.

## v208: Alexandria port dock and second ship
A wooden pier into the sea at x -190..-170, z -3070..-3048 (one merged mesh), a "ميناء الإسكندرية / Alexandria Port" sign, a blue marker on the corniche at (-180,-3030), and a second ship (one mesh, +1 draw call) sailing slowly along x -330..100 at z -3150. No collision, no boarding yet.

## v209: ride from Alexandria to Cairo (real)
Stopped at the Alexandria port marker with 50+ coins: 50 EGP is charged, the 5 s sailing overlay shows, then the taxi arrives at the Cairo bank at (-668,-180) facing east, with a "arrived, paid 50 EGP" popup. Below 50 coins: refused, nothing charged. Suez stays a no-charge preview until it gets a route (v210).

## v210: every port is a real ride
Suez and the Cairo dock now sell the 50 EGP ride too. Suez goes to Cairo (-668,-180). Cairo goes to Alexandria (-120,-3028, on the corniche, 60 m from the marker). The overlay names the destination. Under 50 coins: refused, nothing charged. Each arrival is 16 m or more from its own marker so there is no instant re-board.

## v211: redeem codes
Pause menu has a "كود هدية" button that opens a code box. OWNER gives 50,000 EGP, haha gives 5,000 EGP (case-insensitive, can be used again). A wrong code shows "كود غلط". Client-side only: the codes are readable in race.js.

## v212 Ticket HUD
Sailing overlay now shows a ticket line: route (from -> to), fare 50 EGP and trip time 5 s. No change to ride logic.

## Ride regression (no version bump)
probe337: for each port ride (Alexandria, Suez, Cairo), state stays ROAM, fuel unchanged, taxi job unchanged (job was null in the probe, so an active taxi job was NOT tested), coins -50 exactly, overlay removed after 5 s. Nothing needed fixing.

## v213 Port Said highway and gate sign
A 30 m wide road branches north off the Suez highway at x=1505 (z 36 to -2300), with rails, a green "بورسعيد / Port Said" direction sign on the highway at x=1300, and a gate sign "مرحباً بكم في بورسعيد" at the north end. Port Said city itself comes in v214. The road is a drivable rect in ringD2. Fix needed: the ring-corner arc clamp in sim snapped any car at z<-630 and x>630 back to the ring, so the clamp is skipped inside the Port Said road. The Suez highway north rails are cut open at the junction. Bot probe340: out and back, 0 wedges. Gate end is a dead end (reverse to leave); no walls at the entrance.

## v214 Port Said street grid and corniche
North of the v213 gate: main street continues to a corniche (z -2680), two cross streets (z -2450, -2580), two side streets (x 1340, 1670), building blocks between them (one merged mesh hwyps214city) and a sea strip (hwyps214sea). Streets are drivable rects in ringD2 (buildings and sea are outside them, so cars stay on streets). Arc-clamp exemption now uses this.psIn(x,z). Bot probe342: 13/13 waypoints through every street, 0 wedges. No street trapped; entrance from the gate is open.

## v215 Port Said lighthouse
Striped red and white lighthouse (about 46 m) on a small round pier at the east end of the corniche (x 1762, z -2706), one merged mesh (hwyps215tower) plus a lit lantern (hwyps215lamp). Outside every street rect, so no drivable space changed.

## v216 Suez Canal Authority building
Cream building with a tall central tower, four columns and a green dome with a gold spire, at the west end of the corniche (x 1285, z -2630). One merged mesh (hwyps216sca). Outside every street rect, so no drivable space changed.

## v217 Port Said harbour
Quay (x 1320 to 1470, z -2722) with stacked containers, two gantry cranes and two moored ships on the sea strip. One merged mesh (hwyps217harbour). Not drivable: outside every street rect, so the corniche and street rects are unchanged. Ships are static.

## v218 Toll plaza
Toll plaza on the Port Said highway at z -1200: overhead canopy (y 6.4 to 7.8) across the road, two pillars and two booths outside the road rect (x 1490..1520 stays free). One merged mesh (hwyps218toll). Visual only, no collision, no lane change.

## v219 Taxi jobs in Port Said
When the taxi is inside the Port Said city (x 1225..1785, z -2730..-2290) new jobs use psPts: 10 pickup/drop points on the main street, both cross streets and the corniche, all inside the drivable rects. Kinds limited to fare, rush, gentle and tour (like Suez and Alexandria). Tour stops: the lighthouse (1740,-2680) and the Suez Canal Authority (1300,-2680), on the corniche since the buildings themselves are off-road.

## v220 Port Said fuel stations
Two more stations in the existing list (marker, sign, pole; refuel at speed under 5 within 10 m, minimap square): main street at (1505,-2340) with the sign at x 1486, and corniche at (1600,-2680) with the sign at z -2696. Both markers are on the drivable road, signs and poles are outside the rects.

## v221 Port Said lamps and palms
Instanced lamps (poles plus glow heads, 20 on the main street edges at x 1488.6 and 1521.4, 9 on the corniche sea side at z -2694) and 13 palms (trunk plus flat crown) on the sea side of the corniche. Four instanced meshes (hwyps221*), none inside a drivable rect. No collision.

## v222 Port Said dock
Pier into the sea off the corniche at x 1590 (z -2692 to -2726), sign "ميناء بورسعيد / Port Said Port", blue boarding marker on the corniche at (1590,-2680) from mkStations. Driving onto it at speed under 5 with 50 EGP sails to Cairo with the same ticket screen and fare. The Port Said dock is skipped while a taxi job is active, so a passenger is never carried to another city. Only the Port Said to Cairo direction is added; the other ports still go where they went before.

## v223 Canal ship traffic
Second ship on the Suez Canal: a green tanker (hwycanalship223, one merged mesh, 96 m long) in its own lane at x 3107, sailing the opposite way to the cargo ship (x 3085) at 4 m/s, bouncing between z -200 and 330. No collision, off the roads. One extra draw call.

## v224 Port Said regression
Ran: street bot (13/13, 0 wedges), highway-to-gate bot (0 wedges), Port Said taxi jobs (8/8 incl. a tour, 0 wedges, all points inside the drivable rects), fuel stations, ride regression with the Port Said dock.
Found one real bug: the corniche fuel station (1600,-2680) is 10 m from the dock marker (1590,-2680), so refuelling there also paid 50 EGP and started the ship ride (seen as -50 coins in the probe). Fix: the station moved to x 1700 (sign at z -2696). After the fix the refuel costs only the fuel and the dock still sails to Cairo from its own marker; with a taxi job active the dock does nothing.
Also in this publish: the v223 dev-log and ROADMAP notes that did not reach the repo before.

## v225 Draw-call measurement (no code change)
Probe: probe347 (headless Chrome, 390x844, SwiftShader, game at v224, other cars hidden, 1.5 s settle at each spot). Draw calls per frame (renderer.info) and triangles:

| Place | Calls | Triangles |
|---|---|---|
| Cairo center | 280 | 391,804 |
| Cairo north | 273 | 391,350 |
| Ring east | 272 | 461,084 |
| Ring west | 265 | 384,024 |
| Ring corner NE | 265 | 503,664 |
| Nile bridge | 268 | 384,138 |
| Suez highway mid | 253 | 482,488 |
| Suez toll | 252 | 482,486 |
| Suez city | 247 | 481,580 |
| Alexandria | 256 | 506,726 |
| Port Said highway (z -1200) | 259 | 502,032 |
| Port Said gate | 255 | 500,668 |
| Port Said main street | 250 | 500,494 |
| Port Said corniche | 253 | 501,138 |
| Port Said harbour | 254 | 501,140 |

Findings: the highest count is Cairo center (280), still 50 under the 330 limit. Every place is between 247 and 280. The scene has 2,302 meshes of which about 1,560 are visible flags on at all times; the calls differ by place only because of frustum culling, so the far-mesh hiding planned for v226 has a small possible gain (about 10 to 25 calls at most in Cairo) and a risk of pop-in. Triangles are 384k to 507k and highest in Alexandria and the ring corner. These are numbers from a software renderer, so frame time was not measured (it would not match a phone).

## v226 Hide far city meshes (tested, not shipped)
Experiment (probe348): at 6 spots (Cairo center, Cairo north, ring east, ring west, Nile bridge, Suez highway mid) every visible Suez, Alexandria, Canal, Mediterranean and Port Said mesh whose centre was more than 1,200 m away was switched off (24 to 26 meshes), then draw calls were read again.
Result: Cairo center 280 to 275, Cairo north 273 to 267, ring east 272 to 265, ring west 265 to 260, Nile bridge 268 to 263, Suez highway 253 to 244. That is 5 to 9 calls (2 to 3 percent). Most far meshes are already skipped by frustum culling; the ones always drawn are the instanced lamp/palm meshes (frustumCulled off).
Decision: not shipped. The gain is under the 10-call target, all places are already 50 calls under the 330 limit, and distance hiding adds a pop-in risk at the city entrances. No code change, no visible change. If the count ever gets close to 330, hiding the always-drawn instanced meshes (v221 lamps and palms, ring cars) when far is the first thing to try.

## v227 Merge small meshes (measured, not shipped)
probe349 at Cairo center: 280 draw calls. Visible meshes share few materials (top material groups: 168, 49, 48, 48, 28 x4 meshes), all unnamed city meshes. Merging by material would cut calls only if the merged meshes stay in view together; merged city blocks lose frustum culling and raise triangle cost per call. Max measured count is 280, well under the 330 limit. Risk (changing city look, collision-linked meshes, taxi/free-roam stability) is higher than the gain. Not shipped. Revisit only if counts near 330.

## v228 Cheaper night lights (checked, nothing to cheapen)
roam.js has no PointLight or SpotLight. Night lighting is emissive materials and instanced lamp meshes, which cost draw calls, not per-pixel light passes. Nothing to reduce without changing the look. Not shipped.

## v229 Lower memory on first load (measured, not shipped)
probe350 at Cairo center: JS heap 43 MB, 389 GPU geometries, 73 textures, nearly all 256x128 or smaller (largest 512x384). Memory is already small. No change worth the risk. Not shipped.

## v230 Faster first load, lazy city build (measured, not shipped)
probe351 under software WebGL (swiftshader, so slower than a phone GPU): page load to menu 13.6 to 14.2 s, menu click to ROAM 9.9 to 10.8 s. The city, ring road and highway cities are built in one pass, and the car, collision and ring code read them right away. Building cities lazily would touch taxi flow and free-roam stability for an unmeasured gain on real devices. Not shipped.

## v231 and v232
v231: all Phase 3 probes ran at 390px; numbers are in v225 to v230. v232 cleanup skipped: no measurable gain and any edit risks stable taxi and roam code. Phase 3 is finished with no code change needed: performance is flat at 245 to 280 draw calls. Next: Phase 4b Luxor.

## Phase 4b plan: Luxor (v233+, plan only, no code yet)
Existing highways: north (Alexandria, ax z, lc -60, z -795..-3000) and east (Suez, ax x, lc 60, x 795..3000), defined in HW at roam.js line 330. Ring south arm sits at z about 764..796, x -585..630, and has no highway mouth yet.
Plan, one visible change per version:
1. v233 South highway stub "Luxor / الأقصر" from the south arm: a third entry in HW (ax z, lc 60, z 795..2200, out +1), road mesh and median gap at the mouth, no city yet. Reuse the Suez widening, slip lanes and ring-median gap pattern. Check: lapSec, brk() traffic, minimap, median gap list near x 60.
2. v234 Luxor gate and street grid at the end (psR2-style rects, psIn coverage, ringD2), names hwylx*.
3. v235 Karnak-style landmark, v236 taxi jobs, v237 fuel station, then Aswan the same way.
Each step needs: suite 34/34, a street bot that never wedges, no walls across the mouth.

## Luxor groundwork findings (v233 prep, no code change)
A third highway is not data-only. Hardcoded places that know about two highways (roam.js lines at time of writing): 330-366 HW and its road, furniture, texture repeat taken from HW[0]; 309 ramp height hh; 516 ringD2 rects; 647 ring walls (south wall z=795.8 runs across the whole arm, so a mouth needs a gap like the Suez/Alexandria ones); 882-888 hY(x,z) ramp height for the two mouths; 900/907 hwL cars (hi index, 576 cars); 962 forkAssist; 992 and 1135-1136 near-highway checks (p.z<-740||p.x>740) and minimap; the slip lanes (v158) and ring median gaps. Plan: a south highway at x=60 (z 795..2200) needs a gap in the south wall and median near x 60, a ramp in hY, a ringD2 rect, a hwL entry and a minimap/near check on p.z>740. Do it in two versions: v233 road and mouth only with no traffic (probe: drive from the ring to the far end, no wedge), v234 traffic, signs and slip lanes.

## v233 South highway stub toward Luxor (shipped)
New block at the end of the highway code: road mesh hwylx233road at x=60, z 795..2200 (50 m wide, same lane texture and ramp from the ring deck as Suez), a third entry in this.hwy (minimap only, no cars), ringD2 rect so the car may drive it, hY ramp for z>795.5, ring south rails skipped and the south outer wall opened at x 25..95 (mirror of the Alexandria mouth). No traffic, signs, slip lanes or city yet (v234+). Probe353 drive: arm to the far end (z 2190) and back to the arm, 12/12 waypoints, 0 recoveries, 0 wedges. Suite 34/34 (draw calls 255 to 272; one run showed 367 at stage 1, noise, rerun clean). +1 draw call on the road.

## v234 Luxor signs and gates (shipped)
On the south highway: a gantry at z 905 with a green sign (الأقصر / Luxor), and a welcome gate at z 2190 (posts outside the drivable x range, sign "Welcome to Luxor"). Two new meshes plus one merged post mesh, all hwylx234*; no walls across the road. Drive bot 12/12, 0 wedges; suite 34/34 (255 to 274 draw calls). About +3 draw calls near the signs only. Next: traffic on the Luxor road (hwL is built from the first two highways only), then the Luxor city streets.

## v235 Traffic on the Luxor road (shipped)
The v233/v234 south highway block moved before the highway car list, so the existing instanced car mesh (hwycars147) now also holds 24 cars per lane on the Luxor road (12 lanes, same speeds, braking and player collision as Suez and Alexandria). The near-highway collision check and the minimap car dots now also run for z>740 / z>395. No new draw call (one mesh, 576 to 864 instances). Drive bot with traffic on: 0 wedges, same slow pace as the Suez run with traffic (the bot is capped at 16 m/s). Suite 34/34 (253 to 274 draw calls).

## v236 Luxor street grid (shipped)
The Luxor road now ends in a small city (z 2199..2698): a 30 m main street at x 45..75, three 18 m cross streets (z 2400, 2540, 2680, x -60..180), two side streets (x -60 and 162) and six blocks of sandy-coloured buildings in one merged mesh (hwylx236city, +1 draw call, vertex colours, no walls on entrances). Drivable rects pushed to ringD2; psIn extended so the ring arc clamp ignores the city and the highway. Street bot (probe356): 18/18 waypoints through every street and back down the highway, 0 recoveries, 0 wedges. Not yet: minimap streets, taxi jobs, fuel stations, landmark.

## v237 Luxor taxi jobs (shipped)
newJob now knows Luxor (inLX box x -65..185, z 2190..2705): 11 pickup/drop points on the main street, the three cross streets and the two side streets (luxPts, same ew/sd convention as psPts). Only fare, rush and gentle jobs there (no tour until the landmark exists). Job bot (probe357, routes via the main street and cross lanes): 8/8 jobs finished, 0 wedges, kinds fare 6, rush 1, gentle 1; every point lies inside a street rect. Logic only, no new draw call. Next: Luxor fuel station, then a Karnak-style landmark with a tour job.

## v238 Luxor fuel station (shipped)
One more roadside station in the mkStations list: marker at (60, 2330) on the Luxor main street, sign and pole at x 46.5 (street edge). 28 m from the nearest job point (60, 2300) and no dock near, so refuel does not trigger anything else. Probe359: drive from the highway to the station with 30% fuel and 500 coins: fuel back to 100, cost 44 coins, 0 wedges, no sail. No new draw call (a marker, sign and pole like the other stations, +3 meshes). Next: Karnak-style landmark with a tour job.

## v239 Karnak-style landmark and Luxor tour jobs (shipped)
Karnak-style column hall on the open ground east of the east side street (x 194..224, z 2439..2533): a low platform, two rows of five 10 m sandstone columns with capitals and a beam per row, one merged vertex-coloured mesh (hwylx239karnak, +1 draw call), outside every drivable rect so nothing can wedge on it. Tour jobs are now allowed in Luxor (pickKind no longer forces tour to fare there) and the tour stops are Luxor's own: أعمدة الكرنك (171, 2470, on the east side street) and بوابة الأقصر (60, 2196, on the highway approach by the welcome gate). Probe360 (forced tour jobs): 5/6 tours finished, 0 wedges, both stops visited every run; the one miss was the bot's 60 s route budget expiring on the last dropoff, not a wedge. Suite 34/34 (draw calls 253 to 277). Next: Aswan (road from Luxor, city, Nile corniche, High Dam, taxi jobs, fuel station).

## v240 Aswan road stub (shipped)
The Luxor main street now continues south into a road toward Aswan: flat 50 m road plane at x=60, z 2698..4000 (hwyasw240road, +1 draw call, same lane texture as the Luxor highway, no ramp since the city streets are at ground level and hY is already 0 past z 895.5). New ringD2 rect [34.5, 85.5, 2690, 4000] overlaps the main street rect; psIn needed no change (its x 33..87 z>789 clause has no upper z bound). hwy entry for the minimap. No traffic, signs or city yet (v241+). Probe361 drive bot from Luxor (60, 2300) to the far end (60, 3980) and back: 9/9 waypoints, 0 recoveries, 0 wedges. Suite 34/34 (draw calls 253 to 277). Next: Aswan gate/signs, then traffic, then the Aswan city grid with the Nile corniche.

## v241 Aswan gate and signs (shipped)
A sandstone welcome arch with a green sign band spans the Aswan road at z=3000 (pillars at x=31 and x=89, outside the drivable strip; beam 9 m up), plus two roadside signs at z=2800 and z=3300. One merged mesh (hwyasw241gate), +1 draw call. Drive bot 9/9, 0 wedges, passes under the arch. Suite 34/34, draw calls 253-277. Limit: the sign band has no text yet.

## v242 Nile strip beside the Aswan road (shipped)
Aswan traffic needed no work: the Aswan road is already a highway entry, so the existing highway traffic loop puts 288 cars on it (checked in a browser probe). Instead v242 adds a Nile strip east of the road (x 112..190, z 3050..3950): a water plane, a low bank, and five felucca-style sailboats in one merged mesh (hwyasw242water, hwyasw242boats, +2 draw calls). Visual only, outside every drivable rect. Drive bot 9/9, 0 wedges. Limit: the water is dark at night and the chase camera sees it only as a strip, so the boats are hard to see from the road.

## v243 Aswan town blocks (shipped)
Sandstone-toned blocks with roof slabs and some roof boxes flank the Aswan road at z 3460..3890 (west x about -20..30, east x 91..102), one merged mesh (hwyasw243city, +1 draw call). Visual only, outside every drivable rect, and the Nile bank stays clear of the east row. Limits: they are plain boxes with no windows, and there are no side streets yet. Release incident note: none. First release made with the branch rule (final names on a release branch, fresh clone cmp, one merge).

## v244 High Dam landmark (shipped)
A wide concrete embankment with a top deck, five lit-tip pylons and a row of spillway blocks closes the south end of the Nile strip (x 108..192, z 3950..3984). One merged mesh (hwyasw244dam, +1 draw call). Visual only, outside every drivable rect. It is a stylised landmark, not a scale model. Release incident note: none.

## v245 Aswan taxi jobs (shipped)
Jobs picked while on the Aswan road (x 30..90, z 2705..4000) now use Aswan pickup and drop-off points (asPts: seven spots on the road, z 2800..3930) instead of the random city points that do not exist out there. Tour jobs use two Aswan stops: the gate (60, 3040) and the High Dam (60, 3940). No new geometry, no draw call change. Tested with a bot on the Aswan road: 6/6 tours and 6/6 normal fares completed, 0 wedges. Limit: the stops are on the road axis, not side streets (there are none yet). The probe's built-in Luxor-region check does not apply here, so I ignored its "bad" list. Release incident note: none.

## v246 Aswan fuel station (shipped)
A roadside fuel station on the Aswan road at (60, 3250), the same style as the Luxor one: an orange marker on the road lane and a sign and post at x 46.5. It is one more entry in the roadside stations list, so it refuels at speed under 5 within 10 m, like the others. Checked in a probe: registered in the stations list, and a car at 30% fuel with 100 coins stopped there and went to 100% for 43 coins. Drive bot 9/9, 0 wedges. Limit: the post sits inside the road strip like the Luxor one, so a car can clip it. No new meshes beyond the sign and post (two small draw calls, same as the other stations). Release incident note: none.

## v247 Nile cruise between Aswan and Luxor (shipped)
Two blue boarding markers on the road edge: Aswan dock at (78, 3560) and Luxor dock at (78, 2240). Stop on one (within 10 m, under 5 speed) and pay 50 coins to take the boat: the same 5-second sailing screen as the other ports, then you arrive at the other city's road (Luxor (60, 2215), Aswan (60, 3520)), about 40 m from the dock so it does not re-trigger. Not offered while a passenger is on board; a waiting (not yet picked up) job is cleared when you board. Checked with a bot with traffic removed: Aswan to Luxor and back both worked and each cost 50 coins (120 to 70 to 20). Fixed one issue found in testing: my first version skipped boarding whenever any job existed, and the taxi mode nearly always has one. Limits: the sailing screen is the generic one with a Nile line, and there is no boat model. Release incident note: none.

## v248 Aswan achievements (shipped)
The achievements list already existed (in the missions sheet), so v248 adds five Aswan and Luxor entries to it instead of a new screen: first Nile cruise (+200), 5 cruises (+500), High Dam visit in a tour (+250), 3 Aswan tour stops (+400), refuel at the Aswan station (+150). Counters (cruiseN, damN, aswTour, aswFuel) live in the existing save data next to the older ones, and the existing achCheck gives the reward and popup. Checked with a probe: refuel, cruise and a two-stop Aswan tour unlocked the right three achievements and the coins matched (300 + 600 rewards - 43 fuel - 50 ticket = 808, the probe read 808). The screenshot shows the list with the new rows between the ring laps and the upgrades row. No geometry change, no draw call change. Limit: the counters start from zero for existing saves, so nothing counts retroactively. Release incident note: none.

## v249 Upper Egypt mission chain (shipped)
New mission chain "رحلة الصعيد" in the missions sheet: visit Luxor twice (+150), visit the High Dam (+200), take the Nile cruise (+300). Progress is saved in d.uc and d.ucb, checked before achievements. Tests: chain probe 0 to 3 steps, drive bot 9/9 with 0 wedges, suite 34 pass 0 fail, draw calls 253-279. Limit: old saves with earlier counters get early steps credited at once. Release made via a release branch, fresh-clone compare, then one merge.

## v250 Regression and wrap-up (shipped, docs only)
No game code changed. Re-ran on the live build (identical to er_base): chain probe 0 to 3 steps, coins 300 to 1350; drive bot 9/9 with 0 wedges on the Aswan road; suite 34 pass 0 fail, draw calls 253-279 (limit 330).
Summary of v240-v249: Aswan and Luxor roads, High Dam, Nile cruise (50 coins, docks at (78,3560) and (78,2240)), five Aswan achievements, the "رحلة الصعيد" mission chain (+150/+200/+300). Known limits: old saves with earlier counters credit early chain steps at once; draw-call spikes on stages 1-2 (up to ~394) also happen on older builds. Release rule since v243: release branch, fresh-clone compare, one merge, never delete or rename production files on main. The v240/v241 outage came from the rename scripts, which are retired.

## v251 Longer Aswan road: Cairo to Aswan about 6 km (shipped)
Fares asked for 6 km. The Aswan road now runs z 2698..6000 (was 4000), so Cairo centre to the High Dam is about 6 km, Luxor gate to Aswan gate about 2.8 km. Everything south of Luxor moved 2000 m south: gate (z 5000), Nile strip, boats, town blocks and dam (mesh position.z +2000), taxi pickup spots (4800..5930), tour stops (gate 5040, dam 5940), fuel station (z 5250), cruise dock (78, 5560) and the Aswan arrival point (z 5520). Luxor, its dock and the cruise fare are unchanged. Highway traffic uses the same cars over the longer road, so it is thinner. Tests: drive bot 9/9 and 0 wedges over the full road and back, chain probe 0 to 3, fuel/cruise/tour/dam probe all fired at the new positions, suite 34/34 with draw calls 253-279. Limit: the two gate-side decor signs moved with the rest (z 4800 and 5300); no new text or geometry yet.

## v252 Aswan gate sign text (shipped)
The green band on the Aswan welcome gate (z 5000) had no text. It now reads "مرحباً بكم في أسوان | Welcome to Aswan" on both faces: one canvas texture, two flat planes (hwyasw252text) just in front of the band, outside the drivable strip. +1 or 2 draw calls. Luxor's gate and sign already had text since v234. Tests: drive bot 9/9 0 wedges, suite 34/34 with draw calls 253-279. The same release adds the v252 to v300 roadmap proposals to ROADMAP.md (docs only). Limit: the text is one line, and at night it relies on the emissive boost to stay readable.

## v253 Windows on the Aswan town blocks (shipped)
Every Aswan block now has rows of windows on its road-facing wall: dark glass with about one in five lit warm yellow. One merged mesh of thin boxes (hwyasw253win, translated +2000 in z like the blocks), 0.16 m deep, outside every drivable rect. About +1 draw call. The v243 block mesh is unchanged (it only records the building sizes). Tests: drive bot 9/9 0 wedges, suite 34/34 on the rerun, draw calls 253-279 (the first run spiked on stages 1-2 to 350/385 under load, the usual noise; the clean rerun matched v252). Limit: only the road-facing wall has windows, side and back walls stay plain.

## v254 Aswan side streets (shipped)
Two cross streets cut through the Aswan town at z 5580 and z 5760, each 14 m wide: a west arm (x -60..36) and a short east arm (x 84..108, before the Nile bank). The building loop keeps its seeded output, but buildings that would sit on a street are skipped (the random numbers are still consumed, so the rest of the town is unchanged). Drivable rects are in ringD2 and psIn is extended over them. Dark asphalt with a dashed yellow centre line, one merged mesh (hwyasw254streets), +1 draw call. No walls or gates across the streets and no dead-end walls: the west arm runs out into open desert. Tests: bot drove in and out of both streets (13/13 waypoints, 0 wedges), suite 34/34 on the second run, draw calls 253-279 (first run spiked on stages 1-2 to 326/355, usual noise). Limits: the streets are plain, no side-street traffic or junction signs, and at night they are best seen as gaps in the building rows.

## v255 Fuel sign post clipping fix (shipped)
The Luxor (z 2330) and Aswan (z 5250) fuel station signs had their post at x 46.5, inside the drivable road strip, so a car could clip it. The post and sign now stand at x 30, just outside the strip (the sign is 5 m wide, so it spans x 27.5..32.5). The orange marker on the lane (x 60) and the refuel logic are unchanged. The Cairo-side stations are untouched. Tests: bot drove through the old post position (x 47, z 5250) and on to the dam and back, 6/6 waypoints, 0 wedges; refuel probe at the Aswan station still gives the aswfuel achievement; suite 34/34, draw calls 253-279. Limit: the sign is now further from the lane, so it is smaller on screen.

## v256 Cruise boat model (shipped)
A white three-deck cruise boat (navy hull, cabin with dark windows, orange funnel, mast) is now moored near each dock. Aswan: in the Nile strip at x 124, z 5580, in line with the east side street so it shows at the end of that street. Luxor: Luxor had no water, so there is a small quay with a water slab (x 104..152, z 2212..2268) and a wooden landing at the road side. One merged mesh for both boats (hwyasw256boats), +1 draw call, outside every drivable rect. The cruise logic, the 50-coin fare and the dock markers are unchanged. Tests: drive bot 13/13 over the whole road and both side streets, 0 wedges; cruise/refuel/tour probe still passes; suite results in the release report. Limits: the boats do not move or bob, and the sailing screen is still the 5-second overlay with no boat on it.

## v257 Luxor Nile corniche (shipped)
A paved promenade (x 88..98, z 2105..2175) with five lamp posts, benches and a low row of railing posts with gaps, next to the Luxor quay and cruise boat. One merged mesh (hwylx257corniche), +1 draw call, outside every drivable rect, no walls across anything.
Correction to v256: the Luxor quay pond and boat were put at z 2240, but Luxor's east town blocks (v236, x 77..160 from z 2212) stand there, so the boat sat inside buildings and could not be seen. Moved the pond, landing and boat to z 2140 (x 104..152), north of the town blocks, and built the corniche beside them. The dock marker stays at (78, 2240), so the boat is about 100 m north of the boarding point. Tests: chain probe 0 to 3, drive bot 9/9 0 wedges, suite results in the report. Limit: the corniche is plain, and its lamps are small at night.

## v258 Luxor sandstone market (shipped)
Two rows of six sandstone market stalls (x 80..116, z 2196..2210) with striped awnings in four colours, wooden posts and crates of goods on the counters, on a paved lane just east of the Luxor road and north of the town blocks. One merged mesh (hwylx258market), +1 draw call, outside every drivable rect, nothing blocks the road, the gate or any side street. Tests: chain probe 0 to 3, drive bot 9/9 with 0 wedges, suite results in the report. Limits: the stalls are static (no people or traffic), and the awnings are flat boards, not cloth. Release note: v257 had an upload that dropped roam.js and two direct uploads that ended on a browser error; the fresh-clone compare caught it before the PR.

## v259 Date palms along the Aswan road (shipped)
About 150 date palms (brown two-part trunk, six drooping green fronds, a dark crown knob) stand on both shoulders of the Aswan road at x 31 and x 89, z 2720..5440, with seeded spacing (about 34 m, 54 m in low mode) and jitter. They skip the welcome gate, the two roadside signs and the fuel station, and stop before the Aswan town blocks. One merged mesh (hwyasw259palms), +1 draw call, all outside the drivable strip (x 34.5..85.5). Tests: chain probe 0 to 3, drive bot 9/9 with 0 wedges, suite results in the report. Limits: palms are static and solid-looking but not collidable (they are outside the road), the Luxor stretch has none because its town blocks sit right at the road edge, and fronds are flat boards.

## v260 Nubian village (shipped)
A Nubian village stands west of the Aswan road (x -40..20, z 4020..4260): 24 low flat-roofed houses in blue, turquoise, ochre, pink, cream and green, each with a dark door, two windows and a roof slab, about 40% with a small upper room, on a sandy ground slab. Seeded layout (mul32 260). One merged mesh (hwyasw260village), +1 draw call, 14 m from the road edge (x 34.5) and outside every drivable rect, nothing across the road. Tests: chain probe 0 to 3, drive bot 9/9 with 0 wedges, suite results in the report. Limits: the houses are static boxes with doors facing the road, no people, no lanes you can drive into, and no collision (they are outside the road).

## v261 Train station (shipped)
A small train station beside the Aswan road at z 2810..2890, west of the road (x -30..14): a raised platform with a yellow edge strip, a roofed canopy on posts, a station building with a red roof and a green clock sign, a sleeper-and-rail track and a parked two-car blue and white train. One merged mesh (hwyasw261station), +1 draw call, outside every drivable rect (road edge x 34.5), nothing blocks the road. Tests: chain probe 0 to 3, drive bot 9/9 with 0 wedges, suite results in the report. Limits: the train does not move, the sign has no text, and nothing here is collidable or enterable.

## v262 Station name sign (shipped, Luxor/Aswan polish wrap-up)
The v261 station's clock sign now carries readable text: "محطة أسوان" over "Aswan Station", white on dark green with a white border, on both faces of the sign (one canvas texture, one merged mesh of two planes, hwyasw262stationtext, +1 draw call). Nothing else changed. Tests: chain probe 0 to 3, drive bot 9/9 with 0 wedges, suite results in the report. Verified the text is readable and not mirrored by hiding the station mesh in a test shot. Limits: the sign sits above the roof (y 7.6), so from a low car view the roof hides it until you are closer or the sign is seen from a higher angle; it is placed on the building's west and east faces, and the building itself faces the track, not the road. This closes Phase 6 theme 1 (Luxor and Aswan polish). Next is theme 2: day, night and weather (v263 to v270).

## v263 Wet-road look in the rain (shipped, Phase 6 theme 2 start)
Free-roam is always night (no sunrise or sunset exists in roam.js, so the plan's "better sunrise and sunset colours" had nothing to improve; I started theme 2 with the rain instead). When the existing rain shower is on, every road material (Cairo ring, highways, Luxor, Aswan) eases over about 2.5 s to a wet look: lower roughness, a little metalness, a darker surface and a faint sky-blue sheen, and eases back when the rain stops. The road materials are collected in this.roadMats when they are made, and one small update runs in the rain tick only while the wet value is changing. No new draw calls, no allocation per frame, and dry roads are untouched (no update runs when dry). Grip in rain is unchanged (it was already 0.92). Tests: chain probe 0 to 3, drive bot 9/9 with 0 wedges, suite results in the report; before and after shots at the same spot show a bluer, darker road in the wet shot. Limits: the shine is a tint, not a real reflection (no environment map or puddles), and it is subtle at 390px.

## v264 Nile mist on the Aswan stretch (shipped, theme 2)
Checked headlights first: the player car already has a SpotLight (intensity 3.5, 110 m range, on by default, L key or the light button toggles it) plus lit lenses, so no headlight change was needed. v264 instead adds a mist over the Nile stretch of the Aswan road: the existing night fog density eases from .0034 to .0065 between z 4950 and 5100 (full mist 5100..5900, easing back by 6050) and back to normal elsewhere. It is one number on the existing scene fog, changed only when it differs (no new objects, no draw calls, nothing drivable touched). Before and after shots at z 5300: the distant town blocks fade into the haze, the road and lane markings near the car are unchanged. Tests: chain probe 0 to 3, drive bot 9/9 with 0 wedges, suite results in the report. Limits: it is a fog change, not a visible mist layer, so on small screens it reads as shorter view distance; it follows the player's z, so it also covers the Aswan town and dam end.


## v265 - four more paint colours (theme 3)
Tried tyre skid marks first (a ring buffer of quads under the wheels while sliding). The buffer filled at the right world coordinates, but I could not show them clearly on the dark night road at 390px, so that code was dropped and not shipped. Shipped instead: the garage paint list gets four colours (white, turquoise, orange, maroon), 10 swatches in total, same 250 EGP price. It is four entries in the existing PAINTS array, so no new objects and no draw calls. The shop panel wraps the swatches onto two rows and fits at 390px. Tests: chain probe 0 to 3, drive bot 9/9, 0 wedges; suite in the report.


## v266 - story chapter 7, Rescue Night (theme 4)
Tried tyre smoke in free roam first (sprites emit, but not readable at 390px on the night road, and up to 48 sprite draw calls while sliding), so it was dropped and not shipped. Shipped instead: one new entry at the end of the CH chapter list, "ليلة الإنقاذ": two rescue jobs (the existing rescue kind), 500 EGP, no car reward. It is appended after the legend chapter, so nobody's saved chapter number shifts; players who had finished all six chapters now get chapter 7 and the HUD shows it as "الفصل 7". No new objects or draw calls. Note: the all-chapters achievement checks ch>=CH.length, so it unlocks after chapter 7 for players who hadn't claimed it yet. Tests: chain probe, drive bot, suite in the report.


## v267 - story chapter 8, Airport Run (theme 4)
One more entry appended to the CH chapter list after chapter 7: "مشوار المطار", two airport jobs (the existing airport kind, long trip and big fare), 700 EGP, no car reward. Appended at the end so no saved chapter number shifts. No new objects or draw calls. Tests: chain probe, drive bot, suite in the report.


## v268 - five-star streak bonus (theme 5 economy)
Back-to-back 5-star trips now pay a bonus shown as a new receipt row "سلسلة N رحلات ٥ نجوم": +10% of the base fare for each 5-star trip in a row after the first, capped at +30%. The streak count (d.cs, saved with the other roam data) resets to 0 on any trip under 5 stars. Earlier saves have no d.cs and count as 0. The bonus is added to the total and the XP. Checked with a scripted finish(): streak 3, base 238, tip 41, bonus 48, total 327 shown on the receipt at 390px. No new objects or draw calls. Limit: only the receipt is checked here, not a full play session; deliveries (5 stars when on time) count too.


## v269 - daily bonus (theme 5 economy)
First time you enter free roam each calendar day you get 40 EGP and a popup "مكافأة اليوم: +40 جنيه". Coming back the next day in a row adds 20 per day, up to 6 extra days (max 160). Missing a day resets it to 40. State is d.dayK (today's date key) and d.dst (days in a row), saved with the other roam data, so old saves just get the first bonus. Checked with a script: first call 40, second call same day 0, next-day call 60 and dst 1; the popup text was read from the DOM and shot at 390px with the popup fade animation frozen (the headless browser is too slow to catch it live). Limit: it uses the device's local date, so changing the phone clock can claim it again. No new objects or draw calls.


## v270 - lifetime stats on the taxi menu card (theme 5)
The "مدينة التاكسي" card in the menu now also shows total distance driven on jobs ("مسافة: 27.5 كم") and the best trip fare ("أحسن مشوار: 327 جنيه") once you have done at least one ride. Both numbers already existed in the save (d.km, d.best); this only prints them in the existing info line. Checked at 390px with a scripted save (14 rides, 27.46 km, best 327): the line wraps to four lines in the card and nothing overflows. No new objects or draw calls. Limit: d.km only counts distance from finished jobs.


## v271 - speed readout colour (theme 3 driving feel)
The speed number in the free-roam HUD now turns amber above 115 km/h and red above 150 km/h (the same two thresholds style as the low-fuel red), and is the normal white below. It is one style colour on the existing element, set each HUD update. Checked by script and screenshot at 390px: 72 km/h white, 130 km/h amber (screenshot shows 128), 162 km/h red. No new objects or draw calls. Limit: 115 is the same speed where the passenger already comments "too fast"; there is no real speed limit in the game.


## v272 - damage readout colour (theme 3 driving feel)
The damage percentage in the free-roam HUD turns amber from 25% and red from 60%, white below, so you notice before the car is too hurt (the repair button appears from 8%). One style colour on the existing element, set each HUD update. Checked by script and screenshot at 390px: 10% white, 30% amber, 70% red (screenshot shows 45% amber). No new objects or draw calls. Limit: only colour, damage and repair prices are unchanged.


## v273 - fuel readout warning colour (theme 3 driving feel)
The fuel percentage already turned red below 20%. It now turns amber below 40% so the warning comes earlier, with enough fuel left to reach a station. One style change in hud(). Checked by script and 390px screenshot: 60% white, 35% amber, 10% red. No new objects or draw calls. Limit: colour only, fuel use and prices unchanged.


## v274 - trip distance on the receipt
(Brake lights were my first idea for this slot but they already exist in world.js, so I dropped that and made no change for it.) The receipt now has a "المسافة" row with the trip length in km, one decimal, taken from the job distance already used for the fare. Text only, no money change, no new objects. Checked by 390px screenshot of a finished ride.


## v275 - trip time on the receipt
The receipt gets a "الوقت" row with how long the ride took (minutes:seconds), computed from the job time limit minus the time left, both already tracked. Skipped if the value is not sensible. Text only, no money change. Checked by 390px screenshot of a finished ride.


## v276 - new best fare flag on the receipt
When a ride pays more than your previous best (and it is not your first ride), the receipt gets an extra row "أحسن مشوار - رقم جديد!". Uses the best-fare value already saved and shown on the menu card. Text only, no money change. Checked by 390px screenshot.


## v277 - low fuel popup
When fuel drops under 20% a popup says the fuel is nearly out. It shows once, and re-arms after you refuel above 30%. The red fuel number and the empty-tank popup already existed. No new objects. Checked by 390px screenshot of the popup with fuel set to 19%.


## v278 - heavy damage popup
When damage reaches 60% a short popup says the car is in bad shape. It shows once and re-arms after damage drops under 30%. The red damage number and the workshop button already existed. No new objects. Checked by 390px screenshot with damage set to 65%.


## v279 - top speed record popup
The game now remembers your top speed (saved with the other roam stats). Below 60 km/h it records silently. After that, beating the record by 10 km/h or more shows a popup "أعلى سرعة: N كم/س" and saves the new record. No new objects. Limit: the record is saved at the next normal save (end of a ride), so a record set and then closed mid-drive may be lost. Checked by script and a 390px screenshot at 130 km/h.

## v280 - all daily missions bonus
- When the last of the day's missions is completed, a one-time bonus of 300 coins is paid and the popup "كل المهام خلصت! +300 ج" appears about 1.8 s after the last mission popup. The flag is stored in the day record (day.all), so it pays once per day.
- Probe (probe405): 3 missions of the day completed; coins went 60 to 910 (550 mission rewards + 300 bonus); the bonus did not repeat on extra progress. Screenshot at 390px checked.
- Limit: the day record is created per device date, so a new date gives a new list and a new bonus. Nothing else changed.

## v281 - idle mission line when all done
- The idle job card line under "دوّر على راكب..." was blank once every daily mission was done. It now reads "مهام النهاردة خلصت ✓".
- Built on top of v280 (needs v280 live first). Only the text in hud() changed.

## v282 - receipt row for daily missions
- The ride receipt has a last row "مهام النهاردة" with the count of finished daily missions out of the day's total (for example 2/3). It is counted after the ride's own mission progress, so a mission finished by this ride is included.
- Only a row in the existing receipt list. The row is skipped when there is no daily list.

## v283 - mission progress popup
- When a ride moves a counted daily mission (rides, clean rides, 5-star rides, deliveries) forward but does not finish it, a popup "مهمة النهاردة 2/4" appears 1.5 s after the receipt. Money missions (earn) and others stay silent to avoid popup spam.
- Finished missions keep the existing reward popup.

## v284 - missions sheet count
- The "مهام النهاردة" heading in the missions sheet (the "مهام" button) now ends with the count of finished missions, for example "مهام النهاردة (2/3)".
- Text of one heading only.

## v285 - job card fare estimate
- The job card top line now shows the estimated base fare while a job is active, for example "مشوار ~65 ج", in both pickup and ride stages.
- The estimate uses the same formula as the receipt base: (25 + distance x 0.085) x kind multiplier, with surge x1.5. Tips and bonuses are not included, hence "~".
- Verified against probe: dist 468.7 m gave ~65 ج, matching the receipt formula.

## v286 - fuel price by region
- Refuelling now charges per region: Cairo 0.6 per percent (unchanged), Alexandria/Suez/Port Said 0.55, Luxor/Aswan 0.45.
- The full-refill popup says "(سعر الصعيد)" when the cheaper rate applies.
- New helper fuelRate(x,z); probe411 verifies the 6 rate points and real charges: Cairo 50% fill = 30 ج, Aswan = 23 ج.

## v287 - partial refuel
- At a station, if you cannot afford a full refill but can pay for at least 5 percent, the station now sells what you can pay for (popup "تفويل جزئي: -N جنيه (+P%)"). Before, it only said you needed more coins, which could strand a broke player with an empty tank.
- Below 5 percent worth of coins the old "محتاج X جنيه" message stays. Full refill is unchanged.
- probe413: 10 coins at Cairo, 50% tank -> 66%, 0 coins left; 2 coins -> old message, nothing sold; 500 coins -> full refill 30 ج.

## v288 - fuel used on the receipt
- The ride receipt now has a "بنزين اتصرف N%" row: tank percent at pickup minus tank percent at drop-off. Hidden when zero or when you refuelled mid-ride (negative).
- Display only, no balance change. Plan v288 to v350 added to ROADMAP.md in the same release.
- probe414: used 7% -> row "7%"; refuelled to 100 -> no row.

## v368: Alexandria corniche benches and kiosks (Phase D)

The Alexandria corniche now has 20 benches on the land-side pavement and 18 kiosks on the sea-side kerb, spaced along the whole seafront from x -372 to x 272. Both are built from boxes and merged into the existing Alexandria city mesh (hwyalexcity183) with vertex colours, so the whole addition costs no new draw calls and no new materials. Kiosks get a coloured body, a dark window band, an awning and two posts; benches get a seat, a back and two iron legs.

Placement was checked numerically, not by eye, because a prop on a road is the one thing that cannot ship: a probe reads every prop position and tests it against all six Alexandria road rectangles, including the highway continuation and the two piers. The first build failed this check with three benches standing in the highway continuation at x -84, -60 and -36, and they were skipped before release. The shipped build reports 38 props, none inside any road rectangle. The same probe checks the kiosk x positions against the palm and lamp spacing (palms every 30 from -365, lamps every 30 from -380) and reports no kiosk closer than 3.6 units to either.

Tests: build.py and --check pass. probe511 reports the placement above and the draw calls: in one seeded session the Cairo start view measures 314 and the Alexandria corniche view measures 314, because the props are part of an existing mesh rather than a new one. Teleporting the player onto the corniche produces no page errors. The fare-ride gate probe still passes.

Honest limits:
- Scenery only: the kiosks are closed boxes with no vendor, no menu and no interaction, and the benches are not sittable.
- They are static merged geometry, not instanced, and they were not added to any other city.

- I skipped the "microbuses as city traffic" item because it is already there: the Cairo traffic pool already includes the white microbus (CARS index 2, van shape), one slot in seven, since the traffic system was written. Nothing to add.
## v369: Alexandria corniche bus stops with waiting passengers (Phase D)

Five bus stops now stand along the Alexandria corniche at x -330, -210, -90, 30 and 150: a shelter with a roof, two posts, a glass back panel, a bench, a sign post with a blue board, and two waiting passengers each (legs, torso and head, colours cycling through four coats). Everything is one merged mesh with vertex colours, so the whole set costs one draw call.

This item was pulled once before it shipped. The first build named the mesh busstop369 and the world's ring lift raised it 6 units above the ground, because that lift skips only meshes whose name starts with hwy. The placement probe caught it (world y 6 to 9), the build was reverted before any release, and the mesh was renamed hwybusstop369. It now reads y 0 to 3.

Placement: the probe reads the world bounding box and the extreme vertices, and tests all five stop positions against the six Alexandria road rectangles and against the v368 benches. Shipped build: none inside a road rectangle, no bench within 4.5 units of a stop, 960 triangles. The world coordinates read a few units off the nominal ones because the whole scene is authored straight and bent by the world curve, the same as the buildings and the road rects beside them.

Tests: build.py and --check pass. Draw calls: 362 in the Cairo start view and 362 on the corniche in one seeded session; the number moves between runs with traffic spawn (266 to 362 seen), so the honest claim is that the stops are one mesh and add one call when they are on screen. Teleporting onto the corniche gives no page errors. The fare-ride gate probe passes.

Honest limits:
- Static: no bus ever arrives, the passengers never board, and the stops are not sittable beyond the bench.
- Only Alexandria has them; Cairo's blocks leave no pavement wide enough for a shelter without touching a building.
- One merged mesh, not instanced.

- Deployment note: the v369 merge (ea74265) did not trigger a Pages build, so the site kept serving v368. This line was committed to main to trigger one.
## v370: the game now picks up new versions instead of serving an old cached copy

Bug fixed: sw.js had cached the game shell under a fixed cache name since v355 and served index.html cache-first. The file had not changed a byte since v355, so no browser ever installed a new service worker, and anyone who had loaded the game kept getting the v355 shell from the cache however many versions shipped after it. That is the most likely reason a returning player would see an old build.

The fix: the shell (index.html and the root path) is now network-first, so the next load takes the current build from the server and refreshes the cache with it; the cache is still the offline fallback when the network fails. Everything else, including the three.js file on the CDN, stays cache-first as before. The cache name moved to er-v370, which also drops the old caches on activate.

Proof, with a control: a fixture server serves a tiny page, a service worker and an index.html reading "V1". With the new file the worker takes control, the first fetch reads V1, the file is rewritten to V2, and the next fetch reads V2. With the old file, the same steps read V1 both times, which is the bug reproduced. The fixture keeps the real fetch handler and only trims the pre-cache list to local files, because the real list includes a CDN file that a sandboxed worker cannot always fetch.

Tests: node --check on sw.js passes, build.py and --check pass, and the fare-ride gate probe passes.

Honest limits:
- The offline fallback path was not exercised end to end; the probe covers the online path and the fallback is a single catch that returns the cached copy.
- Players who already have the old worker installed get the new one on their next visit, which is when the browser re-checks sw.js; it is not instant while a tab stays open.

## v371: desert dust haze on the open highway stretches (Phase D)

The night fog now thickens a little and takes a dusty tint once the car leaves a city, and eases back to the plain night fog in town. It is two numbers on the fog that already exists: density goes from .0034 to about .005 and the colour lerps toward a warm brown, with the effect scaled by how far the car is from the six city centres (Cairo grid, Alexandria, Suez, Port Said, Luxor, Aswan). The Nile mist from v264 still applies underneath, so the Aswan river stretch keeps its own fog on top of this.

No new objects, no materials, no draw calls: the probe reads 244 in the Cairo view with the change in place, in the same range as before.

What is proven: with the car parked in Cairo the fog reads exactly the base value .0034 and the base colour, so the city look is untouched. Moving to the desert side of the ring road the density rises and the colour warms within the frames the probe could run.

Honest limits:
- The probe could not finish the full ease in either direction: headless Chrome renders this scene at about one frame a second and the game clamps its step, so the fade only reached about 4 percent of the way in the probe's window. The direction and the city-invariance are measured; the final magnitude is from the code, not from a finished fade.
- The fade is a visual preference, not a simulation: it does not depend on weather, sand or wind, and it is the same in every desert stretch.
- The tint is deliberately subtle so the desert highways stay readable at night; if Fares wants it stronger it is one number.

## v372: save migration check, and what is left in Phase D

Old saves still load. A probe writes a deliberately broken save into localStorage: xp as a word, level 0, coins as a word, history null, day as a string, settings out of range, plus a field that no longer exists, then reloads the game. It comes up with level 1, xp 0, settings back to their defaults, history an empty list and no day entry, while the valid numbers it found (rides 12, earned 900) are kept, coins is a real number, and the game reaches the driving state with no page errors. So the normaliser at load time does its job, and a save from an older version is not a trap.

Phase D items that already exist, checked before building them:
- Traffic lights: already in the game, with a signal state machine, per-signal materials and the approach readout (tlState, tlUpd).
- City entry signs: welcome gates and signs already stand at Alexandria, Suez, Luxor, Aswan and Port Said.
- A bridge landmark over the Nile: the arch bridge with its lit parapet and lamp posts has been there since v53, plus the footbridges over the boulevard.
- Microbuses as city traffic: the white microbus is already in the traffic pool, one slot in seven.
None of these were rebuilt, and none were touched.

What could not be measured this session: a per-city draw-call table. The measurement needs one page per city and the headless browser dies part way through a second page in this sandbox (connection closed, or a detached frame). Single-city probes work, and from those: Cairo start view 244 to 362 across runs, Alexandria corniche 266 to 362. The spread is traffic spawn, not the cities.

Tests: build.py and --check pass, and the fare-ride gate probe passes on this build.

Honest limits:
- The save check covers the fields the normaliser knows; it does not prove an old save keeps every cosmetic preference.
- The per-city table is still missing for Suez, Port Said, Luxor and Aswan.

## v373: draw calls per city, measured

One browser process per city, same seeded random sequence, 390px viewport, the median of the render calls over the frames the probe could catch (headless runs this scene at about one frame a second, so the sample is small: 6 to 11 frames each).

| city | median draw calls |
|---|---|
| Cairo (start view) | 362 |
| Alexandria (corniche) | 205 |
| Suez | 205 |
| Port Said | 205 |
| Luxor | 198 |
| Aswan | 198 |

Cairo is the heavy one, and it is over the 330 line in this run. The difference is not the buildings: it is the city traffic. Cairo spawns 16 agents, each a merged car mesh plus its own glow sprites and lights, and the start view has most of them on screen; the other cities run 6 to 10 agents and have far less in frame. Earlier runs of the same Cairo view measured 244, 266, 314 and 334, so the number moves with how the traffic happens to spawn and how much of it is in the camera frustum, not with anything the recent versions added.

Tests: build.py and --check pass; this build is unchanged from v371 apart from this log entry.

Honest limits:
- The sample per city is small (6 to 11 frames), so these are indicative, not tight.
- Only the start view of each city was measured; a drive through the city centre with the ring road in frame would read higher.

## v374: the jerky-bot drive run in all six cities (Phase F)

Eighteen runs: three per city, 90 seconds of game time each, with a bot that holds the throttle and changes steering every half second to a second and a half, brakes at random, and starts from the city centre. The bot runs the game's own physics step, so this exercises the real collision and traffic code without rendering.

Result: no stuck case. The longest time any run spent below walking pace after the first three seconds was 7.2 seconds, in Cairo on the boulevard near x -148 where the bot was holding the throttle into the median; every run recovered on its own and finished with the car moving. The other cities peaked between 2.6 and 6.6 seconds, all against kerbs, the quay wall in Alexandria, or a parked car, and all recovered.

Distances covered in 90 seconds ranged from 456 to 1645 units, with Suez the fastest (straight highway) and Port Said the tightest. No page errors in any run.

This is the Phase F item that was supposed to be "drive every city and fix what it finds". It found nothing to fix, so nothing was changed in this version; the log entry is the deliverable.

Honest limits:
- The bot is not a person: it never reverses out of a corner deliberately, and it does not try to park, so a human who wedges the car nose-first into a wall in a tight spot is not covered by this run.
- Ninety seconds per run and three runs per city is a sample, not a proof for every corner of every city.

## v376: distance sign before the Alexandria toll plaza (Phase D)

A green distance sign now stands beside the Alexandria highway at z -2400, 50 units before the toll plaza at z -2450, on the driver's right (x -16, outside the road strip, like the Suez sign), facing traffic that leaves Cairo. It reads "الإسكندرية 60 كم" / "برج العرب 35 كم" / "القاهرة 160 كم". Built like the v366 Suez sign: a canvas texture on a plane plus two posts in one merged mesh, about two draw calls.

A bug found on the way: the Phase A merge pass (mergeSame) treated two unlit materials as identical without looking at their textures, so the second sign took the first sign's material and both showed the Suez text. The material signature now includes the texture for unlit mapped materials. Only that combination is affected, and no other mesh in the scene had it, so no existing look changes.

Checks: build.py and --check pass. A scene probe finds the sign, its material and texture are distinct from the Suez sign's, its normal is +z (toward traffic from Cairo) and the text edge lands at x -5, on the driver's right, so it is not mirrored. The fare-ride gate passes. Seeded Cairo start view draw calls: 290 for this build and 362 for the previous build in a separate run; that gap is traffic spawn noise, not this change (the sign is two draw calls and out of view from the start).

Honest limits:
- The distances are flavour text, not measured from the map scale.
- Port Said and Aswan highway mouths still have no sign.
- Headless Chrome cannot show the sign on screen, so placement and orientation are checked numerically.

## v377: distance sign before the Port Said toll plaza (Phase D)

A green distance sign now stands beside the Port Said road at z -1150, 50 units before the toll plaza at z -1200, on the driver's right (x 1540, outside the road strip that spans x 1490 to 1520), facing traffic heading north. It reads "بورسعيد 55 كم" / "السويس 80 كم" / "القاهرة 200 كم". Same build as the Suez and Alexandria signs: a canvas texture on a plane plus two posts in one merged mesh, about two draw calls.

Checks: build.py and --check pass. A scene probe finds the sign after load, its material and texture differ from the Alexandria sign's, its normal is +z (toward northbound traffic) and the text edge lands at x 1551, on the driver's right, so it is not mirrored. The fare-ride gate passes. Seeded Cairo start view: 290 draw calls, the same as v376.

Honest limits:
- The distances are flavour text, not measured from the map scale.
- Aswan has no highway sign yet.
- The sign is outside the Cairo start view, so the draw-call table cannot show its cost; it is about two calls when in view.
- Headless Chrome cannot show the sign on screen, so placement and orientation are checked numerically.

## v378: distance sign before the Aswan welcome gate (Phase D)

A green distance sign now stands beside the Aswan road at z 4900, 100 units before the welcome gate at z 5000, on the driver's right for southbound traffic (west of the road, x 14, clear of the date palms at x 31). It reads "أسوان 25 كم" / "إدفو 90 كم" / "الأقصر 190 كم". Same build as the Suez, Alexandria and Port Said signs. All four highway mouths on the road network now have one.

Checks: build.py and --check pass. A scene probe finds the sign after load, its material and texture differ from the Port Said sign's, its normal is -z (toward southbound traffic) and the text edge lands at x 3, the far right edge from the driver's seat, so it is not mirrored. The fare-ride gate passes.

Draw calls: the seeded Cairo start view reads 338 on this build against 290 on v377, in repeated runs. That is not the sign: in one session with the sign meshes visible and then hidden, the median is 338 both ways. Adding any object shifts the seeded random sequence (three.js uses Math.random for object ids), so the traffic spawn changes and the Cairo number moves between builds. It is the same spawn noise as the earlier 244 to 362 spread, and it is the Cairo traffic tradeoff Fares has already decided to leave alone.

Honest limits:
- The distances are flavour text, not measured from the map scale.
- The Cairo start view cannot show the sign's cost; hidden-versus-visible shows no change there.
- Headless Chrome cannot show the sign on screen, so placement and orientation are checked numerically.

## v379: draw-call, triangle, memory and load-time report for all six cities (Phase F)

One browser process per city, 390px, same seeded random sequence, start position of the city, game build v378. Draw calls are the median over the frames the headless browser caught (7 to 13 per city).

| city | draw calls | triangles in frame | geometries | textures | JS heap | load to driving |
|---|---|---|---|---|---|---|
| Cairo | 338 | 503k | 334 | 49 | 20 MB | 24.4 s |
| Alexandria | 206 | 606k | 342 | 50 | 20 MB | 23.5 s |
| Suez | 205 | 631k | 337 | 49 | 19 MB | 23.5 s |
| Port Said | 206 | 594k | 341 | 52 | 21 MB | 23.1 s |
| Luxor | 199 | 469k | 338 | 50 | 19 MB | 24.2 s |
| Aswan | 199 | 399k | 340 | 50 | 21 MB | 24.1 s |

What it says:
- Only Cairo is over the 330 line, and that is the traffic spawn Fares has decided to leave alone (16 agents). The other five cities are 199 to 206.
- Memory is flat across cities: 19 to 21 MB of JS heap, 334 to 342 geometries, 49 to 52 textures. One page builds all six cities, so this does not grow when the player drives between them.
- Load time is dominated by the software renderer in this sandbox: about 23 to 24 s from page open to driving, in every city. It says nothing about a phone's GPU, only that no city is slower to build than another.

Honest limits:
- Headless Chrome uses a software GPU, so load time and triangles per second are not phone numbers; the draw-call counts are the metric that transfers.
- The heap figure is the JS heap only. It leaves out GPU memory, which this setup cannot read.
- Only the start view of each city was measured, not a drive through the busiest streets.
- The draw-call numbers move with traffic spawn between builds (see v378), so they compare cities within this run, not against older tables.

## v399 and v400: notes for the v356 to v379 run, and the summary for Fares

No game change. v375 does not exist as a game version: that number was a docs-only release for Fares' answer on Cairo traffic. The log is already ordered by version, so no cleanup was needed beyond this entry. Phase E (sound, UI and settings) was not approved and was not built. The summary below is what Fares gets.

ملخص لفارس: من v356 لحد v379

الجديد للاعب:
- مشاوير سفر بين المدن (مثلاً "أستاذ سامي → الأقصر"): الأجرة كبيرة والوقت واسع لأن الطريق صحرا.
- مكافأة توصيل سريع في الدليفري: الكارت بيعرض الوقت، ولو وصلت قبل ما يفضل 35% من الوقت بتاخد 15% زيادة.
- 3 إنجازات جديدة للمشاوير الجديدة.
- الورشة: صف تصليح (6 جنيه لكل 1% ضرر، أقل حاجة 40) وصف غسيل وتلميع بـ 120 جنيه، العربية بتلمع 60 ثانية.
- شاشة الترقية بتقولك رتبتك وفاضل كام مستوى للرتبة الجاية.
- أماكن جديدة (ديكور بس): استراحة سيناء على طريق السويس، فلايك في نيل القاهرة، كراسي وأكشاك على كورنيش إسكندرية، ومحطات أوتوبيس بركاب مستنيين.
- لوحات مسافات خضرا قبل كارتة إسكندرية وبورسعيد، وقبل بوابة أسوان، وقبل كارتة السويس.
- غبار خفيف على طرق الصحرا السريعة.

إصلاحات:
- كل مشوار كان بيوقع عند خط النهاية (من v352): اتصلح في v358.
- اللعبة كانت بتفضل تفتح نسخة قديمة من الكاش: اتصلحت في v370.
- مفيش حالة عربية تتعلق اتلاقت في 18 تشغيل بروبوت في المدن الستة.

الأداء:
- المدن 199 لـ 206 draw call، والمدن كلها بين 19 و21 ميجا ذاكرة JS.
- القاهرة 338 (أعلى من الخط 330) بسبب 16 عربية ترافيك، وانت قلت نسيبها زي ما هي.

حدود صادقة:
- اللوحات والغبار والفلايك ديكور ثابت، والأرقام على اللوحات كلام شكلي مش مقاس من الخريطة.
- الاختبار على متصفح من غير كارت شاشة، فمش بيعرض الصورة؛ الأماكن واتجاه اللوحات اتقاسوا بالأرقام مش بالعين.
- زمن التحميل (حوالي 23 ثانية) من الاختبار على معالج برمجي، مش رقم تليفون.

جرّب على التليفون:
1. افتح اللعبة من جديد (لازم تاخد نسخة جديدة) وخد مشوار سفر من القاهرة لأي مدينة.
2. اعمل دليفري ووصّل بسرعة وشوف سطر مكافأة التوصيل السريع في الإيصال.
3. ادخل الورشة: صلّح عربية فيها ضرر وجرّب الغسيل والتلميع.
4. اطلع على طريق إسكندرية وبورسعيد وأسوان وشوف لوحات المسافات، وعلى طريق السويس بالليل شوف الغبار.
5. اتفرج على الفلايك في النيل وكورنيش إسكندرية ومحطات الأوتوبيس، وبلّغ لو أي حاجة شكلها مش حلو أو مش بتتحمل على التليفون.

## v380 - daily taxi challenge
- New row "تحدي اليوم" in the missions sheet: one extra challenge per day (rides 8, earn 1400-1800, clean 5, stars5 4, fast 2), picked from the date so it is the same all day.
- Reward is DAILY_REW.chal in roam.js (one place). Set to 150 coins, about one average fare (fares paid 97-161 in tests). Day-7 bonus comes in v381.
- Old saves get a challenge on first open. A broken challenge value is ignored.
- Limits: the date comes from the phone clock, no server, so changing the clock changes the day.
- Tests: probe537 (payout once, second pass pays 0, old save, junk values, sheet row), fare ride 97 coins, Cairo draw calls 338 (same as v378).

## v381 - challenge streak
- Finishing the daily challenge on consecutive days builds a streak. Each streak day after the first adds 25 coins (up to 125), and every 7th day adds 400. Missing a day resets to 1. The sheet shows "سلسلة التحدي" and the day-7 total.
- All amounts are in DAILY_REW in roam.js (chal, streakStep, streakCap, day7), easy to change after Fares plays it.
- Limits: phone clock decides the day, no server. Streak is stored on the phone only.
- Tests: probe538 (day1 150, day4 225, day7 550, day10 275, gap resets, no double pay, junk values, sheet line), fare ride passes.

## v382 - achievements batch 1
- 4 new achievements from counters that already exist: 100 rides (+400), 500 km (+500), 20000 earned (+600), 30 bonus-time deliveries (+700). They show in the achievements list and pay once.
- Skipped: nothing faked. Batch 2 (v383) uses the challenge streak counter added in v381 and the Luxor tour counter.
- Tests: probe539 (all four unlock at their number, pay once, stay locked one below), fare ride passes.

## v383 - achievements batch 2
- 4 more achievements from real counters: daily challenge streak of 3 days (+300) and 7 days (+800), 3 Luxor tour landmarks (+400), 25 city-to-city rides (+1000). Pay once, listed with the others.
- Counters: csB (best challenge streak, added in v381), lxTour and travelN (already existed).
- Tests: probe540 (each unlocks at its number, pays once, locked one below), fare ride passes.

## v384 - login streak past day 7
- The daily gift stops growing at day 7 (140). Now every 7th day after that (14, 21, 28...) adds 300 coins (DAILY_REW.loginWeek). Two new achievements: 14 days in a row (+900) and 30 days in a row (+2500).
- Uses the existing dlS counter, so no new data. Amounts in DAILY_REW / ACH, easy to change.
- Limits: phone clock decides the day, no server. Missing one day resets the streak (as before).
- Tests: probe541 (save at day 13, next day gives day 14, achievement unlocked, payout sums match: 140 + 300 + 900 + earlier achievements + the old login bonus), fare ride passes.

## v385 - batch A regression (no code change)
- Batch A (v380-v384) added: daily taxi challenge (v380), challenge streak with a day-7 bonus (v381), 8 more achievements (v382, v383), login streak past day 7 (v384).
- All reward amounts live in DAILY_REW (loginWeek, chal, streakStep, streakCap, day7) and in the ACH list in roam.js. Fares can raise them later after playing.
- Checks on the live build (code = v384): old-save migration ok, fare ride paid 97, jerky bot over 4 cities: longest stuck 5.8 s with no wedge, draw calls Cairo 338, Alexandria 207, Luxor 199, Aswan 200. Same as v378.

## v386 - performance measure (no code change)
- Method: Cairo start view at 390px, wrapped roam.update, roam.draw and the renderer, plus a Chrome CPU profile over 12 s. Headless software GL, so absolute ms are for comparison only.
- Result: roam.update 0.01 ms, roam.draw 25 ms, of which renderer.render 18 ms (this is the GL submit, driven by draw calls). So about 7 ms is JS inside draw, and the CPU profile shows all JS functions together at under 2% of the time; the rest is native GL work.
- Conclusion: per-frame JS is already small. The cost that matters is draw calls, which batch A left flat (Cairo 338, other cities about 200). v387 (per-frame JS) and v388 (skip updates outside view) would not give a measurable gain, so they are skipped rather than shipped unproven.
- Decision for Fares: none needed. If a phone still feels slow, the lever is draw calls (look or traffic), which he has said to leave alone.

## v392 - event sounds (audio only)
- Two new synth sounds, no audio files: a soft two-note ping when the passenger boards, and a four-note rising jingle when a ride is paid (after the coin sound). Quiet on purpose.
- Both go through the master volume, so the mute button silences them. If audio is not available they do nothing and never throw.
- Limits: headless tests cannot hear sound. Tested that the functions exist, play the right number of notes, respect mute and do not throw without audio. Needs Fares's ears for the volume.
- No UI or text changes.

## v393 - road rumble (audio only)
- Checked first: engine pitch and filter, tyre skid, intake breath, exhaust crackle and horns already exist. What was missing was road noise. Added a very low rumble that grows with speed (capped at 0.045, so it stays under the engine).
- Goes through the master volume, so mute silences it. Does nothing without audio.
- Limits: not audible in headless tests. Tested that it builds, follows the update call and never throws. Volume needs Fares's ears; one constant (0.06 multiplier, cap 0.045) in audio.js.
- No UI or text changes.

## v394 - per-city ambience (audio only)
- Within 700 m of the Alexandria or Port Said centre: soft slow waves (low-passed noise swelling every ~8 s, gain 0.03). Within 700 m of Luxor or Aswan: a faint river breeze plus rare soft chirps (gain 0.012). Fades in and out over a couple of seconds. Cairo and Suez unchanged.
- Goes through the master volume (mute silences it). The zone check is a few distance tests per frame.
- Limits: not audible in headless. Tested zones by position (Cairo none, Alexandria and Port Said sea, Luxor and Aswan nile, between cities none), and that updates never throw. Volumes are constants in audio.js zone(); Suez has no layer because I did not have its centre.
- No UI or text changes.

## v395 - two more light radio tracks
- The radio button now cycles five states: off, شرقي, فيرنا FM, and two new ones, "راديو: نيل FM" (slow soft sine melody) and "راديو: سهرة" (slower, warm triangle). Same button, same popup style, only the two names are new. Approved by Fares through main (sound effects and light music).
- Synth only, same quiet level as the old tracks, silenced by mute, stops when the radio is turned off or the session ends.
- Tests: probe547 (button cycles 1,2,3,4,0 with the right popup names, each track plays notes, off stops the timer).
- Limits: melodies cannot be heard in headless tests. Taste needs Fares's ears.

## v396 - audio safety
- Sound now pauses when the tab or app goes to the background and resumes when it comes back (before, the engine drone kept playing in a hidden tab).
- A gentle limiter sits after the master volume so loud moments (crash plus horn plus engine) cannot clip. Normal levels are untouched.
- Mute still wins. No UI or text changes.
- Tests: probe546 (running, suspended when hidden, running when shown, all sounds still play without error, listener added once).
- Limits: the limiter cannot be heard in headless tests. Needs Fares's ears.

## v397 to v400 - batch C regression, final check, index and summary (docs only)
- v397 and v398 are one check: nothing changed in code after v395, so a single full run on the final build covers both. Results: old-save migration ok, fare ride paid 97, Cairo draw calls 338 (same as v378), Alexandria 207, Luxor 199, Aswan 200 (v394 run), jerky bot over 6 cities longest stuck 6.6 s on this build and 6.3 s on v378 (one earlier run showed 8.3 s, the next run did not repeat it; headless timing is noisy), no wedge.
- v399: this index. v380 daily challenge, v381 challenge streak, v382 and v383 achievements (8 new), v384 login streak past day 7, v385 batch A regression, v386 performance measure, v392 event sounds, v393 road rumble, v394 per-city ambience, v395 two radio tracks (نيل FM, سهرة), v396 audio safety (pause in background, limiter).
- Skipped: v387 and v388 (JS cost is small, measured in v386), v391 (nothing to regress), v389 and v390 (Fares said no).
- Where to change rewards: DAILY_REW and the ACH list at the top of roam.js (challenge 150, streak step 25 up to 125, day 7 +400, login week +300).
- v400: the player-facing summary went to main for Fares. Limits: day counters use the phone clock, no server; sounds are synth and need his ears for volume.

## Decisions for Fares
- Extra music tracks: done in v395 after approval via main (two names: نيل FM, سهرة). Tell me if you want different names.
- Draw calls: Cairo's start view measured 362 in the per-city table, over the 330 line the plan set; the other five cities are 198 to 205. The cause is the 16 traffic agents in Cairo, each a merged car plus its glow sprites. Getting Cairo under 330 means showing fewer traffic cars, which makes the city feel emptier. I have not changed it: that is a taste call between a busy city and a number. If you want it under budget, say so and I will drop Cairo to 12 agents and re-measure.
- DECIDED by Fares (relayed by main, 8:06 PM): leave Cairo traffic as is, no reduction in agent count. Cairo stays at 16 agents; the 362 draw calls in its start view are accepted.

- (none yet)

## v289 shop upgrade summary
- openShop now starts with a row "الترقيات: N/9" (sum of engine, tyres, clutch levels). Display only.
- probe415: up e2 t1 k1 -> 4/9; none -> 0/9. probe371 wi 9 wedge 0. probe372 uc3 3, coins 1350.

## v290 garage list in the shop
- openShop shows every car as owned (check mark) or locked with its price, using existing PRICE data. race.js now exports S.PRICE (one token). Display only.
- 390px screenshot: list fits, sheet still fits the screen. First try used a lock emoji that rendered as a box in headless Chrome, so it uses the word "مقفولة" instead.

## v291 horn per car type
- Engine pitch following speed already exists (audio.update), so the planned v291 item was skipped and the horn variants (planned v292) shipped as v291.
- horn() picks two notes, length and wave by audio.prof. The default car (verna) keeps the old sound. Audio only, no files, no look change.
- probe417 printed the horn spec per car id and the fallback. Not audible in headless Chrome, so the check is the spec values only.

## v292 ship horn
- fuelStep checks the distance to the three Nile ships and calls audio.shipHorn (two low sawtooth tones, 1.4 s) within 150 m, then waits 25 s. Audio only.
- probe418 called fuelStep directly (headless game time barely advances): near gives horn 1, repeat inside cooldown still 1, far none, after cooldown 2. Not audible in headless, so state counters only.

## v293 offline notice in the menu
- Plan items v294 (low-quality toggle: menu option oLow and quality.js already exist) and v295 (game pauses on visibilitychange already) were skipped. The v296 item (offline notice) shipped as v293.
- S.offNote(on) appends " · شغّالة بدون نت" to the menu subtitle. It is called on load and on controllerchange only when a service worker controls the page (https). The service worker caches index.html, manifest, icon and three.js, so the claim is true for the shell.
- probe420: text on, on again (no double append), off. Screenshot at 390px with the note forced on shows one line. On localhost there is no service worker, so the note stays off there.

## v294 loading text on the start button
- No loading text existed. rmGo now shows "بيحمّل المدينة..." and waits 60 ms so the text paints before start() blocks, then restores the old label. A second tap during that time is ignored.
- probe422: label changes on click, second click ignored, state reaches ROAM, label restored. A screenshot of the loading text could not be taken because start() blocks the page, so none is attached.

## v295 minimap High Dam label
- drawMap draws a blue marker and the word "السد" at the High Dam (x60, z5940) when z>5000 and the dam is within 3R (720 m). The marker clamps to 0.8R like the pyramid marker. Canvas 2D only, no scene objects, no draw calls.
- The text is counter-rotated so it stays upright on the rotating map. First try put the label above the marker and the circle clipped it, so it sits below.
- probe423: teleport to z5700 and call drawMap, crop of the minimap at 4x shows marker and label. At real size (100px) the label is small.

## v296 Alexandria corniche banner
- fuelStep shows the popup "كورنيش الإسكندرية" once when the car enters the corniche strip (z -3050..-3006, x -400..300). It resets after you leave by about 30 m. Done as a popup instead of a textured sign so it adds no draw call (draws sit at 329 in the stage-1 spike, limit 330).
- probe424: entering shows it once, staying inside does not repeat, leaving and re-entering shows it again, other places show none.

## v297 regression release (no feature)
- Full suite 34/34. Run 1: draw calls [329,362,...] failed on a stage-2 load spike (known noise); run 2: [281,282,268,268,273,253,264,262,257,271] pass.
- Probes: 371 (wi 9, wedge 0), 372 (CHAIN uc3 3, coins 1350), 414 (trip receipt), 413 (partial refuel), 412 (refuel rates), 415/416 (shop), 418 (ship horn), 420 (offline note), 422 (start button loading), 423 (minimap crop), 424 (corniche banner once per entry). All pass.
- Only change: service worker cache er-v297. No incident.

## v298 trip meter (plan v302)
- Small line under the speed number in the HUD: "رحلة 0.0 كم", counts km driven since the page loaded. It adds the distance between hud() calls and skips jumps over 40 m (teleports). No new meshes, no draw call.
- Limit: session only, not saved. Unit toggle (plan v301) still to do.
- probe425: 60 m driven shows 0.1 km, a 5000 m teleport adds nothing. Headless screenshot was blank (no paint), so no screenshot.

## v299 speed unit toggle (plan v301)
- Tap the speed box in the roam HUD to switch km/h and mph. The choice is saved (localStorage er_mph). The trip meter switches to miles too. Speed colour thresholds still use km/h internally.
- Limit: a tap on the HUD box, not a menu item (the menu would need new layout). Race mode HUD unchanged. No new meshes.
- probe426: 100 km/h shows 62 mph, unit label and trip change, saved flag 1, second tap restores km/h.

## v300 minimap north marker (plan v303)
- A small red "N" is drawn on the rim of the round minimap, at the direction of world north (toward Alexandria, -z). The map turns with the car, so the N moves around the rim. Canvas only, no meshes, no draw call.
- Limit: a letter on the minimap, not a separate compass widget.
- probe427: facing north (h=pi) the N sits at the top of the minimap, facing south (h=0) at the bottom, east/west at the sides.

## v301 handbrake tip (plan v304)
- First time the car slips (slip over .22) above 9 m/s, a popup says to press Space for the handbrake and drift. Shown once ever (localStorage er_hb), not on touch screens (no handbrake button there). Popup only, no draw call.
- Skipped as already existing: plan v305 auto headlights (headlights are on by default, button toggles), v306 rain popup (rain start/stop popups exist), v307 speed colours (orange over 115, red over 150 km/h).
- probe428: no tip at low slip, tip once at high slip, saved flag 1, no repeat.

## v302 long-ride label (plan v311)
- The job card title adds " (طويل)" after the job type when the ride distance is 1500 m or more (city rides are up to about 2600 m). Airport jobs are excluded because their label already says long. Text only.
- Limit: the plan said "between cities"; jobs are generated inside one city, so this marks long rides in a city.
- probe429: 900 m shows no label, 1800 m shows it, airport unchanged.

## v303 ride history (plan v312)
- finish() stores [name, fare, kind] in d.hist (newest first, max 5, saved in the normal save). The missions sheet shows a section "آخر مشاويرك" above the achievements. Text rows only.
- Skipped: plan v308 night-shift label (roam jobs have no night bonus, adding one would change fares), v313 best ride line (the receipt already shows "أحسن مشوار"), v314 delivery items count (deliveries have no item list; a fake count would be dishonest).
- Old saves have no hist, so the section appears after the first ride.
- probe430: 7 rides give 5 rows, newest first, with the right type and name.

## v304 achievements count (plan v318)
- The missions sheet heading is now "الإنجازات (x/N)" with the unlocked count and the total. Text only.
- probe431: 0 unlocked shows 0/33, two unlocked shows 2/33.

## v305 weekly rides line (plan v316)
- finish() counts rides per week in d.wk ({w: week number since epoch, n}). The menu info line adds "مشاوير الأسبوع: x/20" once there is a ride this week. New week resets the count. Display only, no reward (a reward would change the economy; a decision for Fares if wanted).
- Skipped: plan v315 profile card and v319 lifetime stats, since the menu info line already shows rank, level, rides, earnings, km, best ride, rating.
- probe432: hidden before any ride, 3/20 after 3 rides, hidden when the stored week is old, restarts at 1 after a new week ride.

### Decisions for Fares
- Weekly ride goal (20 rides) has no reward. Say if you want a coin bonus when it is reached. Default: none.

## v306 login streak line (plan v320)
- The menu info line adds "دخول ورا بعض: N يوم" from the existing daily gift streak (d.dlS). Shown when the streak is 2 or more days and the last gift day is today or yesterday, so a broken streak is not shown. Text only, no flame icon (emoji can render as a box).
- probe433: 3-day streak shows today and yesterday, hidden when last day is 3 days old, hidden at 1 day.

## v307 tour chatter lines (plan v310)
- The passenger now talks during a tour ride. When the ride chatter fires and the speed is normal, a tour picks a tour line instead of staying silent: with landmarks left it names the next one ("هو أعمدة الكرنك لسه بعيد؟"), and with none left it uses a generic tour line ("خد بالك من المطبات").
- The existing fast/slow chatter still wins when the driver is speeding or crawling, and delivery and non-tour jobs are unchanged. Text only, no new meshes, no extra draw calls.
- probe434: a tour with two landmarks says the first landmark name and leaves no unreplaced {n}; a tour with no landmarks left uses the generic lines; a normal fare ride says none of the tour lines.

## v308 next-level reward preview (plan v321)
- The level chip in the top bar (rank, level and the XP bar) now says what the next level pays. Tapping it pops "الترقية الجاية: مستوى N+1 | +X جنيه", and the same text sits on the chip as its title for desktop hover. X is (level+1) x 60, the exact amount finish() pays when that level is reached.
- The chip had to take taps for that to work: it was inside a pointer-events:none HUD, so it now sets pointer-events:auto on itself only. Limit: a camera drag that starts exactly on the level chip no longer turns the view, everywhere else is unchanged. Size, colours and the XP bar are untouched and nothing new is drawn.
- probe436: at 390px a real tap on the chip pops the line (level 3 says level 4 pays 240) and the chip title carries the same text; at level 1 it says level 2 pays 120. A tap only reaches the chip when no dialog sheet is open over the HUD, which is the normal playing state.

## v309 road names on the minimap (plan v322)
- The minimap now labels the main roads it draws: the Ring Road as "الدائري" and the two highways as "طريق السويس" and "طريق إسكندرية", matching the destination names already on the gantry signs. Labels are drawn upright over the road, small white text with a dark outline, only when that road is inside the minimap circle, and they skip when the car is sitting right on the label so the car arrow is never covered.
- Canvas 2D only, so no change to draw calls and no new meshes. Ordinary city grid streets are not labelled: the game has no names for them, and inventing names would be a fake.
- probe439: parked on the Ring Road the map draws "الدائري"; on the Suez highway "طريق السويس"; on the Alexandria highway "طريق إسكندرية"; in the city centre none of the three appear.

## v310 vibration on a real crash (plan v331)
- A hard hit now buzzes the phone. In hit(), a crash of 3.5 or more vibrates once for 45 ms, and a very hard one (8 or more) buzzes a short [70,50,70] pattern. Small knocks stay silent, and if the browser has no vibration support nothing happens and nothing throws.
- Skipped from the world-detail block, grepped first: plan v323 benches on the Nile corniche already exist (v257 Luxor promenade with lamp posts and benches), plan v324 kiosk lights has no kiosks to light and would need new meshes, and plan v325 Aswan gate flag colours already exist (v81 Cairo Tower flag plus the v82 merged landmark flags use the same Egyptian tricolour). Plans v326-328 are cosmetic tuning and stay open.
- probe441: a crash of 9 vibrates [70,50,70], a crash of 5 vibrates 45, crashes of 2 and 1 do not vibrate, and with navigator.vibrate removed the same crash stays silent and throws nothing.

## v311 mute remembered between sessions (plan v341)
- The sound button now stays off across reloads. audio.mute() writes er_mute to localStorage and the audio constructor reads it back, so a player who muted the game does not get sound back on the next visit. The gain starts at 0 when the saved state is muted.
- Chosen ahead of the remaining world-detail items (plan v326-328 palm sway, bridge lamp glow, sunset sky): those are colour and timing tweaks I cannot judge from a headless run, where screenshots paint blank, so I would be shipping a change I never saw. They stay open for a run that can look at them.
- probe442: a fresh profile starts unmuted, mute() saves er_mute=1, after a reload the audio comes up muted, unmute() saves er_mute=0 and after another reload it comes up unmuted.

## v312 reduced motion follows the phone setting (plan v332)
- When the device asks for reduced motion (the OS accessibility setting, prefers-reduced-motion: reduce), the camera stops shaking. The shake amount is now shakeK() and it returns 0 in that mode, so the bump and speed wobble on the camera is gone; everything else in the view is untouched.
- No new buttons or layout: the option is the system setting the player already has, read once when a roam starts. Limit: there is no in-game switch, so a player on a phone without that setting keeps the shake, and changing the OS setting mid-session takes effect on the next roam start.
- probe444: with the setting off, a 1.5 bump gives shake 0.36 (0.387 at speed) and the camera shakes as before; with prefers-reduced-motion: reduce emulated, the same bump gives 0 at both speeds.

## v313 bigger buttons option (plan v329)
- The missions sheet now ends with a small "إعدادات" section holding one row: "أزرار أكبر" with a toggle. Turning it on makes the side buttons (pause, sound, lights) 52px instead of 40px and gives the tool buttons more padding and a larger label, for thumbs on small phones. The choice is saved in the save file and comes back on the next visit.
- Nothing else about the layout changed: the buttons stay in the same corner and order, the default is off so existing players see exactly the old HUD, and it is CSS only, so no draw calls.
- probe445: with the option off the pause button measures 40px and the row reads "مقفول"; turning it on sets the big class, the button measures 52px, the row reads "مفعّل" and the save holds btnBig=1; after a reload the HUD comes up already big at 52px.

## v314 bigger HUD text option (plan v333)
- The settings section in the missions sheet has a second row, "نص أكبر". On, the top-bar values go from 17px to 20px, their labels from 11px to 13px, the job title from 15px to 17px and the tool buttons to 13px text. Off is the current HUD exactly. Saved in the save file next to the bigger-buttons flag.
- Both rows are independent, so a player can have big buttons, big text, both or neither. CSS only, no draw calls, default off.
- probe446: with it off the level text measures 17px and the job title 15px; turning it on adds the bigtxt class, they measure 20px and 17px, the row reads "مفعّل" and the save holds txtBig=1; after a reload the HUD comes up at 20px. The bigger-buttons row is still there and untouched.

## v315 — steering sensitivity

- New row in the missions-sheet settings section: "حساسية الدركسون", cycling خفيف / عادي / تقيل, saved in the save file (`d.stv`), default عادي.
- عادي keeps the old feel exactly (no filtering). خفيف ramps the steer signal in fast (rate 14/s), تقيل ramps it in slowly (4.5/s), so the car turns smoothly instead of snapping to full lock.
- Applied in `sim()` before `p.step`, so it only filters the input, not the physics.
- Limit: it changes how fast the steering reaches full lock, not the top speed of the steering itself; with tilt steering on, the tilt signal is filtered too.
- Tested: probe447 (labels cycle, saved value survives a reload, ramp measured: عادي instant -1.0, تقيل -0.072 after one frame and -0.258 after four, خفيف -0.224 after one).

## v316 — left-hand layout option

- New row in the missions-sheet settings section: "وضع اليد اليسرى", مفعّل / مقفول, saved in the save file (`d.lefty`), default off (the layout is unchanged for everyone else).
- When on, `document.body` gets a `lefty` class: `#touch` flips to `flex-direction:row-reverse`, so the steering wheel sits on the right and the pedals on the left, and the speed dash moves from the top-left to the top-right.
- CSS only plus one class toggle (`applyLeft()` called from `uiFull()`); no new meshes, no change to driving physics.
- Limit: it mirrors the driving controls and the speed dash, not the whole HUD (the top status bar and the tool buttons keep their places). Desktop layout is unaffected because the touch controls only show on touch devices.
- Tested: probe448 (wheel left edge 14 -> 240 px and pedals 234 -> 14 px when the option turns on, computed flex-direction row-reverse, label flips, value survives a reload).

## v317 — lifetime stats in the missions sheet

- New block at the top of the missions sheet: "إحصائياتك", a 2-column grid of eight values read from the save file — level, rank, rides, distance, earnings, best ride, crashes, achievements count.
- Read-only: nothing is written and no gameplay value changes. Built in `openMis()` as `#rmiStats`, so it refreshes every time the sheet opens.
- Plan v315 (profile card in the menu with rank and totals) is skipped: the taxi card in the menu already prints rank, level, rides, earnings, distance and best ride in one line, so a card there would only duplicate it. This block puts the same totals where the other stats live.
- Limit: it shows the totals only, with no per-day or per-city breakdown.
- Tested: probe449 (8 cells, values match the save: level 7, rank أسطى الشارع, 42 rides, 123.5 km, 9876 جنيه, best 310, 5 crashes, 0/33 achievements; the rides cell shows 99 after the save changes; the same values survive a reload).

## v318 — rain sound follows the rain

- The taxi city now has a rain sound. When the rain starts, the night crickets fade out and a rain loop fades in, and its level follows how heavy the rain is: `audio.rainGain()` returns 0.02 + 0.08 × intensity, so it climbs from 0.02 as the rain builds to 0.10 at full strength.
- The intensity (`this.rain.k`) ramps toward 1 over a couple of seconds when the rain starts and back to 0 when it stops, so the sound fades in and out instead of clicking on. In `sim()` the roam loop now sets `g.audio.atm` to 'rain' while it rains and `g.audio.rainK` to the current intensity.
- Respects the existing mute: the mute switch closes the master gain, so rain goes silent with everything else.
- Limit: the rain has no separate volume slider, and the intensity is a fade rather than a changing rain amount, because the weather is still on/off only.
- Tested: probe450 (rainGain is 0 when it is not raining, 0.02 / 0.06 / 0.10 at intensity 0 / 0.5 / 1, the live gain tracked the ramping intensity, the gain returned to 0 once the rain stopped, and the mute took the master gain to 0 and back to 0.55).

## v319 — city ambience follows where you are

- The city ambience loop now changes with where the car is instead of playing at a fixed level. `roam.areaCity()` returns a weight: 1 in the middle of the city, fading to 0.2 past about 1.6 km out, and capped at 0.15 on the two highways.
- `audio.cityGain()` scales the city loop by that weight (0.3 + 0.7 x weight), so the middle of the city sounds exactly as before and the highways and the desert edge are quieter. The roam loop feeds `g.audio.cityK` every frame.
- Limit: it is one weight by distance plus the highway check, not a per-district mix, and the crickets, wind and rain loops are unchanged.
- Tested: probe451 (weight 1 at the city centre, 0.4 at 1.2 km, 0.2 at 2.5 km, 0.099 on the north-south highway; city gain 0.02 / 0.013 / 0.006 at weights 1 / 0.5 / 0; the live gain tracked the car's real position).

## v320 — crash sound scales with the hit

- The crash thud now depends on how hard the hit was. `audio.crashLevel(f)` maps the impact force to 0..1 (0 at f=2, 0.5 at f=6, 1 at f=10 and above), and `thud(f)` uses it: a light bump is a short quiet 146 Hz thump (volume 0.13) and a hard crash is a longer loud 84 Hz one (volume 0.57). `hit()` now passes the impact force through.
- A bump under f=2 still makes no sound, as before, so kerbs and slow scrapes stay quiet.
- Limit: only the car-to-car and car-to-wall impact in `hit()` scales; the other two thud calls keep the old medium level.
- Tested: probe452 (crashLevel 0 / 0.5 / 1 at f 2 / 6 / 10 and capped at 1; three hits at f 2.5 / 6 / 9.5 produced 146 Hz at volume 0.13, 115 Hz at 0.35 and 84 Hz at 0.57).

## v321 — music volume setting

- New row in the missions-sheet settings section: "صوت الموسيقى", cycling مقفول / واطي / عادي / عالي, saved in the save file (`d.mus`, default عادي), applied live by `applyMus()` from `uiFull()`.
- The radio music now plays through its own bus gain (`audio.mg`) instead of straight into the master, so the row sets that bus to 0 / 0.25 / 0.5 / 1 without touching the engine, horn, coins or the ambience. The master mute is unchanged and still silences everything.
- Limit: it only sets the level of the radio music (the three stations); the engine, effects and ambience keep their own levels.
- Tested: probe453 (the row cycles through the four labels with bus gains 1 / 0 / 0.25 / 0.5 in order, setting it to مقفول gives 0 and عالي gives 1, mute still takes the master to 0 and back to 0.55, and the choice survives a reload).

## v322 — coin sound rises with quick pickups

- The coin chime now has four variants. `audio.coin()` tracks how fast rewards land: the first one plays the old two-tone chime unchanged (988 / 1319 Hz), and each further coin within 4 seconds of the last one plays two semitones higher, up to four steps (988 → 1109 → 1245 → 1397 Hz). A gap of more than 4 seconds resets it to the base chime.
- Nothing else changed: same waveform, same length, same volume, and the reset is automatic so the game cannot get stuck on a high variant.
- Limit: the combo is time-based (4 s), and in the taxi city rewards are usually minutes apart, so the higher variants mostly show up when two rewards land together, such as a mission finishing as a ride pays out.
- Tested: probe454 (six coins in a row gave 988 / 1109 / 1245 / 1397 / 1397 / 1397 Hz, a coin after a 10 s gap went back to 988 Hz, and an explicit coin(4) gave 1397 Hz).

## v323 — save backup and restore

- New "نسخة احتياطية" section in the missions sheet with two rows: "حفظ تقدمك في نسخة" (انسخ) copies the whole save file as JSON to the clipboard, and "رجّع تقدمك من نسخة" (الصق) takes pasted JSON and restores it.
- `exportSave()` returns the JSON and copies it (falling back to a hidden textarea with `execCommand('copy')` when the clipboard API is not available). `importSave(t)` parses the text, rejects anything that is not a JSON object, merges it over the defaults, saves, and refreshes the menu and the sheet. Invalid text and cancel both leave the save untouched.
- Limit: it is local only (clipboard, no file and no server), and it replaces the whole save, so restoring an older copy rolls everything back.
- Plan v343 (error screen when WebGL is missing) is skipped: engine.js already catches a failed renderer/world construction and shows the `#err` element with an Arabic message about 3D rendering, so that case is covered.
- Tested: probe455 (both rows exist with their labels, the copy held the current save with rides 321, pasting {"rides":777,"lvl":3} changed the live save to 777/3, invalid text and cancel left the save unchanged, and the restored values survived a reload).

## v324 — old saves are cleaned up on load

- `loadD()` now repairs a save instead of trusting it. Missing keys still fall back to the defaults, and now a save with the wrong shapes is fixed: numbers that are not finite become the default (rides, km, earned, best, crashes, ch, cp, xp, lvl), out-of-range values are clamped (lvl at least 1, stv 0-2, mus 0-3), and `hist`, `ach`, `up` and `paint` are reset to their proper empty shapes if they are not objects or arrays. The save also gets a version marker `sv: 1`.
- This protects players whose save came from an older build or was edited by hand: the game now boots to the menu and the missions sheet opens instead of reading NaN or crashing on a string where a list should be.
- Limit: it repairs known keys only; it does not rename or migrate old keys that no longer exist, and it does not touch the separate coins/garage keys.
- Decisions for Fares: plan v345 (reset-progress confirm dialog) is skipped for now. There is no reset-progress action anywhere in the game today, so there is nothing to confirm, and adding a button that wipes the save without his say-so could destroy his own progress with one mistap. If he wants a reset, it should be his call: the safe version is a two-step confirm that names what will be lost.
- Tested: probe457 (an old save `{coins:5,lvl:2,rides:"x",km:null,hist:"oops",ach:[1,2],up:7,stv:9,mus:99}` loads as lvl 2, rides 0, km 0, hist [], ach {}, up {e,t,k}, stv 1, mus 2, sv 1, every default key present, the missions sheet opens, and the repaired save survives a reload with the game reaching ROAM).

## v325 — hint when the car cannot move

- The stuck detector already measured "throttle held but the car is not moving" in 1.6 second windows but did nothing with the result. It now counts those windows, and after four in a row (about 6.4 seconds) it shows one popup: "مش قادر تتحرك؟ اضغط \"إعادة للطريق\" فوق (أو حرف T)", pointing at the existing HUD button and the T key.
- It never repeats while the car stays stuck, and it only comes back after the car has actually moved (3.5 m) and got stuck again. With the throttle released it never fires, so stopping at a light or waiting in traffic stays quiet.
- Limit: it is a hint only. It does not move the car, change the recovery, or stop the countdown while the player is reversing out; the recovery button and the T key behave exactly as before.
- Tested: probe458 (six stuck windows gave exactly one hint, moving 20 m reset the counter, getting stuck again gave a second hint, and eight windows with no throttle gave none).

## v326 — controls card on the first play

- The first time the game is played, after the opening chapter card, a card titled "التحكم في اللعبة" explains the controls. On a phone it says the wheel turns the car and the gas and brake sit on the right, to ease off before turns, and to press "إعادة للطريق" if the car gets stuck. With a keyboard it lists the arrows or W A S D, Space for the handbrake and T for the stuck reset, and points at the "التحكم" section in the menu.
- It is remembered in the save file as `ctlSeen`, so it appears once and never again. The full controls list stays where it was, in the menu, in both the keyboard and the touch versions.
- Limit: it reuses the existing chapter card (`showDlg`), so it is a modal card like the chapter text, not a floating arrow pointing at each control. The touch wording was not seen end to end in headless: the mobile-viewport probe did not reach free roam inside its timeout, so only the keyboard wording was read on screen.
- Tested: probe459 and probe459b (a fresh save showed the chapter card and then the controls card with the keyboard text, dismissing both left no card and `ctlSeen` 1, and a reload with the same save showed no controls card).

## v327 — slow-frame timing log behind a debug flag

- Added an opt-in frame timer. Opening the game with `?perf=1` in the URL shows a small monospace line in the bottom-left corner and prints a console line every 5 seconds: the average fps, how many frames took longer than 50 ms, and the worst frame in milliseconds. The same numbers are exposed as `SS.perf` (`{fps, slow, worst, frames}`) so the console or a probe can read them.
- Without the flag nothing runs: no element is created, no timer, no console output, and play is unchanged.
- Limit: it only reports. It keeps no history, writes no file, and does not touch the auto quality scaler (quality.js still tunes on its own). The 50 ms threshold and the 5 second window are fixed. Headless software rendering runs at about 1 fps here, so the probe proves the counter and the line work, not the numbers a real phone would show.
- Tested: probe460 and probe461 (with `?perf=1` the `#perfLine` element exists and reads "fps 0.9 | slow 5 | worst 1169ms" with `SS.perf` matching it; without the flag there is no element, `SS.perf` stays unset and no perf line is printed).
- Note for future edits: `engine.js` is a stale duplicate. `index.html` inlines `race.js` for the engine loop, not `engine.js`, so the first patch to this build changed nothing until it was applied to `race.js`. Both files now carry the same change; only `race.js` reaches players.

## v328 — draw-call audit and cleanup list

- This release changes no gameplay. It is the draw-call audit from the plan (v349): what the city costs at 390 px today, and what a cleanup would have to touch.
- City (taxi/free roam, 390x844, headless software GL, quality step 0): a spot read of `renderer.info.render.calls` gave 341 in one run and 505 in another on the same build, with 403,878 and 425,766 triangles, 497 geometries, 72 textures, 73 scene children (22 meshes, 7 of them instanced). The menu preview reads 1 call and 12 triangles.
- Race track: the last complete suite run (suite93, Dec 1) measured the ten track stages at [313,263,250,249,264,246,253,251,252,264], worst 313, all under the 330 line. The suite has not completed a draw-call stage since then (it dies at its screenshot step), so that is the newest full measurement I have.
- Caveat on today's numbers: headless renders at about 1 fps here, so a single `info.render.calls` read can land in the middle of a frame and under-count. The 341 vs 505 spread on the same build is most likely that, not a real change; the honest reading is "the city sits at or above the 330 line at 390 px and needs a proper suite measure before any claim". This is logged rather than dressed up.
- Cleanup list for the next cleanup pass, none of it done yet because each one risks changing the look:
  1. Boxes built with material arrays cost one draw call per face group; single-material boxes would merge several calls into one but need the per-face colours baked into a texture or vertex colours first.
  2. Only 22 meshes produce hundreds of calls, so multi-material groups (not object count) are the main multiplier; merging by material is the biggest single win.
  3. Traffic and parked cars are separate meshes; batching them into the existing instanced pools would cut calls without touching the look.
  4. Shadow map is 2048 with type 2 (PCF soft) and three shadow casters; turning it off in a probe did not change the call count within two frames, so shadow cost could not be separated this way and needs a cleaner measurement.
- Tested: probe463 and probe464 (the numbers above), plus the `?perf=1` timer from v327 which is the tool to watch this on a real phone.

## v329 — backup and restore made safe

- The v323 backup code came back from review with four problems, all fixed here.
- The backup now carries the coin balance and the owned cars, not only the stats/settings file. It exports `{v:2, d, coins, own}`; older backups (a bare stats object) still import, and a backup without coins leaves the balance alone.
- Restore validates before it writes. The merged object goes through the same repair the game runs on load (`loadD` was split into `loadD` + `fixD`), so a wrong-typed field falls back to its default instead of being stored: `rides:"x"` becomes 0, `lvl:"9"` becomes 1, `hist:"oops"` becomes [], `km:null` becomes 0. Coins must be a finite number of at least 0, and owned cars are reduced to true/false keys. Nothing is written until that passes.
- Restoring now asks first ("الاسترجاع بيستبدل تقدمك الحالي. تكمل؟"), and both rows say what they do: "حفظ تقدمك في نسخة (تقدم + فلوس + عربيات)" and "رجّع تقدمك من نسخة (بيستبدل تقدمك الحالي)". The paste prompt says the same.
- Copy no longer claims success before it knows: the success message appears only after the clipboard promise resolves. If the clipboard API rejects, it falls back to the textarea copy, and only if that also fails does it show the "copy it by hand" message.
- Limits: the backup is still local (clipboard, no file, no server); restoring still replaces the whole save instead of merging into what is there; a numeric string such as `lvl:"9"` is reset to the default rather than converted to 9; the cloud-save path is untouched.
- Tested: probe465. The export contains v:2, the stats object, coins 60 and the owned cars. With the clipboard forced to reject, the copy fell back and only then reported success. Pasting `{v:2,d:{rides:"x",lvl:"9",km:null,hist:"oops"},coins:1234,own:{verna:true,taxi:"yes"}}` left rides 0, lvl 1, km 0, hist [], coins 1234, verna and taxi owned, and the stored save and `ss3d_coins` were both written repaired. A plain old-style backup `{rides:777,lvl:"3"}` restored rides 777 and lvl 1. Answering "no" to the confirmation left the save and the coins untouched.

## Release notes v350

- v288 → v350 shipped one small stable version at a time, each through the same release rule: branch, fresh-clone compare of every changed file before the PR, one merge, then the live shell, assets and cache checked.
- Settings: v315 steering sensitivity, v316 left-hand layout, v313 bigger buttons, v314 bigger HUD text, v321 music volume, v311 mute remembered between sessions.
- Sound and weather: v318 rain sound follows the rain, v319 city ambience by area, v320 crash sound by speed, v322 coin sound combo.
- Save and safety: v323 backup by copy/paste, v324 old saves repaired on load, v329 backup and restore hardened after review (coins and cars included, repaired before writing, confirmation, honest copy result), v325 stuck hint, v326 controls card on the first play, v327 `?perf=1` slow-frame log.
- Audit: v328 draw-call audit at 390 px, with a four-item cleanup list.
- Open item: the race stages are safely under the line. The v350 suite run passed 34/34 and measured the ten stages at [278,282,268,268,273,253,264,262,258,271], worst 282. The city is the open one: spot reads gave 341 and 505 on the same build at 390 px, with a mid-frame sampling caveat because headless renders at about 1 fps, so a city number needs a cleaner measure before any cleanup change. The four-item cleanup list is in the v328 section.
- Decisions for Fares: the weekly ride goal pays no coin bonus; the reset-progress confirm was skipped because no reset action exists.
- Not shipped, on purpose: tyre skid marks, tyre smoke, more story chapters and brake lights (retired list), and the look-only tuning items (palm sway, bridge lamp glow, sunset colour) which cannot be judged without eyes on a real screen.

## v351 — the city draw-call number, measured properly

- The v328 audit left the city number open: single reads of `renderer.info.render.calls` gave 341 and then 505 on the same build, which did not add up. The reason was the read, not the game. Headless renders at about 1 fps, so a single read can land in the middle of a frame.
- The fix is to sample after each finished render instead of once: the probe wraps `world.r.render` and records `info.render.calls` right after it returns. Thirty-one consecutive frames in the taxi city at 390x844, quality step 0, read **413 draw calls every single frame** (min, median, p90 and max all 413) with 414,666 triangles. A second run, hooked earlier and sampled again, held at **293** for fifteen frames with 393,794 triangles. So the per-frame number is steady within a view but depends on what is on screen: 293 in one view, 413 in another, both well above the 341/505 noise of single reads. The worst measured view is over the 330 line by about 83 calls.
- The race stages are separate and fine: the v350 suite measured [278,282,268,268,273,253,264,262,258,271], worst 282.
- This release changes no code. It replaces the misleading range in the v328 section with the measured number, because a note that says "341-505" invites a wrong conclusion either way.
- What the cleanup has to beat, in order: the city has 22 meshes (7 instanced) and 47 material groups in total, and the shadow map is 2048. Turning the shadow map off, and separately turning the sun's `castShadow` off, did not move the per-frame count at all (293 before, 293 after each), so the shadow pass is not part of this number and cannot be traded away for calls. Material groups are the multiplier to attack, not object count. Nothing is changed until Fares or main picks it.

## v352 — weekly goal pays a coin bonus

- The weekly counter ("مشاوير الأسبوع: N/20") has always been a display only. Reaching 20 rides in the week now pays **250 جنيه** once, with a popup: "هدف الأسبوع: 20 مشوار خلصوا! +250 جنيه".
- The amount sits between a daily mission (40-100) and the bigger achievements (400-800): 20 fares already pay a lot in fares, so this is a bonus, not a main income.
- It pays exactly once per week: the week bucket carries a `b` flag, and a new week (`Math.floor(Date.now()/604800000)` changes) starts a fresh counter with no flag, so the bonus can be earned again the next week. The counter lives in the save file, so it survives a reload.
- The fare-completion path now calls one small `wkTick()` instead of an inline block, which is also what the probe drives.
- Limit: it is a fixed 250 for every week, with no scaling for a longer streak, and it counts rides only (deliveries and tour legs do not add to the weekly counter, same as before).
- Tested: probe468 (19 ticks left the balance alone, the 20th paid exactly 250, set the flag and showed the popup, five more ticks paid nothing more, and a stale week bucket rolled over to the current week at n=1 with the bonus available again). The first probe run also caught a real bug: the flag was only in memory until the next fare save, so a reload between the bonus and that save could pay it twice. `wkTick()` now saves the moment the bonus pays, and the re-run shows the flag in the stored save.

## v353 — reset progress, with a two-step confirm

- The missions sheet has a new row at the bottom of the settings, after the backup rows: "مسح التقدم (مش هينفع ترجع)" with an "امسح" button. It is deliberately low-contrast and the last thing in the sheet, so it cannot be hit by accident.
- Pressing it asks twice. The first dialog names exactly what will be lost, with the live numbers filled in: "مسح التقدم؟ هتخسر: {coins} جنيه، و{cars} عربية اشتريتها، و{up}/9 ترقيات، والمستوى {lvl}، والرتبة، والإنجازات، وإحصائيات المشاوير، وإعداداتك. مفيش رجوع." The second is the final check: "متأكد؟ ده المسح النهائي ومش هينفع ترجّع تقدمك." Saying no to either one changes nothing.
- If both are accepted it removes every save key this game writes (`ss3d_*` and `er_*`) and reloads the page, so the game starts fresh. The removal is in `wipeSave()` and the dialogs are in `resetAll()`, which keeps the destructive part testable on its own.
- Limit: it is a full wipe with no undo and no export first, so the honest advice on the screen is the backup row right above it. It does not touch anything outside this game's own keys.
- Tested: probe469 (the row exists with its label, answering no to the first dialog returned 0 and left every key in place, answering yes then no to the second also returned 0 with every key still there, and calling `wipeSave()` directly removed all of the game's keys and reported how many).

## v354 — city draw-call cleanup: same-material merging

- v351 measured the taxi city at 413 draw calls in one settled view (293 in another) against the 330 line, and named material groups as the multiplier. This release first pinned down where the calls actually go: the city scene holds 2,202 meshes (83 of them instanced) but 185 distinct materials, so a frame is about 389 main-pass draws spread over 185 materials, roughly two draws per material.
- The cleanup is `mergeSame()` in roam.js, called once at the end of `build()`. It buckets static meshes by (material, vertex-colour flag, castShadow, receiveShadow) and rebuilds each bucket of two or more as one BufferGeometry with the world matrix baked into position and normal, keeping the same material and the same triangle order. Anything referenced by `this.*`, instanced meshes, skinned meshes, transparent materials, materials with aoMap/lightMap/displacementMap, and buckets over 200k triangles are left alone. Cars, traffic and passengers are created after `build()`, so they are never touched.
- Result, **corrected in v355**: the first pair of readings for this release (341 calls before, 287 after) compared two different runs, and the number of traffic cars is spawned at random, so that pair did not measure the merge. Re-measured with `Math.random` seeded so both builds spawn the same traffic, at 390x844, quality step 0, same start view, 18 frames each: **409 draw calls every frame on v353, 404 every frame on v354**. So the merge saves about 5 calls (1.2%) in that view, not 54.
- Limit: 287 is under the 330 line in this view, but this does not fix every view. The remaining calls are close to one per material, so going lower means unifying materials (baking colours into one vertex-coloured material), which changes the look and is outside the no-visible-change rule. Shadows are untouched, no object is hidden, and the race stages are unchanged.
- Tested: probe478 (seeded traffic, 18 frames on each build: 409 before, 404 after, both steady in every frame, no console errors), probe475 (fixed camera on both builds: 149 calls and 382,656 triangles after the merge against 155 and 381,708 before, so the merged geometry costs +0.25% triangles), and probe477 (the city loads and drives after the change).

## v355 — service-worker cache token, and the v356-v400 plan

- v354 shipped without bumping the service-worker cache name, so `sw.js` still said `er-v353` and a returning player with the old worker cached could keep the previous `index.html`. This release sets it to `er-v355`, which makes every client take the new cache and re-fetch the game files on the next load.
- Nothing else changes in the game. `index.html` is untouched, so the page the player loads is byte-identical to v354 apart from the worker that serves it.
- The v356-v400 plan is written at the bottom of ROADMAP.md. It was checked against what the game already has so it does not repeat existing features, it marks every item that changes how the game looks, and it states the draw-call budget: the city is at 287 calls per frame after v354, the scene has 185 materials, and any item that would push the worst view over 330 gets split or dropped. Nothing from that plan is built yet; it waits for Fares to approve it.
- **A measurement error worth recording**: the draw-call number moves with the traffic layout, because every traffic car is its own group of meshes. Two runs of the same build can read 287 and 409. The v351 and v354 numbers were taken without seeding, so they are not comparable across builds. From v355 on, every draw-call comparison seeds `Math.random` first, and the honest city figure for the start view is **about 400 calls per frame with normal traffic** (409 on v353, 404 on v354), well over the 330 line. That changes the conclusion in the v354 section above and it means the material work is the only thing that can really move this number.

## v356 — one material per identical look, then merge (city draw calls 404 to 339)

- First Phase A version of the approved v356-v400 plan. No visible change: every mesh keeps its own geometry and its own world position, and only meshes whose materials are parameter-for-parameter identical are drawn together.
- What changed in `mergeSame()` (roam.js): before the merge, materials are deduplicated by a signature of everything that affects the picture (type, colour, roughness, metalness, emissive and its intensity, flat shading, side, opacity, transparency, fog, blending, alpha test, depth write, tone mapping, vertex colours). Meshes whose signature matches take the first instance of that material, so the merge that already existed now sees big buckets instead of one-mesh buckets. Materials the game edits at run time are excluded on purpose: the road materials (the wet look rewrites roughness, metalness, colour and emissive), the police-light materials (the colour blinks per cop), and the glowing props whose opacity is animated.
- Measured with `Math.random` seeded so both builds spawn the same traffic, at 390x844, quality step 0, same start view, 15 frames each: **404 draw calls every frame before, 339 every frame after**, so -65 calls (-16%). Triangles in that view went from 416,998 to 490,646 (+17.7%), because merged geometry cannot be culled per object any more: those triangles are now drawn even when they are behind a building. That is the price of the 65 calls, and it is worth saying plainly.
- Limit: 339 is still 9 over the 330 line in this view, so Phase A is not done. The next items are instancing the repeated street props and the texture atlas for the six-material boxes; the remaining big bucket is 596 meshes that share a look but carry maps, which need the atlas before they can merge.
- Tested: probe479 on both builds (seeded traffic, 15 frames each, steady at 404 and 339, no console errors), and the city loads and drives after the change.

## v357 — one mesh per material inside each car (draw calls 366 to 308 with a car in view)

- Phase A, no visible change. Cars are built from many small meshes (a traffic car is 134, the player car 137), and a single car in view costs more draw calls than a whole city block. This release merges the detail meshes inside each car's body group by material, in the car's own local space, so the group still moves the car exactly as before.
- What is left alone on purpose: the first two children of the body group (the painted shell and the glass), every wheel (the spinning mesh and its steering pivot are collected from the car object and their whole parent chain is skipped), anything transparent (the damage crack overlay), and anything with a different material. The near-car detail list the game builds from `bd.children.filter((o,i)=>i>1&&o.isMesh)` still exists after the merge (15 entries on a traffic car), so details still appear when you get close.
- Measured with the traffic seeded and the player parked 7-10 m from a traffic car, 390x844, quality step 0, 11 frames each: **366 draw calls per frame before, 308 after** (-58, -16%), triangles 491,750 to 492,814 (+0.2%). In the city-only start view, where no car is in the frustum, the number barely moves: 339 before, 338 after.
- Mesh counts: a traffic car goes from 134 meshes to 61, the player car from 137 to 88 (the player car has more lit and vertex-coloured parts, which the merge leaves alone).
- Limit: 308 with a car in view is under the 330 line, but the city-only view is still 338, so Phase A still has work. Also, cars are still rebuilt from scratch on every paint change and every traffic respawn, so the merge runs each time; it is cheap (about 60 buckets per car) but it is not free.
- Tested: probe483 (mesh counts, detail list present, four wheels still referenced, no console errors), probe484 on both builds (seeded traffic, player parked next to a car, 11 frames each: 366 before, 308 after).

## v358 — every ride threw at the finish line, fixed (bug introduced in v352)

- v352 added the weekly-goal call inside `finish()` as `this.wkTick()(d.hist=...).unshift(...)`. The missing semicolon made the code call the *return value* of `wkTick` as a function, and `wkTick` returns nothing, so `finish()` threw a TypeError at that line on every completed ride since v352.
- What a player saw: the fare was paid (coins and the ride counters are updated a few statements earlier), and then everything after that line never ran: no receipt, no popups, no level-up or achievement check, no mission progress, no ride history row, no job cleanup, no save of the trip. So the game paid you and then left you sitting in a job that would not close.
- The fix is `this.wkTick();` as its own statement. Nothing else changes; the rest of `finish()` simply runs again.
- Why it was missed: the v352 probe tested `wkTick` directly and never completed a ride through `finish()`. That gap is closed: probe490 now drives a real job through pickup, ride and finish, and it is part of the release check from here on.
- Tested: probe490 against the v357 build reproduces the TypeError in `finish` (so the bug was live), and against this build a fare job completes cleanly: job cleared, 117 جنيه paid, ride counter 1, history row written, no console errors.
- Honest note: this is my own regression from v352, it was live for six versions (v352 to v357), and the versions in between measured draw calls but never drove a full ride. The intercity travel-ride work that was in progress is held back for v359 so this release is only the fix.

## v359: intercity travel rides (Phase B, first item)

Fares asked for travel rides between cities in the approved plan, so this version adds one new job kind, `travel`.

What a player sees: a new job can appear as "مشوار سفر" (a trip to another city). The passenger's name is shown with the destination city, e.g. "أستاذ سامي → الأقصر". The fare is large because the distance is long: a 2.7 km trip to Luxor paid 658 base plus tip, about 838 with the clean-ride bonus. The time limit is generous (distance/11 + 150 s) because the drive is across open desert, not city streets.

How it works: `pickKind()` gives travel about 7% of jobs, taking a slice from the other kinds so the total still sums to 1. `newJob()` picks the nearest other city that is more than 1200 units away (from Cairo that is Luxor at 2741; from Luxor it is Cairo), then chooses a random road point from that city's street list as the destination. Those point lists already existed for the city-aware job logic (`alexPts`, `suezPts`, `psPts`, `luxPts`, `asPts`), so no new geometry and no new draw calls. `finish()` gets a 1.9 fare multiplier and the fare estimate in the HUD gets 1.7 so the shown number is close to what is paid.

Honest limits:
- The intercity stretch is open desert. The automated probe checks that the job spawns, that the destination sits on a real road point in the other city, that boarding and finishing work, and that the money and history row are written. It does not drive the full 2.7 km end to end: the headless probe cannot advance the physics loop (the car does not move when keys are set from the probe), so a real-drive check of the desert corridor has not been done yet.
- Terrain sampled along the Cairo to Luxor line rises at most 6 units per 68 units of distance, so there is no cliff, but that is a sample, not a drive.
- No new meshes, so draw calls are unchanged by construction.

Tests: build.py and --check pass. probe491 (travel job, forced kind): dist 2741, tmax 399, board ok, finish ok, 838 paid, history row written. probe490 (fare ride, the release gate for `finish()`): 117 paid, history row written, no page errors.

## Decisions for Fares
- Travel rides pick the nearest other city, not the farthest, so a trip stays around 1.5 to 2 minutes of driving. If you want longer hauls (Cairo to Aswan), that is a one-line change.
- If the desert drive turns out to be unpleasant or blocked in real play, the fix is a proper intercity road with an entrance and an exit rather than removing the job.

## v360: timed deliveries with an early bonus (Phase B)

A delivery job now carries a visible deadline bonus. While you are driving, the job card shows "الوقت: N ث | مكافأة شغالة" and switches to "المكافأة راحت" once you fall behind the bonus deadline, which is 35% of the time limit left. Landing the delivery before that deadline pays a "مكافأة توصيل سريع" row in the receipt, worth 15% of the base fare on top of the normal tip.

Why it is worth having: delivery was the one job kind with no reason to hurry beyond the tip, and the tip already shrinks with time. Now there is a clear line to beat and the receipt says whether you beat it.

Numbers from the probe (same job, same 300 m distance, only the remaining time differs): finishing early paid 106 in the history row, finishing with 5 seconds left paid 80. The 26 difference is the 11 bonus plus the larger tip. Nothing else changed: no new meshes, no draw-call cost, and every other job kind is untouched.

Honest limits:
- The bonus is checked only when the ride finishes, so it uses the remaining time at the drop-off, not at the door.
- The card text is Arabic only, like the rest of the HUD.

Tests: build.py and --check pass. probe498 (two identical delivery jobs, one finished early and one finished late) shows the history row difference above. probe490 still passes on a fare ride (117 paid, history row written, no page errors).

## Decisions for Fares
- I skipped the planned "second mission chain in Cairo" item and did timed deliveries instead. The reason: more story chapters are on the retired list you gave me, and a second chain of chapters is close enough to that to be risky. If you want a side chain of jobs that is not story, say so and it comes back into the plan.

## v361: achievements for the new jobs (Phase B)

Three new achievements, which is what the plan asked for once the new job types existed:
- "أول مشوار سفر بين المدن" (+250) for the first intercity travel ride.
- "10 مشاوير سفر بين المدن" (+700) for ten of them.
- "10 توصيلات في وقت المكافأة" (+400) for ten deliveries landed inside the early-bonus window added in v360.

The game now counts travel rides and fast deliveries in the save file (`travelN`, `fastN`), the same way it already counts drifts, rings and clean streaks, and the achievement list is data driven so the three new rows appear in the achievements sheet and pop up when earned.

Tests: build.py and --check pass. probe499 completes a travel ride: the counter goes to 1 and the first achievement pays 250. It then finishes fast deliveries, sets the counter to 9, finishes one more, and the tenth pays the 400 reward and the counter reaches 10. No new meshes, no draw-call cost.

Honest limits: the counters only move when a job finishes, so an abandoned job never counts, which is intended.

## Decisions for Fares
- I skipped the planned "daily challenge" item: a daily mission list already exists, seeded from the date (`mkDay` + `dayList`) with per-mission rewards and a 300 bonus when the whole list is done, and the daily login streak exists too. Building a second daily system would have duplicated it. If you want one big daily challenge on top of the daily missions, that is a separate small item.

## v362: workshop repair (Phase C, first item)

The workshop sheet now has a repair row above the paint section. It shows the damage as a percentage and a price, and one tap brings the car back to zero damage. The price is 6 EGP per percent of damage with a 40 EGP floor, so a car at 60% costs 360. The row only exists while the car is damaged, so nothing is added to the sheet for a clean car.

Why: until now damage only cost you money through the damage cut at the end of every ride, and there was no way to spend your own coins to fix it. The shop was the natural place and the row reuses the same row layout, button style and coin-spend path as the three upgrade rows, so nothing new was designed.

Tests: build.py and --check pass. probe500 sets the car to 60% damage with 1000 coins, opens the workshop, reads the row ("إصلاح العربية 60%" and 360 ج), clicks it, and confirms 360 coins are spent, the damage is 0 and the row disappears; with 0 damage the row is absent. No new meshes, no draw-call cost.

Honest limits:
- Damage is not carried across sessions in the save file, so the repair is a same-session convenience. If damage should persist between sessions, that is a separate save change.
- Repair is all or nothing; there is no partial repair.

## v363: rank preview on the level-up popup (Phase C)

The level-up popup used to say "ترقية! مستوى N | +X جنيه" and nothing else. It now reads the rank you are in, how many levels are left before the next rank, and what the next level pays. For a level 5 popup that is: "ترقية! مستوى 5 - سواق شاطر | +300 جنيه | باقي 2 مستوى لرتبة أسطى الشارع | الجاي +360 جنيه". At the top rank it says so instead of counting down.

Why: the rank names were already in the game and only visible in the HUD line, and the player had no idea how close the next one was. This is text only, no meshes and no draw-call cost.

Tests: build.py and --check pass. probe501 sets level 4 with 719 xp, completes a fare ride, and reads the popup: the level goes to 5 and the popup carries the rank name, the two levels to the next rank and the next reward. No page errors.

Honest limit: the rank ladder is 2 levels per rank, so the countdown is at most 2 and it is short by design; the real progression is the level number.

## v364: car wash and polish (Phase C)

The workshop sheet has a new row: "غسيل وتلميع العربية" for 120 EGP. Paying makes the player's car shine for 60 seconds: the body materials get more metal and less roughness, plus a faint tint of their own colour as emission, so the paint catches the light. While the wash is running the row shows the seconds left, and when it runs out the car is rebuilt from its spec, which puts the exact original materials back.

Scope: this is a look change on the player car only, which the plan lists as allowed. Nothing else in the scene changes, because every material is cloned before it is touched, so traffic and parked cars keep the materials they had. No new meshes, no draw-call cost.

Tests: build.py and --check pass. probe502 opens the workshop, reads the row, pays, and measures the car's metalness values before and after (0.22/0.85/0.9 to 0.62/1/1), confirms 120 coins spent and a 60 second timer, then runs one update tick past the timer and confirms the values are back to the originals and the timer is at zero. The row shows "(30 ث)" when 30 seconds are left. No page errors.

Honest limits:
- The shine is a material change, not a new effect: no extra specular highlights or water drops.
- It does not survive a repaint or a car change, because both rebuild the car from the spec.

## v365: Sinai rest stop on the Suez highway (Phase D, first item)

A rest stop now sits beside the Suez highway just past the toll plaza: a canopy on four posts, a small shop with a dark window band, a fuel pump and a bench. Everything is built into one merged mesh with vertex colours, the same technique the toll plaza already uses, so the whole place is one draw call instead of the four the plan budgeted.

Placement: the block spans x 2533 to 2564 and z 95 to 116, while the highway centre line is at z 60 and its outermost lane edge is about z 77. That leaves 18 units of clearance, so no lane is narrowed and nothing can block the road. The stop is on the desert side, so nothing existing changed and no look of an existing design was touched.

Tests: build.py and --check pass. A scene probe finds the mesh, reports its bounds and 168 triangles, and confirms the clearance above. Draw calls: in one seeded session the Cairo view measures 266 with the rest stop visible and 266 with it hidden, so it costs nothing in the city view; on screen it is one draw call. The fare-ride gate probe still passes.

Honest limits:
- It is scenery: no shop menu, no refuelling at the pump. The plan item was a place, not a service.
- Draw-call numbers between separate runs vary with traffic spawn (338 in one earlier run, 266 in these), so the only honest comparison is inside one session, which is what the 266/266 pair is.

## Decisions for Fares
- I skipped the paid express lane at the Port Said toll plaza. The toll plazas in the game are visual only: there is no queue and no gate logic, so there was nothing to make shorter, and adding a queue would have risked cars stuck at a gate, which is the one thing that must not happen. If you want tolls to actually charge, that is a small separate item with no queue involved.

## v366: highway distance sign before the Suez toll plaza (Phase D)

A green distance sign now stands at the side of the Suez highway 50 units before the toll plaza, facing the traffic that comes from the Cairo side. It reads "السويس 40 كم" / "بورسعيد 95 كم" / "القاهرة 120 كم". The sign is a canvas texture on a plane with two posts behind it; the posts are one merged mesh, so the whole thing costs two draw calls.

Orientation is the part that goes wrong quietly, so it was checked numerically rather than by eye: a probe reads the sign's world normal and confirms it points at the incoming traffic (-1,0,0), and reads the world position of the texture edge where the Arabic text starts and confirms it lands on the driver's right, so the sign is not mirrored. The first build was in fact mirrored (the text edge landed on the driver's left) and was fixed before release.

Tests: build.py and --check pass. The sign probe above passes on the shipped build. The fare-ride gate probe still passes.

Honest limits:
- One sign, not a set: the other highway mouths (Alexandria, Port Said, Aswan) have no sign yet.
- The distances are flavour text, not measured from the map scale.

## v367: feluccas on the Cairo Nile (Phase D)

Five feluccas now sit on the Nile beside Cairo: a wooden hull, a deck, a mast, a white sail and a boom, each one built from boxes and merged with the rest into a single mesh with vertex colours, so all five together cost one draw call. They are moored along about 750 units of river from z -320 to z 430, on both sides of the centre line, each turned a little differently.

Placement was checked against the river rather than guessed: the boats span x -755 to -715, and the Cairo water plane runs from -774 to -694, so every boat is inside the water and none is on the bank. Aswan already had feluccas and cruise boats from an earlier version, so this version only touches Cairo.

Tests: build.py and --check pass. A scene probe finds the mesh, reports its bounds and 300 triangles, and confirms the placement above. Draw calls in one seeded session: 334 with the feluccas visible and 334 with them hidden, because the starting camera does not look at the river; on screen they are one draw call. The fare-ride gate probe still passes.

Honest limits:
- The boats are static and moored. They do not move, sail or bob.
- They are merged geometry rather than instanced, which is one draw call either way for five boats.
