/**
 * Serveur principal pour le système de gestion de classe
 * Gère les connexions WebSocket et les communications entre professeur et élèves
 */

const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Configuration des postes élèves (modifiable facilement)
const STUDENT_STATIONS = [
  { id: 1, name: "Poste 1", student: null, locked: false, lastActivity: null },
  { id: 2, name: "Poste 2", student: null, locked: false, lastActivity: null },
  { id: 3, name: "Poste 3", student: null, locked: false, lastActivity: null },
  { id: 4, name: "Poste 4", student: null, locked: false, lastActivity: null },
  { id: 5, name: "Poste 5", student: null, locked: false, lastActivity: null },
  { id: 6, name: "Poste 6", student: null, locked: false, lastActivity: null },
  { id: 7, name: "Poste 7", student: null, locked: false, lastActivity: null },
  { id: 8, name: "Poste 8", student: null, locked: false, lastActivity: null },
  { id: 9, name: "Poste 9", student: null, locked: false, lastActivity: null },
  { id: 10, name: "Poste 10", student: null, locked: false, lastActivity: null },
  { id: 11, name: "Poste 11", student: null, locked: false, lastActivity: null },
  { id: 12, name: "Poste 12", student: null, locked: false, lastActivity: null }
];

// Stockage des connexions actives
const activeConnections = new Map(); // socketId -> { type: 'teacher'|'student', stationId: number, studentName: string }

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/teacher', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'teacher.html'));
});

app.get('/student', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'student.html'));
});

app.get('/api/stations', (req, res) => {
  res.json(STUDENT_STATIONS);
});

// Gestion des connexions WebSocket
io.on('connection', (socket) => {
  console.log('Nouvelle connexion:', socket.id);

  // Connexion du professeur
  socket.on('teacher:connect', () => {
    activeConnections.set(socket.id, { type: 'teacher' });
    socket.emit('teacher:stations', STUDENT_STATIONS);
    console.log('Professeur connecté:', socket.id);
  });

  // Connexion d'un élève
  socket.on('student:connect', (data) => {
    const { stationId, studentName } = data;
    const station = STUDENT_STATIONS.find(s => s.id === stationId);
    
    if (station) {
      station.student = studentName;
      station.lastActivity = new Date().toISOString();
      activeConnections.set(socket.id, { 
        type: 'student', 
        stationId: stationId,
        studentName: studentName 
      });
      
      socket.join(`station-${stationId}`);
      socket.emit('student:connected', { stationId, studentName });
      
      // Notifier le professeur
      io.emit('teacher:station-update', STUDENT_STATIONS);
      console.log(`Élève connecté: ${studentName} sur ${station.name}`);
    }
  });

  // Envoi de capture d'écran simulée (élève -> serveur -> professeur)
  socket.on('student:screenshot', (data) => {
    const conn = activeConnections.get(socket.id);
    if (conn && conn.type === 'student') {
      io.to('teacher-room').emit('teacher:screenshot', {
        stationId: conn.stationId,
        screenshot: data.screenshot,
        timestamp: new Date().toISOString()
      });
    }
  });

  // Verrouillage/déverrouillage d'un poste (professeur -> élève)
  socket.on('teacher:lock-station', (data) => {
    const { stationId, locked } = data;
    const station = STUDENT_STATIONS.find(s => s.id === stationId);
    
    if (station) {
      station.locked = locked;
      io.to(`station-${stationId}`).emit('student:lock', { locked });
      io.emit('teacher:station-update', STUDENT_STATIONS);
      console.log(`Poste ${stationId} ${locked ? 'verrouillé' : 'déverrouillé'}`);
    }
  });

  // Envoi de message (professeur -> élève)
  socket.on('teacher:send-message', (data) => {
    const { stationId, message } = data;
    io.to(`station-${stationId}`).emit('student:message', { message });
    console.log(`Message envoyé au poste ${stationId}: ${message}`);
  });

  // Lancement d'application sur tous les postes (professeur -> tous les élèves)
  socket.on('teacher:launch-app', (data) => {
    const { appName } = data;
    io.emit('student:launch-app', { appName });
    console.log(`Application lancée sur tous les postes: ${appName}`);
  });

  // Rejoindre la salle du professeur
  socket.on('teacher:join-room', () => {
    socket.join('teacher-room');
  });

  // Déconnexion
  socket.on('disconnect', () => {
    const conn = activeConnections.get(socket.id);
    
    if (conn) {
      if (conn.type === 'student') {
        const station = STUDENT_STATIONS.find(s => s.id === conn.stationId);
        if (station) {
          station.student = null;
          io.emit('teacher:station-update', STUDENT_STATIONS);
          console.log(`Élève déconnecté du poste ${conn.stationId}`);
        }
      }
      activeConnections.delete(socket.id);
    }
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
  console.log(`Interface professeur: http://localhost:${PORT}/teacher`);
  console.log(`Interface élève: http://localhost:${PORT}/student`);
});

