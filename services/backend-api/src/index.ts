import express from 'express';
import cors from 'cors';
import patientRoutes from './routes/patient.routes';
import sessionRoutes from './routes/session.routes';
import biometricRoutes from './routes/biometrics.routes';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({ message: 'ReunionVR Backend API is running' });
});

app.use('/api/patient', patientRoutes);
app.use('/api/session', sessionRoutes);
app.use('/api/biometrics', biometricRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
