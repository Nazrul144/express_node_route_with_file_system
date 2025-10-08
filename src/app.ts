import express, { type Application, type Request, type Response } from 'express'
import { todoRouter } from './app/todo/todoRouter.js';


const app: Application = express();

app.use(express.json())


app.use('/todo', todoRouter)



app.get('/',(req: Request, res: Response)=>{
    res.send("Welcome to your todo app..!!");
})



export default app;