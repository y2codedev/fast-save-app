const {chromium}=require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const {createRequire}=require('node:module');
const req=createRequire(process.cwd()+'/package.json');
const {PDFDocument}=req('pdf-lib');
const Zip=req('jszip');
const fs=require('node:fs/promises');
const assert=require('node:assert/strict');
async function main(){
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try {
 const origin=process.env.AUDIT_ORIGIN || 'http://localhost:3100';
 const page=await browser.newPage();
 await page.goto(origin+'/pdf-to-docx',{waitUntil:'networkidle'});
 const input=page.locator('input[type=file]');
 for(const [name,mimeType,buffer,expected] of [
 ['bad.txt','text/plain',Buffer.from('x'),'supported format'],
 ['empty.pdf','application/pdf',Buffer.alloc(0),'empty'],
 ['large.pdf','application/pdf',Buffer.alloc(20*1048576+1),'20 MiB']]){
 await input.setInputFiles({name,mimeType,buffer});
 await page.getByRole('alert').filter({hasText:expected}).first().waitFor();
 }
 const doc=await PDFDocument.create();
 doc.addPage();
 const convert=async(buffer)=>{
 await input.setInputFiles({name:'contract.pdf',mimeType:'application/pdf',buffer:Buffer.from(buffer)});
 await page.getByRole('button',{name:'Convert to Word',exact:true}).click();
 };
 for(const data of [Buffer.from('bad PDF'),await doc.save()]){
 await convert(data);
 await page.getByRole('status').filter({hasText:'Error'}).waitFor();
 await page.getByRole('button',{name:'Choose Different File'}).click();
 }
 doc.getPages()[0].drawText('Audit fixture 174');
 await convert(await doc.save());
 const [download]=await Promise.all([page.waitForEvent('download'),page.locator('a[download]').click()]);
 assert.equal(download.suggestedFilename(),'contract.docx');
 const zip=await Zip.loadAsync(await fs.readFile(await download.path()));
 assert.match(await zip.file('word/document.xml').async('text'),/Audit fixture 174/);
 console.log('PDF browser cases passed, including actual DOCX contents.');
 await page.close();
 } finally {await browser.close();}
}
main().catch(e=>{console.error(e);process.exitCode=1});
