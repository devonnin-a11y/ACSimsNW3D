
window.toggleHouse=()=>{
 state.sim.inside=!state.sim.inside;
 THREEWORLD.scene.background.setHex(state.sim.inside?0xddd2b4:0x87ceeb);
};
