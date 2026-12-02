# Sleep Nest: kontrakt frontend ↔ backend

**Wersja:** 1.0 (decyzje frontendu zamknięte, zostały TODO dla hardware i backendu)
**Właściciel:** zespół `mobile` (Kacper, Daniel), do uzgodnienia z `backend` (Mikołaj, Wiktor) i `materac` (Patryk)
**Status:** do przeglądu przez `backend` i `materac`. Wszystko oznaczone `TODO` czeka na fakty od reszty zespołu (§8).

Ten dokument opisuje, **jakie dane aplikacja mobilna potrzebuje od backendu**, w jakim kształcie i przez jakie endpointy, oraz krótki kontrakt BLE do pierwszej konfiguracji materaca (§2.2). Kanał materac → backend jest poza tym dokumentem.

---

## 0. Podjęte decyzje

| # | Decyzja | Skutek dla kontraktu |
|---|---|---|
| D1 | Dane (noce, live, ustawienia) idą **tylko przez backend**. Wyjątek: wykrycie materaca przy parowaniu (D20) | `POST /devices/pair` |
| D2 | Noc zaczyna się **automatycznie** (materac wykrywa osobę) **albo ręcznie** przyciskiem; ręczne poprawki są możliwe | Pole `startedBy`, `GET /sessions/current` odpytywane przez aplikację |
| D3 | W prototypie **jedna osoba** na materacu | Brak pola `side`; zostaje ostrzeżenie `two_sleepers_suspected` |
| D4 | **Pełne konta**: e-mail i hasło, JWT (access i refresh) | §4.1 bez zmian; bez resetu hasła i logowania przez Google w v1 |
| D5 | **Tętno i oddech na żywo** w trakcie nocy | Nowy endpoint live, §4.5 |
| D6 | Fazy snu, wynik i regenerację liczy **backend** | Aplikacja tylko wyświetla |
| D7 | Backend na **FastAPI** (Python) | OpenAPI generuje się samo (`/openapi.json`), §1.1 |
| D8 | v1 obejmuje noce z materaca, **wpisy ręczne** i **tagi**. Smart alarm, AI i push idą do v2 | §4.8 |
| D9 | Dane na żywo przez **WebSocket** | §4.5 |
| D10 | Na ekranie nocy tętno i oddech są **domyślnie schowane**, z przyciskiem „Pokaż tętno i oddech”; przyciemnione, bez animacji | Zgodne z DESIGN.md §9.2 |
| D11 | Historia live: ostatnie **5 min**, punkt co ~10 s. Pełna lista przychodzi raz w `snapshot`, potem pojedyncze `reading` (D17) | `LiveVitals.recent` |
| D12 | Start, gdy materac już nagrywa → `200` z trwającą sesją (bez błędu) | §4.4 |
| D13 | Godziny nocy można **zawęzić po fakcie**, a backend przelicza wynik | `PATCH /sessions/{id}` |
| D14 | Krótkie fałszywe sesje automatyczne **odrzuca backend** (próg: TODO backend) | Aplikacja ich nigdy nie widzi |
| D15 | Błędy w jednym kształcie `{ code, message, fields }` | §6 |
| D16 | Token w WebSocket przez nagłówek `Authorization: Bearer …`; wygaśnięcie tokena → zamknięcie z kodem `4401` | §4.5 |
| D17 | WebSocket ma trzy typy wiadomości: `snapshot`, `reading`, `session_ended`; bez `GET /live` | §4.5 |
| D18 | Gdy aplikacja idzie w tło, zamyka WebSocket i po powrocie łączy się ponownie; po zerwaniu ponawia co 1, 2, 5, 10 s, potem co 10 s | §4.5 |
| D19 | WebSocket służy **tylko** do danych na żywo; auto-start nocy i koniec przeliczania sprawdzamy odpytywaniem | §4.4 |
| D20 | Materac jest wyszukiwany w pobliżu przez **Bluetooth**; „Wi-Fi” oznacza, że materac potem sam łączy się przez Wi-Fi z backendem. **Bez mDNS** | §2.1 |
| D21 | Parowanie: aplikacja znajduje materac przez **BLE**, użytkownik wybiera sieć i podaje **hasło Wi-Fi**, aplikacja wysyła je przez BLE, materac łączy się z Wi-Fi i z backendem | §2.1 |
| D22 | Backend na serwerze z **HTTPS/WSS** (np. VPS + Let's Encrypt); w trakcie developmentu laptop w sieci lokalnej | §1.2 |
| D23 | Po wysłaniu hasła: aplikacja czeka ≤30 s na BLE `connected`, potem `POST /devices/pair`; przy `device_not_registered` ponawia co 2 s, maks. ~30 s | §2.1 |
| D24 | Listę sieci **skanuje materac** i wysyła przez BLE; do tego pole „Wpisz ręcznie” dla ukrytej sieci | §2.2 |
| D25 | Materac raportuje przez BLE status Wi-Fi: `idle`, `connecting`, `connected`, `failed` (+ powód) | §2.2 |
| D26 | „Zmień sieć Wi-Fi” w ustawieniach materaca = ten sam przepływ BLE, ale **bez** ponownego parowania | §2.1 |
| D27 | Hasło Wi-Fi idzie przez BLE bez dodatkowego szyfrowania. Akceptujemy to w prototypie jako **znane ograniczenie** | §9 |

---

## 1. Zasady ogólne

| Temat | Propozycja | Dlaczego |
|---|---|---|
| Transport | REST + JSON przez HTTPS | Najprostsze dla RN (fetch), łatwe do zamockowania |
| Prefiks | `/api/v1/…` | Wersjonowanie bez łamania starych buildów aplikacji |
| Nazwy pól | `camelCase` | Naturalne w TypeScript, bez mapowania |
| Czas (moment) | ISO 8601 **z offsetem**, np. `2026-11-28T22:47:00+01:00` | Noc przechodzi przez północ i zmianę czasu; offset rozwiązuje oba |
| Data (dzień) | `YYYY-MM-DD`, „noc” przypisana do **dnia pobudki** | Ekran Today pokazuje „noc z 28 na 29.11” jako 29.11 |
| Czas trwania | liczba całkowita minut, sufiks `Min` (`timeAsleepMin`) | Jednostka widoczna w nazwie, bez zgadywania |
| Inne jednostki | zawsze w nazwie pola: `heartRateBpm`, `breathingRateRpm`, `coveragePct` | j.w. |
| Brak pomiaru | `null`, nigdy `0` ani pominięcie pola | `0 bpm` to błąd, `null` to „nie zmierzono” (DESIGN.md: bez fałszywych danych) |
| ID | UUID jako string | Bez wycieku liczby użytkowników, łatwe generowanie |
| Enumy | małe litery, angielskie: `awake`, `rem`, `light`, `deep` | Aplikacja tłumaczy je na PL/EN sama |
| Teksty dla użytkownika | backend **nie wysyła** gotowych zdań, tylko kody | Aplikacja jest PL + EN; tłumaczenia żyją w aplikacji |
| Błędy | `{ code, message, fields }` (D15) | Jeden format dla wszystkich błędów, patrz §6 |
| Paginacja | kursor: `?limit=20&cursor=…` → `{ items, nextCursor }` | Stabilna przy dopisywaniu nowych nocy |
| Autoryzacja | `Authorization: Bearer <accessToken>` (D4) | Standard JWT, FastAPI ma to w `fastapi.security` |

### 1.1 Źródło prawdy i FastAPI

- **Teraz:** ten plik. Każda zmiana kształtu danych to PR do niego.
- **Gdy powstanie szkielet backendu:** źródłem prawdy staje się `/openapi.json` generowany przez FastAPI. Aplikacja generuje z niego typy (`npx openapi-typescript <url>/openapi.json -o src/api/schema.ts`), a ten plik zostaje jako opis decyzji i przykładów.
- **Uwaga dla backendu:** Pydantic domyślnie używa `snake_case`. Żeby JSON był w `camelCase`, modele odpowiedzi dziedziczą po bazie z `alias_generator=to_camel` i `populate_by_name=True` (`pydantic.alias_generators.to_camel`), a endpointy zwracają dane z `by_alias=True` (FastAPI robi to domyślnie dla `response_model`).

### 1.2 Środowiska (D22)

| Środowisko | `API_URL` | WebSocket | Uwagi |
|---|---|---|---|
| dev | `http://<IP laptopa>:8000/api/v1` | `ws://…` | telefon i laptop w tej samej sieci Wi-Fi |
| prezentacja | `https://<TODO domena>/api/v1` | `wss://…` | prawidłowy certyfikat, bo iOS blokuje `http`/`ws` w buildzie produkcyjnym |

Adres jest jedną zmienną w konfiguracji aplikacji (`EXPO_PUBLIC_API_URL`), ekrany go nie znają. Serwer i domena: TODO backend (Mikołaj, Wiktor).

---

## 2. Przepływ danych

```
┌──────────┐  surowe dane z czujników   ┌──────────┐  REST + WS live  ┌──────────────┐
│  Materac │ ─────────────────────────▶ │ Backend  │ ◀──────────────▶ │  Aplikacja   │
│ (Patryk) │   protokół: TODO           │ przetwa- │   ten dokument   │  (RN + Expo) │
└──────────┘   (MQTT? HTTP? TODO)       │ rza dane │                  └──────────────┘
     ▲                                  └──────────┘                         │
     └──────────── BLE, tylko przy pierwszej konfiguracji (§2.1) ────────────┘
```

- Aplikacja **nigdy nie dostaje surowych odczytów** czujników. Dostaje dane już przeliczone: fazy snu, wynik, średnie.
- Backend liczy: wykrycie położenia się do łóżka, zaśnięcia i pobudki, fazy snu, wynik snu (`score`), stan regeneracji (`recovery`), trendy (D6).
- Wyjątek: **tętno i oddech na żywo** (D5). Backend przekazuje ostatnie przeliczone wartości z opóźnieniem kilku sekund, patrz §4.5.
- Wszystkie dane idą przez backend (D1). Jedyny bezpośredni kontakt aplikacja ↔ materac to **parowanie przez BLE** (D21, §2.1).

### 2.1 Parowanie i konfiguracja Wi-Fi (D21)

```
Aplikacja                         Materac (BLE)                     Backend
   │  1. skan BLE: „Sleep Nest w pobliżu”  │                              │
   │─────────────────────────────────────▶│                              │
   │  2. odczyt: serial, pairingToken      │                              │
   │◀─────────────────────────────────────│                              │
   │  3. użytkownik wybiera sieć, wpisuje hasło                           │
   │  4. zapis przez BLE: { ssid, password }│                             │
   │─────────────────────────────────────▶│  5. łączy się z Wi-Fi         │
   │  6. status Wi-Fi (notify): connecting → connected / failed           │
   │◀─────────────────────────────────────│  7. rejestruje się w backendzie│
   │                                       │─────────────────────────────▶│
   │  8. POST /devices/pair { serial, pairingToken }                      │
   │─────────────────────────────────────────────────────────────────────▶│
   │  9. Device (connection: "online")                                     │
   │◀─────────────────────────────────────────────────────────────────────│
```

- Po parowaniu przepływ danych to zawsze **materac → backend → aplikacja**. BLE nie jest używane w trakcie nocy.
- Hasło Wi-Fi idzie **tylko** przez BLE do materaca, nigdy do backendu.
- `pairingToken` jest jednorazowy. Backend sprawdza nim, że użytkownik był fizycznie przy materacu.
- **Czekanie (D23):** po kroku 4 aplikacja czeka maksymalnie 30 s na status `connected`. Potem woła `POST /devices/pair`. Przy `device_not_registered` ponawia co 2 s przez maksymalnie ~30 s. Po przekroczeniu czasu pokazuje „Materac połączył się z Wi-Fi, ale nie z serwerem” i przycisk „Spróbuj ponownie”.
- **Zmiana sieci (D26):** „Zmień sieć Wi-Fi” w ustawieniach materaca powtarza kroki 1–6, bez kroku 8 (materac dalej należy do konta). Materac musi nadawać BLE, gdy nie ma Wi-Fi, albo po wciśnięciu przycisku (TODO Patryk).
- Biblioteka w aplikacji: `react-native-ble-plx`, wymaga dev builda Expo (nie działa w Expo Go).

### 2.2 Kontrakt BLE aplikacja ↔ materac (propozycja, TODO Patryk)

Jedna usługa „Sleep Nest Setup” (UUID: TODO Patryk). Materac nadaje się jako `SleepNest-XXXX` (4 ostatnie znaki numeru seryjnego), a aplikacja filtruje skan po UUID usługi. Wartości to JSON w UTF-8.

| Charakterystyka | Tryb | Treść |
|---|---|---|
| `deviceInfo` | read | `{ "serial": "SN-0001", "firmwareVersion": "0.1.0", "pairingToken": "…" }` |
| `wifiNetworks` | read | `[{ "ssid": "Dom", "rssi": -52, "secure": true }]`, maks. 10 najsilniejszych sieci (D24) |
| `wifiCredentials` | write | `{ "ssid": "Dom", "password": "…" }` |
| `wifiStatus` | notify | `{ "state": "failed", "reason": "wrong_password" }` (D25) |

```ts
type WifiStatus =
  | { state: 'idle' | 'connecting' | 'connected'; reason: null }
  | { state: 'failed'; reason: 'wrong_password' | 'network_not_found' | 'no_internet' };
```

- **Rozmiar paczki:** domyślne MTU w BLE to ~20 bajtów. Aplikacja prosi o MTU 512 (Android, `requestMTU`); iOS negocjuje sam (~185). Przy większej liście sieci TODO Patryk: dzielenie na części albo krótsze klucze.
- TODO Patryk: czy mikrokontroler ma BLE i Wi-Fi (od tego zależy cały §2), czy obsługuje tylko 2,4 GHz (wtedy aplikacja pokazuje podpowiedź), UUID usługi i charakterystyk.

---

## 3. Model danych (typy TypeScript)

To są typy, które aplikacja chce dostać. Backend może je trzymać inaczej w bazie, ważny jest tylko kształt odpowiedzi.

```ts
type ISODateTime = string; // "2026-11-28T22:47:00+01:00"
type ISODate = string;     // "2026-11-29"
type UUID = string;

type SleepStage = 'awake' | 'rem' | 'light' | 'deep';
type Recovery = 'low' | 'fair' | 'good' | 'great';          // TODO: progi definiuje backend
type SessionStatus = 'recording' | 'processing' | 'completed' | 'failed';
type SessionSource = 'mattress' | 'manual';
type ContextTag =
  | 'caffeine' | 'screen_time' | 'stress' | 'workout' | 'alcohol'
  | 'late_meal' | 'travel' | 'illness' | 'nap' | 'other';    // z DESIGN.md §8.5

interface User {
  id: UUID;
  email: string;
  displayName: string | null;
  locale: 'pl' | 'en';
  timezone: string;          // IANA, np. "Europe/Warsaw"
  sleepGoalMin: number;      // np. 480
  createdAt: ISODateTime;
}

interface Device {
  id: UUID;
  name: string;              // "Materac w sypialni"
  serial: string;
  firmwareVersion: string | null;
  connection: 'online' | 'offline';
  lastSeenAt: ISODateTime | null;
  sensors: SensorStatus[];   // TODO: lista czujników zależy od hardware (Patryk)
}

interface SensorStatus {
  kind: string;              // TODO: np. "pressure", "temperature"… (nie wymyślamy, czekamy na Patryka)
  ok: boolean;
  issue: 'disconnected' | 'calibration_needed' | null;
}

/** Podsumowanie jednej nocy: zasila ekran Today i listę w Log. */
interface SleepSessionSummary {
  id: UUID;
  nightOf: ISODate;          // dzień pobudki
  source: SessionSource;
  status: SessionStatus;
  deviceId: UUID | null;     // null dla wpisu ręcznego
  startedBy: 'auto' | 'user'; // D2: wykrył materac czy przycisk w aplikacji
  startedAt: ISODateTime;    // położenie się do łóżka
  endedAt: ISODateTime | null; // null gdy status = recording
  timeInBedMin: number | null;
  timeAsleepMin: number | null;
  sleepLatencyMin: number | null;  // ile trwało zasypianie
  awakenings: number | null;
  score: number | null;      // 0–100, null gdy za mało danych / wpis ręczny
  recovery: Recovery | null;
  goalMin: number;           // cel snu obowiązujący tej nocy (snapshot)
  stages: StageTotals | null;
  vitals: Vitals | null;     // TODO: zależy od czujników
  tags: ContextTag[];
  note: string | null;
  dataQuality: DataQuality;
}

interface StageTotals {
  awakeMin: number;
  remMin: number;
  lightMin: number;
  deepMin: number;
}

interface Vitals {             // TODO: każde pole tylko jeśli materac to mierzy
  avgHeartRateBpm: number | null;
  avgBreathingRateRpm: number | null;
  movementIndex: number | null;     // 0–1, TODO: definicja po stronie backendu
}

interface DataQuality {
  coveragePct: number;       // % nocy z poprawnym sygnałem
  warnings: Array<'sensor_gap' | 'short_session' | 'two_sleepers_suspected'>;
}

/** Hipnogram jako odcinki, nie co-30-sekundowe próbki. */
interface Hypnogram {
  sessionId: UUID;
  segments: Array<{ stage: SleepStage; startAt: ISODateTime; endAt: ISODateTime }>;
}

/** Wykres z jednej metryki w czasie (np. tętno w nocy). */
interface TimeSeries {
  sessionId: UUID;
  metric: 'heart_rate' | 'breathing_rate' | 'movement'; // TODO: zależy od czujników
  unit: 'bpm' | 'rpm' | 'index';
  startAt: ISODateTime;
  stepSec: number;           // np. 300 = punkt co 5 min
  values: Array<number | null>; // null = luka w sygnale
}

/** Odczyt na żywo w trakcie nocy (D5). */
interface LiveVitals {
  sessionId: UUID;
  measuredAt: ISODateTime;   // kiedy materac zmierzył, nie kiedy backend odpowiedział
  inBed: boolean;
  heartRateBpm: number | null;     // null = brak sygnału (np. ruch)
  breathingRateRpm: number | null;
  signal: 'good' | 'weak' | 'none';
  // D11: ostatnie 5 min, punkt co ~10 s (ok. 30 punktów); pełna lista tylko w `snapshot`
  recent: Array<{ at: ISODateTime; heartRateBpm: number | null; breathingRateRpm: number | null }>;
}

interface Trends {
  range: 'week' | 'month';
  from: ISODate;
  to: ISODate;
  nightsCounted: number;     // ile nocy faktycznie w danych (DESIGN.md: pokazuj próbkę)
  avgTimeAsleepMin: number | null;
  avgScore: number | null;
  bedtimeConsistencyMin: number | null; // odchylenie std. pory zaśnięcia
  sleepDebtMin: number | null;          // TODO: definicja produktowa
  nights: Array<{ nightOf: ISODate; timeAsleepMin: number | null; score: number | null }>;
}
```

---

## 4. Endpointy

Pogrupowane według ekranów z DESIGN.md §9.

### 4.1 Konto (`Auth`)
| Metoda | Ścieżka | Body → Odpowiedź |
|---|---|---|
| POST | `/auth/register` | `{ email, password, displayName? }` → `{ user, accessToken, refreshToken }` |
| POST | `/auth/login` | `{ email, password }` → `{ user, accessToken, refreshToken }` |
| POST | `/auth/refresh` | `{ refreshToken }` → `{ accessToken, refreshToken }` |
| POST | `/auth/logout` | `{ refreshToken }` → `204` |

### 4.2 Profil i ustawienia (ekran Profile)
| Metoda | Ścieżka | Body → Odpowiedź |
|---|---|---|
| GET | `/me` | → `User` |
| PATCH | `/me` | `Partial<Pick<User, 'displayName' \| 'locale' \| 'timezone' \| 'sleepGoalMin'>>` → `User` |
| DELETE | `/me` | → `204` (usunięcie konta i danych, RODO) |

### 4.3 Materac (parowanie, status)
| Metoda | Ścieżka | Body → Odpowiedź |
|---|---|---|
| POST | `/devices/pair` | `{ serial, pairingToken }` (odczytane przez BLE, §2.1) → `Device`. Błędy: `pairing_token_invalid`, `device_already_paired`, `device_not_registered` (materac jeszcze nie połączył się z backendem) |
| GET | `/devices` | → `Device[]` |
| GET | `/devices/{id}` | → `Device` (aplikacja odpytuje co ~30 s na ekranie nocy) |
| PATCH | `/devices/{id}` | `{ name }` → `Device` |
| DELETE | `/devices/{id}` | → `204` (odparowanie) |

### 4.4 Sesja snu (ekran Sleep Session / Night Mode)
| Metoda | Ścieżka | Body → Odpowiedź |
|---|---|---|
| POST | `/sessions` | `{ deviceId }` → `201` nowa sesja (`startedBy: "user"`) albo `200` sesja już trwająca (D12) |
| POST | `/sessions/{id}/stop` | → `SleepSessionSummary` ze `status: "processing"` |
| GET | `/sessions/current` | → `SleepSessionSummary` albo `204` gdy nic nie nagrywa |

- Sesję może też otworzyć sam materac (`startedBy: "auto"`, D2). Aplikacja dowiaduje się o tym z `GET /sessions/current` (odpytywane przy otwarciu aplikacji i na ekranie nocy).
- Gdy materac już nagrywa, a użytkownik wciska Start, backend zwraca trwającą sesję (`200`), a nie błąd (D12).
- Sesje automatyczne krótsze niż próg (TODO backend) nie trafiają do aplikacji (D14).
- Po `stop` backend przelicza noc. Aplikacja odpytuje `GET /sessions/{id}` co kilka sekund, aż `status` = `completed` (albo `failed`).

### 4.5 Na żywo: tętno i oddech (D5)
| Metoda | Ścieżka | Odpowiedź |
|---|---|---|
| WS | `/sessions/{id}/live/ws` | strumień wiadomości, patrz niżej (D9) |

- Działa tylko dla `status: "recording"`, w innym wypadku serwer zamyka połączenie z kodem `4409`.
- **Logowanie (D16):** `new WebSocket(url, null, { headers: { Authorization: 'Bearer …' } })`. Gdy token wygaśnie, serwer zamyka z kodem `4401`, a aplikacja robi `POST /auth/refresh` i łączy się ponownie.
- **Wiadomości serwer → aplikacja (D17)**, wszystkie z polem `type`:

```ts
type LiveMessage =
  | ({ type: 'snapshot' } & LiveVitals)                 // raz, zaraz po połączeniu
  | { type: 'reading'; at: ISODateTime; inBed: boolean;
      heartRateBpm: number | null; breathingRateRpm: number | null;
      signal: 'good' | 'weak' | 'none' }                 // każdy nowy odczyt
  | { type: 'session_ended'; sessionId: UUID };          // noc się skończyła
```

  Aplikacja dopisuje każde `reading` do `recent` i wyrzuca punkty starsze niż 5 minut. Po `session_ended` zamyka połączenie i odpytuje `GET /sessions/{id}` o status przeliczania.
- **Aplikacja → serwer:** nic nie wysyła (połączenie tylko do odbioru).
- **Zerwanie i tło (D18):** gdy aplikacja idzie w tło, zamyka WebSocket, a po powrocie łączy się ponownie i dostaje świeży `snapshot`. Po zerwaniu ponawia z przerwami 1, 2, 5, 10 s, potem co 10 s. W tym czasie ekran pokazuje „Łączenie…” i ostatnią wartość z godziną. Zerwany WebSocket gubi tylko podgląd: nagrywanie idzie z materaca do backendu niezależnie od aplikacji.

| Kod zamknięcia | Znaczenie | Co robi aplikacja |
|---|---|---|
| `1000` | normalne zamknięcie (np. po `session_ended`) | nic |
| `4401` | token wygasł / nieprawidłowy | refresh + ponowne połączenie; gdy refresh nie działa, wyloguj |
| `4404` | sesja nie istnieje albo nie należy do użytkownika | wróć do ekranu głównego |
| `4409` | sesja nie nagrywa | `GET /sessions/{id}` |

- TODO (Patryk): czy materac w ogóle mierzy tętno i oddech i jak często wysyła dane do backendu. Od tego zależy, czy „na żywo” to 2 s, czy 30 s.
- UI (D10): na ekranie nocy domyślnie schowane, przycisk „Pokaż tętno i oddech”, przyciemnione, bez animacji pulsu. Aplikacja otwiera WebSocket dopiero po kliknięciu przycisku.

### 4.6 Noce (ekrany Today i Log)
| Metoda | Ścieżka | Body → Odpowiedź |
|---|---|---|
| GET | `/sessions/latest` | → `SleepSessionSummary` (ekran Today) albo `204` przy pierwszej nocy |
| GET | `/sessions?from=2026-11-01&to=2026-11-29&limit=20&cursor=…` | → `{ items: SleepSessionSummary[], nextCursor: string \| null }` |
| GET | `/sessions/{id}` | → `SleepSessionSummary` |
| GET | `/sessions/{id}/hypnogram` | → `Hypnogram` |
| GET | `/sessions/{id}/timeseries?metric=heart_rate&stepSec=300` | → `TimeSeries` |
| POST | `/sessions/manual` | `{ startedAt, endedAt, sleepLatencyMin?, tags?, note? }` → `SleepSessionSummary` (`source: "manual"`) |
| PATCH | `/sessions/{id}` | `{ tags?, note?, startedAt?, endedAt? }` → `SleepSessionSummary` |
| DELETE | `/sessions/{id}` | → `204` |

Zmiana `startedAt`/`endedAt` (D13) może tylko **zawęzić** noc, nie można dodać nienagranego czasu (inaczej `422 validation_failed` z `fields`). Po zmianie godzin `status` wraca na `processing`, backend przelicza noc, a aplikacja odpytuje jak po `stop`.

### 4.7 Trendy (ekran Trends)
| Metoda | Ścieżka | Odpowiedź |
|---|---|---|
| GET | `/trends?range=week&to=2026-11-29` | → `Trends` |

### 4.8 Poza zakresem v1 (D8)
- Smart alarm (`PUT /me/alarm`)
- AI insights (`GET /sessions/{id}/insights`)
- Powiadomienia push

---

## 5. Przykładowe odpowiedzi

> Liczby poniżej są **przykładowe**, do mocków i testów UI. Nie są wynikiem prawdziwego materaca.

### `GET /api/v1/sessions/latest` (ekran Today)
```json
{
  "id": "6f1c2a9e-3b7d-4c51-9a0e-2f8d4b1c7e55",
  "nightOf": "2026-11-29",
  "source": "mattress",
  "status": "completed",
  "deviceId": "b3a1d0f2-8e44-4c3a-a1f9-0c6e2d7b9a10",
  "startedBy": "auto",
  "startedAt": "2026-11-28T22:47:00+01:00",
  "endedAt": "2026-11-29T06:58:00+01:00",
  "timeInBedMin": 491,
  "timeAsleepMin": 452,
  "sleepLatencyMin": 14,
  "awakenings": 3,
  "score": 78,
  "recovery": "good",
  "goalMin": 480,
  "stages": { "awakeMin": 39, "remMin": 98, "lightMin": 241, "deepMin": 113 },
  "vitals": { "avgHeartRateBpm": 56, "avgBreathingRateRpm": 14.2, "movementIndex": 0.18 },
  "tags": ["caffeine"],
  "note": null,
  "dataQuality": { "coveragePct": 97, "warnings": [] }
}
```

### `GET /api/v1/sessions/{id}/hypnogram`
```json
{
  "sessionId": "6f1c2a9e-3b7d-4c51-9a0e-2f8d4b1c7e55",
  "segments": [
    { "stage": "awake", "startAt": "2026-11-28T22:47:00+01:00", "endAt": "2026-11-28T23:01:00+01:00" },
    { "stage": "light", "startAt": "2026-11-28T23:01:00+01:00", "endAt": "2026-11-28T23:24:00+01:00" },
    { "stage": "deep",  "startAt": "2026-11-28T23:24:00+01:00", "endAt": "2026-11-29T00:10:00+01:00" },
    { "stage": "light", "startAt": "2026-11-29T00:10:00+01:00", "endAt": "2026-11-29T00:52:00+01:00" },
    { "stage": "rem",   "startAt": "2026-11-29T00:52:00+01:00", "endAt": "2026-11-29T01:14:00+01:00" },
    { "stage": "awake", "startAt": "2026-11-29T06:41:00+01:00", "endAt": "2026-11-29T06:58:00+01:00" }
  ]
}
```
(skrócone, prawdziwa odpowiedź pokrywa całą noc bez dziur)

### `GET /api/v1/sessions/{id}/timeseries?metric=heart_rate&stepSec=300`
```json
{
  "sessionId": "6f1c2a9e-3b7d-4c51-9a0e-2f8d4b1c7e55",
  "metric": "heart_rate",
  "unit": "bpm",
  "startAt": "2026-11-28T22:47:00+01:00",
  "stepSec": 300,
  "values": [68, 64, 61, 58, 57, null, null, 55, 54, 54, 56]
}
```

### WebSocket: pierwsza wiadomość `snapshot`, potem `reading`
Kolejna wiadomość po `snapshot`:
```json
{ "type": "reading", "at": "2026-11-29T01:12:15+01:00", "inBed": true, "heartRateBpm": 56, "breathingRateRpm": 13.8, "signal": "good" }
```
`snapshot` to `LiveVitals` z dodanym `"type": "snapshot"`:
```json
{
  "sessionId": "6f1c2a9e-3b7d-4c51-9a0e-2f8d4b1c7e55",
  "measuredAt": "2026-11-29T01:12:05+01:00",
  "inBed": true,
  "heartRateBpm": 57,
  "breathingRateRpm": 13.8,
  "signal": "good",
  "recent": [
    { "at": "2026-11-29T01:11:45+01:00", "heartRateBpm": 58, "breathingRateRpm": 14.0 },
    { "at": "2026-11-29T01:11:55+01:00", "heartRateBpm": 57, "breathingRateRpm": 13.9 },
    { "at": "2026-11-29T01:12:05+01:00", "heartRateBpm": 57, "breathingRateRpm": 13.8 }
  ]
}
```

### `GET /api/v1/trends?range=week&to=2026-11-29`
```json
{
  "range": "week",
  "from": "2026-11-23",
  "to": "2026-11-29",
  "nightsCounted": 6,
  "avgTimeAsleepMin": 431,
  "avgScore": 74,
  "bedtimeConsistencyMin": 28,
  "sleepDebtMin": null,
  "nights": [
    { "nightOf": "2026-11-23", "timeAsleepMin": 402, "score": 69 },
    { "nightOf": "2026-11-24", "timeAsleepMin": 445, "score": 76 },
    { "nightOf": "2026-11-25", "timeAsleepMin": null, "score": null },
    { "nightOf": "2026-11-26", "timeAsleepMin": 418, "score": 71 },
    { "nightOf": "2026-11-27", "timeAsleepMin": 469, "score": 80 },
    { "nightOf": "2026-11-28", "timeAsleepMin": 400, "score": 70 },
    { "nightOf": "2026-11-29", "timeAsleepMin": 452, "score": 78 }
  ]
}
```

### `GET /api/v1/devices/{id}`
```json
{
  "id": "b3a1d0f2-8e44-4c3a-a1f9-0c6e2d7b9a10",
  "name": "Materac w sypialni",
  "serial": "SN-0001",
  "firmwareVersion": "0.1.0",
  "connection": "online",
  "lastSeenAt": "2026-11-29T15:42:10+01:00",
  "sensors": [
    { "kind": "TODO", "ok": true, "issue": null }
  ]
}
```

---

## 6. Błędy

Każdy błąd ma ten sam kształt (D15):

```json
{
  "code": "device_offline",
  "message": "Device b3a1… has not been seen for 10 minutes.",
  "fields": null
}
```

- `code` jest stabilny i to po nim aplikacja wybiera polski/angielski komunikat. `message` jest tylko do debugowania (po angielsku, nie pokazujemy go użytkownikowi).
- `fields` przy `422`: `{ "endedAt": "must_be_after_startedAt" }`.
- **FastAPI:** dwa exception handlery, jeden na własny `ApiError(code, status, message, fields)`, drugi na `RequestValidationError`, który zamienia listę `loc/msg` na `fields`.

| HTTP | `code` | Kiedy | Co robi aplikacja |
|---|---|---|---|
| 400 | `bad_request` | zły format | log + ogólny komunikat |
| 401 | `token_expired` | access token wygasł | `POST /auth/refresh`, ponów żądanie |
| 401 | `unauthorized` | refresh też nie działa | wyloguj |
| 404 | `not_found` | brak zasobu | ekran „nie znaleziono” |
| 409 | `device_offline` | start przy materacu offline | komunikat + retry |
| 422 | `validation_failed` | złe pola formularza | błędy pod polami (`fields`) |
| 503 | `processing_unavailable` | przeliczanie nocy padło | „spróbuj później”, dane surowe zachowane |

---

## 7. Jak pracujemy, zanim backend będzie gotowy

1. Przykłady z §5 lądują w aplikacji jako pliki mocków (np. `src/api/mocks/*.json`). Mock WebSocketu to `setInterval`, który co 10 s emituje `reading` z lekko losowym tętnem.
2. Warstwa API w aplikacji ma jeden przełącznik `USE_MOCKS`, ekrany nie wiedzą, skąd są dane.
3. Każda zmiana kształtu odpowiedzi = PR do tego pliku, zatwierdzony przez kogoś z `mobile` i z `backend`.

---

## 8. TODO dla reszty zespołu

Decyzje frontendu są zamknięte (§0). Zostały fakty i definicje, bez których części kontraktu nie da się dokończyć. Po odpowiedzi wpisujemy ją w odpowiednią sekcję i usuwamy z listy.

**Patryk (materac), w kolejności ważności:**
1. Czy mikrokontroler ma **BLE i Wi-Fi**? Bez tego §2 nie działa.
2. Czy materac mierzy **tętno i oddech**? Bez tego §4.5 i `Vitals` nie działają.
3. Jak często materac wysyła dane do backendu (sekundy?) i jakim protokołem (MQTT? HTTP?).
4. Lista czujników (`SensorStatus.kind`).
5. UUID usługi i charakterystyk BLE, obsługa tylko 2,4 GHz, dzielenie listy sieci przy małym MTU (§2.2).
6. Kiedy materac nadaje BLE po pierwszej konfiguracji (brak Wi-Fi? przycisk?) (D26).
7. Kto generuje `serial` i `pairingToken` i jak materac rejestruje się w backendzie (krok 7 w §2.1).

**Mikołaj, Wiktor (backend):**
1. Definicja `score`, progów `recovery`, `sleepDebtMin`, `movementIndex`.
2. Próg odrzucania krótkich sesji automatycznych (D14).
3. Serwer i domena na prezentację (§1.2).
4. Czas życia access i refresh tokena.

---

## 9. Znane ograniczenia prototypu

Opisujemy je w dokumentacji projektu (`www/docs/`), żeby nikt nie wziął ich za przeoczenie:

- Hasło Wi-Fi idzie przez BLE bez dodatkowego szyfrowania aplikacyjnego (D27). Ryzyko: podsłuch w pobliżu w trakcie konfiguracji. Łagodzimy to tym, że materac nadaje BLE tylko w trybie konfiguracji, a hasło nie trafia do backendu.
- Jedna osoba na materacu (D3).
- Brak resetu hasła i logowania przez Google/Apple (D4).
- Dane na żywo działają tylko przy otwartej aplikacji (D18).
- Wynik snu i fazy to szacunek z czujników materaca, nie diagnoza medyczna (DESIGN.md §11).
