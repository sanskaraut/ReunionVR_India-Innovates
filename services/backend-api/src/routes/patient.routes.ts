import { Router } from 'express';

const router = Router();

router.get('/', (req, res) => {
    res.json({
        id: 'p1',
        name: 'John Doe',
        age: 45,
        condition: 'Post-Traumatic Stress Disorder',
        lastSessionDate: '2026-03-09T10:00:00Z'
    });
});

export default router;
