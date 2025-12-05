const express = require('express');
const { protect, isAdmin } = require('../middleware/auth.js');

const router = express.Router();

// Route du tableau de bord admin protégée
router.get('/dashboard', protect, isAdmin, (req, res) => {
  res.json({
    stats: { users: 150, sales: 1200, performance: 'good' }
  });
});

// Route pour obtenir les informations de l'utilisateur connecté
router.get('/me', protect, (req, res) => {
  res.json({
    id: req.user.id,
    email: req.user.email || 'admin@test.com',
    role: req.user.role
  });
});

module.exports = router;