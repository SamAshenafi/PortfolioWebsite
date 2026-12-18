/* Optional browser smoke-test: requires Playwright and a local Chromium executable. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { chromium } = require('playwright');
const root = path.join(__dirname,'../build');
const out = process.env.QA_OUTPUT || path.join(__dirname,'../.qa');
fs.mkdirSync(out,{recursive:true});
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.jpg':'image/jpeg','.svg':'image/svg+xml','.pdf':'application/pdf','.mp4':'video/mp4','.json':'application/json'};
const server=http.createServer((req,res)=>{
 const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
 let file=path.resolve(root,'.'+pathname);
 if(!file.startsWith(root+path.sep)&&file!==root){res.writeHead(403);return res.end();}
 if(!fs.existsSync(file)||fs.statSync(file).isDirectory()) file=path.join(root,'index.html');
 res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'});
 fs.createReadStream(file).pipe(res);
});
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const base='http://127.0.0.1:'+server.address().port;
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
 try{
  for(const [view,width,height] of [['desktop',1440,960],['mobile',390,844]]){
   const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1});
   const errors=[];page.on('pageerror',e=>errors.push(String(e)));
   for(const design of ['signal','editorial','console','casebook']){
    await page.goto(base+'/?review=1&design='+design,{waitUntil:'networkidle'});
    await page.locator('.design-'+design).waitFor();
    const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);
    assert.equal(overflow,false,design+' '+view+' horizontal overflow');
    assert.equal(await page.locator('.project-card').count(),7);
    assert.equal(await page.locator('#contact').count(),1);
    assert.equal(await page.locator('#work').count(),1);
    await page.screenshot({path:path.join(out,design+'-'+view+'.png'),fullPage:false});
    if(view==='desktop'){
     await page.locator('#projects').scrollIntoViewIfNeeded();
     await page.screenshot({path:path.join(out,design+'-projects.png')});
    }
    await page.getByRole('button',{name:'IT & systems',exact:true}).click();
    assert.equal(await page.locator('.project-card').count(),1);
    await page.getByRole('button',{name:'Project details',exact:false}).click();
    assert.equal(await page.locator('#detail-directory').isVisible(),true);
    await page.getByRole('button',{name:'Hide details',exact:false}).click();
    assert.equal(await page.locator('#detail-directory').isVisible(),false);
    await page.getByRole('button',{name:'Creative',exact:true}).click();
    assert.equal(await page.locator('.project-card').count(),3);
    await page.getByRole('button',{name:'Watch demo',exact:false}).first().click();
    assert.equal(await page.getByRole('dialog').isVisible(),true);
    await page.getByRole('button',{name:'Close ×',exact:true}).click();
    assert.equal(await page.getByRole('dialog').count(),0);
    assert.equal(errors.length,0,errors.join('\n'));
    console.log(design,view,'PASS');
   }
   await page.goto(base,{waitUntil:'networkidle'});
   assert.equal(await page.locator('.review-bar').count(),0);
   assert.equal(await page.locator('.design-signal').count(),1);
   const pdf=await page.request.get(base+'/Sam-Ashenafi-Public-Resume.pdf');
   assert.equal(pdf.status(),200);assert.equal((await pdf.body()).subarray(0,4).toString(),'%PDF');
   await page.close();
  }
 }finally{await browser.close();server.close();}
})().catch(err=>{console.error(err);server.close();process.exitCode=1});
