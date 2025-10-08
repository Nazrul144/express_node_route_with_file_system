import express, {} from 'express';
import { todoRouter } from './app/todo/todoRouter.js';
const app = express();
app.use(express.json());
app.use('/todo', todoRouter);
app.get('/', (req, res) => {
    res.send("Welcome to your todo app..!!");
});
export default app;
//# sourceMappingURL=app.js.map