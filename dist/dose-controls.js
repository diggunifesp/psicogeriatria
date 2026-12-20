let presentationControlCount=0;

function attachDosePicker(drugSelect,host,doseInput,{routeInput,resetFormulation=false,onRefresh}={}) {
  const id='presentation-'+(++presentationControlCount);
  let forms=[];
  const notifyForm=()=>drugSelect.dispatchEvent(new Event('input',{bubbles:true}));

  function refresh({clear=false}={}) {
    const drugId=drugSelect.value;
    const visible=Boolean(drugs[drugId]);
    host.hidden=!visible;
    if(clear) {
      doseInput.value='';
      if(routeInput) routeInput.value='';
    } else if(resetFormulation&&routeInput) routeInput.value='';
    onRefresh?.(visible);
    if(!visible) {
      host.replaceChildren();
      return;
    }

    forms=drugPresentations(drugId);
    host.innerHTML=`<p class="hint">${presentationSummary(drugId)}</p>
      ${forms.length?`<label for="${id}">Apresentação</label><select id="${id}">${dropdown(forms.map((form,index)=>[index,form.group+' · '+form.strength]),'Escolha a apresentação')}</select><div class="dose-conversion"></div>`:''}`;
    if(!forms.length) return;

    const conversion=host.querySelector('.dose-conversion');
    const presentation=host.querySelector('select');
    presentation.addEventListener('change',()=>{
      const form=forms[presentation.value];
      if(routeInput) routeInput.value=form?.route??'';
      if(!form?.unit) {
        conversion.innerHTML=form?`<p class="hint">${form.route==='other'
          ?'Use a via e o intervalo específicos desta apresentação.'
          :'Confirme na bula a equivalência desta apresentação.'}</p>${sourceLinks([form.ref,'bula'])}`:'';
        notifyForm();
        return;
      }
      const unitLabel={gota:'gotas inteiras',mL:'mL',comprimido:'comprimidos',cápsula:'cápsulas'}[form.unit];
      const quantities=form.unit==='gota'?[1,5,10]:form.unit==='mL'?(form.step?[form.step,form.step*2,1]:[0.5,1]):form.step===0.5?[0.5,1,1.5]:[1,2];
      const stepHelp=form.unit==='gota'?'Use o conta-gotas do produto e informe gotas inteiras.':form.unit==='mL'
        ?(form.step?'Use o medidor da bula e respeite as graduações.':'Confirme as graduações do medidor antes de aplicar um volume.')
        :form.step===0.5?'A bula desta apresentação permite partir ao meio.':'Cálculo por unidades inteiras nesta apresentação.';
      conversion.innerHTML=`<label for="${id}-quantity">Quantidade por dia (${unitLabel})</label>
        <input type="text" id="${id}-quantity" inputmode="${form.step===1?'numeric':'decimal'}" autocomplete="off" aria-describedby="${id}-hint">
        <div class="dose-shortcuts">${[...new Set(quantities)].map(quantity=>`<button class="button outline" type="button" data-quantity="${quantity}" aria-label="${doseNumber(quantity)} ${unitLabel} por dia">${form.unit==='comprimido'&&quantity===0.5?'½':doseNumber(quantity)} · ${doseNumber(doseTotal(form,quantity))} mg</button>`).join('')}</div>
        <p class="hint" id="${id}-hint">${stepHelp}</p>
        <div class="dose-total"><output for="${id}-quantity" aria-live="polite"></output><button type="button" class="button outline dose-apply" disabled>Usar dose</button></div>
        ${sourceLinks([form.ref])}`;
      const quantityInput=conversion.querySelector('input');
      const output=conversion.querySelector('output');
      const apply=conversion.querySelector('.dose-apply');
      let total=null;

      function update() {
        const value=quantityInput.value.trim();
        total=/^(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(value)?doseTotal(form,Number(value.replace(',','.'))):null;
        if(total!==null&&(total<Number(doseInput.min)||total>Number(doseInput.max))) total=null;
        output.textContent=total!==null?doseNumber(total)+' mg/dia':value?'Quantidade incompatível com esta apresentação.':'';
        apply.disabled=total===null;
      }
      quantityInput.addEventListener('input',update);
      for(const button of conversion.querySelectorAll('[data-quantity]')) {
        button.addEventListener('click',()=>{
          quantityInput.value=button.dataset.quantity.replace('.',',');
          update();
        });
      }
      apply.addEventListener('click',()=>{
        if(total===null) return;
        if(routeInput) routeInput.value=form.route;
        doseInput.value=String(total);
        doseInput.dispatchEvent(new Event('input',{bubbles:true}));
      });
      notifyForm();
    });
  }

  drugSelect.addEventListener('change',()=>refresh({clear:true}));
  refresh();
  return refresh;
}
