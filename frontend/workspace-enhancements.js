(() => {
  "use strict";
  const tasks = document.getElementById("tasks-list");
  const section = document.getElementById("tasks");
  if (!tasks || !section) return;
  const bar = document.createElement("div");
  bar.className = "rr-task-tools";
  bar.innerHTML = '<label>Buscar tarea<input id="rr-task-search" type="search" placeholder="Nombre, materia o fecha" autocomplete="off"></label><label>Mostrar<select id="rr-task-filter"><option value="all">Todas</option><option value="pending">Pendientes</option><option value="done">Completadas</option><option value="overdue">Vencidas</option></select></label><span id="rr-task-count" aria-live="polite"></span>';
  const head = section.querySelector(".section-head");
  if (head) head.insertAdjacentElement("afterend", bar);
  const style = document.createElement("style");
  style.textContent = '.rr-task-tools{display:flex;align-items:end;gap:12px;flex-wrap:wrap;margin:0 0 14px;padding:14px 16px;border:1px solid var(--line,#30394a);border-radius:14px;background:var(--panel,rgba(255,255,255,.025))}.rr-task-tools label{display:grid;gap:6px;min-width:180px;color:var(--muted,#aab3c1);font-size:12px}.rr-task-tools input,.rr-task-tools select{min-height:38px;padding:8px 10px;border:1px solid var(--line,#394456);border-radius:9px;background:var(--surface,#171d27);color:inherit}.rr-task-tools #rr-task-count{margin:0 0 10px auto;color:var(--muted,#aab3c1);font-size:12px}.rr-task-due{display:inline-flex;margin:5px 0 0 8px;padding:3px 7px;border-radius:20px;font-size:10px;font-weight:700;background:#263342;color:#c5d5e7}.rr-task-due.overdue{background:#482a30;color:#ffb7bd}.rr-task-due.today{background:#493d27;color:#f3d18b}.rr-task-due.done{background:#203b32;color:#a8e4c7}.rr-task-tools~.panel .row[hidden]{display:none!important}@media(max-width:600px){.rr-task-tools label{flex:1 1 100%}.rr-task-tools #rr-task-count{margin-left:0}}';
  document.head.append(style);
  const search = bar.querySelector("#rr-task-search"), filter = bar.querySelector("#rr-task-filter"), count = bar.querySelector("#rr-task-count");
  const today = () => { const d=new Date(); return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-"); };
  function apply() {
    const query=search.value.trim().toLocaleLowerCase("es"), mode=filter.value, now=today();
    const rows=[...tasks.querySelectorAll(":scope > .row")]; let visible=0;
    rows.forEach(row=>{
      const checkbox=row.querySelector('input[type="checkbox"][data-done]'), done=!!checkbox?.checked;
      const small=row.querySelector("small"); let date=row.dataset.rrDueDate; if(date===undefined){date=(small?.textContent||"").split("·").pop().trim();row.dataset.rrDueDate=date;}
      const overdue=!done && /^\d{4}-\d{2}-\d{2}$/.test(date) && date<now;
      let badge=row.querySelector(".rr-task-due");
      if(!badge){badge=document.createElement("span");badge.className="rr-task-due";small?.append(badge);}
      if(badge){badge.className="rr-task-due"+(done?" done":overdue?" overdue":date===now?" today":"");badge.textContent=done?"Completada":overdue?"Vencida":date===now?"Vence hoy":date?"Entrega: "+date:"Sin fecha";}
      const text=row.textContent.toLocaleLowerCase("es");
      const matchesText=!query||text.includes(query);
      const matchesMode=mode==="all"||(mode==="done"&&done)||(mode==="pending"&&!done)||(mode==="overdue"&&overdue);
      row.hidden=!(matchesText&&matchesMode);if(!row.hidden)visible++;
    });
    count.textContent=visible+" de "+rows.length+" tareas visibles";
  }
  search.addEventListener("input",apply);filter.addEventListener("change",apply);
  let applyQueued = false;
  function scheduleApply() {
    if (applyQueued) return;
    applyQueued = true;
    requestAnimationFrame(() => { applyQueued = false; apply(); });
  }
  new MutationObserver(scheduleApply).observe(tasks,{childList:true});
  tasks.addEventListener("change",event=>{if(event.target.matches("input[type=checkbox][data-done]"))scheduleApply();});
  apply();
})();