export interface Patient {
    id: string;
    name: string;
    age: number;
    condition: string;
    lastSessionDate?: string;
}

export interface BiometricData {
    timestamp: string;
    heartRate: number;
    hrv: number; // Heart Rate Variability
    gsr: number; // Galvanic Skin Response
    stressLevel: number; // 0-100
}

export interface TherapySession {
    id: string;
    patientId: string;
    startTime: string;
    endTime?: string;
    scenarioId: string;
    status: 'active' | 'paused' | 'completed';
    currentStressLevel: number;
}

export interface StressAnalysis {
    timestamp: string;
    stressScore: number;
    recommendation: 'stable' | 'warning' | 'critical';
    dominantIndicator: 'HRV' | 'GSR' | 'Both';
}
