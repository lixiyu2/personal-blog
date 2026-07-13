import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublishedBySlug } from "@/lib/posts";
export const dynamic="force-dynamic";
const labels:Record<string,string>={photo:"影像",video:"Vlog",diary:"日记",development:"开发记录"};
export default async function PostPage({params}:{params:Promise<{slug:string}>}){const{slug}=await params;const post=await getPublishedBySlug(slug);if(!post)notFound();return <div className="reader-shell"><header className="site-header"><Link className="brand" href="/">林间手记</Link><Link href={`/${post.type}`}>返回{labels[post.type]}</Link></header><article className="reader"><p className="eyebrow">{labels[post.type]} · {new Date(post.created_at).toLocaleDateString("zh-CN")}</p><h1>{post.title}</h1>{post.excerpt&&<p className="reader-lead">{post.excerpt}</p>}<div className="reader-body">{post.body.split("\n").map((line,i)=>line?<p key={i}>{line}</p>:<br key={i}/>)}</div><div className="reader-tags">{JSON.parse(post.tags||"[]").map((tag:string)=><span key={tag}>#{tag}</span>)}</div></article></div>}
