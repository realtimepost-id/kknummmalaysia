"use client";import {useEffect,useState} from "react";import {site} from "@/lib/data";
export default function Countdown(){const[n,setN]=useState<number|null>(null);useEffect(()=>{setN(Date.now());const i=setInterval(()=>setN(Date.now()),1000);return()=>clearInterval(i)},[]);
if(!site.departureDate)return<p className="text-ivory/80">Tanggal keberangkatan belum dikonfirmasi. Atur di <code>lib/data.ts</code>.</p>;
if(n===null)return<p>Memuat…</p>;const d=Math.max(0,new Date(site.departureDate).getTime()-n);
const u=[["hari",Math.floor(d/864e5)],["jam",Math.floor(d/36e5)%24],["menit",Math.floor(d/6e4)%60],["detik",Math.floor(d/1e3)%60]];
return<div className="flex gap-6" role="timer">{u.map(([l,v])=><div key={l as string}><div className="font-serif text-4xl text-gold">{v}</div><div className="text-sm">{l}</div></div>)}</div>}
