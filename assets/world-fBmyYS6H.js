function e(e,t,n){let r=e.getContext(`webgl2`,{alpha:!0,antialias:!1,depth:!1,powerPreference:`high-performance`});if(!r)return{enter(){},destroy(){}};let i=r.createProgram();for(let[e,t]of[[r.VERTEX_SHADER,`#version 300 es
void main(){ vec2 u=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2)); gl_Position=vec4(u*2.-1.,0.,1.); }`],[r.FRAGMENT_SHADER,`#version 300 es
precision highp float; uniform vec2 uRes; uniform float uT; uniform vec2 uMove; uniform float uLight; uniform vec2 uCore; out vec4 o;
void main(){
  vec2 p=(gl_FragCoord.xy*2.-uRes)/uRes.y; vec3 c=vec3(0);
  for(int i=0;i<6;i++){
    float k=float(i), z=1.+k*.42, a=.55*sin(k*2.4+.6)+.12*sin(uT*.05+k);
    vec2 q=mat2(cos(a),sin(a),-sin(a),cos(a))*(p+uMove/z)*(.62+.12*k);
    float x=q.x+k*1.7, t=uT*(.05+.012*k);
    // лента идёт волной и сама вокруг себя закручена: ширина и блик меняются вместе
    float y=.42*sin(x*.9+t+k*2.1)+.2*sin(x*1.9-t*1.3+k)+(k-2.5)*.27;
    float dy=.378*cos(x*.9+t+k*2.1)+.38*cos(x*1.9-t*1.3+k);
    float tw=x*1.15+t*1.8+k*1.3, w=.045+.12*abs(cos(tw)), b=.05+.032*k;
    float d=abs(q.y-y)/sqrt(1.+dy*dy);
    float m=smoothstep(w+b,max(w-b,-.05),d);
    float s=pow(.5+.5*sin(tw*2.+.8*(q.y-y)/w),2.5);
    vec3 h=mix(vec3(.30,.36,.86),vec3(.66,.42,.92),.5+.5*sin(k*2.2+x*.7)); h=mix(h,vec3(.86,.56,.84),.35*smoothstep(.6,1.,sin(x*.8+k)));
    c+=h*m*(.16+.84*s)*(.26/z);
  }
  // мягкий свет от самого узла
  float r=length((p-uCore)*vec2(.9,1.)); c+=vec3(.20,.17,.42)*.34*exp(-r*r*1.7);
  c*=uLight; float dn=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
  c=max(c+dn/255.,0.); o=vec4(c,max(c.r,max(c.g,c.b)));
}`]]){let n=r.createShader(e);r.shaderSource(n,t),r.compileShader(n),r.attachShader(i,n)}r.linkProgram(i),r.useProgram(i);let a=e=>r.getUniformLocation(i,e),o={res:a(`uRes`),t:a(`uT`),move:a(`uMove`),light:a(`uLight`),core:a(`uCore`)},s=window.matchMedia(`(prefers-reduced-motion: reduce)`),c=.62,l=0,u=n?1:c,d=0,f=20,p=0,m=0,h=!0,g=!1,_=0,v=0,y=0,b=0;function x(){let n=e.getBoundingClientRect(),i=t.getBoundingClientRect(),a=n.height||1;r.viewport(0,0,e.width,e.height),r.uniform2f(o.res,e.width,e.height),r.uniform1f(o.t,f),r.uniform1f(o.light,l),r.uniform2f(o.move,y*-.16,b*.12+window.scrollY/a*.5),r.uniform2f(o.core,((i.left+i.width/2-n.left)*2-n.width)/a,-((i.top+i.height/2-n.top)*2-a)/a),r.drawArrays(r.TRIANGLES,0,3)}function S(e){p=requestAnimationFrame(S);let t=Math.min((e-m)/1e3,.05);m=e,d*=Math.exp(-t*1.5),f+=t*(1+d),l+=(u-l)*Math.min(t*1.6,1),y+=(_-y)*Math.min(t*2.2,1),b+=(v-b)*Math.min(t*2.2,1),x()}let C=()=>{let e=h&&!document.hidden&&!g&&!s.matches;e&&!p&&(m=performance.now(),p=requestAnimationFrame(S)),!e&&p&&(cancelAnimationFrame(p),p=0),s.matches&&!g&&(l=u,x())},w=new ResizeObserver(()=>{let t=Math.min(1,640/Math.max(e.clientWidth,e.clientHeight,1));e.width=Math.round(e.clientWidth*t)||1,e.height=Math.round(e.clientHeight*t)||1,p||C()}),T=new IntersectionObserver(e=>{h=e[e.length-1].isIntersecting,C()}),E=e=>{e.pointerType!==`touch`&&(_=e.clientX/window.innerWidth*2-1,v=e.clientY/window.innerHeight*2-1)};return w.observe(e),T.observe(e),window.addEventListener(`pointermove`,E,{passive:!0}),document.addEventListener(`visibilitychange`,C),s.addEventListener(`change`,C),C(),{enter(){u=c,d=14,s.matches&&C()},destroy(){g=!0,C(),w.disconnect(),T.disconnect(),window.removeEventListener(`pointermove`,E),document.removeEventListener(`visibilitychange`,C),s.removeEventListener(`change`,C),r.getExtension(`WEBGL_lose_context`)?.loseContext()}}}export{e as createWorld};