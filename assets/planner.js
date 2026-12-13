;(()=>{
 const menus=Array.from(document.querySelectorAll('details.tp-menu'))
 function close(m,focus){m.open=false;if(focus)m.querySelector('summary').focus()}
 document.addEventListener('click',e=>menus.forEach(m=>{if(m.open&&(!m.contains(e.target)||e.target.closest('a')))close(m,false)}))
 document.addEventListener('keydown',e=>{if(e.key==='Escape')menus.filter(m=>m.open).forEach(m=>close(m,true))})
 const syncDock=()=>{
 const links=[...document.querySelectorAll('.tp-dock a')]
 const active=links.find(a=>a.href===location.href)||links.find(a=>a.pathname===location.pathname&&!a.hash&&!location.hash)
 links.forEach(a=>a.classList.toggle('selected',a===active||(!active&&!location.hash&&location.pathname==='/'&&a===links[0])))
 }
 addEventListener('hashchange',syncDock);syncDock()
})()
