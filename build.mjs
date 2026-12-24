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
writeFileSync('hashes.json',JSON.stringify(hashes,null,2)+'\n')
writeFileSync('catalog.js','const catalog = '+JSON.stringify(catalog,null,2)+';\n')
