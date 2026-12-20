export default function Page({title,lead,children}:{title:string;lead?:string;children:React.ReactNode}){return(
<div><section className="bg-navy text-ivory"><div className="mx-auto max-w-6xl px-5 py-16"><h1 className="font-serif text-4xl md:text-5xl rise">{title}</h1>{lead&&<p className="mt-4 max-w-2xl text-ivory/80">{lead}</p>}<div className="mt-6 h-1 w-20 bg-gold"/></div></section>
<div className="mx-auto max-w-6xl px-5 py-12">{children}</div></div>)}
export const Demo=()=><p className="mb-8 border-l-4 border-gold bg-gold/10 px-4 py-2 text-sm">Konten demo. Ganti dengan informasi terverifikasi di <code>lib/data.ts</code>.</p>;
