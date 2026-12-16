import {preview} from 'vite'
import {chromium} from 'playwright'
const s=await preview({preview:{port:4178}}),b=await chromium.launch({executablePath:process.env.CHROME_PATH}),p=await b.newPage({viewport:{width:1440,height:810}})
await p.goto(s.resolvedUrls.local[0]+'?print',{waitUntil:'networkidle'})
await p.evaluate(()=>document.fonts.ready)
await p.emulateMedia({media:'screen',reducedMotion:'reduce'})
await p.pdf({path:'Expleo_Italia_Keynote.pdf',width:'1440px',height:'810px',printBackground:true})
await b.close();s.httpServer.close()
