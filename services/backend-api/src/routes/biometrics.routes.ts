import { Router } from 'express';
import { BiometricData, StressAnalysis } from '@reunion-vr/shared-types';

const router = Router();

router.post('/', (req, res) => {
    const data: BiometricData = req.body;

    // Mock ML Stress Analysis
    const stressScore = Math.floor(Math.random() * 100);
    const analysis: StressAnalysis = {
        timestamp: new Date().toISOString(),
        stressScore,
        recommendation: stressScore > 70 ? 'critical' : stressScore > 40 ? 'warning' : 'stable',
        dominantIndicator: Math.random() > 0.5 ? 'HRV' : 'GSR'
    };

    res.json({
        received: true,
        analysis
    });
});

router.get('/live', (req, res) => {
    res.json({
        heartRate: 72 + Math.floor(Math.random() * 10),
        hrv: 45 + Math.floor(Math.random() * 20),
        gsr: 2.5 + Math.random(),
        stressLevel: 30 + Math.floor(Math.random() * 15)
    });
});

export default router;
