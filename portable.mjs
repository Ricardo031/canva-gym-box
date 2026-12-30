import {readFileSync,writeFileSync,readdirSync} from 'node:fs'
const read=path=>readFileSync('dist/'+path,'utf8')
const data=(mime,bytes)=>'data:'+mime+';base64,'+Buffer.from(bytes).toString('base64')
const imports={}
for(const file of readdirSync('dist/_astro').filter(f=>f.endsWith('.js'))){
  // Replace relative module URLs and omit network preloads for this offline copy.
  const code=read('_astro/'+file).replace(/\.\/([\w.-]+\.js)/g,'demo:$1')
    .replace(/__vite__mapDeps\(\[[0-9,]+\]\)/g,'[]')
  imports['demo:'+file]=data('text/javascript',code)
}
function portable(entry,output){
const html=read(entry)
 .replace(/\/_astro\/([\w.-]+\.js)/g,'demo:$1')
 .replace(/<link rel="stylesheet" href="\/([^"]+)">/g,(_,file)=>'<style>'+read(file)
   .replace(/url\(\/([^)]*\.(woff2?))\)/g,(_,path,type)=>'url('+data('font/'+type,readFileSync('dist/'+path))+')')+'</style>')
 .replace(/"\/([\w-]+\.(svg|webp))"/g,(_,path,type)=>'"'+data(type==='svg'?'image/svg+xml':'image/webp',readFileSync('dist/'+path))+'"')
 .replace('</head>','<script type="importmap">'+JSON.stringify({imports})+'</script></head>')
writeFileSync(output,html)
}
portable('index.html','Canva-Gym-Box.html')
portable('admin/index.html','Panel-Canva-Gym.html')

