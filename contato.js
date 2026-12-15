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
  // Só confirma quando o script responde. Sem resposta legível, avisa em vez de prometer.
  try{
    const r=await fetch(ENDPOINT,{method:'POST',body:d});
    const t=await r.text();
    if(!r.ok||/"(ok|success)"\s*:\s*false|"(result|status)"\s*:\s*"err/i.test(t))say('Não foi possível enviar agora. Tente de novo em instantes ou chame no Instagram @igoquaresma.seg.',1);
    else{f.reset();say('Recebido! Entraremos em contato em até 1 dia útil.')}
  }catch(err){
    if(!navigator.onLine)say('Você está sem conexão. Seu texto continua aqui: tente de novo quando voltar.',1);
    else say('Enviamos seu contato, mas não conseguimos confirmar o recebimento. Se não respondermos em 1 dia útil, chame no Instagram @igoquaresma.seg.',1);
  }
  go.disabled=false;
});
}
