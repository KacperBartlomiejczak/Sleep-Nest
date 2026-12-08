@AGENTS.md

## Claude Code notes

- Check ESP32 APIs (Arduino-ESP32 or ESP-IDF, whichever the project uses) in current docs (Context7 if available) before using them.
- Code that touches the alarm, vibration or SMS alert is safety-relevant: keep it simple, keep timeouts explicit, and say what you could not test on real hardware.
