import puppeteer from 'puppeteer-core';
setTimeout(()=>{console.log('TIMEOUT'); process.exit(0);}, 45000);
const b = await puppeteer.connect({browserURL:'http://127.0.0.1:9223'});
const p = await b.newPage(); await p.setViewport({width:1280,height:900});
await p.goto('https://www.reddit.com/',{waitUntil:'domcontentloaded',timeout:25000}).catch(e=>console.log('goto',e.message));
await new Promise(r=>setTimeout(r,4000));
const info=await p.evaluate(()=>{
  const t=document.body.innerText.slice(0,300).replace(/\n+/g,' | ');
  const login=[...document.querySelectorAll('a,button')].map(e=>(e.innerText||'').trim()).filter(x=>/log in|sign up|登录|注册/i.test(x)).slice(0,5);
  return {url:location.href.slice(0,90), t, login};
});
console.log(JSON.stringify(info).slice(0,600));
await p.close(); await b.disconnect(); process.exit(0);
