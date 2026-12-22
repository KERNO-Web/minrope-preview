function e(e,t,n=!1){let r=e.getContext(`webgl2`,{alpha:!0,antialias:!1,depth:!1});if(!r)return{enter(){},destroy(){}};let i=r.createProgram();for(let[e,t]of[[r.VERTEX_SHADER,`#version 300 es
void main(){ vec2 u=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2)); gl_Position=vec4(u*2.-1.,0.,1.); }`],[r.FRAGMENT_SHADER,`#version 300 es
precision highp float; uniform vec2 uRes; uniform float uT; uniform vec2 uMove; uniform float uLight; uniform int uKind; uniform float uPx; uniform vec3 uCore; out vec4 o;
const vec3 VIO=vec3(.36,.13,1.), BLU=vec3(.22,.27,1.), LIM=vec3(.62,.86,.10), MAG=vec3(.78,.30,1.), SOFT=vec3(.62,.60,.86);
vec2 P;
// лента от a до b: светлая кромка и свечение внутрь. x — кромка, y — свечение, z — место вдоль ленты
vec3 sheet(vec2 a,vec2 b,float bend,float side,float wide,vec2 k){
  a=a*uRes+uMove*k; b=b*uRes+uMove*k; vec2 d=b-a; float L=length(d); d/=L; vec2 q=P-a; float t=dot(q,d)/L, s=q.y*d.x-q.x*d.y;
  float e=(s-bend*L*4.*t*(1.-t))*side; e/=sqrt(1.+pow(bend*4.*(1.-2.*t),2.));
  return vec3(exp(-pow(e/(uPx*.75),2.)),smoothstep(-uPx,uPx,e)*exp(-max(e,0.)/(wide*uRes.y)),t);
}
float hump(float t,float c,float w){ t=(t-c)/w; return exp(-t*t); }
void main(){
  P=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y); vec3 c=vec3(0); float H=uRes.y, w=sin(uT*.17), w2=sin(uT*.13+1.7);
  if(uKind==0){
    // большая орбита вокруг имени и узла
    vec2 q=P-uCore.xy*vec2(1.)+vec2(uCore.z*.52,-uCore.z*.60)-uMove*.4; float r=length(q), R=uCore.z*1.27, a=atan(-q.y,q.x);
    float ln=exp(-pow((r-R)/(uPx*.75),2.)), lit=hump(a,2.22+.10*w,.20), top=hump(a,1.62+.12*w2,.30), low=hump(a,3.0,.5)+hump(a,-3.28,.5);
    c+=ln*(SOFT*(.10+.16*low)+LIM*lit*.95+MAG*top*.5)*smoothstep(.1,.5,a+step(a,-1.6)*6.28);
    c+=LIM*lit*exp(-abs(r-R)/(H*.012))*.10;
    vec3 s=sheet(vec2(.60,1.06),vec2(1.04,.80),-.05,1.,.045,vec2(-.8,.6)); float g=hump(s.z,.98,.26), l=hump(s.z,.36+.06*w,.16);
    c+=s.x*(BLU*1.1*g+LIM*l*.8+SOFT*.12)*smoothstep(0.,.2,s.z)+s.y*(BLU*g*.62+VIO*g*.2+LIM*l*.2)*smoothstep(0.,.25,s.z);
    c+=BLU*.32*exp(-length((P-vec2(1.02,.79)*uRes)/H)*7.);
    s=sheet(vec2(-.03,.38),vec2(.05,.60),.10,1.,.055,vec2(-1.,.5)); g=hump(s.z,.45+.1*w2,.34); c+=(s.x*.6+s.y*.75)*mix(VIO,MAG,.35)*g;
    c+=VIO*.13*exp(-length((P-vec2(-.01,.5)*uRes)/H)*7.);
    s=sheet(vec2(.33,.90),vec2(.66,1.0),-.10,1.,.02,vec2(.3)); c+=s.x*SOFT*.14*hump(s.z,.4,.3);
  } else {
    vec3 s=sheet(vec2(-.04,.78),vec2(.27,1.03),-.09,1.,.042,vec2(-1.,.5)); float g=hump(s.z,.72+.07*w,.24), m=hump(s.z,.12,.22);
    c+=s.x*(VIO*(.5+g)+MAG*m*.8)+s.y*(mix(VIO,BLU,.35)*g*.85+MAG*m*.4);
    s=sheet(vec2(-.03,.47),vec2(.13,.72),.05,1.,.05,vec2(-.7,.4)); g=hump(s.z,.45+.1*w2,.26); c+=(s.x*.7+s.y*.22)*LIM*g;
    s=sheet(vec2(.80,1.03),vec2(1.03,.84),-.08,1.,.035,vec2(-.8,.5)); g=hump(s.z,.62+.08*w2,.26); m=hump(s.z,.15,.2);
    c+=s.x*(LIM*g+SOFT*.2)+s.y*(LIM*g*.36+BLU*m*.3);
    s=sheet(vec2(.86,.33),vec2(1.03,.24),-.09,1.,.05,vec2(-.6,.3)); g=hump(s.z,.95,.35); c+=(s.x*.8+s.y*.2)*MAG*g*smoothstep(0.,.3,s.z);
    s=sheet(vec2(.27,.17),vec2(.60,.04),-.14,1.,.02,vec2(.3)); c+=s.x*SOFT*.22*hump(s.z,.35,.3);
    s=sheet(vec2(.20,1.03),vec2(.84,1.0),-.06,1.,.02,vec2(.3)); c+=s.x*SOFT*.16*hump(s.z,.5,.3);
    c+=VIO*.10*exp(-length((P-vec2(0.,.86)*uRes)/H)*4.);
  }
  c*=uLight*(uRes.x<uRes.y?.45:1.); c=1.-exp(-c*1.3); float dn=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
  c=max(c+dn/255.*step(.002,c.b),0.); o=vec4(c,max(c.r,max(c.g,c.b)));
}`]]){let n=r.createShader(e);r.shaderSource(n,t),r.compileShader(n),r.attachShader(i,n)}r.linkProgram(i),r.useProgram(i),r.getProgramParameter(i,r.LINK_STATUS)||console.warn(`мир:`,r.getProgramInfoLog(i));let a=e=>r.getUniformLocation(i,e),o={res:a(`uRes`),t:a(`uT`),move:a(`uMove`),light:a(`uLight`),core:a(`uCore`),px:a(`uPx`)};r.uniform1i(a(`uKind`),+!t);let s=window.matchMedia(`(prefers-reduced-motion: reduce)`),c=0,l=n?.55:1,u=0,d=0,f=0,p=!1,m=!1,h=1,g=0,_=0,v=0,y=0;function b(){let n=e.getBoundingClientRect(),i=t?.getBoundingClientRect();r.viewport(0,0,e.width,e.height),r.uniform2f(o.res,e.width,e.height),r.uniform1f(o.t,u),r.uniform1f(o.light,c),r.uniform1f(o.px,Math.max(1,h)),r.uniform2f(o.move,v*-14*h,y*-10*h),i&&r.uniform3f(o.core,(i.left+i.width/2-n.left)*h,(i.top+i.height/2-n.top)*h,i.width/2.6*h),r.drawArrays(r.TRIANGLES,0,3)}function x(e){d=requestAnimationFrame(x);let t=Math.min((e-f)/1e3,.05);f=e,u+=t,c+=(l-c)*Math.min(t*1.6,1),v+=(g-v)*Math.min(t*2.2,1),y+=(_-y)*Math.min(t*2.2,1),b()}let S=()=>{let e=p&&!document.hidden&&!m&&!s.matches;e&&!d&&(f=performance.now(),d=requestAnimationFrame(x)),!e&&d&&(cancelAnimationFrame(d),d=0),s.matches&&!m&&(c=l,b())},C=new ResizeObserver(()=>{let t=e.clientWidth,n=e.clientHeight;t&&n&&(h=Math.min(window.devicePixelRatio||1,2,Math.sqrt(32e5/(t*n))),e.width=Math.round(t*h),e.height=Math.round(n*h),(d||s.matches)&&b())}),w=new IntersectionObserver(e=>{p=e[e.length-1].isIntersecting,S()}),T=e=>{e.pointerType!==`touch`&&(g=e.clientX/window.innerWidth*2-1,_=e.clientY/window.innerHeight*2-1)};return C.observe(e),w.observe(e),window.addEventListener(`pointermove`,T,{passive:!0}),document.addEventListener(`visibilitychange`,S),s.addEventListener(`change`,S),{enter(){l=1,s.matches&&S()},destroy(){m=!0,S(),C.disconnect(),w.disconnect(),window.removeEventListener(`pointermove`,T),document.removeEventListener(`visibilitychange`,S),s.removeEventListener(`change`,S),r.getExtension(`WEBGL_lose_context`)?.loseContext()}}}export{e as createWorld};