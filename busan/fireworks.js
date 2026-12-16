(()=>{
const canvas=document.querySelector('#fireworks'),ctx=canvas.getContext('2d'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
let w,h,frame,last=0,clock=0,next=0,idx=0,active=false,particles=[],rockets=[];
const colors=['255,210,126','255,160,143','158,209,255','255,243,200'],spots=[[.36,.27],[.68,.36],[.53,.18],[.23,.43],[.76,.24]];
function line(x,y,X,Y,c,size=1){ctx.strokeStyle=c;ctx.lineWidth=size;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.stroke()}
function dot(x,y,r,c){ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()}
function harbor(){
ctx.clearRect(0,0,w,h);
for(let i=1;i<95;i++)dot(w*(i*.618%1),h*(i*i*.0173% .7),.7,'rgba(255,245,210,.36)');
for(let i=0;i<68;i++){let x=i*w/68,y=h*(.8-.1*Math.pow(Math.cos(i*.047),4)*(1+Math.sin(i*3.4))*.8);ctx.fillStyle='#0a1b30';ctx.fillRect(x,y,w/67,.81*h-y);dot(x,y,1,'#c19963')}
for(let i=0;i<2;i++){let x=w*(.27+.46*i);line(x,h*.59,x,h*.812,'#d5b285',2);dot(x,h*.59,1.8,'#fff3cf')}
for(let i=0;i<=100;i++){let x=i/100,y=x<.27?.61+(.27-x)*.57:x>.73?.61+(x-.73)*.57:.61+.115*(1-((x-.5)/.23)**2);dot(x*w,y*h,1,'#ffe1a3');if(i%3===0)line(x*w,y*h,x*w,.765*h,'#ffdf9560',.65)}
line(0,h*.765,w,h*.765,'#ffdda1',1.6);line(0,h*.777,w,h*.777,'#dabd94',.6);
for(let i=0;i<135;i++){let y=.81+.18*(i*.397%1),x=w*(i*.618%1)+3*Math.sin(clock*2+i);line(x,y*h,x+w*.018,y*h,'rgba(255,207,132,'+(.4*(1-(y-.81)/.18))+')')}
}
function burst(x,y,c,age=0){for(let i=0;i<124;i++){let a=Math.random()*6.283,v=(.045+.143*Math.sqrt(Math.random()))*Math.min(w,h);particles.push({x,y,c,vx:v*Math.cos(a),vy:v*Math.sin(a),age,life:1.1+Math.random()*.95})}}
function draw(dt){clock+=dt;harbor();ctx.globalCompositeOperation='lighter';
if(!reduce.matches&&clock>=next){let [x,y]=spots[idx%5];rockets.push({x:x*w,y:y*h,c:colors[idx%4],age:0});idx++;next=clock+.88}
rockets=rockets.filter(p=>{p.age+=dt;let t=p.age/.72;if(t>=1){burst(p.x,p.y,p.c);return false}let y=p.y+(.77*h-p.y)*(1-t)**2;line(p.x,y,p.x,y+20,'#ffc28088',1.4);dot(p.x,y,2,'#fff4cd');return true});
particles=particles.filter(p=>{let t=p.age+=dt;if(t>=p.life)return false;let d=1.42*(1-Math.exp(-1.13*t)),x=p.x+p.vx*d,y=p.y+p.vy*d+h*.037*t*t,alpha=Math.min(1,(p.life-t)*1.4);let color='rgba('+p.c+','+alpha+')';line(x,y,x-p.vx*.065*(1.3-d),y-p.vy*.065*(1.3-d)-h*.004*t,color,1);dot(x,y,1.15,color);return true});ctx.globalCompositeOperation='source-over'}
function loop(t){if(!active)return;draw(Math.min(.05,(t-last)/1000));last=t;frame=requestAnimationFrame(loop)}
function reset(){cancelAnimationFrame(frame);let r=canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio,2);w=r.width;h=r.height;if(!w||!h)return;canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);clock=0;next=0;idx=0;particles=[];rockets=[];if(reduce.matches){spots.slice(0,3).forEach(([x,y],i)=>burst(x*w,y*h,colors[i],.75));draw(0)}else if(active){last=performance.now();frame=requestAnimationFrame(loop)}}
new IntersectionObserver(([e])=>{active=e.isIntersecting;reset()}).observe(canvas);new ResizeObserver(reset).observe(canvas);reduce.addEventListener('change',reset)
})();