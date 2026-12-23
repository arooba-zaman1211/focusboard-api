import express from 'express';

const server = express();

server.get('/healthcheck', (req, res) => {
  console.log('Healthy');
  res.status(200).send('Healthy'); 
});

server.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});