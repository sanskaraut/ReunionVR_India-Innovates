# ReunionVR - VR Mental Health Platform

ReunionVR is an advanced VR-based therapy platform that enables psychologists to monitor and control therapy sessions in real-time using biometric feedback.

## Project Structure

```text
reunion-vr-monorepo/
├── apps/
│   └── dashboard-web/      # Next.js Psychologist Dashboard
├── services/
│   └── backend-api/       # Node.js/Express API Gateway
├── packages/
│   └── shared-types/      # Common TS Interfaces
├── docs/
│   └── architecture.md    # Technical System Overview
└── package.json           # Monorepo Configuration (v8 Workspaces)
```

## Getting Started

### Prerequisites
- Node.js (v18+)
- npm (v8+)

### Installation
```bash
npm install
```

### Running the Platform
Run the following commands from the root:

**Start Backend API:**
```bash
npm run dev:backend
```

**Start Web Dashboard:**
```bash
npm run dev:dashboard
```

## Tech Stack
- **Frontend**: Next.js, TypeScript, TailwindCSS, Lucide Icons
- **Backend**: Node.js, Express, TypeScript
- **Shared**: TypeScript Workspaces
- **Architecture**: Monorepo

## Hackathon Features
- [x] **Live Biometric Integration**: HRV and GSR data processing.
- [x] **Real-time Stress Analysis**: Threshold-based stress monitoring.
- [x] **Remote Session Control**: Ability to pause or stop VR remotely.
- [x] **Centralized Type System**: Type-safety across the entire stack.
