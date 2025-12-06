import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import tasksRouter from './routes/tasks.js';
import { pool } from './db.js';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.use('/api/tasks', tasksRouter);

app.get('/', (req, res) => res.send('Mini Task Manager API is running'));

async function start() {
	// Helpful debug log: show whether DB_HOST is provided (never log secrets)
	console.log('DB_HOST:', process.env.DB_HOST ? process.env.DB_HOST : 'not set');

	// Try a quick DB connection so startup logs show DB status in Render
	try {
		const conn = await pool.getConnection();
		conn.release();
		console.log('DB connected successfully');
	} catch (err) {
		console.error('DB connection failed:', err && err.message ? err.message : err);
	}

	app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
}

start();
