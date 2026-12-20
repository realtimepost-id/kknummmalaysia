"use client";import {useState} from "react";import Page from "@/components/Page";import {site,programs,team,timeline,articles,gallery,outputs} from "@/lib/data";
const all:Record<string,unknown>={site,programs,team,timeline,articles,gallery,outputs};
export default function A(){const[k,sk]=useState("site");const[t,st]=useState(JSON.stringify(all.site,null,2));let bad=false;try{JSON.parse(t)}catch{bad=true}
function pick(x:string){sk(x);st(JSON.stringify(all[x],null,2))}
function dl(){const b=new Blob([t],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=`${k}.json`;a.click()}
return<Page title="Editor konten" lead="Edit data, unduh JSON, lalu salin ke lib/data.ts. Perubahan belum tersimpan otomatis (belum ada backend)."><div className="flex flex-wrap gap-2 mb-4">{Object.keys(all).map(x=><button key={x} onClick={()=>pick(x)} aria-pressed={k===x} className={`px-3 py-2 border ${k===x?"bg-navy text-ivory":"border-navy/30"}`}>{x}</button>)}</div>
<label htmlFor="j" className="sr-only">Data JSON</label><textarea id="j" value={t} onChange={e=>st(e.target.value)} rows={18} className="w-full font-mono text-sm border border-navy/30 p-3 bg-white"/>
{bad&&<p className="text-ruby text-sm">JSON tidak valid. Periksa tanda kutip dan koma.</p>}<button disabled={bad} onClick={dl} className="mt-3 bg-navy text-ivory px-6 py-3 disabled:opacity-40">Unduh JSON</button></Page>}
