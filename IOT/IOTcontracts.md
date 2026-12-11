# Specyfikacja kontraktu danych: materac (ESP32-S3) ↔ Backend

**Wersja schematu:** `2.0` (szkic do uzgodnienia z backendem i aplikacją)

Dokument definiuje kontrakt danych między inteligentnym materacem Sleep Nest (ESP32-S3 + radar 60 GHz MR60BHA2 + 4× FSR-406 + BME280 + buzzer + silnik wibracyjny) a backendem. Obejmuje:

* telemetrię materac → backend (wysyłaną paczkami),
* komendy backend → materac (sesja snu, wibracja, buzzer, smart alarm) wraz z potwierdzeniami,
* parowanie materaca z kontem użytkownika,
* obsługę błędów, buforowanie i deduplikację.

Wszystkie miejsca oznaczone **TODO** wymagają decyzji zespołu i są zebrane w sekcji 14.

---

## 1. Zasady ogólne

* **Czas:** wszystkie znaczniki czasu to Unix epoch w **sekundach, UTC** (`integer`). Źródło: NTP na ESP32-S3.
* **Jednostki w nazwach pól:** `_bpm`, `_rpm`, `_c`, `_percent`, `_hpa`, `_m`, `_cm_s`, `_s`.
* **`null` zamiast `0`:** jeżeli odczyt jest niedostępny lub niewiarygodny, pole ma wartość `null`, a nie `0` / `0.0`. Dzięki temu chwilowa utrata sygnału nie zaburza wykresów i średnich.
* **Kodowanie:** JSON w UTF-8, bez spacji i wcięć (minifikowany) w wersji produkcyjnej. Przykłady w tym dokumencie są sformatowane dla czytelności.
* **Brak diagnoz medycznych:** materac i backend przekazują wyłącznie **sygnały techniczne** z czujników. Aplikacja nie może przedstawiać ich jako diagnozy ani oceny stanu zdrowia (patrz sekcja 7).

---

## 2. Parowanie materaca z kontem użytkownika

### 2.1. Identyfikator urządzenia

* `device_id` = `MATTRESS_ESP32_` + **pełny** fabryczny adres MAC z eFuse ESP32-S3 (12 znaków hex, wielkie litery), np. `MATTRESS_ESP32_7CDFA1B2C3D4`.
* `device_id` jest drukowany na etykiecie / kodzie QR materaca. **TODO:** czy etykieta z QR powstaje (zespół materaca).
* `device_id` **nie jest** sekretem i **nie służy** do uwierzytelniania. Do tego służy token urządzenia (`device_token`).

### 2.2. Przebieg parowania (proponowany)

1. Użytkownik w aplikacji wybiera „Dodaj materac”. Aplikacja prosi backend o jednorazowy kod parowania: `pairing_code`, ważny krótko (**TODO:** czas ważności, propozycja 10 min).
2. Materac bez zapisanego tokenu uruchamia się w **trybie konfiguracji**. Aplikacja łączy się z nim lokalnie i przekazuje: SSID i hasło WiFi oraz `pairing_code`.
   * **TODO:** kanał lokalny: BLE czy WiFi SoftAP (punkt dostępowy materaca). ESP32-S3 obsługuje oba. Uwaga dla aplikacji: BLE w React Native wymaga natywnego modułu, więc nie zadziała w Expo Go, tylko w development buildzie.
3. Materac łączy się z WiFi, synchronizuje czas (NTP) i wysyła:

   ```http
   POST /api/v1/devices/register        (TODO: ostateczny adres)
   Content-Type: application/json

   {
     "device_id": "MATTRESS_ESP32_7CDFA1B2C3D4",
     "pairing_code": "TODO-format",
     "firmware_version": "0.3.0",
     "schema_version": "2.0"
   }
   ```

4. Backend sprawdza `pairing_code`, wiąże `device_id` z kontem użytkownika, który wygenerował kod, i zwraca `201 Created` z `device_token`.
5. Materac zapisuje `device_token` w pamięci NVS (**TODO:** czy używamy szyfrowanego NVS) i od tej pory dołącza go do każdego żądania.

### 2.3. Zasady

* Token jest **osobny dla każdego urządzenia** i nie znajduje się w kodzie źródłowym firmware ani w repozytorium.
* Backend przy każdym żądaniu sprawdza, czy token należy do podanego `device_id`.
* Odpięcie materaca w aplikacji → backend unieważnia token → kolejne żądania materaca dostają `401` (patrz sekcja 12).
* Przywrócenie ustawień fabrycznych na materacu (**TODO:** jak, np. przytrzymanie przycisku – brak przycisku w obecnej liście sprzętu) kasuje token i dane WiFi z NVS.

---

## 3. Żądanie HTTP telemetrii

* **Metoda:** `POST`
* **Endpoint:** `/api/v1/telemetry` (**TODO:** ostateczny adres i domena)
* **Protokół:** HTTPS (**TODO:** sposób weryfikacji certyfikatu serwera na ESP32)
* **Nagłówki:**
  * `Content-Type: application/json`
  * `Authorization: Bearer <device_token>` (**TODO:** potwierdzić z backendem; alternatywnie `X-API-Key`)
* **Limit ciała żądania:** maks. **48 próbek** i maks. **32 KB** (patrz sekcja 11).

---

## 4. Przykładowy payload (JSON)

Jedno żądanie to **koperta** z danymi urządzenia oraz tablica `samples` (jedna lub wiele próbek). Ten sam format służy do bieżącej wysyłki i do dosyłania danych z bufora.

```json
{
  "schema_version": "2.0",
  "device_id": "MATTRESS_ESP32_7CDFA1B2C3D4",
  "firmware_version": "0.3.0",
  "sent_at": 1796223610,
  "buffer": {
    "pending_samples": 0,
    "dropped_samples_total": 0
  },
  "command_acks": [
    {
      "command_id": "c0a8012e-5f3b-4c7a-9d21-8e6f4b2a1c90",
      "status": "EXECUTED",
      "executed_at": 1796223604,
      "error": null
    }
  ],
  "samples": [
    {
      "timestamp": 1796223605,
      "session_id": "7f3c2a9e-4b1d-4e8a-9c55-2f1e0d6b8a11",
      "vitals": {
        "heart_rate_bpm": 74.5,
        "breath_rate_rpm": 16.0,
        "seconds_since_last_pulse": 0
      },
      "motion": {
        "radar_human_detected": true,
        "radar_target_count": 1,
        "radar_distance_m": 0.62,
        "radar_max_speed_cm_s": 17.3,
        "pressure_change_sum": 85
      },
      "pressure": {
        "is_present": true,
        "total_force": 2450,
        "sensors": {
          "top_left": 820,
          "top_right": 790,
          "bottom_left": 430,
          "bottom_right": 410
        }
      },
      "environment": {
        "temperature_c": 22.4,
        "humidity_percent": 48.2,
        "pressure_hpa": 1013.5
      },
      "system": {
        "safety_status": "OK",
        "errors": [],
        "actuators": {
          "buzzer_active": false,
          "vibration_active": false
        }
      }
    },
    {
      "timestamp": 1796223610,
      "session_id": "7f3c2a9e-4b1d-4e8a-9c55-2f1e0d6b8a11",
      "vitals": {
        "heart_rate_bpm": null,
        "breath_rate_rpm": 15.5,
        "seconds_since_last_pulse": 5
      },
      "motion": {
        "radar_human_detected": true,
        "radar_target_count": 1,
        "radar_distance_m": 0.64,
        "radar_max_speed_cm_s": 51.8,
        "pressure_change_sum": 610
      },
      "pressure": {
        "is_present": true,
        "total_force": 2390,
        "sensors": {
          "top_left": 700,
          "top_right": 880,
          "bottom_left": 390,
          "bottom_right": 420
        }
      },
      "environment": {
        "temperature_c": null,
        "humidity_percent": null,
        "pressure_hpa": null
      },
      "system": {
        "safety_status": "OK",
        "errors": ["BME280_I2C_ERROR"],
        "actuators": {
          "buzzer_active": false,
          "vibration_active": false
        }
      }
    }
  ]
}
```

---

## 5. Specyfikacja pól

### 5.1. Koperta żądania

| Ścieżka pola | Typ | Wymagane | Zakres / Wartości | Opis |
| :--- | :--- | :---: | :--- | :--- |
| `schema_version` | `string` | Tak | np. `"2.0"` | Wersja tego kontraktu. Zmiana części głównej (`2` → `3`) oznacza niekompatybilną zmianę. |
| `device_id` | `string` | Tak | `MATTRESS_ESP32_` + 12 znaków hex | Identyfikator urządzenia (sekcja 2.1). |
| `firmware_version` | `string` | Tak | SemVer, np. `"0.3.0"` | Wersja firmware materaca. Ułatwia diagnozowanie błędów po stronie backendu. |
| `sent_at` | `integer` | Tak | Unix epoch (s) | Moment wysłania żądania. Pozwala backendowi wykryć dryf zegara materaca. |
| `buffer.pending_samples` | `integer` | Tak | `0 – 8640` | Liczba próbek, które po tym żądaniu nadal czekają w buforze. |
| `buffer.dropped_samples_total` | `integer` | Tak | `≥ 0` | Liczba próbek usuniętych z powodu przepełnienia bufora od uruchomienia urządzenia. |
| `command_acks` | `array` | Tak | `0 – 10` elementów | Potwierdzenia wykonania komend (sekcja 10.4). Pusta tablica, gdy brak. |
| `samples` | `array` | Tak | `1 – 48` elementów | Próbki pomiarowe (sekcja 5.2). |

### 5.2. Próbka (`samples[]`)

Każda próbka opisuje stan z chwili `timestamp`. Wartości ruchu (`motion`) są agregowane z okresu od poprzedniej próbki.

| Ścieżka pola | Typ | Wymagane | Zakres / Wartości | Opis |
| :--- | :--- | :---: | :--- | :--- |
| `timestamp` | `integer` | **Tak** | Unix epoch (s) | Czas pomiaru z zegara ESP32 synchronizowanego przez NTP. Razem z `device_id` jest kluczem deduplikacji (maks. 1 próbka na sekundę). |
| `session_id` | `string` (UUID) / `null` | Tak | UUID lub `null` | Identyfikator sesji snu nadany przez backend (sekcja 9). `null` poza sesją. |
| `vitals.heart_rate_bpm` | `float` / `null` | Tak | `40.0 – 200.0` lub `null` | Tętno z radaru MR60BHA2 (`getHeartRate`). `null`, gdy radar zwrócił `0.0`, wartość spoza zakresu albo brak danych. Zakres to filtr wiarygodności w firmware, nie specyfikacja producenta (producent nie podaje zakresu). |
| `vitals.breath_rate_rpm` | `float` / `null` | Tak | `5.0 – 50.0` lub `null` | Liczba oddechów na minutę z radaru (`getBreathRate`). `null` na tych samych zasadach co tętno. |
| `vitals.seconds_since_last_pulse` | `integer` | Tak | `0 – 999` | Sekundy od ostatniego poprawnego odczytu tętna. Wartość `999` oznacza „999 lub więcej”. Podstawa statusu `HEART_RATE_SIGNAL_LOST`. |
| `motion.radar_human_detected` | `boolean` / `null` | Tak | `true` / `false` / `null` | Wykrycie osoby przez radar (`isHumanDetected`). `null` przy błędzie radaru. |
| `motion.radar_target_count` | `integer` / `null` | Tak | `0 – 3` | Liczba celów śledzonych przez radar (`getPeopleCountingTargetInfo`, maks. 3 wg biblioteki). `null` przy błędzie radaru. |
| `motion.radar_distance_m` | `float` / `null` | Tak | `≥ 0.0` | Odległość celu od radaru (`getDistance`). **TODO:** producent nie podaje jednostki – potwierdzić pomiarem, że to metry. |
| `motion.radar_max_speed_cm_s` | `float` / `null` | Tak | `≥ 0.0` | Największa bezwzględna prędkość celu w okresie próbki: `abs(dop_index) × 17.28` (cm/s, wzór z dokumentacji Seeed). Główny wskaźnik ruchu ciała z radaru. **TODO:** zakres praktyczny do zmierzenia. |
| `motion.pressure_change_sum` | `integer` | Tak | `0 – 16380` | Suma bezwzględnych zmian odczytów 4 czujników FSR względem poprzedniego odczytu, liczona w firmware i sumowana w okresie próbki (ograniczona do `16380`). Wskaźnik przewracania się na materacu. **TODO:** dokładny sposób liczenia do walidacji na sprzęcie. |
| `pressure.is_present` | `boolean` | Tak | `true` / `false` | Obecność osoby na materacu (`total_force` ≥ `PRESENCE_THRESHOLD`; **TODO:** wartość progu). |
| `pressure.total_force` | `integer` | Tak | `0 – 16380` | **Pole pomocnicze:** suma czterech pól `pressure.sensors.*` (maks. `4 × 4095`). Backend może je przeliczyć sam; nie niesie dodatkowej informacji. |
| `pressure.sensors.top_left` | `integer` | Tak | `0 – 4095` | Surowy odczyt ADC FSR-406 – strefa lewa górna (GPIO 1). |
| `pressure.sensors.top_right` | `integer` | Tak | `0 – 4095` | Surowy odczyt ADC FSR-406 – strefa prawa górna (GPIO 4). |
| `pressure.sensors.bottom_left` | `integer` | Tak | `0 – 4095` | Surowy odczyt ADC FSR-406 – strefa lewa dolna (GPIO 5). |
| `pressure.sensors.bottom_right` | `integer` | Tak | `0 – 4095` | Surowy odczyt ADC FSR-406 – strefa prawa dolna (GPIO 6). |
| `environment.temperature_c` | `float` / `null` | Tak | `-40.0 – 85.0` | Temperatura z BME280 (°C). Kiedy `null` – sekcja 5.3. |
| `environment.humidity_percent` | `float` / `null` | Tak | `0.0 – 100.0` | Wilgotność względna z BME280 (%). Kiedy `null` – sekcja 5.3. |
| `environment.pressure_hpa` | `float` / `null` | Tak | `300.0 – 1100.0` | Ciśnienie atmosferyczne z BME280 (hPa). Kiedy `null` – sekcja 5.3. |
| `system.safety_status` | `string` (enum) | Tak | Sekcja 7 | Techniczny status bezpieczeństwa wyznaczony lokalnie na ESP32-S3. **Nie jest diagnozą.** |
| `system.errors` | `array<string>` | Tak | Sekcja 8 | Aktywne błędy czujników i podzespołów w chwili próbki. Pusta tablica, gdy brak. Niezależna od `safety_status`. |
| `system.actuators.buzzer_active` | `boolean` | Tak | `true` / `false` | Czy buzzer jest w tej chwili włączony. |
| `system.actuators.vibration_active` | `boolean` | Tak | `true` / `false` | Czy silnik wibracyjny jest w tej chwili włączony. |

### 5.3. Kiedy pola BME280 mają wartość `null`

| Sytuacja | `temperature_c` | `humidity_percent` | `pressure_hpa` | Wpis w `errors` |
| :--- | :---: | :---: | :---: | :--- |
| Brak odpowiedzi czujnika na magistrali I2C | `null` | `null` | `null` | `BME280_I2C_ERROR` |
| Czujnik jeszcze nie zainicjalizowany / brak pierwszego pomiaru po starcie | `null` | `null` | `null` | brak |
| Pojedyncza wartość poza zakresem pracy czujnika (z tabeli 5.2) | `null` tylko dla tej wartości | | | `BME280_READING_INVALID` |
| Wykryto BMP280 zamiast BME280 (ID układu `0x58` zamiast `0x60`; BMP280 nie mierzy wilgotności) | wartość | `null` zawsze | wartość | `BME280_WRONG_CHIP` |

---

## 6. Ruch ciała – co faktycznie zwraca MR60BHA2

Backend potrzebuje danych o ruchu, żeby wyznaczyć fazy snu (hypnogram). Sprawdzono bibliotekę Seeed (`SEEED_MR60BHA2.h`) i wiki producenta.

**MR60BHA2 nie zwraca gotowego parametru ruchu ciała** (w odróżnieniu od starszego MR60BHA1, który miał „body movement parameter” i stan ruchu). Dostępne dane:

| Metoda biblioteki | Dane | Uwagi |
| :--- | :--- | :--- |
| `getHeartRate(float&)` | tętno | Producent nie podaje jednostki ani zakresu (przyjmujemy BPM). |
| `getBreathRate(float&)` | liczba oddechów | j.w. (przyjmujemy oddechy/min). |
| `getHeartBreathPhases(float&, float&, float&)` | fazy: całkowita, oddechowa, sercowa | Surowe przebiegi; zbyt częste, by wysyłać je do backendu. |
| `getDistance(float&)` | odległość celu | Jednostka nieudokumentowana (**TODO**). |
| `isHumanDetected()` | obecność osoby | Wymaga aktualnego firmware radaru. |
| `getPeopleCountingTargetInfo(PeopleCounting&)` | do 3 celów: `x_point`, `y_point` (m), `dop_index`, `cluster_index` | Prędkość celu = `dop_index × 17.28` cm/s (wiki Seeed). Wymaga aktualnego firmware radaru. |
| `getPeopleCountingPointCloud(...)` | chmura punktów | Wg wiki może nie zwracać danych – **nie używamy**. |

Ograniczenia z dokumentacji producenta:

* Pomiar tętna i oddechu działa do **1,5 m** od radaru; obecność do **6 m**.
* Producent zaleca używanie modułu **wyłącznie w scenariuszu snu**; przy siedzeniu lub ruchu odczyty mogą być bardzo niedokładne.
* Komunikacja z modułem: UART 115200 bodów. Producent nie podaje częstotliwości raportowania.

**Decyzja w tym kontrakcie:** ruch opisują dwa niezależne źródła w bloku `motion`:

1. **radar:** `radar_max_speed_cm_s` (z `dop_index`), wspierany przez `radar_human_detected`, `radar_target_count`, `radar_distance_m`,
2. **czujniki nacisku:** `pressure_change_sum` (zmiany rozkładu nacisku FSR).

Algorytm faz snu jest po stronie backendu. Materac nie wylicza faz snu.

---

## 7. Słownik statusów `system.safety_status`

> **Uwaga:** `safety_status` to **sygnał techniczny** wyznaczony z odczytów czujników konsumenckich. **Nie jest diagnozą medyczną** i nie może być tak przedstawiany w aplikacji. Radar MR60BHA2 nie jest wyrobem medycznym. Nazwa „alarm” w aplikacji oznacza wyłącznie budzik (smart alarm), dlatego pole nazywa się `safety_status`.

| Status | Kiedy | Uwagi |
| :--- | :--- | :--- |
| `EMPTY_BED` | `pressure.is_present: false` | Odczyty z radaru nie są brane pod uwagę przy wyznaczaniu statusu. |
| `OK` | Osoba obecna i brak innego statusu. Obejmuje chwilowy zanik odczytu tętna krótszy niż 30 s. | Oznacza „brak sygnału technicznego”, nie „stan zdrowia w normie”. |
| `HEART_RATE_OUT_OF_RANGE` | Ostatni poprawny odczyt tętna `< 40` lub `> 130` BPM przy obecności osoby. | Progi 40/130 przeniesione z poprzedniej wersji. **TODO:** czy mają być konfigurowalne. |
| `HEART_RATE_SIGNAL_LOST` | `seconds_since_last_pulse > 30` przy obecności osoby. | Oznacza brak odczytu z radaru, a nie brak tętna. Najczęstsze przyczyny: ruch, ułożenie poza zasięgiem 1,5 m, błąd radaru (wtedy w `errors` jest np. `RADAR_UART_TIMEOUT`). |

**Kolejność ustalania (pierwszy pasujący wygrywa):** `EMPTY_BED` → `HEART_RATE_OUT_OF_RANGE` → `HEART_RATE_SIGNAL_LOST` → `OK`.

Status zależy tylko od danych. Przyczyny techniczne (błąd radaru, błąd I2C) są w `errors`, więc błąd czujnika nie przykrywa statusu.

---

## 8. Kody błędów `system.errors`

Tablica zawiera wszystkie błędy aktywne w chwili próbki (bez powtórzeń). Jest niezależna od `safety_status`: np. przy `BME280_I2C_ERROR` status nadal może być `OK`.

| Kod | Podzespół | Kiedy | Skutek w danych |
| :--- | :--- | :--- | :--- |
| `RADAR_UART_TIMEOUT` | MR60BHA2 | Brak ramek z radaru przez UART dłużej niż **TODO** s. | `vitals.*` = `null`, `motion.radar_*` = `null`. |
| `RADAR_TARGET_TOO_FAR` | MR60BHA2 | `radar_distance_m > 1.5` (poza zasięgiem pomiaru tętna i oddechu wg producenta). | Odczyty tętna i oddechu odrzucane (`null`). |
| `BME280_I2C_ERROR` | BME280 | Brak odpowiedzi na magistrali I2C. | Wszystkie `environment.*` = `null`. |
| `BME280_READING_INVALID` | BME280 | Wartość poza zakresem pracy czujnika. | Dana wartość = `null`. |
| `BME280_WRONG_CHIP` | BME280 | Wykryto układ BMP280 (brak pomiaru wilgotności). | `humidity_percent` = `null`. |

Nowe kody można dodawać bez zmiany głównej wersji schematu. Backend musi akceptować nieznane kody (zapisać je, nie odrzucać próbki).

---

## 9. Sesja snu

### 9.1. Kto rozpoczyna sesję

**Sesję rozpoczyna i kończy aplikacja przez backend.** Materac nie otwiera sesji samodzielnie.

1. Użytkownik klika „Rozpocznij sesję snu” → aplikacja wysyła żądanie do backendu → backend tworzy sesję z `session_id` (UUID) i czasem rozpoczęcia.
2. Backend dodaje komendę `START_SESSION` z `session_id` do kolejki materaca (sekcja 10).
3. Materac po odebraniu komendy dołącza `session_id` do każdej próbki.
4. Użytkownik klika „Wstaję” → backend zamyka sesję (czas zakończenia) i wysyła `STOP_SESSION`. Materac ustawia `session_id: null` w kolejnych próbkach.

### 9.2. Zasady

* **Granice sesji wyznacza backend** (czas kliknięcia w aplikacji). Backend przypisuje próbki do sesji na podstawie `device_id` i przedziału czasu. Pole `session_id` w próbce jest pomocnicze i kontrolne, bo komenda `START_SESSION` może dotrzeć do materaca z opóźnieniem (np. przy braku WiFi).
* Materac zapisuje aktywny `session_id` w NVS, aby przetrwał restart.
* Nowe `START_SESSION` przy aktywnej sesji zastępuje poprzedni `session_id`.
* `STOP_SESSION` z innym `session_id` niż aktywny → potwierdzenie `REJECTED`.
* Telemetria jest wysyłana także poza sesją (`session_id: null`). **TODO:** czy poza sesją wysyłamy rzadziej (np. co 60 s), czy wcale.
* **TODO:** czy backend ma podpowiadać aplikacji rozpoczęcie sesji, gdy materac zgłasza obecność (`is_present: true`) bez aktywnej sesji.

---

## 10. Kanał backend → materac (komendy)

### 10.1. Mechanizm

Materac jest klientem HTTP za NAT i nie przyjmuje połączeń przychodzących. **Komendy są dostarczane w odpowiedzi na `POST /api/v1/telemetry`.** Materac wysyła telemetrię regularnie (sekcja 13), więc opóźnienie dostarczenia komendy jest nie większe niż odstęp między wysyłkami.

Backend trzyma kolejkę komend dla każdego urządzenia i dołącza je do każdej odpowiedzi, dopóki nie dostanie potwierdzenia albo komenda nie wygaśnie.

### 10.2. Odpowiedź serwera

```http
HTTP/1.1 200 OK
Content-Type: application/json
```

```json
{
  "server_time": 1796223611,
  "accepted": 2,
  "duplicates": 0,
  "rejected": [],
  "commands": [
    {
      "command_id": "c0a8012e-5f3b-4c7a-9d21-8e6f4b2a1c90",
      "type": "SET_SMART_ALARM",
      "expires_at": 1796227200,
      "params": {
        "alarm_id": "a1e4c2d0-77b9-4f0e-8c3a-5d9e2b1f6a47",
        "window_start": 1796250600,
        "wake_time": 1796252400,
        "method": "VIBRATION"
      }
    }
  ]
}
```

| Pole | Typ | Opis |
| :--- | :--- | :--- |
| `server_time` | `integer` | Czas serwera (Unix, s). Materac może z niego wykryć dryf zegara. |
| `accepted` | `integer` | Liczba próbek zapisanych w tym żądaniu. |
| `duplicates` | `integer` | Liczba próbek pominiętych jako duplikaty (sekcja 12.2). Duplikat to **sukces**, nie błąd. |
| `rejected` | `array` | Próbki odrzucone przy walidacji: `{ "timestamp": int, "reason": string }`. Materac **nie** wysyła ich ponownie. |
| `commands` | `array` | Komendy do wykonania, maks. 10 w jednej odpowiedzi. Pusta tablica, gdy brak. |

Pola każdej komendy:

| Pole | Typ | Wymagane | Opis |
| :--- | :--- | :---: | :--- |
| `command_id` | `string` (UUID) | Tak | Unikalny identyfikator nadany przez backend. Klucz idempotencji. |
| `type` | `string` (enum) | Tak | Typ komendy (sekcja 10.3). |
| `expires_at` | `integer` | Tak | Unix (s). Po tym czasie materac nie wykonuje komendy i odsyła `EXPIRED`. Chroni np. przed włączeniem wibracji po kilku godzinach braku sieci. |
| `params` | `object` | Tak | Parametry zależne od typu (`{}` gdy brak). |

### 10.3. Typy komend

| `type` | `params` | Działanie materaca |
| :--- | :--- | :--- |
| `START_SESSION` | `session_id` (UUID) | Zaczyna oznaczać próbki tym `session_id`. |
| `STOP_SESSION` | `session_id` (UUID) | Kończy oznaczanie próbek (`session_id: null`). |
| `VIBRATION_ON` | `duration_s` (`integer`, `1 – 600`, opcjonalne) | Włącza silnik wibracyjny. Bez `duration_s` działa do `VIBRATION_OFF` lub limitu bezpieczeństwa (**TODO:** wartość limitu). |
| `VIBRATION_OFF` | — | Wyłącza silnik wibracyjny. |
| `BUZZER_ON` | `duration_s` (`integer`, `1 – 600`, opcjonalne) | Włącza buzzer, zasady jak wyżej. |
| `BUZZER_OFF` | — | Wyłącza buzzer. |
| `SET_SMART_ALARM` | `alarm_id` (UUID), `window_start` (Unix s), `wake_time` (Unix s), `method` (`"VIBRATION"` / `"BUZZER"`) | Zapisuje okno budzenia w NVS. Zastępuje wcześniej ustawiony alarm. Warunek: `window_start < wake_time`. |
| `TRIGGER_SMART_ALARM` | `alarm_id` (UUID) | Backend wybrał moment w oknie (np. płytki sen) → materac budzi metodą z `SET_SMART_ALARM` i oznacza alarm jako wykonany. |
| `CANCEL_SMART_ALARM` | `alarm_id` (UUID) | Usuwa alarm; jeżeli właśnie budzi, wyłącza wibrację lub buzzer. |

**Smart alarm – podział odpowiedzialności:**

* Backend wyznacza fazy snu i w oknie `window_start – wake_time` wysyła `TRIGGER_SMART_ALARM` w odpowiednim momencie.
* **Lokalne zabezpieczenie:** jeżeli do `wake_time` materac nie dostał `TRIGGER_SMART_ALARM` (np. brak WiFi), budzi **sam** o `wake_time` według zegara z NTP. Budzik działa bez sieci.
* Wyłączenie budzenia: użytkownik w aplikacji → `CANCEL_SMART_ALARM` (lub `VIBRATION_OFF` / `BUZZER_OFF`). **TODO:** maksymalny czas budzenia i czy materac ma fizyczny sposób wyłączenia (obecnie brak przycisku w sprzęcie).

### 10.4. Potwierdzenia wykonania (`command_acks`)

Materac wysyła potwierdzenie każdej odebranej komendy w polu `command_acks` **następnego** żądania telemetrii.

| Pole | Typ | Opis |
| :--- | :--- | :--- |
| `command_id` | `string` | Identyfikator potwierdzanej komendy. |
| `status` | `string` (enum) | `EXECUTED` – wykonana; `REJECTED` – nieznany typ, błędne parametry lub niezgodny `session_id`/`alarm_id`; `EXPIRED` – dotarła po `expires_at`. |
| `executed_at` | `integer` / `null` | Czas wykonania (Unix s); `null` dla `REJECTED` i `EXPIRED`. |
| `error` | `string` / `null` | Krótki opis przyczyny dla `REJECTED`, np. `"INVALID_PARAMS"`, `"UNKNOWN_TYPE"`, `"SESSION_MISMATCH"`. |

Zasady:

* Materac usuwa potwierdzenie ze swojej kolejki dopiero po odpowiedzi `2xx` na żądanie, które je zawierało.
* Backend usuwa komendę z kolejki po otrzymaniu potwierdzenia o dowolnym statusie.
* **Idempotencja:** materac pamięta ostatnie 32 `command_id`. Ponownie dostarczona komenda **nie jest wykonywana drugi raz**; materac odsyła poprzednie potwierdzenie. Po restarcie lista jest pusta, więc skutki ewentualnego powtórzenia ogranicza `expires_at`.
* Backend ignoruje powtórzone potwierdzenia o tym samym `command_id`.

---

## 11. Buforowanie i wysyłka paczkami

### 11.1. Paczki

* Jedno żądanie zawiera **od 1 do 48 próbek**, a ciało żądania ma maks. **32 KB**. Zminifikowana próbka zajmuje ok. 650 B, więc 48 próbek to ok. 31 KB.
* Próbki w paczce są ułożone rosnąco wg `timestamp`.
* **Priorytet:** próbka z nową wartością `safety_status` (tryb zdarzeniowy) i bieżące próbki są wysyłane **przed** zaległymi danymi z bufora. Backend musi przyjmować próbki w dowolnej kolejności.

### 11.2. Bufor na ESP32-S3

* **Bufor RAM:** do 64 próbek w formie binarnej (ok. 80 B na próbkę, ok. 5 KB) – próbki czekające na najbliższą wysyłkę.
* **Bufor trwały (flash, LittleFS):** pierścieniowy, na **8640 próbek** = 12 h przy próbce co 5 s; ok. 80 B × 8640 ≈ **675 KB**. Przetrwa restart i zanik zasilania.
  * Zapis do flash blokami (np. co 1 min), nie po każdej próbce, aby oszczędzać pamięć flash.
  * **TODO:** rozmiar flash na płytce i podział partycji (zespół materaca).
* Przy przepełnieniu usuwane są **najstarsze** próbki, a licznik `buffer.dropped_samples_total` rośnie.
* Próbka jest usuwana z bufora dopiero po odpowiedzi `2xx`, w której została zaliczona do `accepted`, `duplicates` lub `rejected`.
* **Brak czasu = brak zapisu:** do pierwszej udanej synchronizacji NTP po włączeniu materac nie zapisuje próbek (`timestamp` jest wymagany). Logika lokalna (status bezpieczeństwa) działa normalnie. Smart alarm zapisany w NVS wymaga poprawnego czasu, więc bez NTP nie zadziała.

---

## 12. Obsługa błędów i deduplikacja

### 12.1. Reakcja materaca na odpowiedzi serwera

| Odpowiedź | Znaczenie | Reakcja materaca |
| :--- | :--- | :--- |
| `200 OK` / `201 Created` (każde `2xx`) | Zapisano | Usuwa z bufora próbki i potwierdzenia z tego żądania, wykonuje `commands`, zeruje backoff. |
| `400 Bad Request` | Błąd całej koperty (niepoprawny JSON, brak `device_id`, nieobsługiwana `schema_version`) | **Nie ponawia** tej paczki. Usuwa ją, zapisuje błąd w logu, zwiększa licznik odrzuconych. Błędne pojedyncze próbki backend zgłasza w `rejected` przy odpowiedzi `200`, a nie kodem `400`. |
| `401 Unauthorized` / `403 Forbidden` | Token nieważny lub unieważniony (np. odpięcie materaca) | Wstrzymuje wysyłkę i **zachowuje bufor**. Ponawia próbę co 15 min (na wypadek chwilowej awarii backendu). Sygnalizuje potrzebę ponownego parowania (**TODO:** jak, np. dioda lub dźwięk). |
| `404 Not Found` | Zły adres endpointu lub nieznane urządzenie | Jak `401`. |
| `413 Payload Too Large` | Za duża paczka | Zmniejsza paczkę o połowę i ponawia od razu. |
| `429 Too Many Requests` | Ograniczenie liczby żądań | Czeka zgodnie z nagłówkiem `Retry-After`; bez nagłówka – backoff jak dla `5xx`. |
| `5xx` | Błąd serwera | Zachowuje bufor, ponawia z wykładniczym backoffem. |
| Timeout / brak sieci / błąd TLS | Brak odpowiedzi | Zachowuje bufor, ponawia z backoffem. Serwer mógł zapisać dane mimo braku odpowiedzi – duplikaty usuwa deduplikacja. |

**Backoff:** 5 s → 10 s → 20 s → 40 s → … maks. **5 min**, z losowym rozrzutem ±20% (żeby wiele urządzeń nie ponawiało jednocześnie). Reset po pierwszej udanej odpowiedzi `2xx`. W czasie przerwy materac nadal mierzy i buforuje dane.

**Timeouty HTTP (propozycja):** nawiązanie połączenia 5 s, całe żądanie 10 s.

### 12.2. Deduplikacja

* **Próbki:** backend traktuje parę `(device_id, timestamp)` jako unikalny klucz. Próbka o istniejącym kluczu jest pomijana i liczona w `duplicates`; odpowiedź to nadal `200`. Dzięki temu ponowienie po timeoucie jest bezpieczne.
* Konsekwencja: materac generuje maks. jedną próbkę na sekundę.
* **Komendy i potwierdzenia:** idempotencja po `command_id` (sekcja 10.4).

---

## 13. Częstotliwość próbkowania i wysyłania

* **Próbkowanie:** jedna próbka co **TODO** s (propozycja: 5 s). Pomiar z czujników może odbywać się częściej; próbka zawiera wtedy ostatni poprawny odczyt `vitals`, a `motion` agreguje cały okres.
* **Wysyłka standardowa:** co **5–10 s** (konfigurowalne w firmware). Każde żądanie zawiera wszystkie próbki i potwierdzenia czekające od ostatniej udanej wysyłki (do limitu paczki).
* **Tryb zdarzeniowy:** natychmiastowa wysyłka w momencie zmiany `system.safety_status` (np. wyzwolenie lub ustanie stanu), z pominięciem odstępu standardowego. Nie dotyczy okresu backoffu po błędzie.
* **Zaległości z bufora:** wysyłane jedna paczka za drugą (zalecany odstęp 1 s), aż `buffer.pending_samples` spadnie do zera.

---

## 14. Pytania otwarte

### Do backendu (Mikołaj, Wiktor)

1. Ostateczny adres i domena endpointów `/api/v1/telemetry` i `/api/v1/devices/register`.
2. Rodzaj autoryzacji: `Authorization: Bearer <device_token>` czy `X-API-Key`? Czy token wygasa i jak go odnawiać?
3. Weryfikacja certyfikatu HTTPS na ESP32: pakiet certyfikatów CA czy przypięty certyfikat?
4. Czy akceptujecie kanał komend w odpowiedzi na `POST` (sekcja 10)? Alternatywą jest MQTT, ale wymaga dodatkowego brokera.
5. Format i czas ważności `pairing_code`.
6. Czy algorytm faz snu wystarczy z danymi z bloku `motion` przy próbce co 5 s? Jakiego okresu próbki potrzebujecie?
7. Czy `vitals` ma zawierać ostatni poprawny odczyt w okresie próbki (obecna propozycja), czy średnią?
8. Czy limit 48 próbek / 32 KB na żądanie jest akceptowalny?

### Do aplikacji (Kacper, Daniel)

9. Parowanie: BLE czy WiFi SoftAP? (BLE wymaga development buildu Expo, nie działa w Expo Go.)
10. Czy i jak aplikacja pokazuje `safety_status`? Jakie neutralne komunikaty, żeby nie sugerować diagnozy?
11. Czy aplikacja ma proponować rozpoczęcie sesji, gdy materac wykryje obecność?
12. Maksymalny czas budzenia, metody budzenia (tylko wibracja / tylko buzzer, czy też oba naraz) i sposób wyłączenia budzika.

### Do zespołu materaca (Patryk)

13. Okres próbkowania i wartość `PRESENCE_THRESHOLD`.
14. Po jakim czasie bez ramek UART zgłaszać `RADAR_UART_TIMEOUT`?
15. Jednostka `getDistance` (pomiar kontrolny) i praktyczny zakres `radar_max_speed_cm_s`.
16. Sposób liczenia `pressure_change_sum` – walidacja na sprzęcie.
17. Rozmiar flash na płytce ESP32-S3 i miejsce na bufor LittleFS (ok. 675 KB).
18. Czy materac sam włącza buzzer lub wibrację przy `HEART_RATE_OUT_OF_RANGE` / `HEART_RATE_SIGNAL_LOST`? Jeżeli tak, trzeba to uzgodnić z całym zespołem ze względu na zakaz diagnoz medycznych.
19. Czy progi tętna (40 / 130 BPM) mają być konfigurowalne komendą z backendu?
20. Czy materac ma fizyczny przycisk (reset do ustawień fabrycznych, wyłączenie budzika) i jak sygnalizuje stan (dioda, dźwięk)?
21. Czy stany oddechu (np. brak odczytu oddechu) mają mieć własne wartości `safety_status`?

---

## 15. Zmiany względem poprzedniej wersji

1. Dodano blok `motion` (radar: obecność, liczba celów, odległość, prędkość z `dop_index`; FSR: `pressure_change_sum`) i opis, co faktycznie zwraca MR60BHA2 (brak gotowego parametru ruchu).
2. Dodano sesję snu: `session_id` w próbce, komendy `START_SESSION` / `STOP_SESSION`; sesję rozpoczyna aplikacja przez backend.
3. Dodano kanał komend backend → materac w odpowiedzi na `POST` (wibracja, buzzer, smart alarm, sesja) z `expires_at`, idempotencją i potwierdzeniami `command_acks`. Smart alarm działa lokalnie także bez sieci.
4. `timestamp` jest **wymagany**; payload ma teraz kopertę z tablicą `samples` (1–48 próbek, maks. 32 KB); bufor RAM 64 próbki i bufor flash 8640 próbek (12 h).
5. `alarm_status` → `safety_status`; `DANGER_HEART_RATE` → `HEART_RATE_OUT_OF_RANGE`, `NO_PULSE_TIMEOUT` → `HEART_RATE_SIGNAL_LOST`; dodano uwagę, że to sygnał techniczny, a nie diagnoza.
6. Usunięto `SENSOR_ERROR`; dodano niezależną tablicę `system.errors` z kodami (`RADAR_UART_TIMEOUT`, `RADAR_TARGET_TOO_FAR`, `BME280_I2C_ERROR`, `BME280_READING_INVALID`, `BME280_WRONG_CHIP`).
7. Dodano `schema_version`, `firmware_version`, `sent_at` i blok `buffer`.
8. Opisano parowanie z kontem (`pairing_code` → `device_token`); `device_id` oparty na pełnym adresie MAC (12 znaków hex zamiast 6).
9. Opisano reakcję na `2xx`/`4xx`/`5xx`/timeouty (backoff do 5 min, buforowanie), odpowiedź serwera z `accepted`/`duplicates`/`rejected` oraz deduplikację po `device_id` + `timestamp`.
10. Opisano, kiedy pola BME280 są `null`; `total_force` oznaczono jako pole pomocnicze; zakresy tętna i oddechu opisano jako filtr firmware; poprawiono literówkę „wy wyzwolenie”.
11. Dodano listę pytań otwartych do backendu, aplikacji i zespołu materaca.
