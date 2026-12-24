import {readFileSync,writeFileSync,readdirSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const catalog=JSON.parse(readFileSync('catalog.json'))
const hashes={}
for(const {id,version} of catalog){
 if(!/^[a-z0-9-]+$/.test(id)||!/^\d+\.\d+\.\d+$/.test(version))throw Error('模板编号或版本错误')
 const dir='templates/'+id+'/'
 const files=['foundation.css','dashboard.css',...readdirSync(dir).sort().map(name=>dir+name)]
 hashes[id+'@'+version]=Object.fromEntries(files.map(file=>[file,createHash('sha256').update(readFileSync(file)).digest('hex')]))
}
for(const pack of new Set(catalog.map(item=>item.elements).filter(Boolean))){
 if(!/^[a-z0-9-]+$/.test(pack))throw Error('素材库编号错误')
 const folder='elements/'+pack+'/'
 const index=JSON.parse(readFileSync(folder+'index.json'))
 for(const item of index){
  if(!/^[a-z0-9-]+$/.test(item.id))throw Error('素材编号错误')
  const data=readFileSync(folder+item.id+'.png')
  item.sha256=createHash('sha256').update(data).digest('hex')
  item.width=data.readUInt32BE(16)
  item.height=data.readUInt32BE(20)
 }
 writeFileSync(folder+'index.json',JSON.stringify(index,null,2)+'\n')
}
writeFileSync('hashes.json',JSON.stringify(hashes,null,2)+'\n')
writeFileSync('catalog.js','const catalog = '+JSON.stringify(catalog,null,2)+';\n')
