import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

import connectDB from './config/db.js';
import studentRoutes from './routes/student.routes.js';
import studentViewRoutes from './routes/student.view.routes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

connectDB();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/students', studentRoutes);
app.use('/view/students', studentViewRoutes);

app.get('/', (req, res) => {
  res.redirect('/view/students');
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
