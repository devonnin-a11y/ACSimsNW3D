
window.maps={
 meadow:{color:0x7ec850},
 forest:{color:0x2e8b57},
 beach:{color:0xeeddaa}
};

window.toggleMap=()=>{
 const p=document.getElementById("mapPanel");
 p.style.display=p.style.display==="block"?"none":"block";
 p.innerHTML=Object.keys(maps).map(m=>
  `<button onclick="loadMap('${m}')">${m}</button>`).join("");
};

window.loadMap=(name)=>{
 state.area=name;
 document.getElementById("area").textContent=name;
 THREEWORLD.ground.material.color.setHex(maps[name].color);
};
