const express = require('express');
const app = express();
const PORT = 3000;

// Middleware för att hantera JSON-data
app.use(express.json());

// En enkel route
app.get('/', (req, res) => {
    res.send('Välkommen till SOI API!');
});

// Starta servern
app.listen(PORT, () => {
    console.log(`Servern körs på http://localhost:${PORT}`);
});
// Route för att hantera kontaktformulär
app.post('/api/contact', (req, res) => {
    const { name, email, message } = req.body;
    console.log('Kontaktformulär mottaget:', { name, email, message });
    res.status(201).send('Kontaktdata mottaget!');
});
