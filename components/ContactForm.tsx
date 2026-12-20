"use client";import {useState} from "react";
export default function ContactForm(){const[e,se]=useState<Record<string,string>>({});const[ok,sok]=useState(false);
function sub(ev:React.FormEvent<HTMLFormElement>){ev.preventDefault();const f=new FormData(ev.currentTarget);const n=String(f.get("n")||"").trim(),m=String(f.get("m")||""),p=String(f.get("p")||"").trim();const x:Record<string,string>={};
if(n.length<2)x.n="Isi nama minimal 2 karakter.";if(!/^\S+@\S+\.\S+$/.test(m))x.m="Masukkan alamat email yang valid.";if(p.length<10)x.p="Tulis pesan minimal 10 karakter.";se(x);sok(Object.keys(x).length===0)}
const c="w-full border border-navy/30 bg-white px-3 py-2";
return<form onSubmit={sub} noValidate className="space-y-4 max-w-lg">
{[["n","Nama","text"],["m","Email","email"]].map(([k,l,t])=><div key={k}><label htmlFor={k} className="block text-sm mb-1">{l}</label><input id={k} name={k} type={t} className={c}/>{e[k]&&<p className="text-ruby text-sm mt-1">{e[k]}</p>}</div>)}
<div><label htmlFor="p" className="block text-sm mb-1">Pesan</label><textarea id="p" name="p" rows={5} className={c}/>{e.p&&<p className="text-ruby text-sm mt-1">{e.p}</p>}</div>
<button className="bg-navy text-ivory px-6 py-3">Validasi pesan</button>
{ok&&<p role="status" className="text-sm border-l-4 border-gold pl-3">Isian valid. Pengiriman belum aktif karena layanan penerima belum dikonfigurasi (lihat README).</p>}</form>}
