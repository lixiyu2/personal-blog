import Link from "next/link";
import { requireOwner } from "@/lib/owner";
export const dynamic="force-dynamic";
async function Knowledge(){const user=await requireOwner("/knowledge");return <div className="protected-shell"><header className="protected-header"><Link className="brand" href="/">林间手记</Link><span>仅 {user.displayName} 可见 · <Link href="/studio">新建条目</Link></span></header><main className="protected-main"><p className="eyebrow">PRIVATE KNOWLEDGE GARDEN</p><h1>想法在这里<br/>彼此连接。</h1><div className="kb-grid"><aside className="panel"><input aria-label="搜索知识库" placeholder="搜索知识库…"/><h2>目录</h2><ul><li>⌁ 收件箱</li><li>⌁ 阅读笔记</li><li>⌁ 开发与工具</li><li>⌁ 长期项目</li><li>⌁ 灵感碎片</li></ul></aside><section className="panel"><span className="eyebrow">最近生长</span><h2>知识库还是空的</h2><p>去写作后台创建第一条知识笔记。条目会始终保持私密，并支持标签与相互链接。</p><Link href="/studio">创建第一条笔记 →</Link></section></div></main></div>}
export default function Page(){return <Knowledge/>}
