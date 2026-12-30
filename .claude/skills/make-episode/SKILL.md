---
name: make-episode
description: Make a new Cartoon Studio episode from an idea, from script to finished Spanish and English videos. Use when the owner asks for a new episode, video, story or script in this project.
---
# Make an episode
1. **Setup**: run `./setup.sh` once per new workspace.
2. **Idea**: take one from `docs/ideas.md`, a true, surprising everyday fact with a "wrong-looking" choice and an "obvious" choice. Verify the fact. Check `episodes/` so it is not a repeat.
3. **Read** `docs/espanol.md` and `docs/hooks.md`. Offer 5 hooks of different types and let the owner pick.
   **Script** (Spanish first, then English), one sentence per line, same number of lines in both. For 62-70 s, aim for 180-230 words:
   - 0-3 s: hook in mid-action that looks like a mistake
   - 3-20 s: the rival, the stakes, the mockery
   - 20-43 s: the test, rising in steps, ending in the rival's disaster
   - 43-60 s: why it works, with a cutaway view
   - last line: who won, in the fewest words
   **Stop and get the owner's approval of the script.**
4. **Voice**: AI voice, never the owner's recording. Spanish: `python3 tools/voice_es.py <ep>` (already removes pauses; about 200 words give 62-65 s). If the voice changes after the scene is finished: `align.py`, then `retime.py` with a `clock.json` (see 002), no need to touch scene.js.
5. **Timing**: `python3 tools/align.py <ep> en`, then `python3 tools/align.py <ep> es <cut times>`. Fix any CHECK CAPTIONS warning by hand in the timing file.
6. **Scene**: start from `episodes/001-pizza-box/scene.js`. For a Spanish-only or outdoor episode start from `episodes/002-pickups/` instead (times on the Spanish clock, no anchors, `captions.es.json` maps spoken numbers to short captions). Otherwise write times on the English clock; Spanish is stretched automatically. Every on-screen word uses `tr('ENGLISH','ESPAÑOL')`. One cut per script line, at the line's start; extra camera changes inside a line are fine.
7. **Preview**: `tools/preview.sh <ep> es 1,3,5...` and look at preview.png. Check faces are visible, text fits in both languages, nothing pokes through. Fix before rendering.
8. **Build**: `tools/build.sh <ep> es` then `en`. Send the videos to the owner.
9. **Post pack**: title, description and 3-5 hashtags per language, plus the AI-content label if the platform asks for it.
10. **Remember**: log the owner's wording corrections in docs/espanol.md and results in docs/hooks.md, update Status in CLAUDE.md, and commit and push if there is a repository.
