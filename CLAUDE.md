# Cartoon Studio: project memory
Read this first. It replaces re-explaining the project in chat. Keep it short and current.

## What we make
Vertical shorts (1080x1920, 30 fps). Goal: 1-2 stories per day. **Spanish is the main channel**, English is second. Separate channel per language.
Formula: two rivals solve the same problem. The one who looks wrong gets mocked, then wins, and we show the real reason why.
Rendered by code (Three.js 3D rooms + flat inked 2D characters). No AI video generator is used.

## Approved style (owner said "100%")
- Old-school ink cartoon: thick black outlines, flat color, solid black shadows, white gloves, pie-cut heavy-lidded eyes, gold tooth, motion ticks, print grain.
- Palette is in `engine/engine.js` (RED YEL GRN BLU PNK CRM TAN GRY BRN). Big labels: Chango. Captions: Fredoka, 1-2 words.
- Characters move at 12 fps, camera stays smooth. New shot about every 2.5 s. Iris wipe only for a change of time or topic, otherwise hard cuts.
- Dusty boom-bap beat (94 bpm), one narrator, sound effect on every action.

## Characters
- **Rosa**: tomato cook, yellow apron. Clever, stubborn, looks wrong but is right. Function `tomato`.
- **Bruno**: bulldog chef, green jacket. Loud, confident, does what "everyone knows". Function `bulldog`.
- Faces available: angry, smug, happy, shock. (Owner has not yet formally confirmed them as permanent leads.)

## Rules
- Original characters only. Never MF DOOM, Quasimoto, or another artist's or channel's characters.
- The explanation must be TRUE. Check the fact before writing the script.
- Every story needs a new problem, place and joke. YouTube does not pay for repetitive template videos.
- Text must not cover eyes or faces. Keep key action out of the bottom 300 px (app buttons).
- Spanish: neutral, understood in Mexico and South America, no slang, unless the owner asks for Mexican Spanish (002 is Mexican). **Read `docs/espanol.md` before writing any Spanish**, and log every correction the owner makes there.
- Hooks matter most. Read `docs/hooks.md` before writing a script.
- Narration: **AI voice only**. The owner decided NOT to record their own voice (2026-12-30), do not suggest it again. Spanish voice in use: `tools/voice_es.py` (Supertonic 3, voice 5, free), picked because it matches the owner's reference narrator (taquero short, channel Tenía razón): about 186 words/min, almost no pauses, pitch 105-193 Hz. Waiting for the owner's OK. License (OpenRAIL-M, read through secondary sources 2026-12-31, not the original text): videos may earn money, but say the voice is AI. Put the line in every description and switch on the platform's AI label.
- Sound effects and music: Claude makes them in code, new for each episode's actions.
- Spanish voice the owner chose: **Gabo** (ElevenLabs, casual young Mexican man), voice id `TxTvlm14ohqdU8Hvgpm5`. Not tested. On 2026-12-31 the owner decided NOT to pay for now; do not bring it up again unless they ask. Until then use `tools/voice_es.py`. When it works: sample with `lines=4` first, then the full script, `align.py`, `retime.py`, build.
- Budget: no paid voice yet. ElevenLabs key is saved in the `daily-vid` cloud environment (tool: `tools/voice_eleven.py`), but ElevenLabs blocks FREE accounts used from the cloud ("unusual activity", 2026-12-31). Do not retry or work around it: from here it only works on a paid plan (Starter, about 6 USD). The key also lacks voices_read and user_read permissions. Do not buy anything.
- Aim for 62-70 seconds: TikTok's rewards program needs over one minute.
- The owner approves the script before animation and the final video before posting.

## Folder map
- `docs/` espanol.md (Spanish rules), hooks.md (openings, captions, titles, results), recording.md (voice), ideas.md (idea bank)
- `engine/` shared drawing code: `engine.js` (kitchen, characters, text) and `world.js` (outdoor sets, trucks, full bodies with legs, brick workers, trailers, dust). Set the camera BEFORE placing figures, they turn toward it. Improve it here so every episode benefits.
- `episodes/NNN-name/` script.en.txt, script.es.txt, scene.js, mix.py, voice and timing files, final.<lang>.mp4
- `tools/` voice_free.py, align.py, preview.sh, build.sh, sound.py (beat + effects library, use it in every new mix.py). `setup.sh` installs everything (about a minute, 1 GB, not saved in git).
- To make an episode, use the `make-episode` skill.

## Saving tokens
- One session per episode. Do not reread the engine in full: search it for the function needed.
- Approve the script first (cheap), then preview stills, then one full render.
- Reuse rooms, props and characters before drawing new ones.

## Status
- Repository: dev1ceIWNL/daily-vid, **public**. Push to `main`. Never commit passwords, keys, personal data or raw voice recordings without asking the owner.
- 001-pizza-box: 13 s style test, approved in English. Spanish version made with a free draft voice.
- Added in 002 v3: moving mouths by mood, `talk()` lip sync to the voice when a character says the line, squash and stretch, big uppercase captions, crowd extras (cone, bucket, brick workers). To improve: Bruno's open mouth is partly hidden by his muzzle.
- Next: ideas come from the owner's own doubts and thoughts (`docs/ideas.md`), goal is one video per day once the accounts exist.
- 002-pickups: version 3 (64 s, Mexican Spanish, free voice). Waiting for the owner's approval.
- Open decisions: channel names, whether the owner also narrates in English.
