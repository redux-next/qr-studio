import express from 'express';
import multer from 'multer';
import QRCode from 'qrcode';
import { v2 as cloudinary } from 'cloudinary';
import { randomUUID } from 'node:crypto';
import path from 'node:path';
import fs from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import 'dotenv/config';
const root=path.dirname(fileURLToPath(import.meta.url));
const folder=path.join(root,'uploads');
await fs.mkdir(folder,{recursive:true});
const app=express();
const configured=Boolean(process.env.CLOUDINARY_CLOUD_NAME&&process.env.CLOUDINARY_API_KEY&&process.env.CLOUDINARY_API_SECRET);
if(configured) cloudinary.config({cloud_name:process.env.CLOUDINARY_CLOUD_NAME,api_key:process.env.CLOUDINARY_API_KEY,api_secret:process.env.CLOUDINARY_API_SECRET,secure:true});
const upload=multer({storage:multer.memoryStorage(),limits:{fileSize:20*1024*1024,files:1}});
app.use(express.json({limit:'16kb'}));
app.use((req,res,next)=>{res.set('X-Content-Type-Options','nosniff');next()});
app.post('/api/upload',upload.single('file'),async(req,res)=>{
 if(!req.file)return res.status(400).json({error:'Select a file'});
 const name=path.basename(req.file.originalname.replace(/\\/g,'/'));
 const ext=path.extname(name).toLowerCase();
 const imageExt=['.jpg','.jpeg','.png','.webp','.gif','.avif'];
 const image=imageExt.includes(ext)&&req.file.mimetype.startsWith('image/');
 try{
  if(image){
   if(!configured)return res.status(503).json({error:'Configure Cloudinary credentials for image uploads.'});
   const result=await new Promise((resolve,reject)=>{const stream=cloudinary.uploader.upload_stream({resource_type:'image',public_id:'qr-studio/'+randomUUID(),overwrite:false},(err,result)=>err?reject(err):resolve(result));stream.end(req.file.buffer)});
   return res.json({url:result.secure_url,name,storage:'cloudinary'});
  }
  // Store non-images locally with opaque IDs; never serve the upload directory as static content.
  const id=randomUUID();
  await fs.writeFile(path.join(folder,id+'.bin'),req.file.buffer,{flag:'wx'});
  await fs.writeFile(path.join(folder,id+'.json'),JSON.stringify({name}),{flag:'wx'});
  return res.json({url:'/files/'+id,name,storage:'local'});
 }catch(e){console.error('Upload failed:',e.message);res.status(502).json({error:'Upload failed. Check server configuration.'})}
});
app.get('/files/:id',async(req,res)=>{
 const id=req.params.id;
 if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(id))return res.sendStatus(404);
 try{const {name}=JSON.parse(await fs.readFile(path.join(folder,id+'.json'),'utf8'));res.type('application/octet-stream');res.download(path.join(folder,id+'.bin'),name,{headers:{'X-Content-Type-Options':'nosniff'}},err=>{if(err&&!res.headersSent)res.sendStatus(404)});}catch{res.sendStatus(404)}
});
app.post('/api/qr',async(req,res)=>{try{let {url,fg,bg,level}=req.body;if(typeof url!=='string'||url.length>2000||!/^https?:\/\//i.test(url))throw Error('Enter a valid HTTP or HTTPS URL');new URL(url);if(!/^#[0-9a-f]{6}$/i.test(fg)||!/^#[0-9a-f]{6}$/i.test(bg)||!['L','M','Q','H'].includes(level))throw Error('Invalid options');const opts={errorCorrectionLevel:level,margin:4,color:{dark:fg,light:bg},width:1024};const png=await QRCode.toDataURL(url,opts),svg=await QRCode.toString(url,{...opts,type:'svg'});res.json({png,svg})}catch(e){res.status(400).json({error:e.message})}});
app.use(express.static(path.join(root,'public')));
app.use((err,req,res,next)=>res.status(400).json({error:err.code==='LIMIT_FILE_SIZE'?'File exceeds 20 MB':'Upload request failed'}));
app.listen(process.env.PORT||3000,()=>console.log('QR Studio running'));
