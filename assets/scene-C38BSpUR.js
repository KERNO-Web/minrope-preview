var e=Math.PI*2,t={loop:.62,z:1.2,r:.9,scale:.36,Rm:.19,fr:.44,kr:.66,tilt:.62,hrel:.41,rel:.66,ht:.012,turns:2,wv:[.06,-.08,.03,.08,-.06,0]};function n(e){let n=2+t.r*Math.cos(2*e),r=t.scale;return[r*n*Math.cos(3*e),r*n*Math.sin(3*e),r*t.z*Math.sin(4*e)]}var r=(e,t)=>{let n=Math.hypot(e[t],e[t+1],e[t+2])||1;e[t]/=n,e[t+1]/=n,e[t+2]/=n};function i(){let i=1520,a=i*6,o=new Float64Array(9121),s=n(0);for(let t=1;t<=a;t++){let r=n(t/a*e);o[t]=o[t-1]+Math.hypot(r[0]-s[0],r[1]-s[1],r[2]-s[2]),s=r}let c=o[a],l=new Float32Array(i*3),u=new Float32Array(i*3),d=new Float32Array(i*3),f=new Float32Array(i*3),p=0;for(let t=0;t<i;t++){let r=t/i*c;for(;o[p+1]<r;)p++;let s=n((p+(r-o[p])/(o[p+1]-o[p]))/a*e);l.set(s,t*3)}for(let e=0;e<i;e++){let t=(e+i-1)%i*3,n=(e+1)%i*3;for(let r=0;r<3;r++)u[e*3+r]=l[n+r]-l[t+r];r(u,e*3)}let m=Math.abs(u[2])<.9?[0,0,1]:[1,0,0],h=m[0]*u[0]+m[1]*u[1]+m[2]*u[2];for(let e=0;e<3;e++)d[e]=m[e]-u[e]*h;r(d,0);let g=[0,0,0];for(let e=0;e<i;e++){let t=e*3,n=(e+1)%i*3,a=[l[n]-l[t],l[n+1]-l[t+1],l[n+2]-l[t+2]],o=a[0]**2+a[1]**2+a[2]**2,s=2/o*(a[0]*d[t]+a[1]*d[t+1]+a[2]*d[t+2]),c=2/o*(a[0]*u[t]+a[1]*u[t+1]+a[2]*u[t+2]),f=[d[t]-s*a[0],d[t+1]-s*a[1],d[t+2]-s*a[2]],p=[u[n]-(u[t]-c*a[0]),u[n+1]-(u[t+1]-c*a[1]),u[n+2]-(u[t+2]-c*a[2])],m=p[0]**2+p[1]**2+p[2]**2,_=m>1e-14?2/m*(p[0]*f[0]+p[1]*f[1]+p[2]*f[2]):0,v=[f[0]-_*p[0],f[1]-_*p[1],f[2]-_*p[2]];if(n){d.set(v,n),h=d[n]*u[n]+d[n+1]*u[n+1]+d[n+2]*u[n+2];for(let e=0;e<3;e++)d[n+e]-=u[n+e]*h;r(d,n)}else g[0]=v[0],g[1]=v[1],g[2]=v[2]}let _=[u[1]*d[2]-u[2]*d[1],u[2]*d[0]-u[0]*d[2],u[0]*d[1]-u[1]*d[0]],v=Math.atan2(g[0]*_[0]+g[1]*_[1]+g[2]*_[2],g[0]*d[0]+g[1]*d[1]+g[2]*d[2]);for(let e=0;e<i;e++){let t=e*3,n=-v*e/i,r=Math.cos(n),a=Math.sin(n),o=u[t+1]*d[t+2]-u[t+2]*d[t+1],s=u[t+2]*d[t]-u[t]*d[t+2],c=u[t]*d[t+1]-u[t+1]*d[t],l=d[t]*r+o*a,p=d[t+1]*r+s*a,m=d[t+2]*r+c*a;d[t]=l,d[t+1]=p,d[t+2]=m,f[t]=u[t+1]*m-u[t+2]*p,f[t+1]=u[t+2]*l-u[t]*m,f[t+2]=u[t]*p-u[t+1]*l}let y=new Float32Array(i),b=new Float32Array(i),x=c/i;for(let e=0;e<i;e++){let n=9;for(let t=152;t<=1368;t+=4){let r=(e+t)%i*3,a=l[r]-l[e*3],o=l[r+1]-l[e*3+1],s=l[r+2]-l[e*3+2],c=a*a+o*o+s*s;c<n&&(n=c)}let r=(e+i-1)%i*3,a=(e+1)%i*3,o=e*3,s=Math.hypot(l[r]-2*l[o]+l[a],l[r+1]-2*l[o+1]+l[a+1],l[r+2]-2*l[o+2]+l[a+2])/(x*x);b[e]=Math.min(t.fr*Math.sqrt(n),.42/s),y[e]=Math.min(t.fr*Math.sqrt(n),t.kr/s,t.Rm)}let S=e=>{let t=new Float32Array(i),n=new Float32Array(i);for(let t=0;t<i;t++){let r=9;for(let n=-60;n<=60;n+=2)r=Math.min(r,e[(t+n+i)%i]);n[t]=r}for(let e=0;e<i;e++){let r=0,a=0;for(let t=-90;t<=90;t++){let o=Math.exp(-.5*(t/30)**2);r+=o*n[(e+t+i)%i],a+=o}t[e]=r/a}return t},C=S(y),w=S(b).map((e,t)=>Math.min(Math.max(e/C[t]-1,0),1)),T=-9,E=-9,D=-9,O=9,k=9,A=9;for(let e=0;e<i*3;e+=3)T=Math.max(T,l[e]),O=Math.min(O,l[e]),E=Math.max(E,l[e+1]),k=Math.min(k,l[e+1]),D=Math.max(D,l[e+2]),A=Math.min(A,l[e+2]);let j=[(T+O)/2,(E+k)/2,(D+A)/2],M=0;for(let e=0;e<i;e++){let t=e*3;M=Math.max(M,Math.hypot(l[t]-j[0],l[t+1]-j[1],l[t+2]-j[2])+C[e])}let N=new Float32Array(760),P=0;for(let e=0;e<760;e++)N[e]=P,P+=c/760/(2*t.hrel*C[e*2]);return{n:i,P:l,T:u,N:d,B:f,R:C,S:w,U:N,total:P,center:j,fit:1/M}}function a(n,r,i){let a=n.n/760,{P:s,T:c,N:l,B:u,R:d}=n,f=t,p=r.loose??0,m=r.drift??0,[h,g,_]=n.center,[v,y,b]=r.view??[0,0,0],x=3040;for(let t=0;t<6;t++){let S=r.lift[t];for(let C=0;C<760;C++){let w=C*a*3,T=C/760,E=Math.sin(e*2*T+r.breathe+t*1.05),D=e*(t/6+f.turns*T)+r.phase+.05*Math.sin(e*3*T-r.breathe*.7+t*2.1),O=f.tilt+.07*Math.sin(e*T-+r.breathe+t*1.7),k=Math.cos(D),A=Math.sin(D),j=d[C*a]*r.open,M=k*l[w]+A*u[w],N=k*l[w+1]+A*u[w+1],P=k*l[w+2]+A*u[w+2],ee=-A*l[w]+k*u[w],F=-A*l[w+1]+k*u[w+1],I=-A*l[w+2]+k*u[w+2],te=.5+.28*Math.sin(e*2*T+m*.53+t*2.4)+.22*Math.sin(e*5*T-m*.37+t*4.1),ne=f.rel*j*(1+.02*E+.05*S+p*n.S[C*a]*te),L=Math.cos(O),R=Math.sin(O),z=ee*L+M*R,re=F*L+N*R,ie=I*L+P*R,B=e*f.turns*ne/o,V=c[w]+ee*B,ae=c[w+1]+F*B,oe=c[w+2]+I*B,se=Math.hypot(V,ae,oe);V/=se,ae/=se,oe/=se;let ce=z*V+re*ae+ie*oe;z-=V*ce,re-=ae*ce,ie-=oe*ce;let le=Math.hypot(z,re,ie),ue=f.hrel*j*(1+f.wv[t])*(1+.1*Math.sin(e*2*T+t*1.3)),H=t*4*x+C*4,U=s[w]-h,W=s[w+1]-g,G=s[w+2]-_,K=Math.hypot(U,W,G)||1,de=K*n.fit;U/=K,W/=K,G/=K;let q=Math.min(Math.max((M*U+N*W+P*G+.25)/1.1,0),1),J=Math.min(Math.max((de-.42)/.36,0),1),fe=1-(U*v+W*y+G*b)**2,pe=.5+.5*Math.sin(e*T+t*2.63+m*.13)*Math.sin(e*2*T-t*1.71-m*.19+.8),Y=p*f.loop*q*q*(3-2*q)*J*J*(3-2*J)*pe*pe*fe*fe/n.fit;i[H]=s[w]+M*ne+U*Y,i[H+1]=s[w+1]+N*ne+W*Y,i[H+2]=s[w+2]+P*ne+G*Y,i[H+3]=ue,H+=x,i[H]=z/le,i[H+1]=re/le,i[H+2]=ie/le,i[H+3]=D,H+=x,i[H]=l[w],i[H+1]=l[w+1],i[H+2]=l[w+2],i[H+3]=j,H+=x,i[H]=u[w],i[H+1]=u[w+1],i[H+2]=u[w+2],i[H+3]=n.U[C]}}}var o=1;function s(e){let t=0;for(let n=0;n<e.n;n++){let r=n*3,i=(n+1)%e.n*3;t+=Math.hypot(e.P[i]-e.P[r],e.P[i+1]-e.P[r+1],e.P[i+2]-e.P[r+2])}return o=t}function c(e=6,t=6){let n=[];for(let t=0;t<=e;t++){let r=-Math.PI/2+Math.PI*t/e;n.push(1,Math.cos(r),Math.sin(r),Math.cos(r),Math.sin(r))}for(let e=1;e<t;e++)n.push(1-2*e/t,0,1,0,1);for(let t=0;t<=e;t++){let r=Math.PI/2+Math.PI*t/e;n.push(-1,Math.cos(r),Math.sin(r),Math.cos(r),Math.sin(r))}for(let e=1;e<t;e++)n.push(-1+2*e/t,0,-1,0,-1);return new Float32Array(n)}function l(e,t,n){let r=new Float32Array(t**3),{P:i,R:a,n:o}=e,s=Math.floor(o/95),c=2*n/t,l=c*4*1.75,u=new Int32Array(200),d=new Float32Array(200),f=(e,t,n,r)=>{let o=e*3,s=i[o]-t,c=i[o+1]-n,l=i[o+2]-r;return Math.sqrt(s*s+c*c+l*l)-a[e]},p=(t,r)=>e.center[r]+(t+.5)*c-n;for(let e=0;e<t;e+=4)for(let n=0;n<t;n+=4)for(let i=0;i<t;i+=4){let a=1.5,c=p(i+a,0),m=p(n+a,1),h=p(e+a,2),g=1e9,_=0,v=0;for(let e=0;e<o;e+=s){let t=f(e,c,m,h);d[v++]=t,t<g&&(g=t)}for(let e=0;e<v;e++)d[e]<g+l&&(u[_++]=e*s);for(let a=e;a<Math.min(e+4,t);a++)for(let e=n;e<Math.min(n+4,t);e++)for(let n=i;n<Math.min(i+4,t);n++){let i=p(n,0),c=p(e,1),l=p(a,2),d=0,m=1e9;for(let e=0;e<_;e++){let t=f(u[e],i,c,l);t<m&&(m=t,d=u[e])}let h=d;for(let e=h-s;e<=h+s;e+=2){let t=f((e+o)%o,i,c,l);t<m&&(m=t)}r[(a*t+e)*t+n]=m}}return r}var u=`#version 300 es
precision highp float; precision highp sampler3D; precision highp int;
#define PI 3.14159265
`,d=`${u}
layout(location=0) in float aSide; layout(location=1) in vec4 aSec; layout(location=2) in float aRing;
uniform highp sampler2D uRings; uniform mat3 uRot; uniform vec3 uCenter; uniform float uFit; uniform vec4 uCam; // uCam: x,y сдвиг, z масштаб, w дистанция
uniform float uHt; uniform int uStrand; uniform float uTotal; invariant gl_Position;
// Упругая деформация всего узла: гладкое поле, поэтому ленты гнутся вместе и не режут друг друга. Дальше от ядра — сильнее
uniform float uT; uniform float uLoose; uniform vec3 uSway; uniform vec3 uPoke; uniform vec3 uHole;
vec3 warp(vec3 p){
  vec3 q=(p-uCenter)*uFit; float r2=min(dot(q,q),1.4);
  vec3 d=vec3(sin(1.7*q.y+1.1*q.z+uT*.41)+.6*sin(2.9*q.z-1.3*q.x+uT*.67+1.7),
    sin(1.9*q.z-1.2*q.x+uT*.37+2.1)+.6*sin(2.7*q.x+1.6*q.y-uT*.59+.4),
    sin(1.6*q.x+1.4*q.y-uT*.33+4.2)+.6*sin(3.1*q.y-1.1*q.z+uT*.71+2.9));
  q+=d*uLoose*(.18+.82*r2)+cross(uSway,q)*r2;
  // дальше холста петля не уходит: у границы плавно упирается
  float r=length(q); if(r>1.) q*=(1.+.26*tanh((r-1.)/.26))/r;
  return q/uFit+uCenter;
}
out float vU; out vec3 vW; out vec3 vN; out vec3 vO; out vec2 vQ; out vec3 vAxN; out vec3 vAxB; out vec4 vP; // vP: угол, радиус сечения, s, поперёк ленты
const int NR=760; const float TURNS=${t.turns.toFixed(1)};
vec4 ring(int i,int r){ return texelFetch(uRings, ivec2((i+NR)%NR, uStrand*4+r), 0); }
vec3 at(int i, out vec3 w, out vec3 c, out float hw){
  vec4 a=ring(i,0), b=ring(i,1); c=a.xyz; w=b.xyz; hw=a.w;
  return c;
}
void main(){
  int i=int(aRing);
  vec3 c,w,c0,w0,c1,w1; float hw,h0,h1;
  at(i,w,c,hw); at(i-1,w0,c0,h0); at(i+1,w1,c1,h1);
  vec3 tan0=normalize(c1-c0); vec3 n=normalize(cross(w,tan0));
  float x=aSide*(hw-uHt)+aSec.x*uHt, y=aSec.y*uHt;
  vec3 p=c+w*x+n*y;
  vec3 p0=c0+w0*(aSide*(h0-uHt)+aSec.x*uHt), p1=c1+w1*(aSide*(h1-uHt)+aSec.x*uHt);
  vec3 tg=normalize(p1-p0); vec3 fn=normalize(cross(w,tg)); vec3 sw=normalize(cross(tg,fn));
  vec3 pw3=warp(p), t2=(warp(p+tg*.01)-pw3), s2=(warp(p+sw*.01)-pw3);
  tg=normalize(t2); fn=normalize(cross(s2,t2)); sw=normalize(cross(tg,fn));
  vec4 a=ring(i,2), b=ring(i,3), d=ring(i,1);
  vec3 rel=p-c; float th=d.w;
  vN=uRot*normalize(sw*aSec.z+fn*aSec.w);
  vO=p; vW=uRot*(pw3-uCenter)*uFit;
  // середина раздвинута: там кнопка входа, потом экран с работами
  vec2 ho=vW.xy-uHole.xy; vW.xy+=ho*uHole.z*exp(-dot(ho,ho)*3.4);
  // лента подаётся от курсора
  vec2 pk=vW.xy-uPoke.xy; vW.xy+=pk*uPoke.z*exp(-dot(pk,pk)*9.);
  vQ=vec2(cos(th),sin(th))*${t.rel.toFixed(3)}+vec2(dot(rel,a.xyz),dot(rel,b.xyz))/a.w;
  vAxN=a.xyz; vAxB=b.xyz; vU=b.w+(i==NR?uTotal:0.); vP=vec4(th+(i==NR?PI*2.*TURNS:0.),a.w,aRing/float(NR),x/hw);
  float D=uCam.w; vec3 q=vW*uCam.z;
  float pw=D-q.z/1.0;
  gl_Position=vec4((q.xy*D+uCam.xy*pw), (-q.z)*D*.4, pw);
}`,f=`${u}
void main(){}`,p=e=>`${u}#define ${e.toUpperCase()}
in float vU; in vec3 vW; in vec3 vN; in vec3 vO; in vec2 vQ; in vec3 vAxN; in vec3 vAxB; in vec4 vP;
uniform mat3 uRot; uniform vec3 uCenter; uniform float uFit; uniform vec4 uCam; uniform int uStrand;
uniform highp sampler3D uField; uniform float uHalf;
uniform vec4 uL[32]; uniform int uNL; // центр+мягкость, u+полуширина, v+полувысота, цвет
uniform vec3 uF0[6]; uniform vec4 uBody[6]; // цвет тела + шероховатость
uniform vec3 uAmb0; uniform vec3 uAmb1; uniform float uHl[6]; uniform float uDim; uniform vec3 uLime; uniform float uExp; uniform int uSteps; uniform float uFilm; uniform float uEdge; uniform float uCoat; uniform float uGlass[6]; uniform vec3 uMilk; uniform vec3 uBg; uniform vec2 uShade;
uniform mediump sampler2DArray uText; uniform vec2 uWord[6]; uniform vec3 uRun; // uWord: шаг повтора, длина слова; uRun: сдвиг, сила, точек буфера в пикселе экрана
out vec4 o;
uniform highp sampler2D uFront; uniform sampler2D uBehind; uniform vec2 uRes; uniform float uClear;
vec3 lin(vec3 c){ return c*c*(.76+.24*c); }
// матовое стекло: размытый слой за лентой, со сдвигом по нормали
vec4 behind(vec2 off){ vec2 p=gl_FragCoord.xy/uRes+off, e=vec2(7.)/uRes; float l=2.6;
  return (textureLod(uBehind,p,l)*2.+textureLod(uBehind,p+e,l)+textureLod(uBehind,p-e,l)+textureLod(uBehind,p+vec2(e.x,-e.y),l)+textureLod(uBehind,p+vec2(-e.x,e.y),l))/6.; }
const float REL=${t.rel.toFixed(3)}, HREL=${t.hrel.toFixed(3)}, TILT=${t.tilt.toFixed(3)};
float soft(float x,float b){ return smoothstep(1.+b,max(1.-b,-.2),abs(x)); }
vec3 lights(vec3 p,vec3 d,float rough){
  vec3 s=vec3(0);
  for(int i=0;i<uNL;i++){
    vec4 c=uL[i*4],u=uL[i*4+1],v=uL[i*4+2],e=uL[i*4+3];
    vec3 n=cross(u.xyz,v.xyz); float dn=dot(d,n); float t=dot(c.xyz-p,n)/dn;
    if(t<0.) continue;
    vec3 h=p+d*t-c.xyz; float bl=rough*t*1.25;
    float bx=c.w+bl/u.w, by=c.w+bl/v.w; float x=dot(h,u.xyz)/u.w, y=dot(h,v.xyz)/v.w;
    float m=soft(x,bx)*soft(y,by);
    m*=mix(1.,.45,clamp(y*.5+.5,0.,1.))/(1.+.9*bx*bx)/(1.+.5*by*by);
    s+=e.rgb*m;
  }
  float g=d.y*.5+.5; return s+mix(uAmb0,uAmb1,g*g);
}
float field(vec3 p){ return texture(uField,(p-uCenter)/uHalf*.5+.5).r; }
vec3 grad(vec3 p){ const vec2 e=vec2(.028,-.028); return normalize(e.xyy*field(p+e.xyy)+e.yyx*field(p+e.yyx)+e.yxy*field(p+e.yxy)+e.xxx*field(p+e.xxx)); }
float x2(vec2 a,vec2 b){ return a.x*b.y-a.y*b.x; }
// соседние ленты в сечении каната: точное пересечение луча с пятью отрезками
bool local(vec2 q,vec2 d,out float th,out vec2 n,out int id,out float across){
  float best=1e3; bool ok=false;
  for(int j=1;j<6;j++){
    float a=vP.x+PI*2.*float(j)/6.; vec2 r=vec2(cos(a),sin(a)), t=vec2(-r.y,r.x), e=t*cos(TILT)+r*sin(TILT), c=r*REL;
    float de=x2(d,e); if(abs(de)<1e-4) continue;
    float tt=x2(c-q,e)/de, u=x2(c-q,d)/de;
    if(tt>.02&&tt<best&&abs(u)<HREL){ best=tt; n=vec2(-e.y,e.x); id=(uStrand+j)%6; ok=true; across=u/HREL; }
  }
  if(ok&&dot(n,d)>0.) n=-n; th=best; return ok;
}
// дальние ветви узла: возвращает открытость 0..1 (мягкий край по шероховатости) и точку, которую задел луч
float hull(vec3 p,vec3 d,float rough,out vec3 hp){
  // своя верёвка не считается, пока луч от неё не отошёл; переход плавный, иначе у края рвётся отражение
  float t=.02, open=1., k=.05+rough*.55, far=0.; hp=p; float N1=float(uSteps);
  for(int i=0;i<uSteps;i++){
    vec3 q=p+d*t; vec3 a=abs(q-uCenter); if(max(a.x,max(a.y,a.z))>uHalf) break;
    float ds=field(q); far=max(far,ds);
    float w=clamp((ds+k*t*.35)/(k*t),0.,1.); w=mix(1.,w,smoothstep(.004,.07,far)*(1.-smoothstep(.65,1.,float(i)/N1)));
    if(w<open){ open=w; hp=q; } if(open<.02) break;
    t+=max(abs(ds)*.85,.02);
  }
  return open*open*(3.-2.*open);
}
vec3 fres(vec3 f0,float c){ return f0+(1.-f0)*pow(1.-c,5.); }
// что видно вдоль луча: сосед по канату, дальняя ветвь узла или свет студии
vec3 trace(vec3 po,vec3 pw,vec3 dw,float rough){
#ifndef MAIN
  return lights(pw,dw,rough+.06);
#endif
  vec3 d=dw*uRot; float R=vP.y; vec2 d2=vec2(dot(d,vAxN),dot(d,vAxB));
  float t; vec2 n2; int id; float ac; vec3 near=vec3(0); float hit=0.;
  if(local(vQ,d2,t,n2,id,ac)){
    vec3 n=uRot*normalize(vAxN*n2.x+vAxB*n2.y); vec3 hp=pw+dw*t*R*uFit;
    vec2 hq=vQ+d2*t; float dep=smoothstep(.2,1.05,length(hq));
    vec3 r=reflect(dw,n); near=uF0[id]*lights(hp,r,uBody[id].w+rough+.1)*mix(.25,1.,dep)+uBody[id].rgb*.55*mix(.3,1.,dep);
    // край отражённой ленты мягкий: чем шершавее и дальше, тем шире
    hit=smoothstep(1.,1.-clamp(.05+rough*t*.9,.05,.6),abs(ac));
    if(hit>.995) return near;
  }
  vec3 far=lights(pw,dw,rough);
  if(uSteps>0){
    vec3 hp; float op=hull(po,d,rough,hp);
    if(op<.99){ vec3 n=uRot*grad(hp); vec3 w=uRot*(hp-uCenter)*uFit; vec3 r=reflect(dw,n);
      far=mix(uF0[(uStrand+2)%6]*lights(w,r,.42+rough)*.9+uBody[0].rgb*.6,far,op); }
  }
  far=mix(far,near,hit);
  return far;
}
vec3 tone(vec3 c){ c*=uExp; c=max(c,0.); // мягкое плечо по яркости, цвет не выгорает
  float l=max(c.r,max(c.g,c.b)); float k=.62; float m=l<k?l:k+(1.-k)*(1.-exp(-(l-k)/(1.-k)));
  c*=m/max(l,1e-4); float w=smoothstep(.9,4.5,l); return mix(c,vec3(m),w*.75); }
// название направления, нанесённое вдоль ленты; зеркальная сторона переворачивается, чтобы читалось
float label(){
  float w=vP.w, U=vU+uRun.x; vec2 gx=vec2(dFdx(vU),dFdx(w)), gy=vec2(dFdy(vU),dFdy(w));
  float side=gx.x*gy.y-gy.x*gx.y<0.?-1.:1.; w*=side; gx.y*=side; gy.y*=side;
  vec2 W=uWord[uStrand]; float x=mod(U,W.x); if(x>W.y) return 0.;
  const vec2 k=vec2(.125,-.5);
  // на узком витке слово превратилось бы в штрихи: там его нет
  float px=2./max(length(vec2(gx.y,gy.y)),1e-4)/uRun.z;
  return smoothstep(12.,18.,px)*textureGrad(uText,vec3(x*.125,.5-w*.5,float(uStrand)),gx*k,gy*k).r;
}
void main(){
#ifdef BEHIND
  if(gl_FragCoord.z<=texelFetch(uFront,ivec2(gl_FragCoord.xy),0).r+.009) discard;
#endif
  vec3 V=normalize(vec3(-vW.xy*uCam.z+vec2(0.),uCam.w)-vec3(0,0,vW.z*uCam.z));
  vec3 N=normalize(vN); if(dot(N,V)<0.) N=normalize(N-V*dot(N,V)*1.02);
  float nv=max(dot(N,V),0.);
  vec3 fw=fwidth(N); float gr=min(length(fw)*.55,.35);
  vec4 body=uBody[uStrand]; float rough=body.w+gr;
  vec3 R=reflect(-V,N);
  // затенение: глубина в складках каната и близость других ветвей
  float dep=smoothstep(.18,1.02,length(vQ)); vec3 no=N*uRot;
  float f1=field(vO+no*.10), f2=field(vO+no*.24);
  float ao=clamp(f1/.10+.55,0.,1.)*clamp(f2/.24+.45,0.,1.);
  ao=mix(.28,1.,dep)*mix(.35,1.,ao);
  float hl=uHl[uStrand]; vec3 F0=uF0[uStrand];
  vec3 F=fres(F0,nv);
  // тонкая плёнка: оттенок отражения плывёт с углом
  vec3 film=.5+.5*cos(PI*2.*(vec3(.0,.18,.42)+ (1.-nv)*1.1+vP.z*2.+vP.w*.12)); F*=mix(vec3(1.),film*1.5,uFilm);
  vec3 col=F*trace(vO,vW,R,rough);
  // матовое стекло: у прозрачной ленты меньше своего отражения и виден размытый слой за ней
  float a=1., T=uGlass[uStrand]*(1.-.6*pow(1.-nv,2.4))*(1.-.45*hl);
#ifdef MAIN
  vec4 bh=behind(-N.xy*.022); vec3 tint=mix(body.rgb*7.,vec3(1.),.55);
  // молочная толща: стекло чуть светится изнутри
  col=col*(1.-.46*T)+tint*lin(bh.rgb/max(bh.a,.02))*bh.a*T*1.15+uMilk*T*mix(.4,1.,ao);
  a=1.-T*uClear*(1.-bh.a);
#endif
  // лак поверх: узкий чистый блик
  float fc=uCoat+.6*pow(1.-nv,5.); col+=fc*lights(vW,R,.03+gr)*mix(.25,1.,ao);
  col+=body.rgb*(lights(vW,N,.9)*.55+uAmb1)*ao;
  float edge=smoothstep(.80,.985,abs(vP.w));
  col+=uEdge*smoothstep(.90,.995,abs(vP.w))*lights(vW,reflect(-V,normalize(N+V*.35)),.30)*mix(.3,1.,ao);
  // активная лента целиком уходит в лайм, но остаётся тем же стеклом: блики и тени сохраняются
  float g=dot(col,vec3(.34,.46,.2)); vec3 lit=uLime*(g*1.7+(.17+.6*edge+.3*pow(1.-nv,3.))*mix(.35,1.,ao))+col*.12;
  float txt=uRun.y*hl>.001?label()*uRun.y:0.;
  col=mix(col,lit,hl); col=mix(col,vec3(.003,.003,.006)+col*.02,txt*hl);
  col*=mix(1.,mix(.6,1.,hl),uDim);
  // край, на который ложится имя студии, уходит в тень: буквы читаются без подложки
  float sh=mix(1.,smoothstep(-1.1,-.42,vW.x)*.72+.28,uShade.x)*mix(1.,mix(smoothstep(.96,.34,vW.y)*.76+.24,smoothstep(.74,.3,vW.y)*.78+.22,smoothstep(.45,.12,vW.x)),uShade.y);
  // справа внизу поверх лент стоит список направлений
  sh*=1.-.74*uShade.x*smoothstep(.72,.96,vW.x)*smoothstep(.2,.02,vW.y);
#ifdef GLOW
  // в сияние уходит только то, что ярче самой ленты; цвет блика сохраняется
  vec3 g3=col*uExp*sh; float lm=max(g3.r,max(g3.g,g3.b)); g3*=smoothstep(.55,2.2,lm)/(1.+lm*.35); o=vec4(g3*.5,1.); return;
#endif
  col=tone(col)*sh; col=mix(col*12.92,1.055*pow(max(col,1e-5),vec3(1./2.4))-.055,step(.0031308,col));
  float dn=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
  o=vec4((col+dn/255.)*a,a);
}`,m=`${u}
uniform vec4 uCam; uniform vec4 uBox; uniform vec3 uAt; uniform vec2 uTip; out vec2 vP;
void main(){ vec2 c=vec2(float(gl_VertexID&1),float(gl_VertexID>>1))*2.-1.; vP=c*uBox.xy*1.04;
  vec3 p=uAt+vec3(vP,vP.x*uTip.x+vP.y*uTip.y); float a=uBox.w; p.xy=uAt.xy+mat2(cos(a),sin(a),-sin(a),cos(a))*(p.xy-uAt.xy);
  vec3 q=p*uCam.z; float pw=uCam.w-q.z; gl_Position=vec4(q.xy*uCam.w,-q.z*uCam.w*.4,pw); }`,h=`${u}
in vec2 vP; uniform vec4 uBox; uniform sampler2D uA; uniform sampler2D uB; uniform vec4 uMix; // доля второй картинки, есть ли картинка, яркость, время
uniform float uPx; uniform int uKind; uniform highp sampler2D uFront; out vec4 o;
float box(vec2 p){ vec2 q=abs(p)-uBox.xy+uBox.z; return length(max(q,0.))+min(max(q.x,q.y),0.)-uBox.z; }
vec3 pic(sampler2D t,vec2 uv){ float ar=uBox.x/uBox.y/1.6; vec2 k=ar>1.?vec2(1.,1./ar):vec2(ar,1.); return texture(t,(uv-.5)*k+.5).rgb; }
void main(){
  float d=box(vP), m=smoothstep(uPx,-uPx,d); if(m<.01) discard;
  if(uKind==1&&gl_FragCoord.z<=texelFetch(uFront,ivec2(gl_FragCoord.xy),0).r+.0005) discard;
  if(uKind==2){ o=vec4(0,0,0,1); return; }
  vec2 uv=vec2(vP.x,-vP.y)/uBox.xy*.5+.5;
  // смена работ: новая проступает волной от края к краю
  float k=smoothstep(0.,1.,clamp(uMix.x*1.6-(uv.x*.7+uv.y*.3)*.6,0.,1.));
  vec3 c=mix(pic(uA,uv+vec2(-.05*k,0.)),pic(uB,uv+vec2(.05*(1.-k),0.)),k);
  float r=length(vP/uBox.xy);
  vec3 glass=mix(vec3(.115,.112,.175),vec3(.062,.063,.095),smoothstep(0.,1.1,r));
  c=mix(glass,c*uMix.z,uMix.y);
  // кромка стекла: светлее сверху слева, как у лент
  float e=smoothstep(-.02,0.,d); c+=e*mix(vec3(.10,.09,.18),vec3(.62,.60,.86),smoothstep(-.6,.9,dot(normalize(vP+1e-4),vec2(-.55,.83))));
  o=vec4(c*m,m);
}`,g=`${u}
out vec2 vUv; void main(){ vUv=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2)); gl_Position=vec4(vUv*2.-1.,0.,1.); }`,_=`${u}
in vec2 vUv; uniform sampler2D uTex; uniform vec2 uPix; out vec4 o;
void main(){ vec3 c=texture(uTex,vUv).rgb*4.; for(int i=0;i<4;i++){ vec2 s=vec2(float(i&1),float(i>>1))*2.-1.; c+=texture(uTex,vUv+s*uPix).rgb; } o=vec4(c/8.,1.); }`,v=`${u}
in vec2 vUv; uniform sampler2D uTex; uniform vec2 uPix; uniform float uGain; out vec4 o;
void main(){ vec3 c=vec3(0); for(int i=0;i<4;i++){ vec2 s=vec2(float(i&1),float(i>>1))*2.-1.; c+=texture(uTex,vUv+s*uPix*.5).rgb*2.; c+=texture(uTex,vUv+(i<2?vec2(s.x,0.):vec2(0.,s.x))*uPix).rgb; } o=vec4(c/12.*uGain,1.); }`,y=`${u}
in vec2 vUv; uniform sampler2D uTex; uniform float uGain; out vec4 o;
void main(){ vec3 c=texture(uTex,vUv).rgb*uGain; c=1.-exp(-c); vec2 e=smoothstep(vec2(0.),vec2(.1),vUv)*smoothstep(vec2(0.),vec2(.1),1.-vUv); c*=e.x*e.y;
  c=pow(c,vec3(.72)); float dn=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5; c=max(c+dn/255.*step(.002,c.b),0.);
  o=vec4(c,max(c.r,max(c.g,c.b))); }`,b=e=>[1,3,5].map(t=>{let n=parseInt(e.slice(t,t+2),16)/255;return n<=.04045?n/12.92:((n+.055)/1.055)**2.4}),x={exposure:1.3,film:.24,edge:.55,coat:.12,glass:[.8,1,.82,1,.8,1],clear:.6,milk:[.03,.028,.062],glow:2.1,amb0:[.03,.03,.065],amb1:[.1,.09,.18],lights:[{at:[-3.4,2.4,1.9],w:.75,h:2.4,color:[.88,.9,1],power:7.5,soft:.2},{at:[3.5,1.5,.4],w:.95,h:2.6,color:[.56,.36,1],power:7,soft:.32},{at:[-2.4,-2.1,-2],w:2.2,h:2.2,color:[.3,.46,1],power:5.6,soft:.34},{at:[2,2.6,-2.6],w:1.8,h:1.8,color:[.82,.42,.95],power:3.6,soft:.34},{at:[1.4,-3.2,2.4],w:.55,h:1.8,color:[.74,.7,1],power:2.4,soft:.3},{at:[-3.8,-.4,-.6],w:.2,h:1.7,color:[1,.62,.48],power:3.6,soft:.3},{at:[0,3.8,4.2],w:2.4,h:.8,color:[.62,.52,1],power:2}],strands:[{f0:[.36,.33,.54],body:[.034,.029,.07],rough:.17},{f0:[.17,.17,.25],body:[.022,.022,.046],rough:.07},{f0:[.42,.34,.56],body:[.044,.029,.072],rough:.21},{f0:[.17,.18,.26],body:[.022,.025,.048],rough:.07},{f0:[.32,.37,.57],body:[.028,.036,.074],rough:.16},{f0:[.2,.17,.26],body:[.025,.022,.046],rough:.09}]};function S(e,t,n){let[r,i,a]=[Math.cos(e),Math.cos(t),Math.cos(n)],[o,s,c]=[Math.sin(e),Math.sin(t),Math.sin(n)],l=[i*a,o*s*a-r*c,r*s*a+o*c,i*c,o*s*c+r*a,r*s*c-o*a,-s,o*i,r*i],u=[l[0],l[1],l[2],l[6],l[7],l[8],-l[3],-l[4],-l[5]];return new Float32Array([u[0],u[3],u[6],u[1],u[4],u[7],u[2],u[5],u[8]])}var C=class{gl;ax;p;front;back;glows=[];pics=[];rb=[];hdr=!1;fx=1;rings;ringTex;vao;count=0;steps=22;half=0;words=new Float32Array(12);named=!1;canvas;constructor(e,t={}){this.canvas=e;let n=e.getContext(`webgl2`,{antialias:!0,alpha:!0,premultipliedAlpha:!0,powerPreference:`high-performance`,preserveDrawingBuffer:!!t.preserve});if(!n)throw Error(`нет WebGL2`);this.gl=n,t.steps!==void 0&&(this.steps=t.steps),this.ax=i(),s(this.ax),this.rings=new Float32Array(72960),this.init()}init(){let e=this.gl,t=(t,n)=>{let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r},n=(n,r)=>{let i=e.createProgram(),a=t(e.VERTEX_SHADER,n),o=t(e.FRAGMENT_SHADER,r);return e.attachShader(i,a),e.attachShader(i,o),e.linkProgram(i),Object.assign({p:i,u:{}},{v:a,f:o})};this.hdr=!!(e.getExtension(`EXT_color_buffer_float`)||e.getExtension(`EXT_color_buffer_half_float`)),this.p={main:n(d,p(`main`)),behind:n(d,p(`behind`)),glow:n(d,p(`glow`)),pre:n(d,f),screen:n(m,h),down:n(g,_),up:n(g,v),add:n(g,y)};for(let[t,n]of Object.entries(this.p)){let{p:r,u:i,v:a,f:o}=n;if(!e.getProgramParameter(r,e.LINK_STATUS))throw Error(`шейдер ${t}: `+(e.getShaderInfoLog(a)||``)+(e.getShaderInfoLog(o)||``)+e.getProgramInfoLog(r));let s=e.getProgramParameter(r,e.ACTIVE_UNIFORMS);for(let t=0;t<s;t++){let n=e.getActiveUniform(r,t);i[n.name.replace(`[0]`,``)]=e.getUniformLocation(r,n.name)}}e.depthFunc(e.LEQUAL);let r=c(),i=r.length/5,a=new Float32Array(761*i*6),o=new Uint32Array(760*i*6),s=0,u=0;for(let e=0;e<=760;e++)for(let t=0;t<i;t++)a.set(r.subarray(t*5,t*5+5),s),a[s+5]=e,s+=6;for(let e=0;e<760;e++)for(let t=0;t<i;t++){let n=e*i+t,r=e*i+(t+1)%i,a=(e+1)*i+(t+1)%i,s=(e+1)*i+t;o[u++]=n,o[u++]=r,o[u++]=a,o[u++]=n,o[u++]=a,o[u++]=s}this.count=u,this.vao=e.createVertexArray(),e.bindVertexArray(this.vao),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,a,e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,1,e.FLOAT,!1,24,0),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,24,4),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,1,e.FLOAT,!1,24,20),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ELEMENT_ARRAY_BUFFER,o,e.STATIC_DRAW),this.ringTex=e.createTexture(),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.ringTex),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA32F,760,24),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),this.half=1.06/this.ax.fit;let b=l(this.ax,56,this.half);e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_3D,e.createTexture()),e.texImage3D(e.TEXTURE_3D,0,e.R16F,56,56,56,0,e.RED,e.FLOAT,b);for(let t of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T,e.TEXTURE_WRAP_R])e.texParameteri(e.TEXTURE_3D,t,e.CLAMP_TO_EDGE);e.texParameteri(e.TEXTURE_3D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_3D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.enable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.clearColor(0,0,0,0);for(let t=0;t<2;t++)this.pics[t]=this.tex(6+t,e.RGBA8,1,1,e.LINEAR)}names(e,t){let n=this.gl,r=1024,i=document.createElement(`canvas`),a=i.getContext(`2d`,{willReadFrequently:!0});if(!a)return;i.width=r,i.height=128,n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D_ARRAY,n.createTexture()),n.texStorage3D(n.TEXTURE_2D_ARRAY,8,n.RGBA8,r,128,6),e.slice(0,6).forEach((e,o)=>{a.fillStyle=`#000`,a.fillRect(0,0,r,128),a.fillStyle=`#fff`,a.font=`600 74px ${t}`,a.textBaseline=`alphabetic`,a.fillText(e,6,90);let s=Math.min(a.measureText(e).width+12,1020)/128;this.words.set([this.ax.total/Math.round(this.ax.total/(s+2.2)),s],o*2),n.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,o,r,128,1,n.RGBA,n.UNSIGNED_BYTE,i)}),n.generateMipmap(n.TEXTURE_2D_ARRAY),n.texParameteri(n.TEXTURE_2D_ARRAY,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(n.TEXTURE_2D_ARRAY,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D_ARRAY,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);let o=n.getExtension(`EXT_texture_filter_anisotropic`);o&&n.texParameterf(n.TEXTURE_2D_ARRAY,o.TEXTURE_MAX_ANISOTROPY_EXT,4),this.named=!0}tex(e,t,n,r,i,a=1){let o=this.gl,s=o.createTexture();return o.activeTexture(o.TEXTURE0+e),o.bindTexture(o.TEXTURE_2D,s),o.texStorage2D(o.TEXTURE_2D,a,t,n,r),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,a>1?o.LINEAR_MIPMAP_LINEAR:i),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,i),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),s}target(e,t,n,r,i=1,a=!1){let o=this.gl,s=o.createFramebuffer(),c=this.tex(e,r===`depth`?o.DEPTH_COMPONENT24:r===`glow`&&this.hdr?o.RGBA16F:o.RGBA8,t,n,r===`depth`?o.NEAREST:o.LINEAR,i);if(o.bindFramebuffer(o.FRAMEBUFFER,s),o.framebufferTexture2D(o.FRAMEBUFFER,r===`depth`?o.DEPTH_ATTACHMENT:o.COLOR_ATTACHMENT0,o.TEXTURE_2D,c,0),r===`depth`&&(o.drawBuffers([o.NONE]),o.readBuffer(o.NONE)),a){let e=o.createRenderbuffer();this.rb.push(e),o.bindRenderbuffer(o.RENDERBUFFER,e),o.renderbufferStorage(o.RENDERBUFFER,o.DEPTH_COMPONENT24,t,n),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.RENDERBUFFER,e)}return{f:s,t:c,w:t,h:n}}resize(e,t){if(this.canvas.width===e&&this.canvas.height===t&&this.front)return;this.canvas.width=e,this.canvas.height=t;let n=this.gl;for(let e of[this.front,this.back,...this.glows])e&&(n.deleteFramebuffer(e.f),n.deleteTexture(e.t));for(let e of this.rb)n.deleteRenderbuffer(e);this.rb=[];let r=Math.max(64,Math.min(Math.round(e/2),900)),i=Math.max(64,Math.min(Math.round(e/4),440));this.front=this.target(3,r,r,`depth`),this.back=this.target(4,r,r,`color`,5,!0),this.glows=Array.from({length:6},(e,t)=>this.target(5,Math.max(i>>t,4),Math.max(i>>t,4),`glow`,1,t===0)),n.bindFramebuffer(n.FRAMEBUFFER,null)}picture(e,t){let n=this.gl,r=e,i=n.TEXTURE6+r;n.activeTexture(i),n.deleteTexture(this.pics[r]),this.pics[r]=n.createTexture(),n.bindTexture(n.TEXTURE_2D,this.pics[r]),n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,n.RGBA,n.UNSIGNED_BYTE,t),n.generateMipmap(n.TEXTURE_2D),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}flip(){this.pics.reverse();let e=this.gl;this.pics.forEach((t,n)=>{e.activeTexture(e.TEXTURE6+n),e.bindTexture(e.TEXTURE_2D,t)})}draw(e){if(!this.front||!this.back)return;let n=this.gl,r=this.p,i=this.canvas.width,o=this.canvas.height,s=this.front,c=this.back,l=this.glows;a(this.ax,{...e,drift:e.time,view:[e.rot[2],e.rot[5],e.rot[8]]},this.rings),n.bindVertexArray(this.vao),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this.ringTex),n.texSubImage2D(n.TEXTURE_2D,0,0,0,760,24,n.RGBA,n.FLOAT,this.rings);let u=e.zoom??.9,d=e.sway??[0,0,0],f=e.rot,p=t=>n.uniform4f(t.uCam,e.x??0,e.y??0,u,6.5),m=({p:r,u:i})=>{n.useProgram(r),p(i),n.uniform1i(i.uRings,0),n.uniformMatrix3fv(i.uRot,!1,f),n.uniform3fv(i.uCenter,this.ax.center),n.uniform1f(i.uFit,this.ax.fit),n.uniform1f(i.uHt,t.ht*Math.min(1,e.open)),n.uniform1f(i.uT,e.time??0),n.uniform1f(i.uLoose,e.elastic??0),n.uniform3f(i.uSway,f[0]*d[0]+f[1]*d[1]+f[2]*d[2],f[3]*d[0]+f[4]*d[1]+f[5]*d[2],f[6]*d[0]+f[7]*d[1]+f[8]*d[2]),n.uniform3fv(i.uPoke,e.poke??[0,0,0]),n.uniform3fv(i.uHole,e.hole??[0,0,0])},h=({u:e})=>{for(let t=0;t<6;t++)n.uniform1i(e.uStrand,t),n.drawElements(n.TRIANGLES,this.count,n.UNSIGNED_INT,0)},g=this.lightData(e.lightShift??[0,0]),_=(t,r,i)=>{n.uniform1i(t.uField,1),n.uniform1i(t.uText,2),n.uniform1i(t.uFront,3),n.uniform1i(t.uBehind,4),n.uniform2f(t.uRes,r,i),n.uniform1f(t.uTotal,this.ax.total),n.uniform2fv(t.uWord,this.words),n.uniform3f(t.uRun,e.run??0,this.named?Math.max(0,(Math.min(e.open,1)-.8)/.2):0,e.density??2),n.uniform1f(t.uHalf,this.half),n.uniform1i(t.uSteps,this.steps),n.uniform4fv(t.uL,g),n.uniform1i(t.uNL,Math.min(x.lights.length,8)),n.uniform3fv(t.uF0,w),n.uniform4fv(t.uBody,T),n.uniform3fv(t.uAmb0,x.amb0),n.uniform3fv(t.uAmb1,x.amb1),n.uniform1f(t.uExp,x.exposure),n.uniform1f(t.uFilm,x.film),n.uniform1f(t.uEdge,x.edge),n.uniform1f(t.uCoat,x.coat),n.uniform1fv(t.uGlass,x.glass),n.uniform1f(t.uClear,x.clear),n.uniform3fv(t.uMilk,x.milk),n.uniform3fv(t.uBg,E),n.uniform2fv(t.uShade,e.shade??[0,0]),n.uniform1fv(t.uHl,e.lift),n.uniform1f(t.uDim,e.dim),n.uniform3fv(t.uLime,D)},v=e.screen,y=(t,i)=>{if(!v||v.box[0]<.01)return;let{p:a,u:o}=r.screen;n.useProgram(a),p(o),n.uniform4fv(o.uBox,v.box),n.uniform3fv(o.uAt,v.at),n.uniform2fv(o.uTip,v.tip),n.uniform4f(o.uMix,v.mix,v.on,v.light,e.time??0),n.uniform1i(o.uA,6),n.uniform1i(o.uB,7),n.uniform1i(o.uFront,3),n.uniform1i(o.uKind,t),n.uniform1f(o.uPx,1.6/(i*u)),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),n.drawArrays(n.TRIANGLE_STRIP,0,4),n.disable(n.BLEND)},b=(e,t)=>{n.bindFramebuffer(n.FRAMEBUFFER,e?e.f:null),n.viewport(0,0,e?e.w:i,e?e.h:o),t&&n.clear(t)},S=n.COLOR_BUFFER_BIT,C=n.DEPTH_BUFFER_BIT;n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,null),b(s,C),m(r.pre),h(r.pre),n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,s.t),n.activeTexture(n.TEXTURE4),n.bindTexture(n.TEXTURE_2D,null),b(c,S|C),y(1,c.w),m(r.behind),_(r.behind.u,c.w,c.h),h(r.behind),n.activeTexture(n.TEXTURE4),n.bindTexture(n.TEXTURE_2D,c.t),n.generateMipmap(n.TEXTURE_2D);let O=(e.glow??1)*x.glow*this.fx;if(n.activeTexture(n.TEXTURE5),O>0){n.bindTexture(n.TEXTURE_2D,null),b(l[0],S|C),y(2,l[0].w),m(r.glow),_(r.glow.u,l[0].w,l[0].h),h(r.glow),n.disable(n.DEPTH_TEST),n.activeTexture(n.TEXTURE5),n.useProgram(r.down.p),n.uniform1i(r.down.u.uTex,5);for(let e=1;e<l.length;e++)n.bindTexture(n.TEXTURE_2D,l[e-1].t),b(l[e],0),n.uniform2f(r.down.u.uPix,1/l[e-1].w,1/l[e-1].h),n.drawArrays(n.TRIANGLES,0,3);n.useProgram(r.up.p),n.uniform1i(r.up.u.uTex,5),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE);for(let e=l.length-1;e>1;e--)n.bindTexture(n.TEXTURE_2D,l[e].t),b(l[e-1],0),n.uniform2f(r.up.u.uPix,1/l[e].w,1/l[e].h),n.uniform1f(r.up.u.uGain,.85),n.drawArrays(n.TRIANGLES,0,3);n.disable(n.BLEND),n.enable(n.DEPTH_TEST)}b(null,S|C),y(0,i),n.colorMask(!1,!1,!1,!1),m(r.pre),h(r.pre),n.colorMask(!0,!0,!0,!0),m(r.main),_(r.main.u,i,o),h(r.main),O>0&&(n.disable(n.DEPTH_TEST),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_COLOR),n.useProgram(r.add.p),n.activeTexture(n.TEXTURE5),n.bindTexture(n.TEXTURE_2D,l[1].t),n.uniform1i(r.add.u.uTex,5),n.uniform1f(r.add.u.uGain,O),n.drawArrays(n.TRIANGLES,0,3),n.disable(n.BLEND),n.enable(n.DEPTH_TEST))}lightData(e){let t=new Float32Array(128);return x.lights.slice(0,8).forEach((n,r)=>{let i=[n.at[0]+e[0],n.at[1]+e[1],n.at[2]],a=k([-i[0],-i[1],-i[2]]),o=k(O(Math.abs(a[1])>.93?[1,0,0]:[0,1,0],a)),s=O(a,o);t.set([...i,n.soft??.25,...o,n.w,...s,n.h,n.color[0]*n.power,n.color[1]*n.power,n.color[2]*n.power,1],r*16)}),t}pick(e,t,n){let r=this.rings,i=n.rot,[a,o,s]=this.ax.center,c=this.ax.fit,l=n.zoom??.9,u=6.5,d=3040,[f,p,m]=n.hole??[0,0,0],h=n.time??0,g=n.elastic??0,{sin:_}=Math,v=-1,y=-9;for(let n=0;n<6;n++)for(let b=0;b<760;b+=2){let x=n*4*d+b*4,S=x+d,C=r[x+3]*c,w=(r[x]-a)*c,T=(r[x+1]-o)*c,E=(r[x+2]-s)*c,D=g*(.18+.82*Math.min(w*w+T*T+E*E,1.4)),O=w+D*(_(1.7*T+1.1*E+h*.41)+.6*_(2.9*E-1.3*w+h*.67+1.7)),k=T+D*(_(1.9*E-1.2*w+h*.37+2.1)+.6*_(2.7*w+1.6*T-h*.59+.4)),A=E+D*(_(1.6*w+1.4*T-h*.33+4.2)+.6*_(3.1*T-1.1*E+h*.71+2.9)),j=Math.hypot(O,k,A),M=j>1?(1+.26*Math.tanh((j-1)/.26))/j:1;O*=M,k*=M,A*=M;let N=i[0]*O+i[3]*k+i[6]*A,P=i[1]*O+i[4]*k+i[7]*A,ee=m*Math.exp(-3.4*((N-f)**2+(P-p)**2));N+=(N-f)*ee,P+=(P-p)*ee;let F=(i[2]*O+i[5]*k+i[8]*A)*l;if(F<=y)continue;let I=u/(u-F)*l,te=N*I-e,ne=P*I-t,L=(i[0]*r[S]+i[3]*r[S+1]+i[6]*r[S+2])*C*I,R=(i[1]*r[S]+i[4]*r[S+1]+i[7]*r[S+2])*C*I,z=Math.min(Math.max(-(te*L+ne*R)/(L*L+R*R+1e-9),-1),1);(te+L*z)**2+(ne+R*z)**2<18e-5&&(y=F,v=n)}return v}destroy(){this.gl.getExtension(`WEBGL_lose_context`)?.loseContext()}},w=new Float32Array(x.strands.flatMap(e=>e.f0)),T=new Float32Array(x.strands.flatMap(e=>[...e.body,e.rough])),E=b(`#1b1c27`),D=b(`#d1f34a`),O=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],k=e=>{let t=Math.hypot(...e);return[e[0]/t,e[1]/t,e[2]/t]},A=Math.PI/180,j=[62,25,-20],M=0,N=.93,P=1.3,ee=.7,F={box:[.43,.275,.05,-.07],at:[-.07,.05,-.56]},I=[-.05,.04,.3],te=3.6,ne=.9,L=[{density:1,steps:18},{density:.85,steps:10},{density:.7,steps:10}],R=6e6,z=2.5;function re(e,t){let n=new Float32Array(9);for(let r=0;r<3;r++)for(let i=0;i<3;i++)n[r*3+i]=e[i]*t[r*3]+e[3+i]*t[r*3+1]+e[6+i]*t[r*3+2];return n}function ie(e,t,n){let[r,i,a,o,s,c]=[Math.cos(e),Math.sin(e),Math.cos(t),Math.sin(t),Math.cos(n),Math.sin(n)],l=new Float32Array([r,0,-i,0,1,0,i,0,r]),u=new Float32Array([1,0,0,0,a,o,0,-o,a]);return re(new Float32Array([s,c,0,-c,s,0,0,0,1]),re(u,l))}var B=class{v=0;target=0;x;k;c;constructor(e,t,n){this.x=this.target=e,this.k=t,this.c=n}step(e){return this.v+=(this.k*(this.target-this.x)-this.c*this.v)*e,this.x+=this.v*e,this.x}},V=(e,t)=>t*Math.tanh(e/t),ae=.1,oe=1,se=e=>1-(1-e**1.6)**4,ce=e=>e*e*(3-2*e),le=e=>{let t=e.getExtension(`WEBGL_debug_renderer_info`);return/swiftshader|llvmpipe|software|basic render/i.test(String(e.getParameter(t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER)))};function ue(e,t={}){let n=e.parentElement??e,r=window.matchMedia(`(prefers-reduced-motion: reduce)`),i=window.matchMedia(`(max-width: 1199px) and (orientation: portrait)`),a=S(j[0]*A,j[1]*A,j[2]*A),o=(t.zoom??N)/P,s=new URLSearchParams(location.search).get(`knot`),c=`still`,l=null,u=e=>{c=e,n.dataset.knot=e},d={get mode(){return c},highlight:fe,enter:pe,works:be,hold(e){ge=e},destroy:tt},f=new Float32Array(6),p=Array.from({length:6},()=>new B(0,60,14)),m=new B(0,60,15.5),h=new B(0,26,6.6),g=new B(0,26,6.6),_=new B(t.gate?ee:1,26,5.2),v=new B(0,34,3.6),y=new B(0,34,3.6),b=new B(0,60,6),x=new B(0,24,7.4),w=new B(+!t.gate,14,7.4),T=!t.gate,E=0,D=null,O=0,k=0,M=0,ue=0,H=0,U=0,W=!0,G=0,K=!1,de=0,q=0,J=1;function fe(e){D=e,p.forEach((t,n)=>t.target=+(n===e)),m.target=e===null?0:1,n.dataset.strand=e===null?``:String(e),c===`calm`&&(p.forEach(e=>e.x=e.target),m.x=m.target,je())}function pe(){T||(T=!0,E=0,_.target=1,w.target=1,O=1.9,h.v+=1.5,g.v-=.5,c===`calm`&&(_.x=w.x=1,Ce(),je()))}let Y=[],me=-1,X=-1,Z=0,he=0,ge=!1,_e=0,ve=0,ye=async e=>{let t=new Image;return t.src=Y[e],await t.decode(),t};function be(e){e.length===Y.length&&e.every((e,t)=>e===Y[t])||(Y=e,me=-1,X=-1,Y.length&&xe(0))}async function xe(e){let n=++ve;X=e;try{let r=await ye(e);if(n!==ve||!l||K)return;Z>0&&(l.flip(),Z=0),l.picture(1,r),!_e||c===`calm`?(l.flip(),_e=1,me=e,X=-1,he=0,t.onWork?.(e),H||je()):Z=1e-4}catch{n===ve&&(X=-1,he=0)}}function Se(e){Z>0?(Z+=e/ne,Z>.5&&me!==X&&X>=0&&(me=X,t.onWork?.(me)),Z>=1&&(l.flip(),Z=0,X=-1,he=0)):Y.length>1&&X<0&&!ge&&x.x>.9&&(he+=e)>te&&(he=0,xe((me+1)%Y.length)),T&&_e&&E>.55&&(x.target=1)}function Ce(){x.x=x.target=1}let we=0,Te=0,Ee=!1,De=!1,Q=null,Oe=0;function ke(n,r){if(t.onPoint&&!$?.far){if(De){De=!1;let i=e.getBoundingClientRect(),a=Ee&&T&&E>1.4&&ue>1.6&&window.scrollY<window.innerHeight*.3?l.pick((we-i.left)/i.width*2-1,1-(Te-i.top)/i.height*2,{rot:n,zoom:o,elastic:ae,time:M,hole:Ae}):-1;a>=0?(Oe=0,a!==Q&&t.onPoint(Q=a)):Q!==null&&!Oe&&(Oe=r)}Oe&&r-Oe>.16&&(Oe=0,Q=null,t.onPoint(null))}}let Ae=[-.05,.03,0];function je(){if(!l||!de)return;let e=M,n=c===`live`,r=n?Math.min(Math.max(window.scrollY/Math.max(window.innerHeight,1),0),1.2):0,s=n?1-Math.exp(-ue/3):0,u=ie(s*(.16*Math.sin(e*.21)+.08)+h.x+r*.5,s*.15*Math.sin(e*.163+.6)+g.x-r*.25,s*.1*Math.sin(e*.117)),d=re(u,a);for(let e=0;e<6;e++)f[e]=Math.max(0,p[e].x);n&&ke(d,e);let S=t.intro&&n?Math.min(ue/2.4,1):1,C=Math.max(x.x,0),T=Math.min(Math.max(w.x,0),1),E=i.matches?[0,T]:[T,0];Ae[0]=u[0]*I[0]+u[3]*I[1]+u[6]*I[2],Ae[1]=u[1]*I[0]+u[4]*I[1]+u[7]*I[2],Ae[2]=.45*se(S)+.2*Math.min(C,1),l.draw({rot:d,phase:k,breathe:e*.5,lift:f,dim:Math.max(0,m.x),open:(.07+.93*se(S))*(1-.6*ce(Math.min(r,1)))*Math.min(_.x,1.1),zoom:o,shade:E,x:n&&!i.matches?s*T*(.03+.036*Math.sin(e*.27)):0,lightShift:[h.x*2.6,-g.x*2.6],run:-e*.32,density:Re,elastic:ae,loose:oe*(1-.42*T),time:e,sway:[v.x,y.x,0],poke:[Ge,Ke,b.x],hole:Ae,glow:.88+.12*Math.sin(e*.5),screen:{box:[F.box[0]*C,F.box[1]*C,F.box[2]*Math.min(C,1),F.box[3]],at:[F.at[0]+(Ae[0]-I[0])*.8,F.at[1]+(Ae[1]-I[1])*.8,F.at[2]],tip:[-h.x*.5,g.x*.5],mix:Z,on:_e,light:.94}})}let Me=[],Ne=0,Pe=1.5;function Fe(e,t){if((Pe-=t)>0||(Me.push(e),Me.length<45))return;let n=Me.sort((e,t)=>e-t)[22];Me=[],Ne=n>24?Ne+1:0,Ne<2||(Ne=0,Pe=.8,G<L.length-1?(G++,l.steps=L[G].steps,ze()):n>40&&s!==`live`&&Be())}function Ie(e){H=requestAnimationFrame(Ie);let n=e-U,r=Math.min(n/1e3,.05);U=e,M+=r,ue+=r,E+=r;let i=Math.ceil(r/.009),a=r/i;for(let e=0;e<i;e++){h.step(a),g.step(a),m.step(a),v.target=V(-g.v*.2,.3),y.target=V(-h.v*.2,.42),v.step(a),y.step(a),b.step(a),_.step(a),w.step(a),x.step(a);for(let e of p)e.step(a)}O+=(.11-O)*Math.min(r*1.1,1),k+=(O+(t.intro?1.5*Math.exp(-ue*1.6):0))*r,Se(r),je(),Fe(n,r)}let Le=()=>{let e=c===`live`&&W&&!document.hidden&&!K;e&&!H&&(U=performance.now(),Me=[],Pe=Math.max(Pe,.4),H=requestAnimationFrame(Ie)),!e&&H&&(cancelAnimationFrame(H),H=0)},Re=2;function ze(){if(!l)return;let e=Math.min(Math.max(J,2),z)*L[G].density,t=Math.min(Math.max(e,1)/J,Math.sqrt(R/(de*q))),r=Math.round(Math.max(de,q)*t),i=r;l.resize(r,i),Re=r*J/de,n.dataset.pixels=`${r}x${i}`,H||je()}function Be(){Q!==null&&t.onPoint?.(Q=null),u(`still`),Le(),l?.destroy(),l=null}let Ve=new ResizeObserver(e=>{let t=e[e.length-1],n=t.devicePixelContentBoxSize?.[0];J=window.devicePixelRatio||1;let r=t.contentRect.width*J,i=t.contentRect.height*J;de=n&&Math.abs(n.inlineSize-r)<2?n.inlineSize:Math.round(r),q=n&&Math.abs(n.blockSize-i)<2?n.blockSize:Math.round(i),de&&q&&ze()}),He=new IntersectionObserver(e=>{W=e[e.length-1].isIntersecting,Le()},{rootMargin:`10%`}),Ue=0,We=0,Ge=0,Ke=0,qe=t=>{if(t.pointerType===`touch`)return;we=t.clientX,Te=t.clientY,Ee=!t.target.closest?.(`a, button`),De=!0;let n=t.clientX/window.innerWidth*2-1,r=t.clientY/window.innerHeight*2-1;$||(h.target=n*(n>0?.2:.1),g.target=r*.17),O=Math.min(O+Math.hypot(n-Ue,r-We)*.55,1.1),Ue=n,We=r;let i=e.getBoundingClientRect();Ge=((t.clientX-i.left)/i.width*2-1)/o,Ke=(1-(t.clientY-i.top)/i.height*2)/o,b.target=Math.hypot(Ge,Ke)<1.15&&T?.2:0},Je=()=>{Ee=!1,De=!0,h.target=g.target=b.target=0},Ye=n.parentElement??n,$=null,Xe=t=>{if(c!==`live`||t.button||t.target.closest(`a, button`))return;let n=e.getBoundingClientRect();Math.hypot((t.clientX-n.left)/n.width-.5,(t.clientY-n.top)/n.height-.5)>.47/1.3||($={id:t.pointerId,x:t.clientX,y:t.clientY,yaw:h.target,pitch:g.target,far:!1})},Ze=n=>{if(!$||n.pointerId!==$.id)return;let r=n.clientX-$.x,i=n.clientY-$.y;if(!$.far&&Math.hypot(r,i)<7)return;$.far||($.far=!0,Ye.classList.add(`is-turning`),Q!==null&&t.onPoint?.(Q=null));let a=4.2*P/e.clientWidth;h.target=$.yaw+V(r*a,2.2),n.pointerType!==`touch`&&(g.target=$.pitch+V(i*a,.9))},Qe=e=>{if(!$||e.pointerId!==$.id)return;let t=$.far;if($=null,Ye.classList.remove(`is-turning`),!t)return;h.target=g.target=0;let n=e=>{e.stopPropagation(),e.preventDefault()};window.addEventListener(`click`,n,{capture:!0,once:!0}),setTimeout(()=>window.removeEventListener(`click`,n,{capture:!0}),0)},$e=()=>{l&&(u(r.matches?`calm`:`live`),r.matches&&T&&(_.x=w.x=1,Ce()),Le(),je())},et=e=>{e.preventDefault(),K||Be()};function tt(){K=!0,cancelAnimationFrame(H),H=0,Ve.disconnect(),He.disconnect(),window.removeEventListener(`pointermove`,qe),Ye.removeEventListener(`pointerdown`,Xe),window.removeEventListener(`pointermove`,Ze),window.removeEventListener(`pointerup`,Qe),window.removeEventListener(`pointercancel`,Qe),document.documentElement.removeEventListener(`pointerleave`,Je),document.removeEventListener(`visibilitychange`,Le),r.removeEventListener(`change`,$e),e.removeEventListener(`webglcontextlost`,et),l?.destroy(),l=null}if(s===`still`)return u(`still`),d;try{l=new C(e,{steps:L[0].steps}),le(l.gl)&&s!==`live`&&(l.destroy(),l=null)}catch{l=null}if(!l)return u(`still`),d;u(r.matches?`calm`:`live`),r.matches&&T&&Ce(),e.addEventListener(`webglcontextlost`,et);try{Ve.observe(e,{box:`device-pixel-content-box`})}catch{Ve.observe(e)}if(He.observe(e),window.addEventListener(`pointermove`,qe,{passive:!0}),Ye.addEventListener(`pointerdown`,Xe),window.addEventListener(`pointermove`,Ze,{passive:!0}),window.addEventListener(`pointerup`,Qe),window.addEventListener(`pointercancel`,Qe),document.documentElement.addEventListener(`pointerleave`,Je),document.addEventListener(`visibilitychange`,Le),r.addEventListener(`change`,$e),D!==null&&fe(D),t.names){let e=getComputedStyle(document.body).fontFamily,n=t.names;document.fonts.load(`600 74px ${e}`,n.join(``)).catch(()=>{}).then(()=>{l&&!K&&(l.names(n,e),H||je())})}return Le(),d}export{M as HERO_PHASE,j as HERO_POSE,P as PAD,ue as createKnot};