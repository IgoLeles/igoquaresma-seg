{
const ENDPOINT='https://script.google.com/macros/s/AKfycbxG4wgN1NzRgIj--eLFsahrhIPr_xHTqFB5Cgq2SkY1fIK8cgOAzAzwsp2iN3VHGNnO/exec';
const $=id=>document.getElementById(id);
const f=$('f'),msg=$('msg'),go=$('go');
const say=(t,err)=>{msg.textContent=t;msg.className=err?'err':''};
document.querySelectorAll('[data-svc]').forEach(a=>a.addEventListener('click',()=>{$('svc').value=a.dataset.svc}));
f.addEventListener('submit',async e=>{
  e.preventDefault();
  if(!$('nome').value.trim()){say('Preencha seu nome.',1);$('nome').focus();return}
  if(!$('tel').value.trim()&&!$('email').value.trim()){say('Informe um telefone ou e-mail para retorno.',1);$('tel').focus();return}
  const d=new URLSearchParams();
  ['nome','empresa','tel','email','perfil','svc','det','site'].forEach(k=>d.append(k,$(k).value.trim().slice(0,2000)));
  go.disabled=true;say('Enviando...');
  try{
    await fetch(ENDPOINT,{method:'POST',mode:'no-cors',body:d});
    f.reset();say('Recebido! Entraremos em contato em até 1 dia útil.');
  }catch(err){say('Não foi possível enviar agora. Tente de novo em instantes.',1)}
  go.disabled=false;
});
}
