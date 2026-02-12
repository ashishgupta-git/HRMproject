const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.get('/employees', (req, res) => {
  res.json([
    { _id: '1', name: 'John Doe', position: 'Developer' },
    { _id: '2', name: 'Jane Smith', position: 'Designer' }
  ]);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
