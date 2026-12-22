var e=Math.PI*2,t={z:1.2,r:.9,scale:.36,Rm:.19,fr:.44,kr:.66,tilt:.62,hrel:.41,rel:.66,ht:.012,turns:2,wv:[.06,-.08,.03,.08,-.06,0]};function n(e){let n=2+t.r*Math.cos(2*e),r=t.scale;return[r*n*Math.cos(3*e),r*n*Math.sin(3*e),r*t.z*Math.sin(4*e)]}var r=(e,t)=>{let n=Math.hypot(e[t],e[t+1],e[t+2])||1;e[t]/=n,e[t+1]/=n,e[t+2]/=n};function i(){let i=1520,a=i*6,o=new Float64Array(9121),s=n(0);for(let t=1;t<=a;t++){let r=n(t/a*e);o[t]=o[t-1]+Math.hypot(r[0]-s[0],r[1]-s[1],r[2]-s[2]),s=r}let c=o[a],l=new Float32Array(i*3),u=new Float32Array(i*3),d=new Float32Array(i*3),f=new Float32Array(i*3),p=0;for(let t=0;t<i;t++){let r=t/i*c;for(;o[p+1]<r;)p++;let s=n((p+(r-o[p])/(o[p+1]-o[p]))/a*e);l.set(s,t*3)}for(let e=0;e<i;e++){let t=(e+i-1)%i*3,n=(e+1)%i*3;for(let r=0;r<3;r++)u[e*3+r]=l[n+r]-l[t+r];r(u,e*3)}let m=Math.abs(u[2])<.9?[0,0,1]:[1,0,0],h=m[0]*u[0]+m[1]*u[1]+m[2]*u[2];for(let e=0;e<3;e++)d[e]=m[e]-u[e]*h;r(d,0);let g=[0,0,0];for(let e=0;e<i;e++){let t=e*3,n=(e+1)%i*3,a=[l[n]-l[t],l[n+1]-l[t+1],l[n+2]-l[t+2]],o=a[0]**2+a[1]**2+a[2]**2,s=2/o*(a[0]*d[t]+a[1]*d[t+1]+a[2]*d[t+2]),c=2/o*(a[0]*u[t]+a[1]*u[t+1]+a[2]*u[t+2]),f=[d[t]-s*a[0],d[t+1]-s*a[1],d[t+2]-s*a[2]],p=[u[n]-(u[t]-c*a[0]),u[n+1]-(u[t+1]-c*a[1]),u[n+2]-(u[t+2]-c*a[2])],m=p[0]**2+p[1]**2+p[2]**2,_=m>1e-14?2/m*(p[0]*f[0]+p[1]*f[1]+p[2]*f[2]):0,v=[f[0]-_*p[0],f[1]-_*p[1],f[2]-_*p[2]];if(n){d.set(v,n),h=d[n]*u[n]+d[n+1]*u[n+1]+d[n+2]*u[n+2];for(let e=0;e<3;e++)d[n+e]-=u[n+e]*h;r(d,n)}else g[0]=v[0],g[1]=v[1],g[2]=v[2]}let _=[u[1]*d[2]-u[2]*d[1],u[2]*d[0]-u[0]*d[2],u[0]*d[1]-u[1]*d[0]],v=Math.atan2(g[0]*_[0]+g[1]*_[1]+g[2]*_[2],g[0]*d[0]+g[1]*d[1]+g[2]*d[2]);for(let e=0;e<i;e++){let t=e*3,n=-v*e/i,r=Math.cos(n),a=Math.sin(n),o=u[t+1]*d[t+2]-u[t+2]*d[t+1],s=u[t+2]*d[t]-u[t]*d[t+2],c=u[t]*d[t+1]-u[t+1]*d[t],l=d[t]*r+o*a,p=d[t+1]*r+s*a,m=d[t+2]*r+c*a;d[t]=l,d[t+1]=p,d[t+2]=m,f[t]=u[t+1]*m-u[t+2]*p,f[t+1]=u[t+2]*l-u[t]*m,f[t+2]=u[t]*p-u[t+1]*l}let y=new Float32Array(i),b=c/i;for(let e=0;e<i;e++){let n=9;for(let t=152;t<=1368;t+=4){let r=(e+t)%i*3,a=l[r]-l[e*3],o=l[r+1]-l[e*3+1],s=l[r+2]-l[e*3+2],c=a*a+o*o+s*s;c<n&&(n=c)}let r=(e+i-1)%i*3,a=(e+1)%i*3,o=e*3,s=Math.hypot(l[r]-2*l[o]+l[a],l[r+1]-2*l[o+1]+l[a+1],l[r+2]-2*l[o+2]+l[a+2])/(b*b);y[e]=Math.min(t.fr*Math.sqrt(n),t.kr/s,t.Rm)}let x=new Float32Array(i),S=new Float32Array(i);for(let e=0;e<i;e++){let t=9;for(let n=-60;n<=60;n+=2)t=Math.min(t,y[(e+n+i)%i]);S[e]=t}for(let e=0;e<i;e++){let t=0,n=0;for(let r=-90;r<=90;r++){let a=Math.exp(-.5*(r/30)**2);t+=a*S[(e+r+i)%i],n+=a}x[e]=t/n}let C=-9,w=-9,T=-9,E=9,D=9,O=9;for(let e=0;e<i*3;e+=3)C=Math.max(C,l[e]),E=Math.min(E,l[e]),w=Math.max(w,l[e+1]),D=Math.min(D,l[e+1]),T=Math.max(T,l[e+2]),O=Math.min(O,l[e+2]);let k=[(C+E)/2,(w+D)/2,(T+O)/2],A=0;for(let e=0;e<i;e++){let t=e*3;A=Math.max(A,Math.hypot(l[t]-k[0],l[t+1]-k[1],l[t+2]-k[2])+x[e])}let j=new Float32Array(760),M=0;for(let e=0;e<760;e++)j[e]=M,M+=c/760/(2*t.hrel*x[e*2]);return{n:i,P:l,T:u,N:d,B:f,R:x,U:j,total:M,center:k,fit:1/A}}function a(n,r,i){let a=n.n/760,{P:s,T:c,N:l,B:u,R:d}=n,f=t,p=3040;for(let t=0;t<6;t++){let m=r.lift[t];for(let h=0;h<760;h++){let g=h*a*3,_=h/760,v=Math.sin(e*2*_+r.breathe+t*1.05),y=e*(t/6+f.turns*_)+r.phase+.05*Math.sin(e*3*_-r.breathe*.7+t*2.1),b=f.tilt+.07*Math.sin(e*_-+r.breathe+t*1.7),x=Math.cos(y),S=Math.sin(y),C=d[h*a]*r.open,w=x*l[g]+S*u[g],T=x*l[g+1]+S*u[g+1],E=x*l[g+2]+S*u[g+2],D=-S*l[g]+x*u[g],O=-S*l[g+1]+x*u[g+1],k=-S*l[g+2]+x*u[g+2],A=f.rel*C*(1+.02*v+.05*m),j=Math.cos(b),M=Math.sin(b),N=D*j+w*M,P=O*j+T*M,F=k*j+E*M,I=e*f.turns*A/o,L=c[g]+D*I,R=c[g+1]+O*I,z=c[g+2]+k*I,B=Math.hypot(L,R,z);L/=B,R/=B,z/=B;let V=N*L+P*R+F*z;N-=L*V,P-=R*V,F-=z*V;let H=Math.hypot(N,P,F),U=f.hrel*C*(1+f.wv[t])*(1+.1*Math.sin(e*2*_+t*1.3)),W=t*4*p+h*4;i[W]=s[g]+w*A,i[W+1]=s[g+1]+T*A,i[W+2]=s[g+2]+E*A,i[W+3]=U,W+=p,i[W]=N/H,i[W+1]=P/H,i[W+2]=F/H,i[W+3]=y,W+=p,i[W]=l[g],i[W+1]=l[g+1],i[W+2]=l[g+2],i[W+3]=C,W+=p,i[W]=u[g],i[W+1]=u[g+1],i[W+2]=u[g+2],i[W+3]=n.U[h]}}}var o=1;function s(e){let t=0;for(let n=0;n<e.n;n++){let r=n*3,i=(n+1)%e.n*3;t+=Math.hypot(e.P[i]-e.P[r],e.P[i+1]-e.P[r+1],e.P[i+2]-e.P[r+2])}return o=t}function c(e=6,t=6){let n=[];for(let t=0;t<=e;t++){let r=-Math.PI/2+Math.PI*t/e;n.push(1,Math.cos(r),Math.sin(r),Math.cos(r),Math.sin(r))}for(let e=1;e<t;e++)n.push(1-2*e/t,0,1,0,1);for(let t=0;t<=e;t++){let r=Math.PI/2+Math.PI*t/e;n.push(-1,Math.cos(r),Math.sin(r),Math.cos(r),Math.sin(r))}for(let e=1;e<t;e++)n.push(-1+2*e/t,0,-1,0,-1);return new Float32Array(n)}function l(e,t,n){let r=new Float32Array(t**3),{P:i,R:a,n:o}=e,s=Math.floor(o/95),c=2*n/t,l=c*4*1.75,u=new Int32Array(200),d=new Float32Array(200),f=(e,t,n,r)=>{let o=e*3,s=i[o]-t,c=i[o+1]-n,l=i[o+2]-r;return Math.sqrt(s*s+c*c+l*l)-a[e]},p=(t,r)=>e.center[r]+(t+.5)*c-n;for(let e=0;e<t;e+=4)for(let n=0;n<t;n+=4)for(let i=0;i<t;i+=4){let a=1.5,c=p(i+a,0),m=p(n+a,1),h=p(e+a,2),g=1e9,_=0,v=0;for(let e=0;e<o;e+=s){let t=f(e,c,m,h);d[v++]=t,t<g&&(g=t)}for(let e=0;e<v;e++)d[e]<g+l&&(u[_++]=e*s);for(let a=e;a<Math.min(e+4,t);a++)for(let e=n;e<Math.min(n+4,t);e++)for(let n=i;n<Math.min(i+4,t);n++){let i=p(n,0),c=p(e,1),l=p(a,2),d=0,m=1e9;for(let e=0;e<_;e++){let t=f(u[e],i,c,l);t<m&&(m=t,d=u[e])}let h=d;for(let e=h-s;e<=h+s;e+=2){let t=f((e+o)%o,i,c,l);t<m&&(m=t)}r[(a*t+e)*t+n]=m}}return r}var u=`#version 300 es
precision highp float; precision highp sampler3D; precision highp int;
#define PI 3.14159265
`,d=`${u}
layout(location=0) in float aSide; layout(location=1) in vec4 aSec; layout(location=2) in float aRing;
uniform highp sampler2D uRings; uniform mat3 uRot; uniform vec3 uCenter; uniform float uFit; uniform vec4 uCam; // uCam: x,y сдвиг, z масштаб, w дистанция
uniform float uHt; uniform int uStrand; uniform float uTotal; invariant gl_Position;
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
  vec4 a=ring(i,2), b=ring(i,3), d=ring(i,1);
  vec3 rel=p-c; float th=d.w;
  vN=uRot*normalize(sw*aSec.z+fn*aSec.w);
  vO=p; vW=uRot*(p-uCenter)*uFit;
  vQ=vec2(cos(th),sin(th))*${t.rel.toFixed(3)}+vec2(dot(rel,a.xyz),dot(rel,b.xyz))/a.w;
  vAxN=a.xyz; vAxB=b.xyz; vU=b.w+(i==NR?uTotal:0.); vP=vec4(th+(i==NR?PI*2.*TURNS:0.),a.w,aRing/float(NR),x/hw);
  float D=uCam.w; vec3 q=vW*uCam.z;
  float pw=D-q.z/1.0;
  gl_Position=vec4((q.xy*D+uCam.xy*pw), (-q.z)*D*.4, pw);
}`,f=`${u}
void main(){}`,p=`${u}
in float vU; in vec3 vW; in vec3 vN; in vec3 vO; in vec2 vQ; in vec3 vAxN; in vec3 vAxB; in vec4 vP;
uniform mat3 uRot; uniform vec3 uCenter; uniform float uFit; uniform vec4 uCam; uniform int uStrand;
uniform highp sampler3D uField; uniform float uHalf;
uniform vec4 uL[32]; uniform int uNL; // центр+мягкость, u+полуширина, v+полувысота, цвет
uniform vec3 uF0[6]; uniform vec4 uBody[6]; // цвет тела + шероховатость
uniform vec3 uAmb0; uniform vec3 uAmb1; uniform float uHl[6]; uniform float uDim; uniform vec3 uLime; uniform float uExp; uniform int uSteps; uniform float uFilm; uniform float uEdge; uniform float uCoat; uniform float uGlass[6]; uniform vec3 uBg; uniform vec2 uShade;
uniform mediump sampler2DArray uText; uniform vec2 uWord[6]; uniform vec3 uRun; // uWord: шаг повтора, длина слова; uRun: сдвиг, сила, точек буфера в пикселе экрана
out vec4 o;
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
  // дымчатое стекло: сквозь ленту видно соседей по канату и дальние ветви
  float gl=uGlass[uStrand];
  if(gl>.0){ vec3 D=normalize(-V-N*.22); vec3 th=trace(vO,vW,D,.10); vec3 tint=mix(body.rgb*9.,vec3(1.),.45);
    col=mix(col,col*.8+tint*(th*.85+uBg*.35)*(1.-.75*pow(1.-nv,2.)),gl); }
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
  col=tone(col)*sh; col=mix(col*12.92,1.055*pow(max(col,1e-5),vec3(1./2.4))-.055,step(.0031308,col));
  float dn=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
  o=vec4(col+dn/255.,1.);
}`,m=e=>[1,3,5].map(t=>{let n=parseInt(e.slice(t,t+2),16)/255;return n<=.04045?n/12.92:((n+.055)/1.055)**2.4}),h={exposure:1.4,film:.35,edge:.6,coat:.1,glass:[.25,.8,.25,.8,.25,.8],amb0:[.022,.022,.055],amb1:[.075,.065,.155],lights:[{at:[-3.4,2.4,1.9],w:.75,h:2.4,color:[.85,.88,1],power:8,soft:.14},{at:[3.5,1.5,.4],w:.95,h:2.6,color:[.47,.21,1],power:8.5},{at:[-2.4,-2.1,-2],w:2.2,h:2.2,color:[.14,.32,1],power:7},{at:[2,2.6,-2.6],w:1.8,h:1.8,color:[.72,.2,.95],power:4},{at:[1.4,-3.2,2.4],w:.55,h:1.8,color:m(`#d1f34a`),power:4.5},{at:[-3.8,-.4,-.6],w:.2,h:1.7,color:[1,.45,.18],power:5},{at:[0,3.8,4.2],w:2.4,h:.8,color:[.5,.35,1],power:2}],strands:[{f0:[.36,.31,.56],body:[.02,.016,.05],rough:.15},{f0:[.14,.14,.22],body:[.012,.012,.03],rough:.06},{f0:[.42,.3,.6],body:[.03,.016,.06],rough:.2},{f0:[.14,.15,.23],body:[.012,.014,.032],rough:.06},{f0:[.3,.36,.62],body:[.014,.022,.06],rough:.14},{f0:[.17,.14,.23],body:[.014,.012,.03],rough:.08}]};function g(e,t,n){let[r,i,a]=[Math.cos(e),Math.cos(t),Math.cos(n)],[o,s,c]=[Math.sin(e),Math.sin(t),Math.sin(n)],l=[i*a,o*s*a-r*c,r*s*a+o*c,i*c,o*s*c+r*a,r*s*c-o*a,-s,o*i,r*i],u=[l[0],l[1],l[2],l[6],l[7],l[8],-l[3],-l[4],-l[5]];return new Float32Array([u[0],u[3],u[6],u[1],u[4],u[7],u[2],u[5],u[8]])}var _=class{gl;ax;prog;u={};rings;ringTex;vao;count=0;pre;pu={};steps=22;half=0;words=new Float32Array(12);named=!1;canvas;constructor(e,t={}){this.canvas=e;let n=e.getContext(`webgl2`,{antialias:!0,alpha:!0,premultipliedAlpha:!0,powerPreference:`high-performance`,preserveDrawingBuffer:!!t.preserve});if(!n)throw Error(`нет WebGL2`);this.gl=n,t.steps!==void 0&&(this.steps=t.steps),this.ax=i(),s(this.ax),this.rings=new Float32Array(72960),this.init()}init(){let e=this.gl,t=(t,n)=>{let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r},n=this.prog=e.createProgram(),r=t(e.VERTEX_SHADER,d),i=t(e.FRAGMENT_SHADER,p);if(e.attachShader(n,r),e.attachShader(n,i),e.linkProgram(n),!e.getProgramParameter(n,e.LINK_STATUS))throw Error(`шейдер: `+(e.getShaderInfoLog(r)||``)+(e.getShaderInfoLog(i)||``)+e.getProgramInfoLog(n));let a=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let t=0;t<a;t++){let r=e.getActiveUniform(n,t);this.u[r.name.replace(`[0]`,``)]=e.getUniformLocation(n,r.name)}let o=this.pre=e.createProgram();e.attachShader(o,t(e.VERTEX_SHADER,d)),e.attachShader(o,t(e.FRAGMENT_SHADER,f)),e.linkProgram(o);for(let t of[`uRings`,`uRot`,`uCenter`,`uFit`,`uCam`,`uHt`,`uStrand`])this.pu[t]=e.getUniformLocation(o,t);e.depthFunc(e.LEQUAL);let s=c(),u=s.length/5,m=new Float32Array(761*u*6),h=new Uint32Array(760*u*6),g=0,_=0;for(let e=0;e<=760;e++)for(let t=0;t<u;t++)m.set(s.subarray(t*5,t*5+5),g),m[g+5]=e,g+=6;for(let e=0;e<760;e++)for(let t=0;t<u;t++){let n=e*u+t,r=e*u+(t+1)%u,i=(e+1)*u+(t+1)%u,a=(e+1)*u+t;h[_++]=n,h[_++]=r,h[_++]=i,h[_++]=n,h[_++]=i,h[_++]=a}this.count=_,this.vao=e.createVertexArray(),e.bindVertexArray(this.vao),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,m,e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,1,e.FLOAT,!1,24,0),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,24,4),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,1,e.FLOAT,!1,24,20),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ELEMENT_ARRAY_BUFFER,h,e.STATIC_DRAW),this.ringTex=e.createTexture(),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.ringTex),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA32F,760,24),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),this.half=1.06/this.ax.fit;let v=l(this.ax,56,this.half);e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_3D,e.createTexture()),e.texImage3D(e.TEXTURE_3D,0,e.R16F,56,56,56,0,e.RED,e.FLOAT,v);for(let t of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T,e.TEXTURE_WRAP_R])e.texParameteri(e.TEXTURE_3D,t,e.CLAMP_TO_EDGE);e.texParameteri(e.TEXTURE_3D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_3D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.enable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.clearColor(0,0,0,0)}names(e,t){let n=this.gl,r=1024,i=document.createElement(`canvas`),a=i.getContext(`2d`,{willReadFrequently:!0});if(!a)return;i.width=r,i.height=128,n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D_ARRAY,n.createTexture()),n.texStorage3D(n.TEXTURE_2D_ARRAY,8,n.RGBA8,r,128,6),e.slice(0,6).forEach((e,o)=>{a.fillStyle=`#000`,a.fillRect(0,0,r,128),a.fillStyle=`#fff`,a.font=`600 74px ${t}`,a.textBaseline=`alphabetic`,a.fillText(e,6,90);let s=Math.min(a.measureText(e).width+12,1020)/128;this.words.set([this.ax.total/Math.round(this.ax.total/(s+2.2)),s],o*2),n.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,o,r,128,1,n.RGBA,n.UNSIGNED_BYTE,i)}),n.generateMipmap(n.TEXTURE_2D_ARRAY),n.texParameteri(n.TEXTURE_2D_ARRAY,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(n.TEXTURE_2D_ARRAY,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D_ARRAY,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);let o=n.getExtension(`EXT_texture_filter_anisotropic`);o&&n.texParameterf(n.TEXTURE_2D_ARRAY,o.TEXTURE_MAX_ANISOTROPY_EXT,4),this.named=!0}resize(e,t){(this.canvas.width!==e||this.canvas.height!==t)&&(this.canvas.width=e,this.canvas.height=t)}draw(e){let n=this.gl,r=this.u,i=this.canvas.width,o=this.canvas.height;a(this.ax,e,this.rings),n.viewport(0,0,i,o),n.clear(n.COLOR_BUFFER_BIT|n.DEPTH_BUFFER_BIT),n.bindVertexArray(this.vao),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this.ringTex),n.texSubImage2D(n.TEXTURE_2D,0,0,0,760,24,n.RGBA,n.FLOAT,this.rings);let s=r=>{n.uniform1i(r.uRings,0),n.uniformMatrix3fv(r.uRot,!1,e.rot),n.uniform3fv(r.uCenter,this.ax.center),n.uniform1f(r.uFit,this.ax.fit),n.uniform4f(r.uCam,e.x??0,e.y??0,e.zoom??.9,6.5),n.uniform1f(r.uHt,t.ht*Math.min(1,e.open))},c=e=>{for(let t=0;t<6;t++)n.uniform1i(e.uStrand,t),n.drawElements(n.TRIANGLES,this.count,n.UNSIGNED_INT,0)};n.useProgram(this.pre),s(this.pu),n.colorMask(!1,!1,!1,!1),c(this.pu),n.colorMask(!0,!0,!0,!0),n.useProgram(this.prog),s(r),n.uniform1i(r.uField,1),n.uniform1i(r.uText,2),n.uniform1f(r.uTotal,this.ax.total),n.uniform2fv(r.uWord,this.words),n.uniform3f(r.uRun,e.run??0,this.named?Math.max(0,(e.open-.8)/.2):0,e.density??2),n.uniform1f(r.uHalf,this.half),n.uniform1i(r.uSteps,this.steps);let l=h.lights.slice(0,8),u=new Float32Array(128);l.forEach((t,n)=>{let r=e.lightShift??[0,0],i=[t.at[0]+r[0],t.at[1]+r[1],t.at[2]],a=y([-i[0],-i[1],-i[2]]),o=y(v(Math.abs(a[1])>.93?[1,0,0]:[0,1,0],a)),s=v(a,o);if(t.roll){let e=Math.cos(t.roll),n=Math.sin(t.roll),r=o.map((t,r)=>t*e+s[r]*n);s=s.map((t,r)=>t*e-o[r]*n),o=r}u.set([...i,t.soft??.25,...o,t.w,...s,t.h,t.color[0]*t.power,t.color[1]*t.power,t.color[2]*t.power,1],n*16)}),n.uniform4fv(r.uL,u),n.uniform1i(r.uNL,l.length),n.uniform3fv(r.uF0,h.strands.flatMap(e=>e.f0)),n.uniform4fv(r.uBody,h.strands.flatMap(e=>[...e.body,e.rough])),n.uniform3fv(r.uAmb0,h.amb0),n.uniform3fv(r.uAmb1,h.amb1),n.uniform1f(r.uExp,h.exposure),n.uniform1f(r.uFilm,h.film),n.uniform1f(r.uEdge,h.edge),n.uniform1f(r.uCoat,h.coat),n.uniform1fv(r.uGlass,h.glass),n.uniform3fv(r.uBg,m(`#1b1c27`)),n.uniform2fv(r.uShade,e.shade??[0,0]),n.uniform1fv(r.uHl,e.lift),n.uniform1f(r.uDim,e.dim),n.uniform3fv(r.uLime,m(`#d1f34a`)),c(r)}pick(e,t,n){let r=this.rings,i=n.rot,[a,o,s]=this.ax.center,c=this.ax.fit*(n.zoom??.9),l=6.5,u=3040,d=-1,f=-9;for(let n=0;n<6;n++)for(let p=0;p<760;p+=2){let m=n*4*u+p*4,h=m+u,g=r[m+3],_=r[m]-a,v=r[m+1]-o,y=r[m+2]-s,b=(i[2]*_+i[5]*v+i[8]*y)*c;if(b<=f)continue;let x=l/(l-b)*c,S=(i[0]*_+i[3]*v+i[6]*y)*x-e,C=(i[1]*_+i[4]*v+i[7]*y)*x-t,w=(i[0]*r[h]+i[3]*r[h+1]+i[6]*r[h+2])*g*x,T=(i[1]*r[h]+i[4]*r[h+1]+i[7]*r[h+2])*g*x,E=Math.min(Math.max(-(S*w+C*T)/(w*w+T*T+1e-9),-1),1);(S+w*E)**2+(C+T*E)**2<3e-4&&(f=b,d=n)}return d}destroy(){this.gl.getExtension(`WEBGL_lose_context`)?.loseContext()}},v=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],y=e=>{let t=Math.hypot(...e);return[e[0]/t,e[1]/t,e[2]/t]},b=Math.PI/180,x=[62,25,-20],S=.93,C=[{density:1,steps:22},{density:1,steps:12},{density:.7,steps:10}],w=75e5,T=2.5;function E(e,t){let n=new Float32Array(9);for(let r=0;r<3;r++)for(let i=0;i<3;i++)n[r*3+i]=e[i]*t[r*3]+e[3+i]*t[r*3+1]+e[6+i]*t[r*3+2];return n}function D(e,t,n){let[r,i,a,o,s,c]=[Math.cos(e),Math.sin(e),Math.cos(t),Math.sin(t),Math.cos(n),Math.sin(n)],l=new Float32Array([r,0,-i,0,1,0,i,0,r]),u=new Float32Array([1,0,0,0,a,o,0,-o,a]);return E(new Float32Array([s,c,0,-c,s,0,0,0,1]),E(u,l))}var O=class{v=0;target=0;x;k;c;constructor(e,t,n){this.x=this.target=e,this.k=t,this.c=n}step(e){return this.v+=(this.k*(this.target-this.x)-this.c*this.v)*e,this.x+=this.v*e,this.x}},k=e=>1-(1-e**1.6)**4,A=e=>e*e*(3-2*e),j=e=>{let t=e.getExtension(`WEBGL_debug_renderer_info`);return/swiftshader|llvmpipe|software|basic render/i.test(String(e.getParameter(t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER)))};function M(e,t={}){let n=e.parentElement??e,r=window.matchMedia(`(prefers-reduced-motion: reduce)`),i=window.matchMedia(`(max-width: 1199px) and (orientation: portrait)`),a=g(x[0]*b,x[1]*b,x[2]*b),o=t.zoom??S,s=new URLSearchParams(location.search).get(`knot`),c=`still`,l=null,u=e=>{c=e,n.dataset.knot=e},d={get mode(){return c},highlight:W,destroy:xe},f=new Float32Array(6),p=Array.from({length:6},()=>new O(0,60,14)),m=new O(0,60,15.5),h=new O(0,26,6.6),v=new O(0,26,6.6),y=null,M=0,N=0,P=0,F=0,I=0,L=0,R=!0,z=0,B=!1,V=0,H=0,U=1;function W(e){y=e,p.forEach((t,n)=>t.target=+(n===e)),m.target=e===null?0:1,n.dataset.strand=e===null?``:String(e),c===`calm`&&(p.forEach(e=>e.x=e.target),m.x=m.target,J())}let ee=0,te=0,ne=!1,G=!1,K=null,q=0;function re(n,r){if(t.onPoint&&!$?.far){if(G){G=!1;let i=e.getBoundingClientRect(),a=ne&&F>1.6&&window.scrollY<window.innerHeight*.3?l.pick((ee-i.left)/i.width*2-1,1-(te-i.top)/i.height*2,{rot:n,zoom:o}):-1;a>=0?(q=0,a!==K&&t.onPoint(K=a)):K!==null&&!q&&(q=r)}q&&r-q>.16&&(q=0,K=null,t.onPoint(null))}}function J(){if(!l||!V)return;let e=P,n=c===`live`,r=n?Math.min(Math.max(window.scrollY/Math.max(window.innerHeight,1),0),1.2):0,s=n?1-Math.exp(-F/3):0,u=E(D(s*.3*Math.sin(e*.21)+h.x+r*.5,s*.15*Math.sin(e*.163+.6)+v.x-r*.25,s*.1*Math.sin(e*.117)),a);for(let e=0;e<6;e++)f[e]=Math.max(0,p[e].x);n&&re(u,e);let d=t.intro&&n?Math.min(F/2.4,1):1;l.draw({rot:u,phase:N,breathe:e*.5,lift:f,dim:Math.max(0,m.x),open:(.07+.93*k(d))*(1-.6*A(Math.min(r,1))),zoom:o,shade:i.matches?[0,1]:[1,0],lightShift:[h.x*2.6,-v.x*2.6],run:-e*.32,density:oe})}let Y=[],X=0,Z=1.5;function ie(e,t){if((Z-=t)>0||(Y.push(e),Y.length<45))return;let n=Y.sort((e,t)=>e-t)[22];Y=[],X=n>24?X+1:0,X<2||(X=0,Z=.8,z<C.length-1?(z++,l.steps=C[z].steps,se()):n>40&&s!==`live`&&ce())}function ae(e){I=requestAnimationFrame(ae);let n=e-L,r=Math.min(n/1e3,.05);L=e,P+=r,F+=r;let i=Math.ceil(r/.009),a=r/i;for(let e=0;e<i;e++){h.step(a),v.step(a),m.step(a);for(let e of p)e.step(a)}M+=(.11-M)*Math.min(r*1.1,1),N+=(M+(t.intro?1.5*Math.exp(-F*1.6):0))*r,J(),ie(n,r)}let Q=()=>{let e=c===`live`&&R&&!document.hidden&&!B;e&&!I&&(L=performance.now(),Y=[],Z=Math.max(Z,.4),I=requestAnimationFrame(ae)),!e&&I&&(cancelAnimationFrame(I),I=0)},oe=2;function se(){if(!l)return;let e=Math.min(Math.max(U,2),T)*C[z].density,t=Math.min(Math.max(e,1)/U,Math.sqrt(w/(V*H))),r=Math.round(Math.max(V,H)*t),i=r;l.resize(r,i),oe=r*U/V,n.dataset.pixels=`${r}x${i}`,I||J()}function ce(){K!==null&&t.onPoint?.(K=null),u(`still`),Q(),l?.destroy(),l=null}let le=new ResizeObserver(e=>{let t=e[e.length-1],n=t.devicePixelContentBoxSize?.[0];U=window.devicePixelRatio||1;let r=t.contentRect.width*U,i=t.contentRect.height*U;V=n&&Math.abs(n.inlineSize-r)<2?n.inlineSize:Math.round(r),H=n&&Math.abs(n.blockSize-i)<2?n.blockSize:Math.round(i),V&&H&&se()}),ue=new IntersectionObserver(e=>{R=e[e.length-1].isIntersecting,Q()},{rootMargin:`10%`}),de=0,fe=0,pe=e=>{if(e.pointerType===`touch`)return;ee=e.clientX,te=e.clientY,ne=!e.target.closest?.(`a, button`),G=!0;let t=e.clientX/window.innerWidth*2-1,n=e.clientY/window.innerHeight*2-1;$||(h.target=t*.26,v.target=n*.17),M=Math.min(M+Math.hypot(t-de,n-fe)*.55,1.1),de=t,fe=n},me=()=>{ne=!1,G=!0,h.target=v.target=0},he=n.parentElement??n,$=null,ge=t=>{if(c!==`live`||t.button||t.target.closest(`a, button`))return;let n=e.getBoundingClientRect();Math.hypot((t.clientX-n.left)/n.width-.5,(t.clientY-n.top)/n.height-.5)>.47||($={id:t.pointerId,x:t.clientX,y:t.clientY,yaw:h.target,pitch:v.target,far:!1})},_e=n=>{if(!$||n.pointerId!==$.id)return;let r=n.clientX-$.x,i=n.clientY-$.y;if(!$.far&&Math.hypot(r,i)<7)return;$.far||($.far=!0,he.classList.add(`is-turning`),K!==null&&t.onPoint?.(K=null));let a=4.2/e.clientWidth,o=(e,t)=>t*Math.tanh(e/t);h.target=$.yaw+o(r*a,2.2),n.pointerType!==`touch`&&(v.target=$.pitch+o(i*a,.9))},ve=e=>{if(!$||e.pointerId!==$.id)return;let t=$.far;if($=null,he.classList.remove(`is-turning`),!t)return;h.target=v.target=0;let n=e=>{e.stopPropagation(),e.preventDefault()};window.addEventListener(`click`,n,{capture:!0,once:!0}),setTimeout(()=>window.removeEventListener(`click`,n,{capture:!0}),0)},ye=()=>{l&&(u(r.matches?`calm`:`live`),Q(),J())},be=e=>{e.preventDefault(),B||ce()};function xe(){B=!0,cancelAnimationFrame(I),I=0,le.disconnect(),ue.disconnect(),window.removeEventListener(`pointermove`,pe),he.removeEventListener(`pointerdown`,ge),window.removeEventListener(`pointermove`,_e),window.removeEventListener(`pointerup`,ve),window.removeEventListener(`pointercancel`,ve),document.documentElement.removeEventListener(`pointerleave`,me),document.removeEventListener(`visibilitychange`,Q),r.removeEventListener(`change`,ye),e.removeEventListener(`webglcontextlost`,be),l?.destroy(),l=null}if(s===`still`)return u(`still`),d;try{l=new _(e,{steps:C[0].steps}),j(l.gl)&&s!==`live`&&(l.destroy(),l=null)}catch{l=null}if(!l)return u(`still`),d;u(r.matches?`calm`:`live`),e.addEventListener(`webglcontextlost`,be);try{le.observe(e,{box:`device-pixel-content-box`})}catch{le.observe(e)}if(ue.observe(e),window.addEventListener(`pointermove`,pe,{passive:!0}),he.addEventListener(`pointerdown`,ge),window.addEventListener(`pointermove`,_e,{passive:!0}),window.addEventListener(`pointerup`,ve),window.addEventListener(`pointercancel`,ve),document.documentElement.addEventListener(`pointerleave`,me),document.addEventListener(`visibilitychange`,Q),r.addEventListener(`change`,ye),y!==null&&W(y),t.names){let e=getComputedStyle(document.body).fontFamily,n=t.names;document.fonts.load(`600 74px ${e}`,n.join(``)).catch(()=>{}).then(()=>{l&&!B&&(l.names(n,e),I||J())})}return Q(),d}export{M as createKnot};