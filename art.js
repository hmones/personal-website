const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d'),motion=document.querySelector('#motion'),pref=matchMedia('(prefers-reduced-motion: reduce)')
let paused=pref.matches,visible=true,t=0,x=0,y=0,u=0,v=0,last=0,frame
const {cos:C,sin:S,PI}=Math
function draw(){
 const w=canvas.width
 ctx.setTransform(w/8,0,0,w/8,w/2,w/2)
 ctx.clearRect(-4,-4,8,8)
 let a=.32+.28*S(t*.43) +y,b=-.35+.27*C(t*.51)+x,r=-.32+t*.12
 let rings=[]
 for(let i=0;i<360;i++){
 let h=i*PI/180+t*.16
 function point(q){
 let X=S(q)+2*S(2*q),Y=C(q)-2*C(2*q),Z=-1.18*S(3*q),A=X*C(b)+Z*S(b),B=Z*C(b)-X*S(b),D=Y*C(a)-B*S(a)
 return [A*C(r)-D*S(r),D*C(r)+A*S(r),B*C(a)+Y*S(a)]
 }
 let [X,Y,Z]=point(h),[l,m,n]=point(h+.001)
 l-=X;m-=Y;n-=Z
 let angle=Math.atan2(m,l),k=n/Math.hypot(l,m,n),size=.89+.115*S(3*h+t*.7)
 rings.push({X,Y,Z,angle,k,size,h})
 }
 rings.sort((a,b)=>a.Z-b.Z)
 for(let {X,Y,Z,angle,k,size,h} of rings){
 ctx.beginPath()
 ctx.ellipse(X,Y,size*Math.max(.003,Math.abs(k)),size,angle,0,2*PI)
 ctx.fillStyle='rgba(225,239,255,.095)';ctx.fill()
 ctx.lineWidth=.011
 ctx.strokeStyle='hsla('+(224+8*S(h*3+t))+',96%,'+(44+Z*6+8*C(3*h+t))+ '%,.86)'
 ctx.stroke()
 }
}
function loop(now){
 if(now-last>32){t+=Math.min(.06,(now-last)/1000);last=now;x+=(u-x)*.06;y+=(v-y)*.06;draw()}
 frame=requestAnimationFrame(loop)
}
function sync(){cancelAnimationFrame(frame);motion.setAttribute('aria-label',paused?'Play animation':'Pause animation');motion.textContent=paused?'▶':'Ⅱ';draw();if(visible&&!paused)frame=requestAnimationFrame(loop)}
new ResizeObserver(()=>{canvas.width=canvas.height=Math.min(1600,canvas.clientWidth*devicePixelRatio);draw()}).observe(canvas)
motion.onclick=()=>{paused=!paused;sync()}
pref.onchange=()=>{paused=pref.matches;sync()}
new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(canvas)
window.addEventListener('pointermove',e=>{if(!paused){u=(e.clientX/innerWidth-.5)*.68;v=(e.clientY/innerHeight-.5)*.55}})
sync()
