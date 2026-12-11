# Sleep Nest: kontrakt aplikacja ↔ backend

**Wersja:** 2.1 (nowy design z canvasu, budziki, bezpieczeństwo rodzinne; dopasowane do sprzętu z `IOTcontracts.md` 2.0)
**Właściciel:** zespół `mobile` (Kacper, Daniel), do uzgodnienia z `backend` (Mikołaj, Wiktor) i `materac` (Patryk)
**Status:** do przeglądu przez `backend` i `materac`. Wszystko oznaczone `TODO` czeka na fakty od reszty zespołu (§10).

Ten dokument opisuje, **jakie dane aplikacja mobilna potrzebuje od backendu**, w jakim kształcie i przez jakie endpointy, oraz krótki kontrakt BLE do pierwszej konfiguracji materaca (§2.2).
Kanał materac ↔ backend opisuje [`../IOT/IOTcontracts.md`](../IOT/IOTcontracts.md) (Patryk).

**Sprzęt materaca** (z IOTcontracts.md): ESP32-S3, radar 60 GHz MR60BHA2 (tętno, oddech, obecność, ruch), 4× czujnik nacisku FSR-406, BME280 (temperatura, wilgotność, ciśnienie), buzzer, jeden silnik wibracyjny. Moduł SIM do SMS-ów jest planowany, ale jeszcze nie ma go na liście (TODO Patryk). Głośnik dojdzie w późniejszej fazie.

**Co się zmieniło względem v1:** ekrany z nowego designu (Home, Alarm, Materac, Profil), doszły budziki (§4.5), bezpieczeństwo rodzinne z SMS z materaca (§4.7), bezdech (§4.8), raport PDF (§4.9) i powiadomienia push (§5). Dźwięki do zasypiania (§4.6) są opisane, ale wchodzą w fazie 2. Wypadły ręczne wpisy nocy, tagi, ekran Trends i ręczny start/stop nocy (nie ma ich w designie).

**Co się zmieniło w 2.1:** parowanie z kodem z backendu (§2.1, jak w IOTcontracts.md §2.2), noc startuje automatycznie z obecności zgłaszanej przez materac (D2), dźwięki przesunięte do fazy 2 (D11), odpowiedzi na pytania Patryka (§12).

---

## 0. Podjęte decyzje

| # | Decyzja | Skutek dla kontraktu |
|---|---|---|
| D1 | Dane idą **tylko przez backend**. Wyjątek: konfiguracja materaca przez BLE (D17) | aplikacja nie rozmawia z materacem po parowaniu |
| D2 | Noc zaczyna i kończy się **automatycznie**: backend widzi obecność (`pressure.is_present`) przez kilka minut i sam wysyła materacowi `START_SESSION`; po dłuższym pustym łóżku `STOP_SESSION` (progi: TODO backend). Bez przycisku Start | `GET /sessions/current` |
| D3 | W prototypie **jedna osoba** na materacu; strefa „Twoja strona” (lewa/prawa/cały) w ustawieniach | `DeviceSettings.sleepingZone` |
| D4 | **Pełne konta**: e-mail i hasło, JWT (access i refresh). Logowanie kodem SMS i reset hasła: v3 | §4.1 |
| D5 | **Tętno i oddech na żywo** przez WebSocket | §4.4 |
| D6 | Fazy snu, wynik, przerwy w oddychaniu i zakres tętna liczy **backend** | aplikacja tylko wyświetla |
| D7 | Backend na **FastAPI** (Python) | OpenAPI generuje się samo (`/openapi.json`), §1.1 |
| D8 | Ekrany i nawigacja z **canvasu** (Home, Alarm, Materac, Profil); kolory i typografia z `frontend/docs/design/` | §4 pogrupowane według ekranów |
| D9 | **Trzy tryby wyświetlania** (Standard, Senior, Wysoki kontrast) i język zapisuje **telefon**, nie backend | brak pola w `User` |
| D10 | **Budzik dzwoni z materaca** (wibracja). Materac trzyma budziki u siebie, więc działa bez internetu | §4.5, konfiguracja idzie backend → materac |
| D11 | **Dźwięki** (deszcz, morze…) będą grać z **głośnika w materacu**, który dojdzie w **fazie 2**. Teraz aplikacja pokazuje tę sekcję jako „Wkrótce”, a backend jej nie buduje | §4.6 |
| D12 | **Alert rodziny to SMS z karty SIM w ESP32**. Backend nigdy nie wysyła SMS-ów. Wymaga modułu SIM i nowych komend w IOTcontracts.md (TODO Patryk) | §4.7 |
| D13 | Przed SMS-em telefon pyta użytkownika „Wszystko OK?” (push). Brak odpowiedzi → materac wysyła SMS | §4.7, §5 |
| D14 | Bezdech: pokazujemy „możliwe przerwy w oddychaniu”, **nigdy diagnozę** | §4.8, teksty w aplikacji |
| D15 | Błędy w jednym kształcie `{ code, message, fields }` | §7 |
| D16 | Polecenia dla materaca (test wibracji, start dźwięku) są **asynchroniczne**: `202` + status do odpytania. Materac odbiera je w odpowiedzi na wysyłkę telemetrii (co 5–10 s), więc wykonanie trwa do ~20 s | §4.3, §4.6 |
| D17 | Parowanie: aplikacja bierze **kod parowania** z backendu, przez **BLE** wysyła materacowi hasło Wi-Fi i kod, materac sam rejestruje się w backendzie przez Wi-Fi. BLE, nie Wi-Fi SoftAP | §2.1 |
| D18 | Hasło Wi-Fi idzie przez BLE bez dodatkowego szyfrowania. Znane ograniczenie prototypu | §11 |

---

## 1. Zasady ogólne

| Temat | Zasada | Dlaczego |
|---|---|---|
| Transport | REST + JSON przez HTTPS, na żywo WebSocket | najprostsze dla RN (`fetch`), łatwe do zamockowania |
| Prefiks | `/api/v1/…` | wersjonowanie bez łamania starych buildów |
| Nazwy pól | `camelCase` | naturalne w TypeScript |
| Czas (moment) | ISO 8601 **z offsetem**, np. `2026-12-07T22:47:00+01:00` | noc przechodzi przez północ i zmianę czasu |
| Godzina budzika | `"HH:mm"` w strefie użytkownika, np. `"07:00"` | budzik to godzina na zegarze, nie moment |
| Data (dzień) | `YYYY-MM-DD`, noc przypisana do **dnia pobudki** | „noc z 7 na 8.12” to `2026-12-08` |
| Czas trwania | liczba całkowita minut, sufiks `Min`; sekundy: sufiks `Sec` | jednostka widoczna w nazwie |
| Inne jednostki | w nazwie pola: `heartRateBpm`, `weightKg`, `volumePct` | j.w. |
| Brak pomiaru | `null`, nigdy `0` | `0 bpm` to błąd, `null` to „nie zmierzono” |
| ID | UUID jako string | |
| Enumy | małe litery, angielskie: `soft_rain`, `gentle` | aplikacja tłumaczy je sama |
| Teksty dla użytkownika | backend wysyła **kody**, nie zdania | aplikacja jest PL (domyślnie) + EN |
| Paginacja | `?limit=20&cursor=…` → `{ items, nextCursor }` | |
| Autoryzacja | `Authorization: Bearer <accessToken>` | |

### 1.1 Źródło prawdy i FastAPI

- **Teraz:** ten plik. Każda zmiana kształtu danych to PR do niego, zatwierdzony przez kogoś z `mobile` i z `backend`.
- **Gdy powstanie szkielet backendu:** źródłem prawdy jest `/openapi.json`. Aplikacja generuje z niego typy: `npx openapi-typescript <url>/openapi.json -o src/api/schema.ts`.
- **Pydantic → camelCase:** modele dziedziczą po bazie z `alias_generator=to_camel` i `populate_by_name=True` (`pydantic.alias_generators.to_camel`). FastAPI zwraca aliasy domyślnie dla `response_model`.

### 1.2 Środowiska

| Środowisko | `API_URL` | WebSocket | Uwagi |
|---|---|---|---|
| dev | `http://<IP laptopa>:8000/api/v1` | `ws://…` | telefon i laptop w tej samej sieci |
| prezentacja | `https://<TODO domena>/api/v1` | `wss://…` | iOS blokuje `http`/`ws` w buildzie produkcyjnym |

Adres to jedna zmienna `EXPO_PUBLIC_API_URL`. Serwer i domena: TODO backend.

---

## 2. Przepływ danych

```
                 Wi-Fi: telemetria (POST)                REST + WS + push
┌───────────────┐ ─────────────────────▶ ┌──────────┐ ◀──────────────────▶ ┌──────────────┐
│ Materac       │   IOTcontracts.md      │ Backend  │    ten dokument      │  Aplikacja   │
│ ESP32-S3      │ ◀───────────────────── │ FastAPI  │                      │  RN + Expo   │
└───────────────┘  komendy w odpowiedzi  └──────────┘                      └──────────────┘
   │    ▲                                                                     │
   │    └──────────── BLE, tylko konfiguracja Wi-Fi (§2.1) ───────────────────┘
   └── SIM: SMS do rodziny (§4.7, moduł planowany)
```

- Aplikacja **nie dostaje surowych odczytów** czujników, tylko dane przeliczone przez backend.
- Materac wysyła próbkę co ~5 s, paczkami co 5–10 s (IOTcontracts.md §13). Backend nie może zawołać materaca sam: komendy (`START_SESSION`, `VIBRATION_ON`, `SET_SMART_ALARM`…) materac dostaje w odpowiedzi na swoją wysyłkę (IOTcontracts.md §10).
- Ustawienia budzika, materaca i kontaktów aplikacja zapisuje w backendzie, a backend zamienia je na komendy dla materaca.
- Polecenia „zrób teraz” (test wibracji, test SMS) aplikacja wysyła do backendu, backend kolejkuje je dla materaca. Odpowiedź to `202` z `Command`, którego status aplikacja odpytuje (D16).

### 2.1 Parowanie i konfiguracja Wi-Fi (D17)

Na canvasie: „Mattress pairing” (4 kroki: Przygotuj → Bluetooth → Wi-Fi → test czujników), w onboardingu to krok 4 z 5. Przebieg jak w IOTcontracts.md §2.2, kanałem lokalnym jest **BLE**.

```
Aplikacja                         Materac (BLE)                     Backend
   │  1. POST /devices/pairing-code                                        │
   │─────────────────────────────────────────────────────────────────────▶│
   │     { pairingCode, expiresAt }                                        │
   │◀─────────────────────────────────────────────────────────────────────│
   │  2. skan BLE: „SleepNest-XXXX”        │                              │
   │─────────────────────────────────────▶│                              │
   │  3. odczyt wifiNetworks, użytkownik wybiera sieć i wpisuje hasło     │
   │  4. zapis wifiCredentials { ssid, password, pairingCode }            │
   │─────────────────────────────────────▶│  5. Wi-Fi + NTP               │
   │  6. wifiStatus (notify): connecting → connected / failed             │
   │◀─────────────────────────────────────│  7. POST /devices/register    │
   │                                       │   { device_id, pairing_code } │
   │                                       │─────────────────────────────▶│
   │  8. GET /devices/pairing-code/{code} co 2 s → { status: "paired", device }
   │─────────────────────────────────────────────────────────────────────▶│
```

- Hasło Wi-Fi idzie **tylko** przez BLE do materaca, nigdy do backendu.
- `pairingCode` jest jednorazowy i krótko ważny (czas: TODO backend, propozycja 10 min). Backend przypisuje materac do konta, które wygenerowało kod, i wydaje materacowi `device_token` (IOTcontracts.md §2.2).
- **Czekanie:** po kroku 4 aplikacja czeka ≤30 s na `connected`, potem odpytuje krok 8 co 2 s przez maks. ~30 s. Potem pokazuje „Materac połączył się z Wi-Fi, ale nie z serwerem” i „Spróbuj ponownie”. Kod wygasł (`status: "expired"`) → aplikacja bierze nowy i powtarza krok 4.
- **Błędne hasło** (canvas „incorrect Wi-Fi password”): sieć i wpisany tekst zostają, błąd w ramce i pod polem, fokus na polu.
- **Nie znaleziono w 30 s** (canvas „Mattress not found”): „Spróbuj ponownie” i „Potrzebuję pomocy”.
- **Zmiana sieci:** „Zmień Wi-Fi lub sparuj ponownie” w zakładce Materac powtarza kroki 2–6 bez `pairingCode` (materac zostaje przy koncie i swoim tokenie).
- **Wejście w tryb konfiguracji:** materac nadaje BLE, gdy nie ma zapisanego tokenu. Jak wejść w ten tryb po pierwszej konfiguracji (materac nie ma przycisku): TODO Patryk.
- Biblioteka: `react-native-ble-plx`, wymaga dev builda Expo (nie działa w Expo Go).

### 2.2 Kontrakt BLE aplikacja ↔ materac (propozycja, TODO Patryk)

Jedna usługa „Sleep Nest Setup” (UUID: TODO Patryk). Materac nadaje się jako `SleepNest-XXXX` (4 ostatnie znaki adresu MAC) tylko w trybie konfiguracji. Wartości to JSON w UTF-8.

| Charakterystyka | Tryb | Treść |
|---|---|---|
| `deviceInfo` | read | `{ "deviceId": "MATTRESS_ESP32_7CDFA1B2C3D4", "firmwareVersion": "0.3.0" }` |
| `wifiNetworks` | read | `[{ "ssid": "Home_WiFi_2.4G", "rssi": -52, "secure": true }]`, maks. 10 najsilniejszych |
| `wifiCredentials` | write | `{ "ssid": "Home_WiFi_2.4G", "password": "…", "pairingCode": "…" }` (`pairingCode` tylko przy parowaniu) |
| `wifiStatus` | notify | `{ "state": "failed", "reason": "wrong_password" }` |

```ts
type WifiStatus =
  | { state: 'idle' | 'connecting' | 'connected'; reason: null }
  | { state: 'failed'; reason: 'wrong_password' | 'network_not_found' | 'no_internet' };
```

- ESP32-S3 obsługuje Wi-Fi **tylko 2,4 GHz**, więc aplikacja pokazuje podpowiedź „Obsługuje Wi-Fi 2,4 GHz” (jak na canvasie) i domyślnie zaznacza najsilniejszą sieć.
- MTU: aplikacja prosi o 512 (Android `requestMTU`), iOS negocjuje sam (~185). Przy dłuższej liście sieci TODO Patryk: dzielenie na części.

---

## 3. Model danych (typy TypeScript)

Kształt odpowiedzi, nie schemat bazy.

```ts
type ISODateTime = string; // "2026-12-07T22:47:00+01:00"
type ISODate = string;     // "2026-12-08"
type LocalTime = string;   // "07:00"
type UUID = string;
type Weekday = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';

// ---------- Konto i profil ----------
interface User {
  id: UUID;
  email: string;
  displayName: string | null;      // „Alex” w „Dzień dobry, Alex”
  locale: 'pl' | 'en';
  timezone: string;                // IANA, np. "Europe/Warsaw"
  sleepGoalMin: number;            // np. 480
  body: BodyDetails;               // onboarding krok 2, Profil „Body details”
  breathingConcern: 'yes' | 'no' | 'not_sure' | null; // onboarding krok 3
  onboardingCompleted: boolean;
  createdAt: ISODateTime;
}

interface BodyDetails {            // do kalibracji czujników; aplikacja przelicza lbs/ft
  ageYears: number | null;
  weightKg: number | null;
  heightCm: number | null;
  biologicalSex: 'female' | 'male' | null; // opcjonalne
}

// ---------- Materac ----------
interface Device {
  id: UUID;
  name: string;                    // „Sleep Nest Mattress #402”
  hardwareId: string;              // device_id z IOTcontracts.md, np. "MATTRESS_ESP32_7CDFA1B2C3D4"
  firmwareVersion: string | null;
  connection: 'online' | 'offline';
  lastSeenAt: ISODateTime | null;  // „Ostatnia synchronizacja 06:47”, „Offline od 02:14”
  wifi: { ssid: string; signal: 'strong' | 'medium' | 'weak' } | null;
  sensors: SensorStatus[];         // z system.errors w telemetrii
  lastVibrationTest: { at: ISODateTime; ok: boolean } | null; // „Ostatni test: 07:41”
}

interface SensorStatus {
  kind: 'radar' | 'pressure' | 'environment'; // MR60BHA2, 4× FSR-406, BME280
  ok: boolean;
  issue: 'not_responding'          // RADAR_UART_TIMEOUT, BME280_I2C_ERROR
       | 'out_of_range'            // RADAR_TARGET_TOO_FAR: osoba > 1,5 m od radaru
       | 'invalid_reading'         // BME280_READING_INVALID, BME280_WRONG_CHIP
       | null;
}

interface DeviceSettings {         // zakładka Materac
  sleepingZone: 'full' | 'left' | 'right'; // TODO Patryk: jeden silnik wibracyjny, więc strefa wibracji się nie przesuwa; strona liczy się tylko z FSR
  breathingSensitivity: 'standard' | 'high';   // Senior: jeden przełącznik „Dokładniejsze sprawdzanie oddechu”
  movementSensitivity: 'standard' | 'high';
  statusLight: 'auto_off' | 'dim' | 'always_on'; // TODO Patryk: na liście sprzętu nie ma diody
}

/** Polecenie dla materaca (D16). */
interface Command {
  id: UUID;
  type: 'test_vibration' | 'recalibrate' | 'audio' | 'test_sms';
  status: 'queued' | 'sent' | 'done' | 'failed' | 'expired';
  failReason: 'device_offline' | 'sms_failed' | 'no_signal' | null;
  createdAt: ISODateTime;
  finishedAt: ISODateTime | null;
}

// ---------- Budziki ----------
// TODO Patryk: VIBRATION_ON ma dziś tylko duration_s; siła i wzór wymagają parametrów (np. PWM) w IOTcontracts.md
type VibrationStrength = 'gentle' | 'medium' | 'strong';
type VibrationPattern = 'gradual_wave' | 'steady_pulse' | 'rhythmic_tap';

interface Alarm {
  id: UUID;
  enabled: boolean;
  time: LocalTime;
  days: Weekday[];                 // [] = jednorazowo
  strength: VibrationStrength;
  pattern: VibrationPattern;
  smartWakeWindowMin: 0 | 15;      // „Budź w lekkim śnie”: 15 min przed godziną
  backupChime: boolean;            // buzzer materaca, jeśli wibracja nie obudzi (method BUZZER w IOTcontracts.md)
  skipNext: boolean;               // „Budzik wyłączony na jutro” z Cofnij
  nextRingAt: ISODateTime | null;  // liczy backend, Home pokazuje najbliższy
}

// ---------- Dźwięki ----------
type SoundId = 'soft_rain' | 'ocean_waves' | 'calm_piano' | 'pink_noise'; // lista z GET /audio/sounds

interface AudioSettings {
  soundId: SoundId;
  volumePct: number;               // 0–100
  autoStopOnSleep: boolean;        // wycisza w 2 min po zaśnięciu
  fallbackTimerMin: 30 | 45 | 60;  // zatrzymuje mimo wszystko
}

interface AudioPlayback {
  status: 'playing' | 'paused' | 'stopped';
  soundId: SoundId | null;
  startedAt: ISODateTime | null;
  stoppedAt: ISODateTime | null;
  stopReason: 'user' | 'fell_asleep' | 'timer' | 'device_offline' | null;
}

// ---------- Bezpieczeństwo rodzinne ----------
interface SafetySettings {
  enabled: boolean;                // „Alerty o braku ruchu włączone”
  inactivityThresholdHours: 10 | 12 | 14;
}

interface EmergencyContact {
  id: UUID;
  name: string;                    // „Anna Kowalska”
  relationship: string;            // „Córka”, tekst wolny
  phone: string;                   // E.164, np. "+48600123456"
  primary: boolean;
}

interface SafetyAlert {
  id: UUID;
  status: 'checking'               // materac wykrył brak ruchu, telefon pyta „Wszystko OK?”
        | 'sms_sent'               // brak odpowiedzi, materac wysłał SMS
        | 'resolved'               // użytkownik kliknął „Wszystko OK”
        | 'sms_failed';            // materac nie wysłał SMS-a (brak zasięgu GSM)
  detectedAt: ISODateTime;
  noMovementSinceAt: ISODateTime;
  smsSentAt: ISODateTime | null;   // „Alert wysłany do Anny o 08:15”
  notifiedContacts: Array<Pick<EmergencyContact, 'id' | 'name'>>;
  resolvedAt: ISODateTime | null;
}

// ---------- Noce ----------
type SleepStage = 'awake' | 'rem' | 'light' | 'deep';
type SessionStatus = 'recording' | 'processing' | 'completed' | 'failed';

/** Podsumowanie nocy: karta „Ostatnia noc” na Home. */
interface SleepSessionSummary {
  id: UUID;
  nightOf: ISODate;
  status: SessionStatus;
  deviceId: UUID;
  startedAt: ISODateTime;
  endedAt: ISODateTime | null;
  timeInBedMin: number | null;
  timeAsleepMin: number | null;    // „7h 42m”
  score: number | null;            // 0–100
  verdict: 'restorative' | 'good' | 'fair' | 'poor' | null; // „Regenerująca noc”; progi: TODO backend
  goalMin: number;
  stages: { awakeMin: number; remMin: number; lightMin: number; deepMin: number } | null;
  heartRate: HeartRateSummary | null;
  breathing: BreathingSummary | null;
  audio: { stoppedAt: ISODateTime; stopReason: AudioPlayback['stopReason'] } | null; // „Muzyka wyłączyła się o 23:18”
  dataQuality: { coveragePct: number; warnings: Array<'sensor_gap' | 'short_session' | 'two_sleepers_suspected'> };
}

interface HeartRateSummary {
  avgBpm: number | null;           // 62
  minBpm: number | null;           // 54
  maxBpm: number | null;           // 71
  usualRange: { lowBpm: number; highBpm: number } | null; // 52–72, null dopóki za mało nocy
  status: 'in_range' | 'above_range' | 'below_range' | null;
}

interface BreathingSummary {
  monitoredFrom: ISODateTime;
  monitoredTo: ISODateTime;
  possiblePauses: number;          // 0 = „Nie wykryto przerw w oddychaniu”
  longestPauseSec: number | null;  // 14
  longestPauseAt: ISODateTime | null; // 03:22
}

interface BreathingEvent { startAt: ISODateTime; durationSec: number }

interface Hypnogram {
  sessionId: UUID;
  segments: Array<{ stage: SleepStage; startAt: ISODateTime; endAt: ISODateTime }>;
}

interface TimeSeries {
  sessionId: UUID;
  metric: 'heart_rate' | 'breathing_rate' | 'movement';
  unit: 'bpm' | 'rpm' | 'index';
  startAt: ISODateTime;
  stepSec: number;
  values: Array<number | null>;    // null = luka w sygnale
}

/** Na żywo (karta „Tętno · teraz”). */
interface LiveVitals {
  sessionId: UUID;
  measuredAt: ISODateTime;
  inBed: boolean;
  heartRateBpm: number | null;
  breathingRateRpm: number | null;
  heartRateStatus: 'in_range' | 'above_range' | 'below_range' | null;
  aboveRangeForMin: number | null; // „Wyżej niż zwykle od 20 min”
  signal: 'good' | 'weak' | 'none';
  recent: Array<{ at: ISODateTime; heartRateBpm: number | null; breathingRateRpm: number | null }>; // 5 min
}

// ---------- Zdrowie (Profil „Health reports”) ----------
interface HealthSummary {
  days: number;                    // 30
  nightsCounted: number;
  nightsWithPossiblePauses: number; // „2 noce z możliwymi przerwami”
  avgHeartRateBpm: number | null;   // „Średnio 61 BPM”
  usualHeartRateRange: { lowBpm: number; highBpm: number } | null;
}
```

---

## 4. Endpointy

Pogrupowane według ekranów z canvasu. Nawigacja dolna: **Home · Alarm · Materac · Profil**.

### 4.1 Logowanie i rejestracja (canvas „Login”)

| Metoda | Ścieżka | Body → Odpowiedź |
|---|---|---|
| POST | `/auth/register` | `{ email, password, displayName? }` → `{ user, accessToken, refreshToken }` |
| POST | `/auth/login` | `{ email, password }` → `{ user, accessToken, refreshToken }` |
| POST | `/auth/refresh` | `{ refreshToken }` → `{ accessToken, refreshToken }` |
| POST | `/auth/logout` | `{ refreshToken }` → `204` |

- Błąd logowania nie mówi, które pole jest złe (`invalid_credentials`), aplikacja zostawia e-mail i przenosi fokus na ramkę błędu.
- „Zapomniałeś hasła?” i logowanie kodem SMS (tryb Senior): poza zakresem (D4). Aplikacja pokazuje te elementy jako nieaktywne albo je ukrywa.

### 4.2 Onboarding i Profil

| Metoda | Ścieżka | Body → Odpowiedź |
|---|---|---|
| GET | `/me` | → `User` |
| PATCH | `/me` | `Partial<{ displayName, locale, timezone, sleepGoalMin, body, breathingConcern, onboardingCompleted }>` → `User` |
| DELETE | `/me` | → `204` (usunięcie konta i danych, RODO) |
| PUT | `/me/push-token` | `{ expoPushToken, platform: 'ios' \| 'android' }` → `204` |

- Onboarding (5 kroków): 1 tryb wyświetlania (tylko telefon, D9), 2 „O Tobie” → `PATCH /me { body }`, 3 „Zdrowie i bezpieczeństwo” → `PATCH /me { breathingConcern }` + §4.7, 4 parowanie (§2.1), 5 wibracja → `POST /alarms` + test (§4.3). Na końcu `PATCH /me { onboardingCompleted: true }`.
- Zmiana `body` → backend przekazuje dane materacowi, aplikacja pokazuje toast „Zapisano. Materac skalibruje się dziś w nocy.”
- `breathingConcern: 'yes'` ustawia domyślnie `breathingSensitivity: 'high'` (robi to backend).

### 4.3 Materac (zakładka Materac, parowanie)

| Metoda | Ścieżka | Body → Odpowiedź |
|---|---|---|
| POST | `/devices/pairing-code` | → `201 { pairingCode, expiresAt }` (§2.1 krok 1) |
| GET | `/devices/pairing-code/{code}` | → `{ status: 'waiting' \| 'paired' \| 'expired', device: Device \| null }` (§2.1 krok 8). Błąd: `device_already_paired` (materac należy do innego konta) |
| GET | `/devices` | → `Device[]` (w prototypie jeden) |
| GET | `/devices/{id}` | → `Device` (odpytywane co ~30 s, gdy ekran jest otwarty) |
| PATCH | `/devices/{id}` | `{ name }` → `Device` |
| DELETE | `/devices/{id}` | → `204` (odparowanie) |
| GET | `/devices/{id}/settings` | → `DeviceSettings` |
| PATCH | `/devices/{id}/settings` | `Partial<DeviceSettings>` → `DeviceSettings` |
| POST | `/devices/{id}/test-vibration` | `{ strength, pattern }` → `202 Command` |
| POST | `/devices/{id}/recalibrate` | → `202 Command` |
| GET | `/commands/{id}` | → `Command` |

- Test wibracji: przycisk zmienia się w „Testuję wibrację…” na 3 s. Aplikacja odpytuje `GET /commands/{id}` co 1 s do `done`/`failed`, maks. 20 s (komenda czeka na najbliższą wysyłkę telemetrii, D16). Backend zamienia test na `VIBRATION_ON { duration_s: 3 }`. Przy `device_offline`: „Materac jest offline”.
- Materac offline: `Device.connection = 'offline'`, aplikacja pokazuje kartę „Materac offline od 02:14” z „Połącz ponownie” (= przepływ §2.1) i „Pomóż mi to naprawić”.

### 4.4 Na żywo: tętno i oddech

| Metoda | Ścieżka | Odpowiedź |
|---|---|---|
| GET | `/sessions/current` | → `SleepSessionSummary` (status `recording`) albo `204` |
| WS | `/sessions/{id}/live/ws` | strumień wiadomości |

- Logowanie: nagłówek `Authorization: Bearer …` (`new WebSocket(url, null, { headers })`). Wygasły token → zamknięcie `4401`, aplikacja robi refresh i łączy się ponownie.
- Wiadomości serwer → aplikacja:

```ts
type LiveMessage =
  | ({ type: 'snapshot' } & LiveVitals)              // raz, po połączeniu
  | { type: 'reading'; at: ISODateTime; inBed: boolean;
      heartRateBpm: number | null; breathingRateRpm: number | null;
      heartRateStatus: LiveVitals['heartRateStatus']; aboveRangeForMin: number | null;
      signal: 'good' | 'weak' | 'none' }              // każdy nowy odczyt
  | { type: 'session_ended'; sessionId: UUID };
```

- Aplikacja niczego nie wysyła. W tle zamyka połączenie, po powrocie łączy się ponownie. Po zerwaniu ponawia co 1, 2, 5, 10 s, potem co 10 s.

| Kod zamknięcia | Znaczenie | Co robi aplikacja |
|---|---|---|
| `1000` | normalne zamknięcie | nic |
| `4401` | token wygasł | refresh + ponowne połączenie |
| `4404` | sesja nie istnieje | wróć do Home |
| `4409` | sesja nie nagrywa | `GET /sessions/{id}` |

- Tętno powyżej zakresu: kolor ostrzegawczy (bursztyn), **nigdy czerwony**, bez pulsującego serca, tekst „Może się uspokoić, gdy odpoczniesz. Jeśli źle się czujesz, skontaktuj się z lekarzem.”

### 4.5 Budziki (zakładka Alarm, karta na Home)

| Metoda | Ścieżka | Body → Odpowiedź |
|---|---|---|
| GET | `/alarms` | → `Alarm[]` (posortowane po `nextRingAt`) |
| POST | `/alarms` | `Omit<Alarm, 'id' \| 'nextRingAt' \| 'skipNext'>` → `201 Alarm` |
| PATCH | `/alarms/{id}` | `Partial<…>` (w tym `enabled`, `skipNext`) → `Alarm` |
| DELETE | `/alarms/{id}` | → `204` |

- Home pokazuje budzik z najbliższym `nextRingAt`. Przełącznik na Home → `PATCH { skipNext: true }` + toast „Budzik wyłączony na jutro” z „Cofnij” (`PATCH { skipNext: false }`). Backend czyści `skipNext` po pominiętym dzwonieniu.
- Tryb Senior: jeden główny budzik i przycisk „Zapisz budzik”. Standard i Wysoki kontrast: można dodać kolejne (limit: TODO backend, błąd `alarm_limit_reached`).
- Materac trzyma **jeden** nadchodzący budzik (`SET_SMART_ALARM` z `window_start` i `wake_time`, IOTcontracts.md §10.3). Backend liczy najbliższe dzwonienie ze wszystkich `Alarm` i po każdym dzwonieniu lub zmianie wysyła następne. W oknie lekkiego snu wysyła `TRIGGER_SMART_ALARM`; bez niego materac budzi sam o `wake_time`.
- `backupChime: true` → budzenie wibracją, a buzzer, jeśli wibracja nie obudzi (szczegóły: TODO Patryk; dziś `method` to wibracja **albo** buzzer). Wyłączenie budzenia w aplikacji → `CANCEL_SMART_ALARM`.
- Budzik dzwoni **z materaca, także bez internetu** (D10). Backend przekazuje zmiany materacowi; jeśli materac jest offline, `Alarm` się zapisuje, a aplikacja pokazuje „Zmiana trafi do materaca, gdy wróci online”.
- Wibracja budzika wymaga sparowanego materaca. Bez niego: `409 no_device`, a pole czasu jest nieaktywne z tekstem „Najpierw włącz budzik wibracyjny”.

### 4.6 Dźwięki do zasypiania (ekran „Alarm & Bedtime Audio”) — faza 2

> **Wkrótce.** Materac nie ma jeszcze głośnika (D11). Aplikacja pokazuje sekcję „Dźwięki do zasypiania” z etykietą „Wkrótce” i nieaktywnymi kontrolkami, nie woła tych endpointów, a backend ich teraz nie buduje. Kształt poniżej to szkic na fazę 2; komendy `AUDIO_*` dopisze Patryk do IOTcontracts.md razem z głośnikiem.

| Metoda | Ścieżka | Body → Odpowiedź |
|---|---|---|
| GET | `/audio/sounds` | → `Array<{ id: SoundId; durationSec: number \| null }>` (aplikacja tłumaczy nazwy) |
| GET | `/audio/settings` | → `AudioSettings` |
| PATCH | `/audio/settings` | `Partial<AudioSettings>` → `AudioSettings` |
| GET | `/audio/playback` | → `AudioPlayback` |
| POST | `/audio/playback` | `{ action: 'start' \| 'pause' \| 'resume' \| 'stop' }` → `202 { command: Command, playback: AudioPlayback }` |

- Dźwięk gra **z głośnika w materacu** (D11). `start` używa bieżących `AudioSettings`.
- Ekran odtwarzania odpytuje `GET /audio/playback` co ~5 s. `stopReason: 'fell_asleep'` → aplikacja przestaje odpytywać; rano karta nocy pokazuje „Muzyka wyłączyła się o 23:18, gdy zasnąłeś” (z `SleepSessionSummary.audio`).
- Zmiana głośności w trakcie grania: `PATCH /audio/settings { volumePct }`, backend przekazuje ją materacowi.

### 4.7 Bezpieczeństwo rodzinne (baner na Home, Profil, onboarding krok 3)

| Metoda | Ścieżka | Body → Odpowiedź |
|---|---|---|
| GET | `/safety/settings` | → `SafetySettings` |
| PUT | `/safety/settings` | `SafetySettings` → `SafetySettings` |
| GET | `/safety/contacts` | → `EmergencyContact[]` |
| POST | `/safety/contacts` | `{ name, relationship, phone, primary? }` → `201 EmergencyContact`. Maks. 2 (`contact_limit_reached`) |
| PATCH | `/safety/contacts/{id}` | `Partial<…>` → `EmergencyContact` |
| DELETE | `/safety/contacts/{id}` | → `204` |
| POST | `/safety/contacts/{id}/test` | → `202 Command` (materac wysyła SMS oznaczony „TEST”) |
| GET | `/safety/alerts/active` | → `SafetyAlert` albo `204` |
| POST | `/safety/alerts/{id}/ok` | → `SafetyAlert` (`resolved`) |

**Przebieg alertu (D12, D13):**

1. Materac nie wykrywa ruchu przez `inactivityThresholdHours` i zgłasza to backendowi (nowy `safety_status` w telemetrii, TODO Patryk).
2. Backend tworzy `SafetyAlert` ze `status: 'checking'` i wysyła push `safety_check` („Wszystko w porządku?”).
3. Użytkownik klika „Wszystko OK” → `POST /safety/alerts/{id}/ok` → backend odwołuje alert w materacu. Koniec.
4. Brak odpowiedzi przez czas łaski (TODO backend, np. 10 min) → **materac wysyła SMS** z karty SIM do kontaktów i zgłasza to → `status: 'sms_sent'`.
5. Po SMS-ie baner B na Home („Nie wykryto ruchu przez 12 godzin · Alert wysłany do Anny o 08:15”) z „Wszystko OK – anuluj alert” i „Zadzwoń do Anny” (`tel:`). „Wszystko OK” → materac wysyła drugi SMS „Wszystko w porządku”, toast „Anna wie, że wszystko OK”.

- Materac odlicza czas łaski **sam**, więc SMS idzie nawet przy padniętym Wi-Fi lub backendzie (wtedy krok 2 się nie wydarzy).
- Aplikacja sprawdza `GET /safety/alerts/active` przy każdym otwarciu i po pushu. Baner B pojawia się bez animacji, przejmuje fokus i zostaje do odpowiedzi.
- „Wyślij testowe powiadomienie”: odpytuj `GET /commands/{id}`; `done` → „Test wysłany do Anny o 07:55”, `failed` → błąd z „Spróbuj ponownie”.

### 4.8 Noce i zdrowie (Home, „Szczegóły snu”, „Przejrzyj noc”)

| Metoda | Ścieżka | Odpowiedź |
|---|---|---|
| GET | `/sessions/latest` | → `SleepSessionSummary` albo `204` przed pierwszą nocą |
| GET | `/sessions?from=…&to=…&limit=20&cursor=…` | → `{ items: SleepSessionSummary[], nextCursor }` |
| GET | `/sessions/{id}` | → `SleepSessionSummary` |
| GET | `/sessions/{id}/hypnogram` | → `Hypnogram` |
| GET | `/sessions/{id}/timeseries?metric=heart_rate&stepSec=300` | → `TimeSeries` |
| GET | `/sessions/{id}/breathing-events` | → `BreathingEvent[]` |
| GET | `/health/summary?days=30` | → `HealthSummary` |

- Karta oddechu to jedyny element w bursztynie, **nigdy czerwony**. Zawsze z tekstem „To nie jest diagnoza. Jeśli to się powtarza, porozmawiaj z lekarzem.” (D14).
- Noc otwiera i zamyka backend automatycznie z obecności zgłaszanej przez materac (D2). Krótkie fałszywe noce (np. ktoś usiadł na łóżku) backend odrzuca i aplikacja ich nie widzi (próg: TODO backend).
- Po nocy `status` przechodzi `recording` → `processing` → `completed`. Home odpytuje `GET /sessions/latest` co ~10 s, dopóki `processing`.

### 4.9 Raport PDF (Profil)

| Metoda | Ścieżka | Odpowiedź |
|---|---|---|
| GET | `/health/report.pdf?days=30` | → `application/pdf` (tętno, możliwe przerwy w oddychaniu, fazy snu z 30 nocy) |

Aplikacja zapisuje plik (`expo-file-system`) i otwiera arkusz udostępniania (`expo-sharing`). W trakcie przycisk ma tę samą szerokość i tekst „Przygotowuję raport…”.

### 4.10 Co woła który ekran

| Ekran | Wywołania |
|---|---|
| Home | `/sessions/latest`, `/alarms`, `/devices`, `/safety/settings`, `/safety/contacts`, `/safety/alerts/active` (równolegle); karta „teraz” z WS, jeśli `/sessions/current` nagrywa |
| Alarm | `/alarms` (sekcja dźwięków: „Wkrótce”, bez wywołań) |
| Materac | `/devices/{id}`, `/devices/{id}/settings`, `/alarms` |
| Profil | `/me`, `/safety/contacts`, `/health/summary` |

---

## 5. Powiadomienia push (Expo Push)

Backend wysyła przez Expo Push API na token z `PUT /me/push-token`. Treść push jest po polsku/angielsku według `User.locale` (wyjątek od „backend wysyła kody”: push wyświetla system, nie aplikacja). W `data` zawsze kod:

| `data.type` | Kiedy | Co robi aplikacja po kliknięciu |
|---|---|---|
| `safety_check` | alert w stanie `checking` | otwiera Home z pytaniem „Wszystko OK?” |
| `safety_sms_sent` | materac wysłał SMS | otwiera Home z banerem B |
| `device_offline` | materac offline > 10 min w nocy (próg TODO) | otwiera zakładkę Materac |

---

## 6. Przykładowe odpowiedzi

> Liczby są **przykładowe**, do mocków. Nie pochodzą z prawdziwego materaca.

### `GET /api/v1/sessions/latest`
```json
{
  "id": "6f1c2a9e-3b7d-4c51-9a0e-2f8d4b1c7e55",
  "nightOf": "2026-12-08",
  "status": "completed",
  "deviceId": "b3a1d0f2-8e44-4c3a-a1f9-0c6e2d7b9a10",
  "startedAt": "2026-12-07T23:04:00+01:00",
  "endedAt": "2026-12-08T07:14:00+01:00",
  "timeInBedMin": 490,
  "timeAsleepMin": 462,
  "score": 84,
  "verdict": "restorative",
  "goalMin": 480,
  "stages": { "awakeMin": 28, "remMin": 111, "lightMin": 231, "deepMin": 92 },
  "heartRate": { "avgBpm": 62, "minBpm": 54, "maxBpm": 71, "usualRange": { "lowBpm": 52, "highBpm": 72 }, "status": "in_range" },
  "breathing": { "monitoredFrom": "2026-12-07T23:10:00+01:00", "monitoredTo": "2026-12-08T06:45:00+01:00", "possiblePauses": 2, "longestPauseSec": 14, "longestPauseAt": "2026-12-08T03:22:00+01:00" },
  "audio": null,
  "dataQuality": { "coveragePct": 97, "warnings": [] }
}
```

### `GET /api/v1/alarms`
```json
[
  {
    "id": "0d9f3c1e-6a2b-4f7e-9c11-5b8e2a7d4f60",
    "enabled": true,
    "time": "07:00",
    "days": ["mon", "tue", "wed", "thu", "fri"],
    "strength": "medium",
    "pattern": "gradual_wave",
    "smartWakeWindowMin": 15,
    "backupChime": true,
    "skipNext": false,
    "nextRingAt": "2026-12-09T07:00:00+01:00"
  }
]
```

### `GET /api/v1/safety/alerts/active`
```json
{
  "id": "a7c2e9b1-4d3f-4e8a-b6c0-1f2d3e4a5b6c",
  "status": "sms_sent",
  "detectedAt": "2026-12-08T08:05:00+01:00",
  "noMovementSinceAt": "2026-12-07T20:05:00+01:00",
  "smsSentAt": "2026-12-08T08:15:00+01:00",
  "notifiedContacts": [{ "id": "c1e2…", "name": "Anna Kowalska" }],
  "resolvedAt": null
}
```

### `POST /api/v1/audio/playback` `{ "action": "start" }`
```json
{
  "command": { "id": "5e6f…", "type": "audio", "status": "queued", "failReason": null, "createdAt": "2026-12-07T22:50:00+01:00", "finishedAt": null },
  "playback": { "status": "playing", "soundId": "soft_rain", "startedAt": "2026-12-07T22:50:00+01:00", "stoppedAt": null, "stopReason": null }
}
```

### WebSocket `reading`
```json
{ "type": "reading", "at": "2026-12-08T01:12:15+01:00", "inBed": true, "heartRateBpm": 56, "breathingRateRpm": 13.8, "heartRateStatus": "in_range", "aboveRangeForMin": null, "signal": "good" }
```

---

## 7. Błędy

Każdy błąd ma ten sam kształt:

```json
{ "code": "device_offline", "message": "Device b3a1… has not been seen for 10 minutes.", "fields": null }
```

- `code` jest stabilny, po nim aplikacja wybiera komunikat. `message` jest tylko do debugowania.
- `fields` przy `422`: `{ "phone": "invalid_phone" }`.
- FastAPI: jeden handler na własny `ApiError(code, status, message, fields)`, drugi na `RequestValidationError` (zamienia `loc/msg` na `fields`).

| HTTP | `code` | Kiedy | Co robi aplikacja |
|---|---|---|---|
| 400 | `bad_request` | zły format | ogólny komunikat |
| 401 | `invalid_credentials` | złe logowanie | błąd w ramce, bez wskazania pola |
| 401 | `token_expired` | access token wygasł | refresh, ponów żądanie |
| 401 | `unauthorized` | refresh też nie działa | wyloguj |
| 404 | `not_found` | brak zasobu | ekran „nie znaleziono” |
| 409 | `no_device` | budzik/dźwięk/test bez sparowanego materaca | przejdź do parowania |
| 409 | `device_offline` | polecenie dla materaca offline | komunikat + „Spróbuj ponownie” |
| 409 | `alarm_limit_reached` / `contact_limit_reached` | limit | ukryj „Dodaj” |
| 422 | `validation_failed` | złe pola | błędy pod polami |
| 503 | `processing_unavailable` | przeliczanie nocy padło | „spróbuj później” |

---

## 8. Jak pracujemy, zanim backend będzie gotowy

1. Przykłady z §6 lądują w aplikacji jako mocki (`src/api/mocks/*.json`). Mock WebSocketu: `setInterval` co 10 s z lekko losowym tętnem. Mock `Command`: `queued` → `done` po 2 s.
2. Warstwa API ma jeden przełącznik `EXPO_PUBLIC_USE_MOCKS`, ekrany nie wiedzą, skąd są dane.
3. Zmiana kształtu odpowiedzi = PR do tego pliku, zatwierdzony przez `mobile` i `backend`.

---

## 9. Poza zakresem tej wersji

- Logowanie kodem SMS (Senior) i reset hasła (D4).
- Ręczne wpisy nocy, tagi kontekstu, ekran Trends z v1.
- Ręczny start i stop nocy (D2).
- Dźwięki do zasypiania (D11): faza 2, gdy materac dostanie głośnik.
- Kilka osób na materacu (D3).

---

## 10. TODO dla reszty zespołu

**Patryk (materac)** — dopisać do IOTcontracts.md:
1. **Moduł SIM** (model, SMS przez AT) i komendy: `SEND_TEST_SMS`, `CANCEL_SAFETY_ALERT`, konfiguracja kontaktów i progu bezruchu, nowy `safety_status` dla bezruchu, zdarzenia „SMS wysłany / nie wysłany” (§4.7).
2. **Siła i wzór wibracji** (`gentle/medium/strong`, `gradual_wave/steady_pulse/rhythmic_tap`) jako parametry `VIBRATION_ON` i `SET_SMART_ALARM`; budzenie wibracją z buzzerem jako zapasem (§4.5).
3. **Kalibracja** z danych ciała i przycisk „Rekalibruj”: czy potrzebna komenda (§4.3).
4. **Dioda statusu** i **strona łóżka** (jeden silnik wibracyjny) — czy zostają w designie (§3 `DeviceSettings`).
5. UUID usługi i charakterystyk BLE; jak wejść w tryb konfiguracji bez przycisku (§2.1, §2.2).
6. §9.1 IOTcontracts.md: sesję otwiera teraz **backend automatycznie** (D2), nie przycisk w aplikacji.
7. Faza 2: głośnik i komendy `AUDIO_*` (§4.6).

**Mikołaj, Wiktor (backend):**
1. Definicja `score`, progów `verdict`, „zwykłego zakresu” tętna (ile nocy potrzeba) i wykrywania przerw w oddychaniu.
2. Czas łaski przed SMS-em (§4.7 krok 4) i próg `device_offline` dla push.
3. Limit budzików na konto.
4. Serwer i domena na prezentację, czas życia tokenów.
5. Progi automatycznego startu i końca nocy z `pressure.is_present` (D2).
6. Czy próbka oddechu co 5 s wystarczy do wykrywania przerw w oddychaniu (~10 s), czy potrzebne są gęstsze dane z radaru (`getHeartBreathPhases`) — do uzgodnienia z Patrykiem.
7. Czas ważności `pairingCode` (§2.1).

---

## 11. Znane ograniczenia prototypu

- Hasło Wi-Fi idzie przez BLE bez dodatkowego szyfrowania (D18). Materac nadaje BLE tylko w trybie konfiguracji, a hasło nie trafia do backendu.
- Przerwy w oddychaniu i wynik snu to szacunek z czujników materaca, **nie diagnoza medyczna**.
- Alert rodzinny zależy od zasięgu GSM w sypialni i od zasilania materaca.
- Jedna osoba na materacu.

---

## 12. Odpowiedzi na pytania z IOTcontracts.md §14 (do aplikacji)

| # | Pytanie | Odpowiedź |
|---|---|---|
| 9 | BLE czy Wi-Fi SoftAP? | **BLE** (D17). Aplikacja i tak jest w dev buildzie Expo. |
| 10 | Czy aplikacja pokazuje `safety_status`? | **Nie wprost.** Aplikacja pokazuje tętno względem „Twojego zwykłego zakresu” (`heartRateStatus`, bursztyn, nigdy czerwony) i neutralne zdania: „Wyżej niż zwykle. Może się uspokoić, gdy odpoczniesz.” Brak sygnału to „Brak odczytu (np. przy ruchu)”, nigdy „brak tętna”. |
| 11 | Czy proponować start sesji, gdy materac wykryje obecność? | **Nie, backend startuje noc sam** (D2). Bez przycisku i bez pytania. |
| 12 | Maks. czas budzenia, metody, wyłączanie | Metoda: wibracja, buzzer jako zapas (`backupChime`). Wyłączenie z aplikacji (`CANCEL_SMART_ALARM`). Maksymalny czas budzenia: TODO Patryk + Kacper. |
