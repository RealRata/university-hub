(() => {
  "use strict";
  const backupButton=document.getElementById("backupButton");
  const rowsNode=document.getElementById("movementRows");
  if(!backupButton||!rowsNode)return;
  const button=document.createElement("button");
  button.type="button";button.className="button button-quiet";button.textContent="Exportar vista CSV";
  backupButton.insertAdjacentElement("afterend",button);
  const quote=value=>'"'+String(value??"").replace(/"/g,'""')+'"';
  const safe=value=>{const text=String(value??"");return /^[=+@\\-\\t\\r]/.test(text)?"'"+text:text;};
  button.addEventListener("click",()=>{
    const rows=[...rowsNode.querySelectorAll("tr:not(.empty-row)")];
    if(!rows.length){const notice=document.getElementById("notice");if(notice){notice.textContent="No hay movimientos visibles para exportar.";notice.classList.add("visible");}return;}
    const header=["Fecha","Tipo","Categoría / cuenta","Concepto","Monto"];
    const lines=[header,...rows.map(row=>[...row.cells].slice(0,5).map(cell=>safe(cell.textContent.trim())))];
    const csv="\\uFEFF"+lines.map(row=>row.map(quote).join(",")).join("\\r\\n");
    const url=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));
    const link=document.createElement("a");link.href=url;link.download="realrata-finanzas-vista-filtrada.csv";link.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  });
})();