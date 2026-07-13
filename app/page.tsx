import Link from "next/link";

const notes = [
  { type: "日记", date: "07.06", title: "在雨后的杭州散步", text: "有些日子不需要结论，只需要被认真地经过。", tone: "mist" },
  { type: "开发记录", date: "06.28", title: "从零搭一座数字花园", text: "关于内容模型、长期维护，以及我为什么重新开始写博客。", tone: "code" },
  { type: "Vlog", date: "06.14", title: "城市醒来以前", text: "清晨五点的街道、早餐铺和一卷还没冲洗的胶片。", tone: "dawn" },
];

export default function Home() {
  return <>
    <header className="site-header">
      <Link className="brand" href="/">林间手记 <i>Smoke Li</i></Link>
      <nav aria-label="主导航">
        <Link href="/photo">影像</Link><Link href="/video">Vlog</Link><Link href="/diary">日记</Link><Link href="/development">开发记录</Link>
        <Link className="private-link" href="/knowledge">知识库 ↗</Link>
      </nav>
    </header>
    <main>
      <section className="hero">
        <p className="eyebrow">A VISUAL JOURNAL · HANGZHOU</p>
        <h1>把路过的光，<br/><em>留在这里。</em></h1>
        <div className="hero-grid">
          <div className="hero-photo" role="img" aria-label="雾气中的山林与远方"></div>
          <div className="hero-note"><span>VOL. 01 — 2026</span><p>照片、文字、代码，<br/>以及一些尚未完成的想法。</p><a href="#latest">向下翻阅 ↓</a></div>
        </div>
      </section>

      <section className="manifesto">
        <p>你好，我是 Smoke。</p><h2>我在杭州生活和创造。这里收藏镜头里的片刻、写给自己的日记，以及构建数字世界的过程。</h2>
        <a href="https://github.com/lixiyu2" target="_blank" rel="noreferrer">GitHub ↗</a>
        <a href="https://space.bilibili.com/7532013" target="_blank" rel="noreferrer">Bilibili ↗</a>
      </section>

      <section id="images" className="feature">
        <div className="section-heading"><span>01 / 精选影像</span><a href="#latest">查看全部</a></div>
        <div className="feature-photo" role="img" aria-label="湖边树影下的一辆自行车"></div>
        <div className="feature-caption"><h3>风从西湖的另一边来</h3><p>一组关于初夏、树影与缓慢生活的照片。</p><time>2026.07.02</time></div>
      </section>

      <section id="latest" className="latest">
        <div className="section-heading"><span>02 / 最近更新</span><span>随时间自然生长</span></div>
        <div className="cards">{notes.map((note, i) => <article className="story" id={i === 0 ? "diary" : i === 1 ? "dev" : "vlog"} key={note.title}>
          <div className={`story-image ${note.tone}`}><span>{note.date}</span></div>
          <div className="story-meta"><small>{note.type}</small><h3>{note.title}</h3><p>{note.text}</p><a href="/studio">阅读全文 →</a></div>
        </article>)}</div>
      </section>

      <section className="garden-tease"><span>PRIVATE GARDEN</span><h2>一座只对自己开放的<br/>知识花园。</h2><p>阅读笔记、灵感碎片、长期项目与彼此连接的想法。</p><Link href="/knowledge">进入私人知识库 →</Link></section>
    </main>
    <footer><div><b>林间手记</b><p>记录生活，也记录我如何理解世界。</p></div><div><a href="https://github.com/lixiyu2">GitHub</a><a href="https://lixiyu2.github.io/blog/">旧博客</a><a href="/studio">写作后台</a></div><small>© 2026 SMOKE LI · HANGZHOU</small></footer>
  </>;
}
