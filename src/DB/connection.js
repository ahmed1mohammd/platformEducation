import mongoose from "mongoose"

const connectedDB = async () =>{
   try {
    const uri ="mongodb+srv://ezog1520:Jm1TXET77vgyyuBx@cluster0.1uc8rps.mongodb.net/platformEdu"
    const result = await mongoose.connect(uri,{
        serverSelectionTimeoutMS:30000
    })
    console.log(`DB Connected Successfully 🚀✅`,);
    
   } catch (error) {
    console.log(` Failed To Connected On DB   ❌👾`,error);
    
   } 
} 
export default connectedDB