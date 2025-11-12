
import dotenv from "dotenv";
dotenv.config();
import express from 'express'
import connectedDB from './DB/connection.js'
import { globalErrorHandling } from './utils/response.js'
import authController from "./modules/auth/auth.controller.js"
import userController from "./modules/user/user.controller.js";


const  bootstrap = async () => {
    const app = express()
    const port = 3000
    await connectedDB() 
    app.use(express.json())
  
    //app routing

    app.use("/auth", authController);
    app.use("/user", userController);

    app.get('/', (req, res) => res.json({ message: "Welcome to the new version from Platform Education 🤖🫡" }))
    app.all('{/*dummy}', (req, res) => res.status(404).json({ message: "Invalid App Routing ❌" }))

    // Error Handling
    app.use(globalErrorHandling);

    app.listen(port, () => console.log(`server running on port ${port} 🚀✅`))


}

export default bootstrap