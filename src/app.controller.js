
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

    app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="ar" dir="rtl">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>منصة Platform Education 🚀</title>
        <style>
          body {
            font-family: 'Cairo', sans-serif;
            background: linear-gradient(135deg, #0d1117, #1f2937);
            color: #f9fafb;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            height: 100vh;
            margin: 0;
          }
          h1 {
            font-size: 2.5rem;
            margin-bottom: 10px;
            color: #facc15;
          }
          p {
            font-size: 1.2rem;
            color: #9ca3af;
          }
          .emoji {
            font-size: 2rem;
          }
          .container {
            text-align: center;
            background: rgba(255, 255, 255, 0.05);
            padding: 30px 50px;
            border-radius: 20px;
            box-shadow: 0 0 15px rgba(255, 255, 255, 0.1);
          }
          footer {
            position: absolute;
            bottom: 20px;
            font-size: 0.9rem;
            color: #6b7280;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="emoji">🤖🫡</div>
          <h1>مرحبًا بك في منصة <span style="color:#22d3ee;">Platform Education</span></h1>
          <p>الإصدار الجديد قيد التشغيل بنجاح 🚀</p>
        </div>
        <footer>© ${new Date().getFullYear()} Platform Education | جميع الحقوق محفوظة</footer>
      </body>
    </html>
  `);
});

    app.all('{/*dummy}', (req, res) => res.status(404).json({ message: "Invalid App Routing ❌" }))

    // Error Handling
    app.use(globalErrorHandling);

    app.listen(port, () => console.log(`server running on port ${port} 🚀✅`))


}

export default bootstrap