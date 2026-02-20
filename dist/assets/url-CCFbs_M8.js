const r="http://localhost:5000/api",e=r.replace(/\/api\/?$/,"");function i(t){return t?t.startsWith("http")?t:t.startsWith("/")?`${e}${t}`:`${e}/${t}`:""}export{i as r};
