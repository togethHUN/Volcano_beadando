/*
* File: app.js
* Author: Tóth Gergely
* Copyright: 2026, Tóth Gergely
* Group: Szoft I/N
* Date: 2026-05-24
* Github: https://github.com/togethHUN/
* Licenc: MIT
*/







import express from 'express'
import morgan from 'morgan'
import cors from 'cors'
import fs from 'fs'
import router from './routes/api.js'
import db from './models/modrels.js' 
import { UPLOAD_PATH } from './utils/paths.js'


const app = express()
app.use(cors())
app.use(express.json())


app.get('/api/volcanoes', async (req, res) => {
    try {
        const data = await db.Volcano.findAll();
        res.setHeader('Content-Type', 'application/json');
        return res.status(200).json(data);
    } catch (error) {
        return res.status(500).json({ success: false, error: error.message });
    }
});

app.get('/api/researchers', async (req, res) => {
    try {
        const data = await db.Researcher.findAll();
        res.setHeader('Content-Type', 'application/json');
        return res.status(200).json(data);
    } catch (error) {
        return res.status(500).json({ success: false, error: error.message });
    }
});



const logfile = 'access.log'
var accessLogStream = fs.createWriteStream(logfile, { flags: 'a' })

app.use('/images', express.static(UPLOAD_PATH))
app.use(morgan('dev', { stream: accessLogStream }))


app.use('/api', router);

export default app