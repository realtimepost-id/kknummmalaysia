"use client";import {useState} from "react";import Link from "next/link";import {articles} from "@/lib/data";
export default function Journal(){const[q,s]=useState("");const[c,sc]=useState("Semua");const cats=["Semua",...Array.from(new Set(articles.map(a=>a.cat)))];
const r=articles.filter(a=>(c==="Semua"||a.cat===c)&&(a.title+a.excerpt).toLowerCase().includes(q.toLowerCase()));
return<div><div className="flex flex-wrap gap-3 mb-8"><label className="sr-only" htmlFor="q">Cari artikel</label><input id="q" value={q} onChange={e=>s(e.target.value)} placeholder="Cari artikel" className="border border-navy/30 bg-white px-3 py-2 w-full sm:w-72"/>
{cats.map(x=><button key={x} onClick={()=>sc(x)} aria-pressed={c===x} className={`px-3 py-2 border ${c===x?"bg-navy text-ivory border-navy":"border-navy/30"}`}>{x}</button>)}</div>
{r.length===0?<p>Tidak ada artikel yang cocok. Ubah kata kunci atau pilih kategori lain.</p>:
<ul className="grid md:grid-cols-3 gap-8">{r.map(a=><li key={a.slug} className="border-t-2 border-gold pt-4"><p className="text-sm text-navy/60">{a.cat} · {a.date}</p><h2 className="font-serif text-xl mt-1"><Link href={`/jurnal/${a.slug}`} className="hover:text-ruby">{a.title}</Link></h2><p className="mt-2 text-sm">{a.excerpt}</p></li>)}</ul>}</div>}
