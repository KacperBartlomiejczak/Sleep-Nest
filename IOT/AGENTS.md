# AGENTS.md — IOT (Sleep Nest mattress firmware)

Instructions for agents and humans working in `IOT/`. The root [`../AGENTS.md`](../AGENTS.md) still applies; this file adds to it. Claude Code loads it through [`CLAUDE.md`](CLAUDE.md).

**Owner:** Patryk. Board tag `materac`.

## What the mattress does

| Job | Details |
|---|---|
| **Sensing** | Detect someone in bed and movement; measure heart rate and breathing if the sensors allow it. Exact sensors: TODO Patryk |
| **Sending data** | Send sensor data to the backend over home Wi-Fi |
| **Setup over Bluetooth** | Advertise as `SleepNest-XXXX` in setup mode, give the app its serial and a one-time pairing token, scan Wi-Fi networks, receive the Wi-Fi password, report connecting / connected / failed |
| **Alarm** | Wake the person with vibration under the shoulders (strength Gentle/Medium/Strong, pattern Gradual wave / Steady pulse / Rhythmic tap). Keeps the alarms in its own memory so it **rings without internet** |
| **Bedtime sounds** | Play rain, ocean waves, calm piano or pink noise from its speaker, change volume, stop on command (for example when the backend sees the person fell asleep) |
| **Family alert by SMS** | Notice no movement for 10/12/14 h, tell the backend, wait a grace period, and if nobody cancels, **send an SMS from its own SIM card** to the family contacts. Also sends test SMS on request and an "all OK" SMS after a cancel |
| **Side status light** | Auto-off at night, dim or always on |
| **Test and recalibrate** | Short vibration test on request; recalibrate using the person's body details |

## Hardware

- **ESP32** with Wi-Fi and Bluetooth (BLE). Exact board model: TODO Patryk.
- **SIM / GSM module** for the SMS alerts. Model, and whether it also has mobile data: TODO Patryk.
- Sensors, vibration motors, speaker and where the sound files are stored (SD card? flash?): TODO Patryk.
- Wi-Fi on ESP32 is **2.4 GHz only**; the app tells the user that during setup.

## Contracts

- **BLE setup (app ↔ mattress):** proposal in [`../frontend/frontendcontracts.md`](../frontend/frontendcontracts.md) §2.1 and §2.2. Patryk fills in the service and characteristic UUIDs.
- **Mattress ↔ backend:** not written yet. Patryk agrees it with Mikołaj and Wiktor and writes it in `IOTcontracts.md` in this folder. It must cover registering after Wi-Fi setup, sending sensor data, fetching config (alarms, sounds, contacts, settings), receiving commands, and reporting events.

## Rules for firmware

1. **Safety features work offline.** Alarms and the SMS alert must not depend on Wi-Fi or the backend: keep their config in flash (NVS) and run the timers on the device.
2. **Never log or send the Wi-Fi password** anywhere except the ESP32's own Wi-Fi config. BLE advertising only in setup mode.
3. **No secrets in the repo:** no Wi-Fi passwords, SIM PINs, phone numbers or device tokens in source. Use a local config file that is git-ignored.
4. **Calibration matters.** Don't hardcode sensor thresholds without a comment saying how they were measured.
5. **Don't invent hardware facts** in docs: write `TODO` until the part is chosen and tested.

## Open questions (from the contract §10)

1. Exact ESP32 board and SIM module; SMS only or mobile data too.
2. Does the mattress measure heart rate and breathing, and how often.
3. Sensor list, vibration motors (how many, shoulder zone), speaker and sound storage.
4. BLE UUIDs; when the mattress advertises BLE after setup (button?).
5. Backup alarm sound: mattress chime or phone sound (the design shows both).

## Checking your change

Toolchain (Arduino IDE, PlatformIO or ESP-IDF) and how to flash: TODO Patryk, write it here once chosen. Before a PR, flash a real board and check the feature you changed by hand; for setup, run the whole pairing flow from the app.
