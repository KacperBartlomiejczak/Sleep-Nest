# AGENTS.md — IOT (Sleep Nest mattress firmware)

Instructions for agents and humans working in `IOT/`. The root [`../AGENTS.md`](../AGENTS.md) still applies; this file adds to it. Claude Code loads it through [`CLAUDE.md`](CLAUDE.md).

**Owner:** Patryk. Board tag `materac`.

## What the mattress does

| Job | Details |
|---|---|
| **Sensing** | Presence and movement (radar + pressure sensors), heart rate and breathing (radar), room temperature/humidity/pressure (BME280). One sample every ~5 s |
| **Sending data** | Batches of samples to the backend over home Wi-Fi every 5–10 s, buffered in flash for up to 12 h when offline |
| **Setup over Bluetooth** | Advertise as `SleepNest-XXXX` in setup mode, give the app its `device_id`, scan Wi-Fi networks, receive the Wi-Fi password and the `pairing_code`, report connecting / connected / failed, then register in the backend |
| **Alarm** | Wake the person with the vibration motor (buzzer as backup). Keeps the next alarm in NVS so it **rings without internet**; the backend may trigger it earlier in light sleep. Strength and pattern (Gentle/Medium/Strong, Gradual wave / Steady pulse / Rhythmic tap) are in the design but not yet in the contract |
| **Bedtime sounds** | **Phase 2**: needs a speaker. Play rain, ocean waves, calm piano or pink noise, stop on command when the person falls asleep |
| **Family alert by SMS** | Notice no movement for 10/12/14 h, tell the backend, wait a grace period, and if nobody cancels, **send an SMS from its own SIM card** to the family contacts. Also sends test SMS on request and an "all OK" SMS after a cancel |
| **Side status light** | In the design (auto-off / dim / always on), but there is no LED on the parts list: TODO decide |
| **Test and recalibrate** | Short vibration test on request; recalibrate using the person's body details |

## Hardware

From `IOTcontracts.md`:

- **ESP32-S3** with Wi-Fi and Bluetooth (BLE). Wi-Fi is **2.4 GHz only**; the app tells the user that during setup.
- **MR60BHA2** 60 GHz radar (UART): heart rate, breathing rate, presence, targets, distance, speed. Measures vitals up to 1.5 m; sleep scenario only.
- **4× FSR-406** pressure sensors (ADC, GPIO 1/4/5/6): presence, turning over, maybe which side of the bed.
- **BME280** (I2C): temperature, humidity, air pressure.
- **Buzzer** and **one vibration motor**.

Planned, not on the list yet:

- **SIM / GSM module** for the family SMS alerts (decided by the team). Model: TODO Patryk.
- **Speaker** for bedtime sounds, phase 2.

## Contracts

- **BLE setup (app ↔ mattress):** proposal in [`../frontend/docs/frontend-contracts.md`](../frontend/docs/frontend-contracts.md) §2.1 and §2.2. Patryk fills in the service and characteristic UUIDs.
- **Mattress ↔ backend:** [`IOTcontracts.md`](IOTcontracts.md) (schema 2.0): pairing with `pairing_code` → `device_token`, telemetry `POST /api/v1/telemetry`, commands in the response with `command_acks`, buffering, backoff and dedup. Changes are PRs approved by `materac` and `backend`.

**Team decisions that IOTcontracts.md still needs to take in** (details in the app contract §10 and §12):

1. **Sessions start automatically** (§9.1): the backend sends `START_SESSION` when presence lasts a few minutes. No "Start sleep session" button in the app.
2. **Pairing channel is BLE**, not SoftAP.
3. **Family SMS** from the SIM module: inactivity status, test SMS, cancel alert, contacts and threshold in config.
4. **Vibration strength and pattern** as command parameters; buzzer as backup when vibration doesn't wake.
5. **Phase 2:** speaker and `AUDIO_*` commands.

## Rules for firmware

1. **Safety features work offline.** Alarms and the SMS alert must not depend on Wi-Fi or the backend: keep their config in flash (NVS) and run the timers on the device.
2. **Never log or send the Wi-Fi password** anywhere except the ESP32's own Wi-Fi config. BLE advertising only in setup mode.
3. **No secrets in the repo:** no Wi-Fi passwords, SIM PINs, phone numbers or device tokens in source. Use a local config file that is git-ignored.
4. **Calibration matters.** Don't hardcode sensor thresholds without a comment saying how they were measured.
5. **Don't invent hardware facts** in docs: write `TODO` until the part is chosen and tested.

## Open questions (from the contract §10)

The full list is in `IOTcontracts.md` §14. On top of it, from the app side:

1. SIM module model; SMS only or mobile data too.
2. BLE service and characteristic UUIDs; how to re-enter setup mode without a button (change Wi-Fi).
3. Can one motor do Gentle/Medium/Strong and three patterns (PWM)?
4. LED for the status light: add one or drop it from the design.

## Checking your change

Toolchain (Arduino IDE, PlatformIO or ESP-IDF) and how to flash: TODO Patryk, write it here once chosen. Before a PR, flash a real board and check the feature you changed by hand; for setup, run the whole pairing flow from the app.
