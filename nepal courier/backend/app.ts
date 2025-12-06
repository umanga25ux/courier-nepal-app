// backend/app.ts
import express from 'express';
import shipmentRoutes from './routes/shipment';
const app = express();
app.use(express.json());
app.use('/api', shipmentRoutes);
app.listen(8000, () => console.log('API running on :8000'));