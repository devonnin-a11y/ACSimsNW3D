
window.toggleInventory=()=>{
 const p=document.getElementById("inventory");
 p.style.display=p.style.display==="block"?"none":"block";
 p.innerHTML=Object.entries(state.sim.inventory).map(([k,v])=>`${k}: ${v}`).join("<br>");
};
