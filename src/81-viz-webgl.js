  // ---------------------------------------------------------------------------
  // WebGL-Grundlagen
  // ---------------------------------------------------------------------------
  const VS_QUAD = "attribute vec2 p;varying vec2 uv;void main(){uv=p*.5+.5;gl_Position=vec4(p,0.,1.);}";
  const FS_FEEDBACK = `precision mediump float;varying vec2 uv;uniform sampler2D tex;uniform vec2 aspect;
    uniform float zoom,rot,decay,warp,time,hueShift;
    vec3 hueRot(vec3 c,float a){const vec3 k=vec3(.57735);float ca=cos(a);return c*ca+cross(k,c)*sin(a)+k*dot(k,c)*(1.-ca);}
    void main(){vec2 c=(uv-.5)*aspect;float cr=cos(rot),sr=sin(rot);c=mat2(cr,-sr,sr,cr)*c;c/=zoom;
      c+=warp*.012*vec2(sin(c.y*7.+time*1.3),cos(c.x*7.-time*1.1));vec2 u=c/aspect+.5;
      vec3 col=texture2D(tex,u).rgb*decay;col=hueRot(col,hueShift);
      float edge=step(0.,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.);gl_FragColor=vec4(col*edge,1.);}`;
  const FS_COMPOSITE = `precision mediump float;varying vec2 uv;uniform sampler2D tex;uniform vec2 aspect;uniform float segs,chroma,flash,time,grain,glowAmt;uniform vec3 tint;uniform vec2 res0;
    float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
    vec2 kal(vec2 q){if(segs<1.5)return q;vec2 c=(q-.5)*aspect;float a=atan(c.y,c.x),r=length(c),s=6.2831853/segs;a=mod(a,s);a=abs(a-s*.5);return vec2(cos(a),sin(a))*r/aspect+.5;}
    void main(){vec2 u=kal(uv);vec2 dd=(u-.5)*chroma;vec3 col=vec3(texture2D(tex,u+dd).r,texture2D(tex,u).g,texture2D(tex,u-dd).b);
      vec3 g=vec3(0.);for(int i=0;i<8;i++){float a=float(i)*.785398;g+=texture2D(tex,u+vec2(cos(a),sin(a))*.007).rgb;}col+=g/8.*.5*glowAmt;
      col=1.-exp(-col*1.15);col+=flash*tint*.22;
      float v=smoothstep(1.25,.25,length((uv-.5)*aspect));col*=mix(.72,1.,v);
      col+=(h(floor(uv*res0*.5)+time)-.5)*grain;gl_FragColor=vec4(col,1.);}`;
  const VS_GEO = "attribute vec2 pos;attribute vec4 col;uniform float aspect;varying vec4 vc;void main(){vc=col;gl_Position=vec4(pos.x/aspect,pos.y,0.,1.);}";
  const FS_GEO = "precision mediump float;varying vec4 vc;void main(){gl_FragColor=vec4(vc.rgb*vc.a,vc.a);}";

  function glProgram(gl, vs, fs) {
    const mk = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      return s;
    };
    const p = gl.createProgram();
    gl.attachShader(p, mk(gl.VERTEX_SHADER, vs));
    gl.attachShader(p, mk(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const u = {};
    const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) { const name = gl.getActiveUniform(p, i).name; u[name] = gl.getUniformLocation(p, name); }
    return { p, u };
  }
  function glTarget(gl, w, h) {
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const fb = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    return { tex, fb, w, h };
  }

  // Geometrie-Puffer: dicke Linien und weiche Punkte als Dreiecke (x, y, r, g, b, a)
  const GEO_MAX = 240000;
  const geo = { data: new Float32Array(GEO_MAX * 6), n: 0 };
  function gv(x, y, c) {
    if (geo.n >= GEO_MAX) return;
    const o = geo.n++ * 6;
    geo.data[o] = x; geo.data[o + 1] = y; geo.data[o + 2] = c[0]; geo.data[o + 3] = c[1]; geo.data[o + 4] = c[2]; geo.data[o + 5] = c[3];
  }
  function gSeg(x1, y1, x2, y2, w, c1, c2 = c1) {
    let nx = y1 - y2, ny = x2 - x1;
    const l = Math.hypot(nx, ny) || 1;
    nx = (nx / l) * w * 0.5; ny = (ny / l) * w * 0.5;
    gv(x1 + nx, y1 + ny, c1); gv(x1 - nx, y1 - ny, c1); gv(x2 + nx, y2 + ny, c2);
    gv(x2 + nx, y2 + ny, c2); gv(x1 - nx, y1 - ny, c1); gv(x2 - nx, y2 - ny, c2);
  }
  function gLine(pts, w, colorAt, closed = false) {
    const n = pts.length;
    for (let i = 0; i < n - (closed ? 0 : 1); i++) {
      const a = pts[i], b = pts[(i + 1) % n];
      gSeg(a[0], a[1], b[0], b[1], typeof w === "function" ? w(i / n) : w, colorAt(i / n), colorAt(((i + 1) % n) / n));
    }
  }
  function gDot(x, y, r, c) {
    const z = [c[0], c[1], c[2], 0];
    for (let k = 0; k < 8; k++) {
      const a1 = (k / 8) * Math.PI * 2, a2 = ((k + 1) / 8) * Math.PI * 2;
      gv(x, y, c); gv(x + Math.cos(a1) * r, y + Math.sin(a1) * r, z); gv(x + Math.cos(a2) * r, y + Math.sin(a2) * r, z);
    }
  }
  const col = (h, s, l, a) => { const c = hsl(h, s, l); return [c[0], c[1], c[2], a]; };

  // ---------------------------------------------------------------------------
  // 3D-Szenen per Raymarching (jeder Bildpunkt = Blick in einen abstrakten 3D-Raum)
  // ---------------------------------------------------------------------------
  const FS_RAY = `precision highp float;varying vec2 uv;
uniform vec2 res,jitter;uniform float time,low,mid,high,voc,pulse,shock,energy,sceneVar;uniform int scene;
uniform vec3 c1,c2,c3;uniform sampler2D hist;
mat2 r2(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float sdBox(vec3 p,vec3 b){vec3 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.);}
float sdTorus(vec3 p,vec2 t){vec2 q=vec2(length(p.xz)-t.x,p.y);return length(q)-t.y;}
vec2 path(float z){return vec2(sin(z*.13)*1.6+sin(z*.07)*1.,cos(z*.11)*1.2);}
float glowD;
float crystal(vec3 p){
  p.xz*=r2(time*.12);p.xy*=r2(time*.07);
  float s=1.;
  for(int i=0;i<6;i++){
    p=abs(p)-vec3(.85+.3*low,.45+.35*mid,.35+.2*sceneVar);
    p.xy*=r2(.55+sceneVar*.8+.15*sin(time*.2));p.yz*=r2(.35+.25*high);
    p*=1.32;s*=1.32;
  }
  float d=sdBox(p,vec3(.55+.25*pulse))/s;glowD=d;return d;}
float tunnel(vec3 p){
  vec2 c=p.xy-path(p.z);float a=atan(c.y,c.x);
  float r=2.1+.35*mid*sin(p.z*.6+time*2.)+.2*sin(a*5.+p.z*.4);
  float tube=r-length(c);
  tube+=.12*sin(p.z*2.+a*6.+time*3.)*(.3+high);
  float zz=mod(p.z,3.)-1.5;
  float ring=length(vec2(length(c)-(r-.25),zz))-(.05+.12*low+.1*pulse);
  glowD=ring;return min(tube,ring);}
float gyroid(vec3 p){
  p.xy*=r2(p.z*.05+time*.05);
  float sc=1.1+.35*low;vec3 q=p*sc;
  float g=dot(sin(q),cos(q.zxy+time*.2));
  float d=(abs(g)-.08-.25*mid)/sc*.7;
  glowD=abs(g)/sc*.7;return d;}
float blob(vec3 p){
  vec3 q=p;q.xz*=r2(time*.35);q.xy*=r2(time*.21);
  float d=length(q)-1.25-.45*low-.25*pulse;
  d+=.22*(.3+mid)*sin(q.x*3.5+time*1.9)*sin(q.y*3.7+time*1.6)*sin(q.z*3.3+time*1.3);
  d+=.07*high*sin(q.x*11.+time*6.)*sin(q.y*12.-time*5.);
  d*=.55;
  vec3 r=p;r.xy*=r2(time*.5);float t1=sdTorus(r,vec2(2.3+.3*voc,.025+.05*pulse));
  r=p;r.yz*=r2(1.2+time*.4);float t2=sdTorus(r,vec2(2.7,.02+.04*low));
  float rings=min(t1,t2);glowD=rings;return min(d,rings);}
float terrain(vec3 p){
  vec2 id=floor(p.xz/.5);vec2 q=mod(p.xz,.5)-.25;
  float age=clamp((id.y+2.)/34.,0.,1.);
  vec4 h=texture2D(hist,vec2(age,.5));
  float band=clamp(abs(id.x)/12.,0.,1.);
  float v=mix(h.r,mix(h.g,h.b,smoothstep(.4,1.,band)),smoothstep(0.,.5,band));
  float height=.05+v*(2.+energy*1.5)*(1.-age*.4);
  float d=sdBox(vec3(q.x,p.y-height*.5,q.y),vec3(.19,height*.5,.19));
  glowD=max(d,0.)+(1.-v)*.3;return d*.8;}
float rings(vec3 p){
  float d=1e3,g=1e3;
  for(int i=0;i<6;i++){
    float fi=float(i);vec3 q=p;
    q.xy*=r2(time*(.2+fi*.07)+fi);q.yz*=r2(time*(.15+fi*.05)+fi*1.7+sceneVar);
    float r=.8+fi*.42+.15*sin(time+fi)+.2*low;
    float t=sdTorus(q,vec2(r,.018+.03*pulse+.02*high));
    d=min(d,t);}
  glowD=d;return d;}
float map(vec3 p){
  if(scene==0)return crystal(p);
  if(scene==1)return tunnel(p);
  if(scene==2)return gyroid(p);
  if(scene==3)return blob(p);
  if(scene==4)return terrain(p);
  return rings(p);}
vec3 nrm(vec3 p){vec2 e=vec2(.002,-.002);
  return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));}
void main(){
  vec2 q=(uv+jitter-.5)*vec2(res.x/res.y,1.)*2.;
  vec3 ro,ta;float fov=1.6;
  float sh=shock*.12;
  if(scene==1||scene==2){float z=time*(2.2+energy*1.2)*(scene==2?.5:1.);
    vec2 pp=scene==1?path(z):vec2(sin(z*.2),cos(z*.17))*.6;vec2 pt=scene==1?path(z+3.):vec2(sin((z+3.)*.2),cos((z+3.)*.17))*.6;
    ro=vec3(pp,z);ta=vec3(pt,z+3.);fov=1.1;}
  else if(scene==4){float z=time*.6;ro=vec3(sin(time*.15)*2.,3.2+low*.6,-3.);ta=vec3(0.,.6,8.);fov=1.4;}
  else{float a=time*.18;ro=vec3(sin(a)*5.2,1.4*sin(time*.11),cos(a)*5.2);ta=vec3(0.);fov=1.5;}
  ro+=vec3(sin(time*31.),cos(time*27.),0.)*sh;
  vec3 fw=normalize(ta-ro),rt=normalize(cross(vec3(0.,1.,0.),fw)),up=cross(fw,rt);
  vec3 rd=normalize(fw*fov+q.x*rt+q.y*up);
  rd.xy*=r2(sin(time*.21)*.12*(scene==1?2.:1.));
  float t=.05,glow=0.;bool hit=false;
  for(int i=0;i<110;i++){
    vec3 p=ro+rd*t;float d=map(p);
    glow+=exp(-max(glowD,0.)*14.)*.035/(1.+t*.08);
    if(d<.0009*t){hit=true;break;}
    t+=d*.75;if(t>40.)break;}
  vec3 col=vec3(0.);
  if(hit){vec3 p=ro+rd*t;vec3 n=nrm(p);
    float fres=pow(1.-max(dot(n,-rd),0.),3.);
    float dif=max(dot(n,normalize(vec3(.4,.8,-.5))),0.);
    float spec=pow(max(dot(reflect(rd,n),normalize(vec3(.4,.8,-.5))),0.),24.);
    vec3 base=mix(c1,c2,.5+.5*sin(p.y*1.5+p.z*.3+time*.5));
    float ao=0.,sc=1.;for(int k=1;k<=5;k++){float hk=.05*float(k);ao+=(hk-map(p+n*hk))*sc;sc*=.6;}ao=clamp(1.-ao*2.5,0.,1.);
    vec3 env=mix(c1*.12,c3*.7,.5+.5*reflect(rd,n).y);
    col=(base*(.05+.6*dif)+env*.45+c3*fres*(.6+pulse))*ao+spec*.7;}
  float fogK=scene==2?.12:scene==1?.07:scene==4?.05:.04;
  float fog=exp(-t*fogK);
  vec3 gc=mix(c2,c3,.5+.5*sin(t*.25+time*.7));
  col=col*fog+glow*gc*(.55+low*.9+pulse*.6)+c1*.06*(1.-fog);
  col+=c3*voc*.08*(1.-fog);
  gl_FragColor=vec4(col,1.);}`;

  const VIZ_RAY_SCENES = ["crystal", "tunnel", "gyroid", "blob", "terrain", "rings"];

  // Rückkopplung (Bewegungsspuren) pro Szene
  const SCENE_FB = {
    crystal: { zoom: 1.006, rot: 0.002, warp: 0.25 },
    tunnel: { zoom: 1.012, rot: 0.0, warp: 0.15 },
    gyroid: { zoom: 1.004, rot: 0.001, warp: 0.35 },
    blob: { zoom: 1.008, rot: -0.002, warp: 0.3 },
    terrain: { zoom: 1.0, rot: 0.0, warp: 0.1 },
    rings: { zoom: 1.01, rot: 0.003, warp: 0.4 },
  };

