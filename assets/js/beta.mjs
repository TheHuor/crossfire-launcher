// Beta download gate. The code testers receive is also the password of the
// AES-encrypted ZIP, so the real protection is the encryption; this gate only
// keeps the direct link out of sight until a matching code is entered. The page
// stores the SHA-256 of the code, never the code itself.
export function normalizeBetaCode(value){return String(value??'').trim().toUpperCase();}

export async function sha256Hex(text,subtle=globalThis.crypto?.subtle){
 const digest=await subtle.digest('SHA-256',new TextEncoder().encode(text));
 return [...new Uint8Array(digest)].map(byte=>byte.toString(16).padStart(2,'0')).join('');
}

export async function isBetaCodeValid(value,expectedHash,subtle){
 const code=normalizeBetaCode(value);
 if(!code||!/^[0-9a-f]{64}$/.test(expectedHash||''))return false;
 return (await sha256Hex(code,subtle))===expectedHash;
}

export function initBetaGates(root,ui,subtle=globalThis.crypto?.subtle){
 root.querySelectorAll('[data-beta-gate]').forEach(form=>{
  const input=form.querySelector('input'),status=form.querySelector('[data-beta-status]'),link=form.querySelector('[data-beta-link]');
  form.addEventListener('submit',async event=>{
   event.preventDefault();
   if(!subtle){status.textContent=ui.betaCodeUnavailable;return;}
   if(await isBetaCodeValid(input.value,form.dataset.hash,subtle)){
    link.href=form.dataset.href;link.hidden=false;status.textContent=ui.betaCodeOk;link.focus();
   }else{
    link.hidden=true;link.removeAttribute('href');status.textContent=ui.betaCodeWrong;input.select();
   }
  });
 });
}
