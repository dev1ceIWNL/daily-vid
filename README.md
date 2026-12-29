# daily-vid

Short old-school ink cartoons in Spanish and English, rendered with code.

- `CLAUDE.md`: project memory, read first
- `docs/`: Spanish guide, hooks, voice recording, idea bank
- `episodes/`: one folder per video
- `engine/`, `tools/`: shared drawing code and build scripts

```bash
./setup.sh
tools/build.sh episodes/001-pizza-box es
```

Finished videos are not stored here. Needs Node with Playwright, Python 3 and ffmpeg.
