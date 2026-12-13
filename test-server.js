import express from 'express';

const app = express();

app.use(express.json());

// Test route
app.get('/test', (req, res) => {
  res.json({ message: 'Server is working!' });
});

const PORT = 4242;
app.listen(PORT, '127.0.0.1', () => {
  console.log(`TEST SERVER running on 127.0.0.1:${PORT}`);
  console.log('Test-only route registered: GET /test');
});
