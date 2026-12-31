const T=THREE,R=Math.random,TAU=Math.PI*2,box=document.getElementById('s');
const sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
const ren=new T.WebGLRenderer({antialias:true});ren.setClearColor(0x03090d);box.prepend(ren.domElement);
const scene=new T.Scene(),cam=new T.PerspectiveCamera(30,9/16,10,6000);cam.position.z=2388;
const comp=new T.EffectComposer(ren);comp.addPass(new T.RenderPass(scene,cam));
comp.addPass(new T.UnrealBloomPass(new T.Vector2(360,640),.6,.5,.35));
const U={t:{value:0},S:{value:1}};
function size(){const w=box.clientWidth,h=box.clientHeight,d=Math.min(devicePixelRatio,2);ren.setPixelRatio(d);ren.setSize(w,h,false);comp.setPixelRatio(d);comp.setSize(w,h);U.S.value=h*d/1280;
  cam.aspect=w/h;cam.position.set(0,-40,Math.max(1150,770*h/w)*1.866);cam.updateProjectionMatrix()}
addEventListener('resize',size);size();

/* petals, sepals, leaves */
const plane=new T.PlaneGeometry(1,1,16,28);
const pv=`uniform float L,W,o;varying vec2 v;void main(){v=uv;float y=uv.y,u=uv.x-.5,w=pow(max(0.,sin(3.14159*pow(y,.75))),.8);
vec3 p=vec3(u*W*w,y*L,L*(mix(.27,.07,o)*sin(3.14159*y)-mix(.07,.17,o)*y*y*y)-u*u*W*w*mix(1.,.7,o));
gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`;
const pf=`uniform float o,G;varying vec2 v;void main(){float u=(v.x-.5)*2.,y=v.y;
float vein=pow(abs(cos(u*14.+sin(y*7.)*.3)),30.),edge=pow(abs(u),7.);
vec2 g=vec2(u*9.,y*24.);float h=fract(sin(dot(floor(g),vec2(12.9,78.2)))*43758.5);
float sp=step(.92,h)*smoothstep(.22,0.,length(fract(g)-.5));
vec3 c=mix(vec3(.72,.36,.66),vec3(.46,.4,.82),smoothstep(.15,.65,y));c=mix(c,vec3(.18,.24,.62),smoothstep(.68,1.,y));
c=mix(vec3(.12,.22,.6),c,.25+.75*o);
vec3 line=mix(vec3(.2,.9,.92),vec3(.84,.78,1.),o);
vec3 col=c*(.5+.35*y)+line*(vein*.35+edge*.7)+sp*vec3(1.,.8,.65);
float a=.34+vein*.22+edge*.45+sp;
if(G>.5){col=vec3(.03,.14,.13)+vec3(.08,.3,.26)*(edge+vein*.4);a=.85;}
gl_FragColor=vec4(col,a);}`;
let order=0;
function petal(parent,L,W,az,G){
  const m=new T.ShaderMaterial({vertexShader:pv,fragmentShader:pf,uniforms:{L:{value:L},W:{value:W},o:{value:G?1:0},G:{value:G}},transparent:true,depthWrite:false,side:T.DoubleSide});
  const p=new T.Mesh(plane,m);p.rotation.order='YXZ';p.rotation.y=az;p.frustumCulled=false;p.renderOrder=++order;parent.add(p);return p}
const base=new T.Group(),flower=new T.Group();scene.add(base,flower);
for(let i=0;i<6;i++)petal(base,180,65,i*TAU/6+.3,1).rotation.x=1.35+i%2*.25;
[[-1,430,120,-1.15],[1,400,110,1.05],[-1,300,90,-.7]].forEach(([s,L,W,z],i)=>{const l=petal(base,L,W,0,1);l.position.y=-420+i*40;l.rotation.z=-z});
base.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([[0,10,0],[8,-250,0],[-10,-550,0],[0,-1400,0]].map(a=>new T.Vector3(...a))),40,11,8),new T.MeshBasicMaterial({color:0x123c35})));
order=10;
const petals=[];
[[10,370,165,1.5,0],[10,315,150,1.14,.31],[9,245,118,.77,0],[7,170,86,.42,.45]].forEach(([n,L,W,open,off],l)=>{
  for(let i=0;i<n;i++){const p=petal(flower,L,W,i*TAU/n+off,0);petals.push({p,l,open:open+(R()-.5)*.08,d:l*.18+R()*.15})}});

/* golden centre and tendrils */
const cv=document.createElement('canvas');cv.width=cv.height=64;
{const x=cv.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.3,'#ffffff99');g.addColorStop(1,'#fff0');x.fillStyle=g;x.fillRect(0,0,64,64)}
const tex=new T.CanvasTexture(cv),add={map:tex,transparent:true,depthWrite:false,depthTest:false,blending:T.AdditiveBlending,opacity:0};
function dots(a,color,s){const g=new T.BufferGeometry().setFromPoints(a),p=new T.Points(g,new T.PointsMaterial({...add,color,size:s}));p.renderOrder=90;flower.add(p);return p}
const fil=[],tips=[],ten=[];
for(let i=0;i<48;i++){const a=R()*TAU,r=45+R()*55,h=75+R()*65;
  for(let k=0;k<=14;k++){const f=k/14,v=new T.Vector3(Math.cos(a)*r*f,h*Math.sin(f*1.8),Math.sin(a)*r*f);(k<14?fil:tips).push(v)}}
for(let k=0;k<70;k++)for(let i=0;i<14;i++){const f=k/69,a=i*TAU/14+Math.sin(f*4+i)*.25,r=f*(390+i%3*40);ten.push(new T.Vector3(Math.cos(a)*r,30+Math.sin(f*3)*(90+i%4*25),Math.sin(a)*r))}
const F=dots(fil,0xffc46a,13),P=dots(tips,0xfff0b0,34),N=dots(ten,0x7fd8ff,11);
const glows=[[0xffd27a,230],[0xffffff,105]].map(([color,s])=>{const g=new T.Sprite(new T.SpriteMaterial({...add,color}));g.scale.set(s,s,1);g.position.y=50;g.renderOrder=89;flower.add(g);return g});

/* stars */
function cloud(n,attrs,vs,fs){const g=new T.BufferGeometry();for(const k in attrs){const [len,fn]=attrs[k],a=new Float32Array(n*len);for(let i=0;i<n;i++)a.set(fn(i),i*len);g.setAttribute(k,new T.BufferAttribute(a,len))}
  const p=new T.Points(g,new T.ShaderMaterial({uniforms:U,vertexShader:vs,fragmentShader:fs,transparent:true,depthWrite:false,depthTest:false,blending:T.AdditiveBlending}));p.frustumCulled=false;p.renderOrder=100;scene.add(p)}
const fs=`varying vec3 C;varying float A;void main(){gl_FragColor=vec4(C,A*smoothstep(1.,0.,length(gl_PointCoord-.5)*2.));}`;
const pal=[[.5,.9,1],[.75,.6,1],[1,.8,.5],[1,1,1]];
cloud(2400,{position:[3,()=>[(R()-.5)*2800,(R()-.5)*1800,(R()-.5)*600]],c:[3,()=>pal[R()*4|0]],s:[1,()=>[R()<.02?18+R()*18:2+R()*6]]},
`attribute vec3 c;attribute float s;uniform float t,S;varying vec3 C;varying float A;void main(){vec3 p=position;p.y=mod(p.y+t*(4.+s)+900.,1800.)-900.;p.x+=sin(t*.4+s*9.)*9.;
C=c;A=(s>15.?.25:.3+.6*abs(sin(t+s*37.)))*(.5+.5*smoothstep(2.,5.,t));vec4 m=modelViewMatrix*vec4(p,1.);gl_PointSize=s*S*2388./-m.z;gl_Position=projectionMatrix*m;}`,fs);

/* twirling lights that become the words */
function words(){
  const c=document.createElement('canvas');c.width=720;c.height=1280;const x=c.getContext('2d',{willReadFrequently:true});
  const say=(s,X,Y,px,col,al='center',st='700')=>{x.font=`${st} ${px}px 'Cormorant Garamond',serif`;x.fillStyle=col;x.textAlign=al;x.textBaseline='middle';x.fillText(s,X,Y,680)};
  say('KRAYOLIN',322,960,56,'#ffe9bd','right');say('❤️',360,962,46,'#ff2d55');say('NEROSHA',398,960,56,'#ffe9bd','left');
  say('2027',360,1058,96,'#f2cf8a');say('Happy New Year, My Love ✨',360,1150,46,'#fff8f0','center','italic 600');
  const d=x.getImageData(0,0,720,1280).data,pts=[];
  for(let y=900;y<1200;y+=2)for(let X=0;X<720;X+=2){const i=(y*720+X)*4;if(d[i+3]>110){const heart=d[i]>170&&d[i+1]<100&&Math.abs(X-360)<35&&y<1000;
    pts.push({p:[X-360,640-y,0],c:heart?[1,.12,.32]:[d[i]/255,d[i+1]/255,d[i+2]/255],h:heart?1:0,late:y>1115?.9:0})}}
  const n=Math.ceil(pts.length*1.14),at=i=>pts[i]||pts[0];
  cloud(n,{position:[3,i=>at(i).p],c:[3,i=>at(i).c],h:[1,i=>[at(i).h]],a:[4,i=>[R(),i%6,R(),i<pts.length?0:1]],d:[1,i=>[R()*1.6+at(i).late]]},
`attribute vec3 c;attribute vec4 a;attribute float h,d;uniform float t,S;varying vec3 C;varying float A;void main(){
float j=a.y,k=a.z,g=t*(1.5+j*.14)+j*1.05-k*1.5,r=270.+j*18.,q=(j-2.5)*.27;
vec2 e2=vec2(cos(g)*r,sin(g)*r*.3);vec3 o=vec3(e2.x*cos(q)-e2.y*sin(q),e2.x*sin(q)+e2.y*cos(q)+90.,sin(g)*150.);
o.xy+=(vec2(a.x,fract(a.x*17.))-.5)*14.*k;
float e=a.w>.5?0.:smoothstep(0.,1.,(t-9.3-d)/3.2);
vec3 p=mix(o,position,e);float w=a.x*6.283+e*10.;p.xy+=vec2(cos(w),sin(w))*sin(3.14159*e)*110.*fract(a.x*7.);
p.xy+=vec2(sin(t*3.+a.x*40.),cos(t*2.+a.x*60.))*.6*e;
if(h>.5){vec2 hc=vec2(0.,-322.);p.xy=mix(p.xy,hc+(p.xy-hc)*(1.+.14*pow(abs(sin(t*2.6)),6.)),e);}
vec3 lc=a.x<.6?vec3(1.,.82,.55):a.x<.8?vec3(.55,.9,1.):vec3(.8,.65,1.);
C=mix(lc,c,e)+vec3(.5,.4,.2)*exp(-pow((p.x-mod(t*230.,1500.)+750.)/35.,2.))*e*(1.-h);
A=smoothstep(5.8,6.6,t)*mix(.4*pow(1.-k,3.),.85,e);
vec4 m=modelViewMatrix*vec4(p,1.);gl_PointSize=mix(2.+10.*pow(1.-k,4.),3.3,e)*S*2388./-m.z;gl_Position=projectionMatrix*m;}`,fs)}
Promise.race([Promise.all([document.fonts.load("700 56px 'Cormorant Garamond'"),document.fonts.load("italic 600 46px 'Cormorant Garamond'")]),new Promise(r=>setTimeout(r,2500))]).catch(()=>{}).then(words);

let start=performance.now(),mx=0,my=0,sx=0,sy=0;
const again=document.querySelector('button');again.onclick=()=>start=performance.now();
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
ren.setAnimationLoop(now=>{
  const t=(now-start)/1000;U.t.value=t;sx+=(mx-sx)*.05;sy+=(my-sy)*.05;again.hidden=t<14;
  const all=sm(1,4.3,t),y=-135+205*all;
  base.position.y=y;flower.position.y=y+Math.sin(t*1.3)*3;
  flower.rotation.set(.08+.82*all+sy*.3*all,Math.sin(t*.35)*.05+t*.012+sx*.7,0);cam.position.x=sx*90;base.rotation.y=sx*.3;
  for(const {p,l,open,d} of petals){const o=sm(.8+d,3.7+d,t);p.material.uniforms.o.value=o;p.rotation.x=.07+(3-l)*.025+(open-.1)*o+Math.sin(t*1.4+l)*.018*o}
  const g=sm(2.5,4.4,t),pulse=1+.07*Math.sin(t*2.4);
  F.material.opacity=g*.55;P.material.opacity=g;glows[0].material.opacity=g*.6*pulse;glows[1].material.opacity=g*.8;glows[0].scale.setScalar(230*pulse);
  N.material.opacity=.7*sm(3,3.8,t)*(1-sm(5.8,7,t));N.geometry.setDrawRange(0,14*Math.floor(70*sm(3,5,t)));
  comp.render()});
