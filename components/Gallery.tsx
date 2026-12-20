"use client";import {useState,useEffect} from "react";import {gallery} from "@/lib/data";
export default function Gallery(){const[c,sc]=useState("Semua");const[o,so]=useState<number|null>(null);const cats=["Semua",...Array.from(new Set(gallery.map(g=>g.cat)))];
const r=gallery.filter(g=>c==="Semua"||g.cat===c);const it=gallery.find(g=>g.id===o);
useEffect(()=>{const f=(e:KeyboardEvent)=>e.key==="Escape"&&so(null);addEventListener("keydown",f);return()=>removeEventListener("keydown",f)},[]);
return<div><p className="mb-6 text-sm">Foto anak hanya boleh dipublikasikan dengan persetujuan yang sesuai.</p>
<div className="flex flex-wrap gap-2 mb-6">{cats.map(x=><button key={x} onClick={()=>sc(x)} aria-pressed={c===x} className={`px-3 py-2 border ${c===x?"bg-navy text-ivory border-navy":"border-navy/30"}`}>{x}</button>)}</div>
<div className="columns-2 md:columns-3 gap-4">{r.map(g=><button key={g.id} onClick={()=>so(g.id)} style={{height:g.h}} className="mb-4 w-full bg-gradient-to-br from-navy/10 to-gold/20 border border-navy/10 flex items-end p-3 text-left text-sm break-inside-avoid">{g.cap}</button>)}</div>
{it&&<div role="dialog" aria-modal="true" aria-label={it.cap} className="fixed inset-0 z-50 bg-navy/95 flex flex-col items-center justify-center p-6 text-ivory"><div className="w-full max-w-3xl h-[60vh] bg-ivory/10 border border-gold/40"/><p className="mt-4">{it.cap}</p><button autoFocus onClick={()=>so(null)} className="mt-4 border border-gold px-4 py-2">Tutup</button></div>}</div>}
