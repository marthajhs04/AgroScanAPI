const express = require('express');
const cors = require('cors');
const admin = require('firebase-admin');
require('dotenv').config();

// 1. Inicializar Firebase
const serviceAccount = require('./serviceAccountKey.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();
const app = express();

app.use(cors());
app.use(express.json());

// ==========================================
// RUTAS: DISPOSITIVOS
// ==========================================
app.get('/api/dispositivos', async (req, res) => {
    try {
        const snapshot = await db.collection('Dispositivos').get();
        const datos = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        res.status(200).json(datos);
    } catch (error) {
        res.status(500).send(error.message);
    }
});

app.post('/api/dispositivos', async (req, res) => {
    try {
        const docRef = await db.collection('Dispositivos').add(req.body);
        res.status(201).json({ id: docRef.id, ...req.body });
    } catch (error) {
        res.status(500).send(error.message);
    }
});

// ==========================================
// RUTAS: ESTADÍSTICAS DIARIAS
// ==========================================
app.get('/api/estadisticas', async (req, res) => {
    try {
        const snapshot = await db.collection('estadisticas_diarias').get();
        const datos = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        res.status(200).json(datos);
    } catch (error) {
        res.status(500).send(error.message);
    }
});

app.post('/api/estadisticas', async (req, res) => {
    try {
        const docRef = await db.collection('estadisticas_diarias').add(req.body);
        res.status(201).json({ id: docRef.id, ...req.body });
    } catch (error) {
        res.status(500).send(error.message);
    }
});

// ==========================================
// RUTAS: PROCESAMIENTO DE LOTES
// ==========================================
app.get('/api/lotes', async (req, res) => {
    try {
        const snapshot = await db.collection('procesamiento_lotes').get();
        const datos = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        res.status(200).json(datos);
    } catch (error) {
        res.status(500).send(error.message);
    }
});

app.post('/api/lotes', async (req, res) => {
    try {
        const docRef = await db.collection('procesamiento_lotes').add(req.body);
        res.status(201).json({ id: docRef.id, ...req.body });
    } catch (error) {
        res.status(500).send(error.message);
    }
});

// 3. Arrancar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`API AgroScan conectada a Firebase en el puerto ${PORT}`);
});