const express=require("express")
const cors=require("cors")
const dotenv=require("dotenv")
const connectDB=require("./config/db")
const chatRoutes=require("./routes/chatRoutes")
dotenv.config();
const app=express();
connectDB();
app.use(cors());
app.use(express.json());

app.get("/",(req,res)=>{
    res.send("student doubt solver api running")
})
app.use("/api",chatRoutes);

const PORT=process.env.PORT||5000;

app.listen(PORT,()=>{
    console.log("server started on "+PORT)
})


