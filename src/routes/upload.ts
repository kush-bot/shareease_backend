import express,{Request,Response} from 'express';
import multer from 'multer';
import path from "path";
import {v4 as uuidv4} from 'uuid';
import fs from 'fs';
import { FileMeta, files } from '../types/file';
import { strict } from 'assert';

const router = express.Router();

const uploadDir = path.join(__dirname,"..","..","src/uploads");
if(!fs.existsSync(uploadDir)){
    fs.mkdirSync(uploadDir);
}


const storage = multer.diskStorage({
    destination:(req,file,cb)=>{                                                                                                                                                                                                                                                                                                                                                
        cb(null,uploadDir);
    },
    filename:(req,file,cb)=>{
        const id = uuidv4();
        cb(null,id+path.extname(file.originalname))                                                                                                              
    }

})




const upload = multer({storage});
router.post('/upload',upload.single("file"),(req:Request,res:Response)=>{
    console.log("the file info",req.file);
    if(!req.file) return res.status(400).json({msg:"no file"});    

    const file:FileMeta = {
        originalName:req.file.originalname,
        encoding:req.file.encoding,
        destination:req.file.destination,
        path:req.file.path,
        expireAt:Date.now()+5*60*100
    }

    files.set(req.file.filename,file);
})

router.get('/getfiles',(req:Request,res:Response)=>{
    let output:Rec>[]=[]

    for(const [key,value] of files){
        if(Date.now() > value.expireAt){
            fs.unlink(value.path,()=>{});
            files.delete(key);
        }else{
            output.push(value)
        }
    }

    res.status(200).json(output)

})

export const uploadRouter = router;