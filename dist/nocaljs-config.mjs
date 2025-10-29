import{component as t,css as e,state as o,tags as a}from"https://cdn.jsdelivr.net/gh/nocaljs/nocaljs@cdn/dist/nocaljs.mjs";const{div:n,label:i,input:l,select:r,option:s,style:c,span:u,link:p}=a(),d=e`
    .floating-ui {
        display: flex;
        flex-direction: column;
        position: fixed;
        background-color: white;
        border: 1px solid #333;
        box-shadow: 4px 4px 0;
        z-index: 1000;
        max-width: 500px;
        min-width: 320px;
        margin: 10px;
    }

    .floating-ui .header {
        background-color: #aaa;
        padding: 10px;
        justify-content: space-between;
        cursor: pointer;
    }

    .floating-ui .content {
        overflow: hidden;
        padding: 8px;
    }

    .floating-ui[data-position="bottom-left"] .header {
        order: 2;
    }
    
    .floating-ui[data-position="bottom-right"] .header {
        order: 2;
    }

    .floating-ui[data-position="top-left"] .header {
        order: -1;
    }

    .floating-ui[data-position="top-right"] .header {
        order: -1;
    }
    
    .floating-ui[data-position="top-left"] {
        top: 0;
        left: 0;
    }

    .floating-ui[data-position="top-right"] {
        top: 0;
        right: 0;
    }

    .floating-ui[data-position="bottom-left"] {
        bottom: 0;
        left: 0;
    }

    .floating-ui[data-position="bottom-right"] {
        bottom: 0;
        right: 0;
    }

    .form-grid {
        display: grid;
        grid-template-columns: 140px 1fr;
        row-gap: 0.5em;
        align-items: center;
    }

    .align-left {
        justify-self: start;
    }
    
    .separator {
        grid-column: 1 / -1;
        text-align: center;
        border-bottom: 1px solid #ccc;
    }
`;function f(e,{position:a="top-right",open:i=!1}={}){const l=new Map,r=[],s=(...t)=>{let e=0;return new Proxy({},{get(a,i){const s=[];for(;e<t.length&&"separator"===t[e].type;)s.push(n({class:"separator"},u(t[e].label))),e++;const c=t[e++],p=o(c.default);let d;switch(r.push(p),c.type){case"bool":d=m(i,c.label,p);break;case"range":d=b(i,c.label,c.min,c.max,c.step,p);break;case"color":d=v(i,c.label,p);break;case"text":d=h(i,c.label,p);break;case"choice":c.multiple&&(p.value=[c.default]),d=g(i,c.label,c.options,p,c.multiple)}return s.length>0&&(d=[...s,d]),l.set(i,d),p}})};return s.dom=t("config-ui",(t,r)=>{const s=o(i);return[p({rel:"stylesheet",href:"https://cdn.jsdelivr.net/gh/nocaljs/nocaljs@cdn/dist/nocaljs.css",type:"text/css"}),c(d),n({class:"floating-ui","data-position":a},n({class:"header",onclick:()=>s.value=!s.value},u(e),u({style:"float: right;"},()=>s.value?"▲":"▼")),n({class:"content",style:()=>"display: "+(s.value?"block":"none")},n({class:"form-grid"},...Array.from(l.values()))))]}),s}function g(t,e,o,a,n=!1){const l=[];for(const[t,e]of Object.entries(o)){const o=s({value:t},e);e===a.value&&o.setAttribute("selected",!0),l.push(o)}const c=r({name:t,oninput:t=>{const e=Array.from(t.target.selectedOptions).map(t=>t.value);a.value=n?e:e[0]}},l);return n&&(c.setAttribute("multiple",!0),c.setAttribute("size",l.length>4?4:l.length)),[i({for:t},e),c]}function h(t,e,o){return[i({for:t},e),l({type:"text",name:t,value:o,oninput:t=>o.value=t.target.value})]}function m(t,e,o){return[i({for:t},e),l({class:"align-left",type:"checkbox",name:t,checked:(t,e)=>{t.checked=o.value},onchange:t=>o.value=t.target.checked})]}function b(t,e,o,a,r,s){return[i({for:t},e),n(l({type:"range",name:t,min:o,max:a,step:r,value:s.value,oninput:t=>s.value=t.target.value}))]}function v(t,e,o){return[i({for:t},e),l({type:"color",name:t,value:o.value,oninput:t=>o.value=t.target.value})]}export{m as bool,g as choice,v as color,f as config,b as range,h as text};