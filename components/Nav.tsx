"use client";
import Link from "next/link";import Image from "next/image";import {useState} from "react";import {Menu,X} from "lucide-react";
const L=[["/tentang","Tentang"],["/penang","Penang"],["/mitra","Mitra"],["/program","Program"],["/tim","Tim"],["/linimasa","Linimasa"],["/jurnal","Jurnal"],["/galeri","Galeri"],["/dokumentasi","Luaran"],["/kontak","Kontak"]];
export default function Nav(){const[o,s]=useState(false);return(
<header className="sticky top-0 z-40 bg-ivory/95 backdrop-blur border-b border-navy/10">
<div className="mx-auto max-w-6xl flex items-center justify-between px-5 py-2">
<Link href="/" className="flex items-center gap-3 font-serif text-navy" aria-label="Beranda"><Image src="/logo.jpg" alt="Logo KKN Malaysia UMM 2027" width={48} height={48} className="mix-blend-multiply"/><span className="hidden sm:block leading-tight">KKN Internasional<br/>Malaysia UMM 2027</span></Link>
<nav aria-label="Utama" className="hidden lg:flex gap-5 text-sm">{L.map(([h,t])=><Link key={h} href={h} className="hover:text-ruby">{t}</Link>)}</nav>
<button className="lg:hidden p-2" aria-expanded={o} aria-label={o?"Tutup menu":"Buka menu"} onClick={()=>s(!o)}>{o?<X/>:<Menu/>}</button></div>
{o&&<nav aria-label="Menu seluler" className="lg:hidden border-t border-navy/10 px-5 py-3 grid grid-cols-2 gap-2">{L.map(([h,t])=><Link key={h} href={h} onClick={()=>s(false)} className="py-2">{t}</Link>)}</nav>}
</header>)}
