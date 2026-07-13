import Link from "next/link";
import { requireOwner } from "@/lib/owner";
import Editor from "./editor";
export const dynamic="force-dynamic";
async function Studio(){const user=await requireOwner("/studio");return <div className="protected-shell"><header className="protected-header"><Link className="brand" href="/">林间手记</Link><span>{user.displayName} · <a href="/signout-with-chatgpt?return_to=/">退出</a></span></header><main className="protected-main"><p className="eyebrow">PUBLISHING STUDIO</p><h1>今天，想记录什么？</h1><Editor/></main></div>}
export default function Page(){return <Studio/>}
