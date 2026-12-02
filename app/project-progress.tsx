import {milestones,usage} from './progress';
import {projects} from './projects';

export function RouteShowcase(){
 const project=projects.find(p=>p.id==='rpa')!;
 return <article className="route-showcase" aria-labelledby="route-showcase-title">
   <div>
    <p className="eyebrow">LOGISTICS AUTOMATION / 重点项目</p>
    <h3 id="route-showcase-title"><a href="./projects/rpa/">{project.title}</a></h3>
    <p>定时检查运单轨迹，只补缺失节点，保存后逐条回读确认。</p>
    <div className="route-showcase-links"><a href="./projects/rpa/">项目详情</a><a href={project.links?.[0]?.url} target="_blank" rel="noreferrer">打开系统</a></div>
   </div>
   <dl className="route-scale" aria-label="路由规模与验证口径">
    <div><dt>真实运单只读核验</dt><dd>1,000 <small>票</small></dd></div>
    <div><dt>下一阶段监控目标</dt><dd>2,000 <small>票</small></dd></div>
    <div className="route-scale-note"><dd>2,000 票已完成隔离压测，生产扩容待验收。</dd></div>
   </dl>
 </article>;
}


export function TokenStat(){
 return <div className="progress-token" aria-label={usage.label}>
  <strong>{usage.amount}</strong>
  <div><b>{usage.label}</b><small>{usage.source} · <time dateTime={usage.date}>{usage.date}</time></small></div>
 </div>;
}

export function ProjectProgress(){
 return <section id="progress" className="section progress-section" aria-labelledby="progress-title">
  <div className="progress-heading">
   <div><p className="eyebrow">RECENT PROJECTS / 2026</p><h2 id="progress-title">近期项目与成果</h2><p>2026 年 9 月 22 日至 12 月 2 日的交付、验证与研究记录。</p></div>
   <TokenStat/>
  </div>
  <div className="progress-grid">{milestones.map(m=><article className="progress-card" key={m.project}>
   <div className="progress-meta"><time dateTime={m.date}>{m.date}</time><span>{m.status}</span></div>
   <h3>{m.title}</h3><p>{m.result}</p>
   <div className="progress-links"><a href={`./projects/${m.project}/#recent-progress`}>项目进展 <span className="sr-only">· {m.title}</span></a>{m.proof&&<a href={m.proof[1]} target="_blank" rel="noreferrer">{m.proof[0]}</a>}</div>
  </article>)}</div>
 </section>;
}

export function CaseProgress({id}:{id:string}){
 const m=milestones.find(x=>x.project===id);
 if(!m)return null;
 return <section id="recent-progress" className="case-progress">
  <p className="eyebrow">RECENT MILESTONE / <time dateTime={m.date}>{m.date}</time></p>
  <span className="case-progress-status">{m.status}</span>
  <h2>{m.title}</h2><p>{m.result}</p><p>{m.detail}</p>
  {m.proof&&<a href={m.proof[1]} target="_blank" rel="noreferrer">{m.proof[0]}</a>}
 </section>;
}
