
"use strict";
var $=function(id){return document.getElementById(id)};
var KEY="tousi138",histData=[],current=null,dlTimer=null,localBlob=null,localOrigName="";
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function parseUrl(u){u=(u||"").trim();if(!u)return{error:"Paste a URL first."};
 var m=u.match(/^(https?):\/\/([^\/\s:?#]+)([^\s]*)$/i);
 if(!m)return{error:"That does not look like a valid http(s) URL. Example: https://example.com/watch?v=demo"};
 var host=m[2].toLowerCase();
 if(host.indexOf(".")<0)return{error:"The host part (“"+host+"”) needs a domain like example.com."};
 return{host:host,path:m[3]||"/",url:u}}
function hashStr(s){var h=0;for(var i=0;i<s.length;i++){h=(h*31+s.charCodeAt(i))>>>0}return h}
function simulateMeta(url){var h=hashStr(url);var dur=45+(h%1800); /* 45s..~30min */
 var sizeMB=(dur*(0.4+(h%70)/50)).toFixed(1);
 return{durationSec:dur,sizeMB:parseFloat(sizeMB),
  title:"Simulated video "+(h%9000+1000)+" (metadata invented locally, not fetched)"}}
function fmtDur(s){var m=Math.floor(s/60),r=s%60;return m+":"+(r<10?"0":"")+r}
function msg(id,t,cls){var e=$(id);e.textContent=t;e.className="msg "+(cls||"")}
function saveHist(){try{localStorage.setItem(KEY,JSON.stringify(histData.slice(0,20)))}catch(e){}}
function renderHist(){if(!histData.length){$("histWrap").innerHTML='<div class="empty">No activity yet. Analyse a URL or re-save a local file and it will appear here.</div>';return}
 $("histWrap").innerHTML="<table><tr><th>When</th><th>What</th><th>Detail</th></tr>"+histData.map(function(h){
  return"<tr><td>"+esc(h.when)+"</td><td>"+esc(h.what)+"</td><td>"+esc(h.detail)+"</td></tr>"}).join("")+"</table>"}
function addHist(what,detail){histData.unshift({when:new Date().toLocaleString(),what:what,detail:detail});saveHist();renderHist()}
try{histData=JSON.parse(localStorage.getItem(KEY)||"[]")}catch(e){histData=[]}
$("analyseBtn").addEventListener("click",function(){var p=parseUrl($("url").value);
 $("url").classList.toggle("err",!!p.error);
 if(p.error){msg("urlMsg",p.error,"bad");$("result").classList.add("hidden");return}
 msg("urlMsg","Simulated analysis complete. Nothing was fetched from "+p.host+".","good");
 var meta=simulateMeta(p.url);current={url:p.url,host:p.host,meta:meta};
 $("thumbTitle").textContent=meta.title;$("kvSite").textContent=p.host;
 $("kvDur").textContent=fmtDur(meta.durationSec);$("kvSize").textContent="~"+meta.sizeMB+" MB";
 $("dlBar").style.width="0";$("dlTxt").textContent="Ready.";msg("dlMsg","","");
 $("result").classList.remove("hidden");addHist("Simulated analysis",p.host+" — "+meta.title)});
$("dlBtn").addEventListener("click",function(){if(!current||dlTimer)return;
 var pct=0,q=$("quality").value;$("dlBtn").disabled=true;$("cancelBtn").classList.remove("hidden");
 msg("dlMsg","","");
 dlTimer=setInterval(function(){pct+=2+Math.random()*5;
  if(pct>=100){pct=100;clearInterval(dlTimer);dlTimer=null;
   $("dlBtn").disabled=false;$("cancelBtn").classList.add("hidden");
   $("dlTxt").textContent="Simulated download finished ("+q+").";
   msg("dlMsg","Simulation over — no file was downloaded, because this demo cannot fetch videos from websites. Use section 2 to re-save a file you already own.","bad");
   addHist("Simulated download",current.host+" at "+q+" (no file produced)")}
  $("dlBar").style.width=pct+"%";
  if(pct<100)$("dlTxt").textContent="Simulating… "+Math.floor(pct)+"% of ~"+current.meta.sizeMB+" MB ("+q+")"},160)});
$("cancelBtn").addEventListener("click",function(){if(dlTimer){clearInterval(dlTimer);dlTimer=null}
 $("dlBtn").disabled=false;$("cancelBtn").classList.add("hidden");
 $("dlTxt").textContent="Cancelled.";msg("dlMsg","Simulated download cancelled.","")});
$("localFile").addEventListener("change",function(){var f=this.files&&this.files[0];
 if(!f){localBlob=null;$("saveBtn").disabled=true;return}
 localBlob=f;localOrigName=f.name;
 if(!$("saveName").value.trim())$("saveName").value=f.name.replace(/(\.[^.]+)$/,"-copy$1");
 $("saveBtn").disabled=false;
 msg("localMsg","Selected “"+f.name+"” ("+(f.size/1048576).toFixed(2)+" MB). It stays on this device.","good")});
$("saveBtn").addEventListener("click",function(){if(!localBlob){msg("localMsg","Choose a local file first.","bad");return}
 var name=$("saveName").value.trim();
 if(!name){msg("localMsg","Enter a file name for the copy.","bad");$("saveName").classList.add("err");return}
 $("saveName").classList.remove("err");
 var a=document.createElement("a");a.href=URL.createObjectURL(localBlob);a.download=name;a.click();
 setTimeout(function(){URL.revokeObjectURL(a.href)},800);
 msg("localMsg","Saved a copy as “"+name+"” (real local re-save).","good");
 addHist("Local re-save",localOrigName+" to "+name)});
$("clearHist").addEventListener("click",function(){histData=[];saveHist();renderHist()});
renderHist();
window.APP={parseUrl:parseUrl,simulateMeta:simulateMeta,fmtDur:fmtDur,hashStr:hashStr};
