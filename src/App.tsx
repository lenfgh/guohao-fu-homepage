import { useEffect, useRef, useState } from "react";
import { journey, publications, type Language } from "./data";

// The original key was also written on page load, even without an explicit choice.
const languageStorageKey = "guohao-site-language-v2";
const external = { target: "_blank", rel: "noreferrer noopener" };
const university = "https://www.bit.edu.cn/";
const email = "lenfu674@gmail.com";
const wechat = "QDZM5296";
const copy = {
  zh: {
    skip: "跳到正文", about: "关于我", papers: "论文", education: "教育经历",
    role: "本科生", school: "北京理工大学", photo: "傅国浩在冰瀑前",
    invitation: "这里记录了我参与的一些工作，欢迎交流想法，也欢迎分享你正在探索的问题。",
    contact: "联系方式", cv: "查看简历（PDF）", mail: "发送邮件", chat: "微信",
    lang: "语言选择", equal: "共同贡献", corresponding: "通讯作者",
    zoom: "放大查看", close: "关闭大图", prev: "上一张", next: "下一张",
    copy: "复制微信号", copied: "已复制", select: "请选中微信号复制",
    top: "回到顶部", view: "查看论文", schoolDetails: "徐特立学院 / 未来精工技术学院",
  },
  en: {
    skip: "Skip to content", about: "About Me", papers: "Publications", education: "Education",
    role: "Undergraduate Student", school: "Beijing Institute of Technology",
    photo: "Guohao Fu in front of an ice waterfall",
    invitation: "This page brings together some of the work I've contributed to. Feel free to get in touch and share what you're working on.",
    contact: "Contact", cv: "View CV (PDF)", mail: "Email me", chat: "WeChat",
    lang: "Language selection", equal: "Equal contribution", corresponding: "Corresponding author",
    zoom: "Enlarge figure", close: "Close figure", prev: "Previous figure", next: "Next figure",
    copy: "Copy WeChat ID", copied: "Copied", select: "Select the ID to copy",
    top: "Back to top", view: "View paper", schoolDetails: "Xu Teli School / School of Future Precision Technology",
  },
} as const;

function Icon({ name }: { name: "email" | "cv" | "github" | "wechat" | "close" | "prev" | "next" | "zoom" }) {
  if (name === "github" || name === "wechat") {
    return <span className={`icon icon-${name}`} aria-hidden="true" />;
  }
  const paths = {
    email: <><rect x="2" y="4.5" width="20" height="15" rx="2" /><path d="m3 6 9 7 9-7" /></>,
    cv: <><path d="M5 2h10l4 4v16H5zM14.5 2v5H19" /><path d="M10.7 12.6a2.25 2.25 0 1 0 0 3.8m1.5-4.2 1.85 4.5 1.85-4.5" /></>,
    close: <path d="m5 5 14 14M19 5 5 19" />,
    prev: <path d="m15 5-7 7 7 7" />,
    next: <path d="m9 5 7 7-7 7" />,
    zoom: <><circle cx="10.5" cy="10.5" r="6.75"/><path d="M8 10.5h5m-2.5-2.5v5m5 3 5 5"/></>,
  };
  return <svg className="icon" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{paths[name]}</svg>;
}

function Profile({ language }: { language: Language }) {
  const c = copy[language];
  const [copyState, setCopyState] = useState<"copy" | "copied" | "select">("copy");
  const popover = useRef<HTMLDivElement>(null);
  const handle = useRef<HTMLElement>(null);
  async function copyId() {
    try {
      await navigator.clipboard.writeText(wechat);
      setCopyState("copied");
    } catch {
      if (handle.current) window.getSelection()?.selectAllChildren(handle.current);
      setCopyState("select");
    }
  }
  return (
    <header className="profile" id="contact">
      <a className="portrait" href="#top" aria-label="Guohao Fu">
        <img src="guohao-waterfall.jpg" alt={c.photo} width="128" height="128" fetchPriority="high" />
      </a>
      <div className="identity">
        <h1 lang="en">Guohao Fu<span lang="zh-CN">傅国浩</span></h1>
        <p className="role">{c.role}</p>
        <a className="school" href={university} {...external}>{c.school}</a>
        <a className="mail-address" href={`mailto:${email}`}>{email}</a>
      </div>
      <nav className="social" aria-label={c.contact}>
        <a href="guohao-fu-cv.pdf" aria-label={c.cv} title={c.cv} {...external}><Icon name="cv" /></a>
        <a href="https://github.com/lenfgh" title="GitHub" aria-label="GitHub" {...external}><Icon name="github" /></a>
        <a href={`mailto:${email}`} title={c.mail} aria-label={c.mail}><Icon name="email" /></a>
        <button type="button" popoverTarget="wechat" onClick={() => setCopyState("copy")} aria-label={c.chat} title={c.chat}>
          <Icon name="wechat" />
        </button>
      </nav>
      <div ref={popover} id="wechat" popover="auto" className="wechat-card">
        <span>{c.chat}</span>
        <button type="button" className="popup-close" onClick={() => popover.current?.hidePopover()} aria-label={language === "zh" ? "关闭" : "Close"}><Icon name="close" /></button>
        <code ref={handle}>{wechat}</code>
        <button className="resource" type="button" onClick={copyId} aria-live="polite">{c[copyState]}</button>
      </div>
    </header>
  );
}

function Papers({ language }: { language: Language }) {
  const c = copy[language];
  const viewer = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState(0);
  const paper = publications[current];
  const step = (direction: number) => setCurrent(value =>
    (value + direction + publications.length) % publications.length);

  return (
    <section id="publications" aria-labelledby="papers-title">
      <div className="section-title">
        <h2 id="papers-title">{c.papers}</h2>
        <p className="author-note"><sup>#</sup> {c.equal} <span>·</span> <sup>*</sup> {c.corresponding}</p>
      </div>
      <ol className="bibliography">
        {publications.map((p, i) => (
          <li key={p.index}>
            <article className="publication" id={p.shortName.toLowerCase()} aria-labelledby={`paper-${p.index}`}>
              <button className="teaser" type="button" aria-label={`${c.zoom} · ${p.shortName}`} aria-haspopup="dialog"
                onClick={() => { setCurrent(i); viewer.current?.showModal(); }}>
                <img src={p.figure} alt={p.alt[language]} loading={i < 2 ? "eager" : "lazy"} />
                <span className="badge" aria-hidden="true">{p.badge}</span>
                <span className="enlarge"><Icon name="zoom" /></span>
              </button>
              <div className="record" lang="en">
                <h3 id={`paper-${p.index}`}><a href={p.links[0].href} {...external}>{p.title}</a></h3>
                <p className="authors">{p.authors}</p>
                <p className="venue"><em>{p.venue[language]}</em></p>
                <div className="resources">
                  {p.links.map(link => <a key={link.label} className="resource" href={link.href} {...external}>{link.label}</a>)}
                </div>
              </div>
            </article>
          </li>
        ))}
      </ol>
      <dialog ref={viewer} aria-labelledby="figure-title" className="viewer"
        onKeyDown={event => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
        onClick={event => { if (event.target === event.currentTarget) viewer.current?.close(); }}>
        <div className="viewer-body">
          <div className="viewer-top">
            <h3 id="figure-title">{paper.shortName} <em>{paper.venue[language]}</em></h3>
            <button type="button" onClick={() => viewer.current?.close()} aria-label={c.close}><Icon name="close" /></button>
          </div>
          <img className="large-figure" alt={paper.alt[language]} src={paper.figure} />
          <div className="viewer-bottom">
            <a href={paper.links[0].href} {...external}>{c.view}</a>
            <button type="button" onClick={() => step(-1)} aria-label={c.prev}><Icon name="prev" /></button>
            <span aria-live="polite">{current + 1} / {publications.length}</span>
            <button type="button" onClick={() => step(1)} aria-label={c.next}><Icon name="next" /></button>
          </div>
        </div>
      </dialog>
    </section>
  );
}

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const c = copy[language];

  useEffect(() => {
    try {
      if (localStorage.getItem(languageStorageKey) === "zh") setLanguage("zh");
    } catch { /* The offline version also works without storage. */ }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
  }, [language]);

  function changeLanguage(value: Language) {
    setLanguage(value);
    try { localStorage.setItem(languageStorageKey, value); } catch { /* Optional preference. */ }
  }

  return (
    <div className="site" data-language={language} id="top">
      <a className="skip-link" href="#content">{c.skip}</a>
      <Profile language={language} />
      <main id="content" tabIndex={-1}>
        <section id="about" aria-labelledby="about-title">
          <div className="section-title">
            <h2 id="about-title">{c.about}</h2>
            <div className="language-switch" role="group" aria-label={c.lang}>
              <button type="button" lang="en" onClick={() => changeLanguage("en")} aria-pressed={language === "en"}>EN</button>
              <span aria-hidden="true">/</span>
              <button type="button" lang="zh-CN" onClick={() => changeLanguage("zh")} aria-pressed={language === "zh"}>中文</button>
            </div>
          </div>
          <div className="intro-description">
            {language === "zh" ?
              <p>我的研究兴趣包括<strong>多模态学习</strong>、<strong>具身智能</strong>与 <strong lang="en">AI for Science</strong>。</p> :
              <p>My research interests include <strong>multimodal learning</strong>, <strong>embodied AI</strong>, and <strong>AI for Science</strong>.</p>}
            <p>{c.invitation}</p>
          </div>
        </section>
        <Papers language={language} />
        <section id="journey" aria-labelledby="education-title">
          <h2 id="education-title">{c.education}</h2>
          {journey.map(entry => (
            <div className="education" key={entry.date.en}>
              <a href={university} {...external} aria-label={c.school}>
                <img src="bit-emblem.png" width="72" height="72" alt={c.school}/>
              </a>
              <div>
                <p><strong>{c.school}</strong> <span className="date">({entry.date[language]})</span></p>
                <p>{c.schoolDetails}</p>
                <p>{entry.title[language]}</p>
              </div>
            </div>
          ))}
        </section>
        <footer>
          <span>© 2026 Guohao Fu</span>
          <a href="#top">{c.top}</a>
        </footer>
      </main>
    </div>
  );
}
