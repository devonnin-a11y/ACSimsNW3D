
window.toggleCrafting=()=>{
 const p=document.getElementById("crafting");
 p.style.display=p.style.display==="block"?"none":"block";
 p.innerHTML=`
 <button onclick="craft('axe1')">Axe I (5 wood)</button>
 <button onclick="craft('axe2')">Axe II (10 wood)</button>
 `;
};

window.craft=(item)=>{
 if(item==="axe1"&&state.sim.inventory.wood>=5){
  state.sim.inventory.wood-=5;
  state.sim.tool="axe1";
 }
 if(item==="axe2"&&state.sim.inventory.wood>=10){
  state.sim.inventory.wood-=10;
  state.sim.tool="axe2";
 }
};
