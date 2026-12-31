// Count elapsed playback, excluding jumps caused by seeking and paused time.
function listenMeter(onPlay){
 let previous=0,elapsed=0,counted=false,lastTime=null;
 return (position,duration,audible=true,now=performance.now())=>{
   if(!Number.isFinite(position)||position<0)return;
   const delta=position-previous;
   if(delta< -0.5&&position<1&&previous>=duration-1){counted=false;elapsed=0}
   const bound=lastTime===null?1.25:Math.min(3,(now-lastTime)/1000+.25);
   if(audible&&delta>0&&delta<=bound)elapsed+=delta;
   previous=position;lastTime=now;
   const threshold=duration>0?Math.min(5,duration):5;
   if(!counted&&audible&&elapsed>=threshold-0.03&&elapsed>0){
     counted=true;onPlay();
   }
 };
}
if(typeof module!=='undefined')module.exports=listenMeter;
