(function(root){
'use strict';
function assess(severity, likelihood){
  if(![1,2,3].includes(severity)||![1,2,3].includes(likelihood)) throw new RangeError('Scores must be 1, 2 or 3.');
  const score=severity*likelihood;
  return {score, priority:severity===3||score>=6?'High':score>=3?'Medium':'Lower'};
}
function cell(v){let s=String(v??''); if(/^[\s\uFEFF]*[=+@-]|^[\t\r\n]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';}
function toCSV(rows){const keys=['step','category','hazard','severity','likelihood','score','priority','control','rationale'];return '\uFEFF'+[keys.join(','),...rows.map(r=>keys.map(k=>cell(r[k])).join(','))].join('\r\n')+'\r\n';}
const api={assess,toCSV}; if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.HACCP=api;
})(typeof globalThis!=='undefined'?globalThis:this);
