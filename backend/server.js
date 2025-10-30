const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');

// Load env variables
dotenv.config();

const app = express();
app.use(cors()); // 👈 allow requests from other origins
app.use(express.json());
const PORT = process.env.PORT || 5000;

const adminRoutes = require('./routes/adminRoutes');
app.use('/api/admin', adminRoutes);
// app.use('/api/admin', require('./routes/adminRoutes'));



const bookingRoutes = require('./routes/booking');
app.use('/api/booking', bookingRoutes);

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
const authRoutes = require('./routes/auth.routes');
app.use('/api/auth', authRoutes);

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log('✅ MongoDB connected');
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err.message);
  });
