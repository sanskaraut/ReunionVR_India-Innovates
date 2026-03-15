import { Router } from 'express';

const router = Router();

router.get('/active', (req, res) => {
    res.json({
        id: 's1',
        patientId: 'p1',
        startTime: new Date().toISOString(),
        scenarioId: 'scen_forest_01',
        status: 'active',
        currentStressLevel: 45
    });
});

router.post('/control', (req, res) => {
    const { action } = req.body;
    res.json({ message: `Action ${action} executed successfully` });
});

export default router;
