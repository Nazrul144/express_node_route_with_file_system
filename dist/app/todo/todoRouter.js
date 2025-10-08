import express, {} from 'express';
import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const filepath = path.join(__dirname, '../../../db/todo.json');
export const todoRouter = express.Router();
todoRouter.get('/', (req, res) => {
    const data = fs.readFileSync(filepath);
    res.send(data);
});
todoRouter.get('/:title', (req, res) => {
    console.log(req.params); //For Id based get
    console.log(req.query); //For search queary
    const data = fs.readFileSync(filepath);
    res.send(data);
});
todoRouter.post('/create-todo', (req, res) => {
    const data = req.body;
    res.send(data);
});
todoRouter.patch('/update-todo', (req, res) => {
    const data = req.body;
    res.send(data);
});
todoRouter.delete('/delete-todo', (req, res) => {
    const data = req.body;
    res.send(data);
});
//# sourceMappingURL=todoRouter.js.map