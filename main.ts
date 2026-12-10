const fs=require('fs'),i=process.env.MAKEFUN_INPUT_DIR||'/input',o=i.replace(/input$/,'output')
fs.mkdirSync(o,{recursive:true})
for(const f of fs.readdirSync(i)){const t=fs.readFileSync(i+'/'+f,'utf8');fs.writeFileSync(o+'/'+f.replace(/\.in$/,'.out'),t.slice(t.indexOf('\n')+1).replace(/(.)\1*/g,m=>m.length+m[0]))}
