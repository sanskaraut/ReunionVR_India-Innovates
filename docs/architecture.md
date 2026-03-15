# ReunionVR Architecture

ReunionVR uses a modern full-stack monorepo architecture designed for low-latency biometric monitoring and immersive therapy control.

## System Overview

```mermaid
graph TD
    VR[VR Headset - Unity] -- "Biometrics (HRV, GSR)" --> API[Backend API - Node/Express]
    API -- "Stress Analysis (ML Mock)" --> API
    API -- "Live Data" --> Dash[Web Dashboard - Next.js]
    Dash -- "Control Commands (Pause, Exposure)" --> API
    API -- "Remote Config" --> VR
```

## Key Components

### 1. Backend API (`services/backend-api`)
- Handles patient data and session state.
- Receives biometric streams from the VR headset.
- Integrates with (mocked) ML models for real-time stress analysis.

### 2. Web Dashboard (`apps/dashboard-web`)
- Provides psychologists with a real-time monitoring interface.
- Allows remote intervention in VR sessions.
- Visualizes biometric trends and stress indicators.

### 3. Shared Types (`packages/shared-types`)
- Centralized TypeScript definitions to ensure contract consistency between the API and the Dashboard.

## Data Flow
1. **VR Session Starts**: The headset initiates a session via `/api/session/start`.
2. **Biometric Stream**: Every 100ms, the headset POSTs heart rate and galvanic skin response data to `/api/biometrics`.
3. **Analysis**: The backend calculates a stress score based on HRV and GSR trends.
4. **Dashboard Polling/Push**: The dashboard fetches the latest analysis to update the UI live.
