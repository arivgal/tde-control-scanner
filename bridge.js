/* TDE CONTROL: explicit one-use return to the opener. No network request. */
(()=>{'use strict';
 const send=document.getElementById('enviarTDE'), status=document.getElementById('estadoPuente'), input=document.getElementById('identificador');
 const q=new URLSearchParams(location.hash.slice(1));
 const nonce=q.get('nonce'), target=q.get('origin'), opener=window.opener;
 const keys=(d,k)=>d&&typeof d==='object'&&Object.keys(d).sort().join(',')===k.split(',').sort().join(',');
 let sameReferrer=false;try{sameReferrer=new URL(document.referrer).origin===target;}catch(_){/* no referrer: no automatic transfer */}
 if(q.get('v')!=='1'||!opener||!sameReferrer||!/^https:\/\/[a-z0-9-]+-script\.googleusercontent\.com$/.test(target||'')||!/^[a-f0-9]{32}$/.test(nonce||''))return;
 let ready=false,pending=false,closed=false;
 const valid=v=>v===v.trim()&&/^[A-Za-z0-9][A-Za-z0-9 ._\/-]{0,119}$/.test(v)&&!/^https?:/i.test(v);
 function state(t){status.hidden=false;status.textContent=t;}
 function listen(e){if(closed||e.source!==opener||e.origin!==target||!keys(e.data,'type,nonce')||e.data.nonce!==nonce)return;
  if(e.data.type==='TDE_SCAN_READY'&&!pending){ready=true;send.hidden=false;state('Conectado a TDE CONTROL. Confirma el código antes de enviarlo.');}
  if(e.data.type==='TDE_SCAN_ACCEPTED'&&pending){closed=true;send.disabled=true;state('Identificador recibido. Vuelve a TDE CONTROL.');window.removeEventListener('message',listen);window.close();}
 }
 window.addEventListener('message',listen);
 send.addEventListener('click',()=>{if(!ready||pending||closed)return;const value=input.value.trim();if(!valid(value)){state('Introduce o selecciona un identificador válido.');return;}pending=true;send.disabled=true;opener.postMessage({type:'TDE_SCAN_RESULT',nonce,value},target);state('Esperando confirmación de TDE CONTROL…');setTimeout(()=>{if(!closed){state('No se confirmó el retorno. Usa Copiar identificador y vuelve a TDE CONTROL.');send.hidden=true;}},4500);});
 const hello=()=>{if(!ready&&!closed)try{opener.postMessage({type:'TDE_SCAN_HELLO',nonce},target);}catch(_){}};hello();setTimeout(hello,450);setTimeout(hello,1500);setTimeout(()=>{if(!ready){state('No se ha podido enlazar con TDE CONTROL. Usa Copiar identificador.');}},3000);
})();
