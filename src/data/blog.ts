export interface Post { slug:string; title:string; date:string; language:'en'|'zh'; body:string }
const sources=import.meta.glob('../pages/blog/*.md',{query:'?raw',import:'default',eager:true}) as Record<string,string>
export const posts:Post[]=Object.entries(sources).map(([path,raw]):Post=>{
 const [header,...body]=raw.split('\n---\n')
 const meta=Object.fromEntries(header.replace(/^---\n/,'').split('\n').map(line=>{const i=line.indexOf(':');return [line.slice(0,i).trim(),line.slice(i+1).trim()]}))
 return {slug:path.split('/').pop()!.replace(/\.md$/,''),title:meta.title||'Untitled',date:meta.date||'',language:meta.language==='zh'?'zh':'en',body:body.join('\n---\n')}
}).sort((a,b)=>b.date.localeCompare(a.date))
