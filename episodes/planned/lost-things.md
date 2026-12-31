# PLANNED: Lost Things Walk Home in My Town (approved for the next free story number; owner, 31 Dec 2026)
Written with the skill hooked-story-writer. Before starting: read LOG.md, compare, and if vidIQ credits or a web search show another channel with the same story, change the plan and tell the owner.

Engine: Eddie (10, loses everything) wants the knocking to stop and to bring the mitten home; wound: his own quarrel with his best friend Max, whose cap knocks in his closet; wall: both sisters say "not mine"; stakes: the mitten unravels a little more on every walk; turn: it was two mittens, each walking to the OTHER sister; cost: Eddie must open his own closet and walk to Max.
World rule: lost things walk home at night, to whoever misses them most.

| Time | Picture | Line |
|---|---|---|
| 0:00 | tiny red mitten knocks at a door in the snow | Eddie: It knocked again last night. It has no hands. It IS a hand. |
| 0:06 | umbrellas and socks march home | In my town, lost things walk home, to whoever misses them most. |
| 0:12 | umbrellas at a bus stop, tired shoes | Umbrellas take the bus. My shoes know the way better than I do. |
| 0:19 | closet door shakes, Eddie leans on it | Something knocks in my closet, too. We don't talk about that. |
| 0:25 | mitten asleep on the step | But this mitten isn't ours. Every night it gets this far, and falls over. |
| 0:32 | thumb left, then thumb right (clue) | Some nights, the thumb was on the other side. I thought I was tired. |
| 0:39 | loose thread, smaller mitten | And every walk, it unravels. Tonight, only a thumb was left. |
| 0:46 | he follows the red thread | So I followed the thread to Miss Rosa, on the left. Rosa: Not mine. |
| 0:54 | door shuts; a second thread | But there was another thread, going right. Fern (soft): Never seen it. |
| 1:02 | two tiny mittens side by side, SILENCE | It was never one mitten. It was two. |
| 1:08 | old photo: two sisters, one pair | Sisters. One fight. They each threw one away. |
| 1:14 | Eddie on Rosa's step | Eddie: Yours walks to her. Hers walks to you. They only make it to my house. |
| 1:23 | Rosa sees the thumb, takes her boots | Rosa (cry): Then I'll walk the rest. |
| 1:28 | Fern's door is already open; they meet at Eddie's gate | no words, footsteps in snow |
| 1:35 | closet opens, a yellow cap falls out | My best friend's cap. It had knocked for a month. |
| 1:41 | Eddie walks out with the cap, Max comes with Eddie's shoe | Max: It kicked my door all night. (hold the picture) |

Title: Lost Things Walk Home in My Town + one mitten emoji. Thumbnail: tiny mitten at a huge door, "IT KNOCKED AGAIN". Question: What lost thing should walk home to you?
Hashtags: #roblox #robloxstory #inthistown. Music: `snowfall` was used in 006; prefer `ghosts` or `moonlight` for the feelings, `origami` for the jokes.
Tested: a story without a villain, a title under 45 characters, a question that can be answered in one word.

Map: `snow-village/world.js` in this folder is ready (night with aurora, dawn; houses, bell tower, bus stop, snowman, forest, Eddie with a lantern). Use night for the story and dawn for the last meeting. The first 11 s exist as a test clip (`shots-demo.js`, `lines-demo.py`, `score-demo.py`): mitten on the green door, six umbrellas (`W.umbs`), three pairs of socks (`W.socks`), bus stop, `W.door(house,distance,height,side)` for a point in front of a door (houses 0 and 2 on the left have no lamp post in the way). Use them again and build the rest in the same way.
Voice for Eddie, the storyteller: `am_adam` pitch 1.30, speeds about 0.98-1.05, then `python3 lively.py 1.35` after voice.py (needs `pip install pyworld`): middle about 158 Hz with more melody. The test clip uses it; the owner has not judged it yet. If he says no, use pitch 1.15 without lively.py.
