import Page from "@/components/Page";import Link from "next/link";import {notFound} from "next/navigation";import {articles} from "@/lib/data";
export function generateStaticParams(){return articles.map(a=>({slug:a.slug}))}
export default function P({params}:{params:{slug:string}}){const a=articles.find(x=>x.slug===params.slug);if(!a)notFound();const rel=articles.filter(x=>x.slug!==a.slug&&x.cat===a.cat||x.slug!==a.slug).slice(0,2);
const url=`${process.env.NEXT_PUBLIC_SITE_URL||""}/jurnal/${a.slug}`;
return<Page title={a.title} lead={`${a.cat} · ${a.date} · Artikel contoh`}><div className="max-w-2xl space-y-4 leading-relaxed">{a.body.map((b,i)=><p key={i}>{b}</p>)}
<p className="text-sm pt-4">Bagikan: <a className="underline" href={`https://wa.me/?text=${encodeURIComponent(a.title+" "+url)}`}>WhatsApp</a></p>
<h2 className="font-serif text-xl pt-6">Artikel terkait</h2><ul>{rel.map(r=><li key={r.slug}><Link className="underline" href={`/jurnal/${r.slug}`}>{r.title}</Link></li>)}</ul></div></Page>}
