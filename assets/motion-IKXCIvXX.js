const e=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches,s=()=>e()?"auto":"smooth",r=o=>o?.scrollIntoView({behavior:s(),block:"start"});export{s as a,e as p,r as s};
