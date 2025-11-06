const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Palabra = require('./models/palabra');

const app = express();

// Middleware (configuración)
app.use(express.json());
app.use(cors());

// Conexión con MongoDB (cambia el texto entre comillas por tu conexión real)
mongoose.connect('mongodb://localhost:27017/traductorDB')
  .then(() => console.log('Conectado a MongoDB'))
  .catch(err => console.error(' Error de conexión:', err));

// Rutas del CRUD
app.get('/api/palabras', async (req, res) => {
  const palabras = await Palabra.find();
  res.json(palabras);
});

app.post('/api/palabras', async (req, res) => {
  const nuevaPalabra = new Palabra(req.body);
  await nuevaPalabra.save();
  res.json({ mensaje: 'Palabra agregada', palabra: nuevaPalabra });
});

app.put('/api/palabras/:id', async (req, res) => {
  const palabra = await Palabra.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json({ mensaje: 'Palabra actualizada', palabra });
});

app.delete('/api/palabras/:id', async (req, res) => {
  await Palabra.findByIdAndDelete(req.params.id);
  res.json({ mensaje: 'Palabra eliminada' });
});



// 🔍 Ruta para traducir palabra
app.get('/api/traducir/:palabra', async (req, res) => {
  const palabra = req.params.palabra.toLowerCase();

  try {
    const encontrada = await Palabra.findOne({
      $or: [
        { espanol: palabra },
        { ingles: palabra }
      ]
    });

    if (!encontrada) {
      return res.status(404).json({ mensaje: "Palabra no encontrada" });
    }

    let traduccion;
    if (encontrada.espanol === palabra) {
      traduccion = encontrada.ingles;
    } else {
      traduccion = encontrada.espanol;
    }

    res.json({ traduccion });
  } catch (err) {
    res.status(500).json({ mensaje: "Error en el servidor" });
  }
});

// Escuchar después de definir las rutas
app.listen(3000, () => console.log("Servidor corriendo en http://localhost:3000"));
