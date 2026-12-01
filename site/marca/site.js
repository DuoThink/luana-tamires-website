document.addEventListener('submit',event=>{
 const form=event.target;
 if(!(form instanceof HTMLFormElement))return;
 event.preventDefault();
 event.stopImmediatePropagation();
 for(const field of form.querySelectorAll('input[required],textarea[required]')){
   field.setCustomValidity(field.value.trim()?'':'Preencha este campo.');
   field.addEventListener('input',()=>field.setCustomValidity(''),{once:true});
 }
 if(!form.reportValidity())return;
 let status=form.querySelector('[data-confirmacao]');
 if(!status){status=document.createElement('p');status.dataset.confirmacao='';status.setAttribute('role','status');form.append(status);}
 status.textContent='Simulação concluída. Nenhuma mensagem foi enviada.';
 form.reset();
},true);

const projectImages={"6l7Da9qTYhPbRFXKlugQNRpYw.png": "/marca/jantar-natural-1254.webp", "yj4hQrefxxBFW0Ufjf2xhuotsQw.png": "/marca/estar-integrado-1080.webp", "gwYR9pkdV5elJ8Z32pFpUtQo4.jpg": "/marca/loja-detalhes-1440.webp", "fDSVxYTVVbTlj0JxdJ8eUoy70I.jpg": "/marca/vitrine-1440.webp", "NqPD8iCCf1WMMudWudyO8AsRg.png": "/marca/quarto-luz-1536.webp", "ej5ajUIBJt9Lrhjr4WhDbU3agYA.jpg": "/marca/estante-1079.webp", "h6cbuTOLWdLsD0HIyX7kU6ME0Y.png": "/marca/estar-minimalista-1536.webp", "fCOPAhWbpJxyn8AliXW4jGRXd4.png": "/marca/living-texturas-1440.webp", "eU08KFyZCpNdNxlgajDzPcL3mY.png": "/marca/fachada-diurna-768.webp", "6vtQ77BUzug63czdug8wLSbcY.jpg": "/marca/loja-vitrine-1080.webp", "EiiyuXHqHqBTATdZaLDNXacvTY.jpg": "/marca/banho-1080.webp", "Fe95UarEOm6qFrKD63T4AmOyO8.jpg": "/marca/convivio-1080.webp", "NF52iQ1h9pFkfBs6EWMTTUTBoU.jpg": "/marca/penteadeira-1080.webp", "UswKPkfgcJBQFZz4NvfrGldD2E.jpg": "/marca/lavabo-1024.webp", "6iGVUcbDI4zDjzABQqG9ps9LRg.png": "/marca/living-verde-1440.webp", "xLEeJmUg7oo6djKA9AOmGMLPB8w.png": "/marca/retrato-1.webp", "Lfq8Pp1XrAlHPpXL23Zz3QvzgU.png": "/marca/retrato-1.webp", "jDTWSv4qH3aUoAiaBNvkGqzbkx8.png": "/marca/retrato-2.webp", "5vmWMl7Y4blqrlE3hIypQj2kw.png": "/marca/retrato-4.webp", "RWTmTDm2IhinPiyPJpWdhrsknsE.png": "/marca/retrato-3.webp"};

function adaptImage(img) {
  const name = (img.getAttribute('src') || '').split('?')[0].split('/').pop();
  const src = projectImages[name];
  if (!src) return;
  img.removeAttribute('srcset');
  img.src = src;
}
function scan(node) {
  if (node.nodeType !== 1) return;
  if (node.matches('img')) adaptImage(node);
  else node.querySelectorAll('img').forEach(adaptImage);
}
document.querySelectorAll('img').forEach(adaptImage);
new MutationObserver(records => {
  for (const record of records) {
    if (record.type === 'attributes') adaptImage(record.target);
    else record.addedNodes.forEach(scan);
  }
}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['src']});
