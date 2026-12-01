# DroneOps Mobile (React Native)

[![React Native](https://img.shields.io/badge/React%20Native-0.76+-61DAFB?logo=react&logoColor=black)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo-SDK%2052+-000020?logo=expo&logoColor=white)](https://expo.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Platform](https://img.shields.io/badge/Platform-Android%20%7C%20iOS-E5E5E5)](https://github.com/sharmavikas212/DroneOps_React)

**DroneOps Mobile** is a cross-platform ground control and telemetry monitoring application designed for real-time UAV situational awareness and flight session analytics. Built with Expo, React Native, and TypeScript, it provides a tactical dashboard and persistent flight history for Android and iOS.

---

## Latest demo

The screens below show the DroneOps dashboard and flight-history experience. The app displays live telemetry, a mapped flight path, battery status, and saved flight summaries.

### Telemetry dashboard

Monitor connection status, battery, altitude, airspeed, heading, GPS position, and the live tactical map.

<p align="center">
  <img width="270" alt="DroneOps telemetry dashboard" src="https://github.com/user-attachments/assets/43e5f600-fb7d-4c14-a429-1186c22c0698" />
</p>

### Flight history

Review locally saved flight sessions with duration, peak altitude, average speed, and minimum battery level.

<p align="center">
  <img width="270" alt="DroneOps flight history" src="https://github.com/user-attachments/assets/1c3691c1-ef2c-4b9e-91e8-f5b7b7401f3c" />
</p>

### App walkthrough video

Watch the walkthrough of the dashboard and flight-history flow:

https://github.com/user-attachments/assets/a83be956-66b6-4574-a370-f8bbddd658c8

> The screenshots and walkthrough are from the companion [Android implementation](https://github.com/sharmavikas212/DroneOps). Replace these with React Native captures when available.

---

## Key Capabilities

- **Real-Time Telemetry Streaming**: Low-latency rendering of critical flight parameters including altitude, airspeed, 3-axis orientation, battery state, and live GPS coordinates.
- **Fail-Safe Watchdog Architecture**: Resilient telemetry ingestion engine featuring an automated 3-second heartbeat watchdog, explicit connection state machines, and graceful stale-data retention.
- **Edge Flight Analytics & Persistence**: Offline-first session recording powered by local SQLite (`expo-sqlite`). Persists aggregated flight summaries, including duration, peak altitude, velocity profile, and minimum battery level.
- **Tactical Dark UI**: Utilitarian, high-contrast dark interface engineered for outdoor field readability with semantic color-coding for operational, caution, and critical states.
- **Decoupled Telemetry Abstraction**: Swappable `TelemetrySource` interface allowing runtime switching between simulated test streams, local network sockets, and hardware-specific drone integrations.

---

## Architecture & System Design

DroneOps enforces strict boundary isolation and unidirectional data flow across its core layers:

```
┌─────────────────────────────────────────────────────────────┐
│                       Screens (app/)                        │
│             Expo Router / Pure UI & Layout                  │
└──────────────────────────────┬──────────────────────────────┘
                               │
┌──────────────────────────────▼──────────────────────────────┐
│                 Presentation Layer (src/presentation/)       │
│      State Orchestration • 3s Watchdog • Live GPS Buffer     │
└──────────────────────────────┬──────────────────────────────┘
                               │
┌──────────────────────────────▼──────────────────────────────┐
│                  Repository (src/data/repository/)          │
│    Stream Aggregation • Flight Lifecycle • Metric Compute    │
└──────────────┬──────────────────────────────┬───────────────┘
               │                              │
┌──────────────▼──────────────┐ ┌─────────────▼───────────────┐
│ Telemetry Source (src/data/)│ │ Local Storage (src/data/)   │
│ Simulator / Hardware SDK    │ │ SQLite Session Summaries    │
└─────────────────────────────┘ └─────────────────────────────┘
```

### Layer Responsibilities

- **Presentation (`app/`, `src/presentation/`)**: Screen navigation and state subscription. Houses the watchdog timer and transient in-memory GPS coordinate trails.
- **Data Repository (`src/data/repository/`)**: Coordinates continuous telemetry streams, tracks running flight statistics, and triggers session persistence upon flight termination.
- **Telemetry Ingestion (`src/data/source/`)**: Standardized interface for packet deserialization and event emission, decoupling protocol specifications from application logic.
- **Persistence (`src/data/local/`)**: Encapsulates schema migrations and query execution for post-flight summary retrieval and export.

---

## Technology Stack

| Category | Technology |
|---|---|
| **Core Framework** | React Native, Expo |
| **Language** | TypeScript (Strict Mode) |
| **Routing** | Expo Router (File-based routing) |
| **Local Storage** | `expo-sqlite` |
| **Testing** | Jest with deterministic fake timers |
| **Styling & Assets** | Utilitarian tactical dark theme |

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher LTS)
- [npm](https://www.npmjs.com/) or [pnpm](https://pnpm.io/)
- [Expo Go](https://expo.dev/go) on iOS/Android or a configured local emulator

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/sharmavikas212/DroneOps_React.git
   cd DroneOps_React
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Launch the development server:
   ```bash
   npx expo start
   ```

---

## Verification & Testing

DroneOps uses deterministic tests with controllable telemetry fakes and virtual clocks to keep test execution reproducible.

```bash
# Run unit and integration tests
npm test

# Type-check TypeScript sources
npx tsc --noEmit
```

---

## Related Projects & Migration Tracking

- **Android Native Client**: [sharmavikas212/DroneOps](https://github.com/sharmavikas212/DroneOps) — Native Kotlin/Jetpack Compose reference implementation.
- **Migration Matrix & Roadmap**: [docs/migration-matrix.md](docs/migration-matrix.md) — Tracking document mapping Android components to their React Native counterparts and migration status.

---

## License

This project is licensed under the [MIT License](LICENSE).
