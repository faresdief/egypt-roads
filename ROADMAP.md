# Egypt Roads roadmap, v173 to v200

One item per version. Each version ships alone, is tested with touch-style steering at 390px, keeps draw calls flat (suite limit under 330), and is checked live before it is reported. Order can change if Fares reports a bug. Bug reports always jump the queue.

## Phase 1: no-stuck driving everywhere (v173 to v178)
- v173: Pyramids road and bridge. Remove remaining edge walls and parapet snags, jerky-bot pass both directions.
- v174: Slip lane outer edges. Replace the wall with a soft drivable shoulder or a rounded edge so nothing catches.
- v175: Ring Road N and S sides. Full lap in both directions with the jerky bot, fix any scrape.
- v176: City intersections and roundabouts. Bot run through every junction type.
- v177: Taxi flow. Pickup and dropoff spots, bot runs, no wedging at kerbs.
- v178: Free-roam sweep. 200 random-start bot runs over the whole map, fix the top stuck spots.

## Phase 2: polish (v179 to v183). Real-map mode is cancelled: no more items there. Done: road names (v173 live), minimap marker (v174), Pyramids bays (v175), items 182 and 183 closed. Code stays unless Fares asks to remove it.
- v179: Road names and signs on the main roads, matched to the real map.
- v180: Minimap clean-up. Clearer ring, ramps and current position marker.
- v181: Pyramids area. Gate, parking and approach road shaped like the real site.
- v182: Nile corniche and main bridges aligned to real positions.
- v183: Road surface details. Lane lines and kerbs, using existing materials only.

## Phase 3: ring ramps and bridges (v184 to v187)
- v184: Ring ramps. Smoother climb profile, no bump at the top and bottom.
- v185: Ring edge. Safe drivable lip on the raised deck, no invisible walls.
- v186: Bridge approaches. Same ramp treatment on the other bridges.
- v187: Fork junctions. Final touch-test of all 9 forks, on and off by gas only.

## Phase 4: gameplay and missions (v188 to v192)
- v188: Taxi fares and a trip summary.
- v189: Mission list. Three simple deliveries between known places.
- v190: Mission rewards and a saved progress counter.
- v191: Time-of-day cycle, light version, no extra draw calls.
- v192: Simple traffic behaviour fixes. Cars yield and never block a junction.

## Phase 5: low-end phone performance (v193 to v196)
- v193: Profile at 390px with CPU throttling. Record a baseline.
- v194: Cap and instance distant props, lower draw calls.
- v195: Faster load. Smaller first download and better service worker caching.
- v196: Steady frame rate. Cheaper shadows and effects on slow devices.

## Phase 6: new features (v197 to v200)
- v197: New car colours or models, reusing existing geometry.
- v198: Photo-style screenshot button.
- v199: Settings screen. Sound, steering sensitivity, quality level.
- v200: Full regression. Suite, touch bot on every area, live check, release notes.

## Honest limits
- Not yet tested on a real phone. Bot tests use touch-like jerky steering, not a person.
- Dates are not promised. Each item ships when it passes its tests.

## After v200 (requested later, current order stays: finish v177 to v200 first)
- v201: Radio plays songs from YouTube links or a public YouTube playlist link the user pastes. Uses the official YouTube IFrame Player API only, no downloading. Caveats: the player must stay visible and at least 200x200 px with nothing drawn over it (YouTube rules), so it shows as a small player panel and not a hidden audio stream. Mobile browsers need a tap to start playback. Playback usually stops when the phone screen locks or the browser goes to the background. Some videos block embedding and will be skipped. Private or unlisted-restricted playlists will not load.
- v202: The Suez road leads to a separate city named Suez, with its own streets and landmarks.
- v203: The Alexandria road leads to the city of Alexandria, with sea, corniche and landmarks.
