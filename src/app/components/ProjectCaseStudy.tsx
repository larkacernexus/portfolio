'use client';
import RepositoryLinks from './RepositoryLinks';
import {useState} from 'react';
import {projects} from './projectData';
type Project = (typeof projects)[number];
import {deviceGalleries} from './deviceGalleries';
const deviceFilters = ['All devices','Desktop','Laptop','Tablet','Mobile'] as const;
type DeviceFilter = (typeof deviceFilters)[number];
export default function ProjectCaseStudy({project:p,onPrevious,onNext}:{project:Project;onPrevious?:()=>void;onNext?:()=>void}){
 const gallery=deviceGalleries[p.id];
 const isCBI=Boolean(gallery);
 const allImages=Array.from(new Set([p.image,...p.images].filter(Boolean)));
 const [device,setDevice]=useState<DeviceFilter>('All devices');
 const [selected,setSelected]=useState(0);
 const entries=gallery?.filter(x=>device==='All devices'||x.device===device) || [];
 const images=gallery?entries.map(x=>x.src):allImages;
 const active=images[selected] || images[0];
 const previewLabel=(src:string)=>{const item=gallery?.find(x=>x.src===src);return item?`${item.title} · ${item.device}`:src;};
 const index=projects.findIndex(x=>x.id===p.id);
 return <article className="case-study">
 <header className="case-heading"><div className="case-eyebrow">SELECTED WORK / {String(index+1).padStart(2,'0')}</div><div className="case-status">{p.category} <span>·</span> {p.statusLabel}</div><h1 id="case-title">{p.title}</h1><p>{p.description}</p><RepositoryLinks project={p}/>{p.liveUrl&&<a className="case-action" href={p.liveUrl} target="_blank" rel="noopener noreferrer">Visit live project ↗</a>}</header>
 <div className="case-meta">{[['Client / context',p.client],['Platform',p.category],['Deployment',p.deployment],['Status',p.statusLabel]].map(([label,value])=><div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div>
 {images.length>0&&<section className={`case-gallery${isCBI?' case-device-gallery':''}`} aria-label="Project gallery">
 <div className="case-gallery-bar"><span>PROJECT VISUALS</span><span>{String(selected+1).padStart(2,'0')} / {String(images.length).padStart(2,'0')}</span></div>
 {isCBI&&<div className="case-device-filters" role="group" aria-label="Filter previews by screen size">{deviceFilters.filter(option=>option==='All devices'||gallery?.some(x=>x.device===option)).map(option=><button key={option} type="button" aria-pressed={device===option} onClick={()=>{setDevice(option);setSelected(0)}}>{option}</button>)}</div>}
 <div className={`case-image${false?' case-image-portrait':''}`}><img src={active} alt={`${p.title} — ${isCBI?previewLabel(active):active.endsWith('.svg')?'cover artwork':`screenshot ${selected+1}`}`} /></div>
 {isCBI&&<div className="case-device-caption" aria-live="polite"><span>{previewLabel(active)}</span><a href={active} target="_blank" rel="noopener noreferrer">Open full resolution ↗</a></div>}
 {gallery&&<p className="case-preview-note" style={{padding:"0 20px"}}>{entries[selected]?.note}. Device frame is presentation artwork.</p>}
 {images.length>1&&<div className="case-thumbs" aria-label="Choose project screenshot">{images.map((src,i)=><button type="button" key={src} aria-label={isCBI?`View ${previewLabel(src)}`:`View image ${i+1}`} aria-pressed={i===selected} onClick={()=>setSelected(i)}><img src={src} alt="" loading="lazy"/>{isCBI&&<span>{previewLabel(src)}</span>}</button>)}</div>}
 </section>}
 {['elementary-school-website','bright-smile-dental-system','sda-school-system','larkacer-nexus-studio'].includes(p.id)&&<p className="case-preview-note">{p.id==='elementary-school-website'?'Development previews of the redesigned source (static motion substitutes and fallback fonts); the existing website link may still show an earlier version.':p.id==='sda-school-system'?'Public website layout preview; local school management application, deployment pending.':'Development interface previews, not verified production screenshots.'}</p>}
 {['buhaykaya','creator-compass'].includes(p.id)&&<p className="case-preview-note">{p.id==='buhaykaya'?'Development screenshots from the local household and fitness interfaces with illustrative meal data; not verified production screenshots.':'Development previews from the V4 source with online requests disabled; displayed local dishes are not verified trends.'}</p>}
 {p.id==='cbi-grade-system'&&<p className="case-preview-note">Development interface previews rendered at desktop, tablet and mobile viewport sizes from the revised CBI source and blue-and-gold stylesheet using static markup, illustrative demo data, substitute icons and fallback fonts. Device frames are presentation artwork. These are not live production screenshots or verification of backend workflows. Source repository is private.</p>}
 {['tableserve','daywise','nexus-jarvis'].includes(p.id)&&<p className="case-preview-note">Original project cover artwork, not an application screenshot.</p>}
 <div className="case-body"><section><div className="case-eyebrow">01 / OVERVIEW</div><h2>About the project</h2><p>{p.fullDescription}</p></section><section><div className="case-eyebrow">02 / ENGINEERING</div><h2>Technology stack</h2><div className="case-tech">{p.tech.map(t=><span key={t}>{t}</span>)}</div></section><section><div className="case-eyebrow">03 / CAPABILITIES</div><h2>Key features</h2><ul className="case-features">{p.features.map((f,i)=><li key={f}><span>{String(i+1).padStart(2,'0')}</span>{f}</li>)}</ul></section><section><div className="case-eyebrow">04 / DEVELOPMENT</div><h2>Challenges</h2><p>{p.challenges}</p><h2>Outcome</h2><p>{p.outcome}</p></section></div>
 {(onPrevious||onNext)&&<footer className="case-pagination"><button onClick={onPrevious} disabled={!onPrevious}>← Previous project</button><button onClick={onNext} disabled={!onNext}>Next project →</button></footer>}
 </article>
}
