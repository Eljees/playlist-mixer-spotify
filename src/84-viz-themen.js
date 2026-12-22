  // ---------------------------------------------------------------------------
  // Themen-Ebene: flaches Overlay (vormultipliziert) über jedem Stil, musikreaktiv. bt = Beat-Zähler, gust = Böe (Drops), strobe = Blitz, shoot = Sternschnuppe
  // ---------------------------------------------------------------------------
  const FS_THEME = `uniform float bt,gust,strobe,th,amt;uniform vec3 shoot;
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float cellP(vec2 q,out vec4 r,out vec2 loc){vec2 i=floor(q);vec2 f=fract(q)-.5;r=vec4(hash(i),hash(i+3.7),hash(i+9.1),hash(i+5.3));loc=f-(r.xy-.5)*.3;return r.z;}
vec4 ov(vec4 a,vec3 c,float k){k=clamp(k,0.,1.);return a*(1.-k)+vec4(c*k,k);}
float heartD(vec2 p){p.x=abs(p.x);if(p.y+p.x>1.){vec2 d=p-vec2(.25,.75);return sqrt(dot(d,d))-.35355;}
  vec2 a=p-vec2(0.,1.);vec2 b=p-.5*max(p.x+p.y,0.);return sqrt(min(dot(a,a),dot(b,b)))*sign(p.x-p.y);}
vec4 thHerbst(vec2 p){vec4 o=vec4(0.);
  for(int L=0;L<3;L++){float fl=float(L);float sc=4.+fl*3.;
    vec2 q=p*sc;q.y+=time*(.8+.3*fl)+bt*.3;q.x+=sin(time*.45+fl*2.)*.7+gust*(2.+fl)*(.4+.6*fl);
    vec4 r;vec2 loc;cellP(q,r,loc);float on=step(r.z,.36);
    float ang=time*(.6+r.x*1.4)+r.y*6.28;loc.x+=sin(time*1.1+r.y*6.28)*.14;
    vec2 lq=rot(ang)*loc;float d=length(lq/vec2(.3,.12))-1.;float vein=1.-smoothstep(0.,.012,abs(lq.y));
    vec3 c=mix(mix(c1,c2,r.w),vec3(.8,.22,.06),step(.65,r.x)*.6);
    float a=on*(1.-smoothstep(-.06,.12,d))*(.55-.08*fl)*(1.-.45*vein);
    o=ov(o,c*(.85+.3*r.y),a);}
  return o;}
vec4 thWinter(vec2 p,float A){vec4 o=vec4(0.);
  for(int L=0;L<3;L++){float fl=float(L);float sc=6.+fl*6.;
    vec2 q=p*sc;q.y+=time*(.4+.25*fl);q.x+=sin(time*.35+fl*1.7)*.8+sin(time*.9+q.y*.5)*.15;
    vec4 r;vec2 loc;cellP(q,r,loc);loc.x+=sin(time*.8+r.y*6.28)*.1;
    float sz=.2-.05*fl,bl=.95-.3*fl;
    float a=step(r.z,.6)*(1.-smoothstep(sz*(1.-bl),sz,length(loc)))*(.5+.15*fl);
    o=ov(o,vec3(.93,.97,1.),a);}
  float ed=min(min(uv.x,1.-uv.x)*A,min(uv.y,1.-uv.y));
  float fr=(1.-smoothstep(0.,.16,ed))*(.35+.65*noise(p*9.+3.)*noise(p*4.));
  return ov(o,vec3(.85,.93,1.),fr*.4);}
vec4 thSommer(vec2 p,float A){vec4 o=vec4(0.);vec2 sun=vec2(A*.4,.36);
  o=ov(o,mix(vec3(1.,.85,.5),c2,.3),exp(-length(p-sun)*2.2)*(.6+.2*low));
  for(int i=0;i<5;i++){float fi=float(i);vec2 c=mix(sun,-sun*.9,.35+fi*.38);float r=.03+.04*fract(fi*.37+.2);float d=length(p-c);
    vec3 col=mix(vec3(1.,.8,.4),vec3(.5,.9,1.),fract(fi*.31));
    float a=(1.-smoothstep(r*.8,r,d))*.22+(1.-smoothstep(0.,.008,abs(d-r)))*.45;
    o=ov(o,col,a*(.7+.8*low+.3*pulse));}
  float sh=sin(p.y*70.-time*3.+sin(p.x*5.+time*.7)*2.);
  return ov(o,vec3(1.,.95,.8),max(0.,sh)*.035*(1.-smoothstep(-.5,.1,p.y)));}
vec4 thFruehling(vec2 p){vec4 o=vec4(0.);
  for(int L=0;L<3;L++){float fl=float(L);float sc=4.+fl*3.5;
    vec2 q=p*sc;q.y-=bt*(.35+.15*fl)+time*.05;q.x+=sin(time*.4+fl)*.6+sin(q.y*.6+time*.5)*.3;
    vec4 r;vec2 loc;cellP(q,r,loc);float on=step(r.z,.3);
    float ang=sin(time*.7+r.y*6.28)*.9+r.x*6.28;vec2 lq=rot(ang)*loc;float d=length(lq/vec2(.2,.12))-1.;
    vec3 c=mix(mix(vec3(1.,.72,.85),vec3(1.,.93,.96),r.w),c1,.08);
    o=ov(o,c,on*(1.-smoothstep(-.1,.14,d))*(.55-.08*fl));}
  return o;}
vec4 thNacht(vec2 p,float A){vec4 o=vec4(0.);
  for(int L=0;L<3;L++){float fl=float(L);float sc=12.+fl*13.;
    vec2 q=p*sc+vec2(time*.004*(fl+1.),0.);vec4 r;vec2 loc;cellP(q,r,loc);float on=step(r.z,.5);float d=length(loc);
    float tw=.5+.5*sin(time*(1.5+r.x*3.)+r.y*40.);tw=mix(.85,tw,.35+high*.9);
    float sz=.13-.03*fl;float core=1.-smoothstep(0.,sz,d);
    float spark=step(.94,r.w)*(exp(-abs(loc.x)*70.)*exp(-abs(loc.y)*9.)+exp(-abs(loc.y)*70.)*exp(-abs(loc.x)*9.))*(.4+high*1.6);
    o=ov(o,mix(vec3(.75,.87,1.),vec3(1.,.9,.72),r.w),(core*.9+spark*.7)*tw*on);}
  if(shoot.x>=0.){float pr=shoot.x;vec2 pos=vec2(mix(-A*.55,A*.55,pr),shoot.y-pr*.3);vec2 dir=normalize(vec2(1.,-.55));vec2 dq=p-pos;
    float w=dot(dq,-dir);float pe=abs(dq.x*dir.y-dq.y*dir.x);
    o=ov(o,vec3(1.,.97,.9),exp(-pe*420.)*step(0.,w)*exp(-w*9.)*(1.-pr*.5));}
  return o;}
vec4 thRegen(vec2 p){vec4 o=vec4(0.);
  for(int L=0;L<3;L++){float fl=float(L);float sc=11.+fl*9.;
    vec2 q=vec2((p.x+p.y*.22)*sc,p.y*sc*.28+time*(3.5+fl*1.8));
    vec4 r;vec2 loc;cellP(q,r,loc);
    float a=step(r.z,.45)*(1.-smoothstep(0.,.05,abs(loc.x)))*(1.-smoothstep(0.,.42,abs(loc.y)))*(.38-fl*.06);
    o=ov(o,vec3(.78,.88,1.),a);}
  return o;}
vec4 thParty(vec2 p,float A){vec4 o=vec4(0.);
  for(int i=0;i<7;i++){float fi=float(i);float ang=(fi-3.)*.22+.28*sin(time*.8+fi*.9);
    vec2 org=vec2((fi-3.)*A*.07,-.62),dir=vec2(sin(ang),cos(ang)),q=p-org;
    float along=dot(q,dir),pe=abs(q.x*dir.y-q.y*dir.x);
    vec3 c=mod(fi,3.)<.5?c1:(mod(fi,3.)<1.5?c2:c3);
    o=ov(o,c,exp(-pe*(45.+30.*high))*step(0.,along)*(.45+.35*high+.3*pulse)*exp(-along*.3));}
  float eb=exp(-min(uv.x,1.-uv.x)*A*30.)*strobe*.4;
  o=ov(o,c1,eb);
  return ov(o,vec3(1.),strobe*.16);}
vec4 thLiebe(vec2 p){vec4 o=vec4(0.);
  for(int L=0;L<2;L++){float fl=float(L);float sc=2.6+fl*2.4;
    vec2 q=p*sc;q.y-=time*(.14+.08*fl);q.x+=sin(time*.3+fl)*.4;
    vec4 r;vec2 loc;cellP(q,r,loc);float on=step(r.z,.5);
    float sz=.34*(1.+pulse*.18);vec2 hp=loc/sz;hp.y+=.5;float d=heartD(hp);
    float a=(1.-smoothstep(-.1,.28,d))*.32+(1.-smoothstep(0.,.05,abs(d)))*.3;
    o=ov(o,mix(c1,c2,r.w)*.6+vec3(.5,.3,.35),on*a*(.8-.2*fl));}
  return o;}
vec4 thChill(vec2 p){vec4 o=vec4(0.);
  for(int L=0;L<2;L++){float fl=float(L);float sc=3.5+fl*2.5;
    vec2 q=p*sc+vec2(time*.02*(1.+fl),time*.03);vec4 r;vec2 loc;cellP(q,r,loc);
    float d=length(loc),sz=.28-.08*fl;
    float a=step(r.z,.5)*((1.-smoothstep(sz*.6,sz,d))*.1+(1.-smoothstep(0.,.02,abs(d-sz)))*.1);
    o=ov(o,mix(c1,c2,r.w),a);}
  vec2 q=p*16.+vec2(time*.05,-time*.08);vec4 r;vec2 loc;cellP(q,r,loc);
  float tw=.5+.5*sin(time*.7+r.y*40.);
  return ov(o,vec3(1.,.95,.85),step(r.z,.4)*(1.-smoothstep(0.,.08,length(loc)))*.55*tw);}
vec4 thMeer(vec2 p){vec4 o=vec4(0.);vec2 z=p*3.4;float t=time*.4,v=0.;
  for(int i=0;i<3;i++){float fi=float(i);z+=vec2(sin(z.y*1.3+t*(1.+fi*.3)),sin(z.x*1.1-t*(1.-fi*.2)))*.55;v+=sin(z.x*2.1)*sin(z.y*2.1);}
  float c=pow(max(0.,1.-abs(v)*.5),5.);float vt=.4+.6*smoothstep(-.5,.5,p.y);
  o=ov(o,vec3(.6,.95,1.)*(.8+.2*c2),c*.55*vt*(.6+.6*low));
  o=ov(o,vec3(.7,.95,1.),pow(.5+.5*sin(p.x*6.+p.y*2.5+time*.25),10.)*smoothstep(-.4,.5,p.y)*.12*(.5+low));
  vec2 q=p*9.;q.y-=time*.5;vec4 r;vec2 loc;cellP(q,r,loc);
  return ov(o,vec3(.85,.97,1.),step(r.z,.18)*(1.-smoothstep(0.,.02,abs(length(loc)-.1)))*.35);}
vec4 thStadt(vec2 p){vec4 o=vec4(0.);
  for(int L=0;L<3;L++){float fl=float(L);float dir=mod(fl,2.)<.5?1.:-1.;
    float u=p.x*2.5+time*dir*(.8+fl*.5);float id=floor(u),f=fract(u);float h=hash(vec2(id,fl*7.));
    float head=.55+.35*fract(h*7.);float tail=smoothstep(head-.55,head,f)*step(f,head);
    float yy=-.3+fl*.065+(h-.5)*.02;
    float a=step(.4,h)*tail*exp(-abs(p.y-yy)*170.)*(1.+.6*low);
    o=ov(o,dir>0.?vec3(1.,.93,.75):vec3(1.,.2,.15),a);}
  vec2 q=p*4.5+vec2(time*.01,0.);vec4 r;vec2 loc;cellP(q,r,loc);
  float d=length(loc);float a=step(r.z,.4)*(1.-step(.12,p.y))*(1.-smoothstep(.1,.2,d))*.22*(.6+.8*pulse);
  return ov(o,mix(c1,c2,r.w),a);}
vec4 thWald(vec2 p){vec4 o=vec4(0.);
  float m=noise(p*2.+vec2(time*.03,0.))*noise(p*3.5-time*.02);
  o=ov(o,vec3(.55,.75,.65),m*.5*(1.-smoothstep(-.5,.1,p.y)));
  for(int L=0;L<2;L++){float fl=float(L);float sc=5.+fl*3.;
    vec2 q=p*sc+vec2(0.,time*.03);vec4 r;vec2 loc;cellP(q,r,loc);
    loc+=vec2(sin(time*.6+r.x*6.),cos(time*.5+r.y*6.))*.25;
    float blink=pow(.5+.5*sin(time*1.3+r.z*40.),3.);
    float a=step(r.z,.5)*(exp(-length(loc)*30.)*blink+exp(-length(loc)*9.)*.28*blink);
    o=ov(o,vec3(.8,1.,.4),a);}
  return o;}
vec4 thWeltraum(vec2 p,float A){vec4 o=vec4(0.);
  float n=noise(p*1.7+vec2(time*.01,0.))*.6+noise(p*3.9-time*.015)*.4;
  o=ov(o,mix(c1,c3,noise(p*2.2+7.)),smoothstep(.45,.85,n)*.22*(.7+.5*low));
  for(int L=0;L<2;L++){float fl=float(L);float sc=14.+fl*16.;
    vec4 r;vec2 loc;cellP(p*sc,r,loc);float tw=.6+.4*sin(time*(1.+r.x*2.)+r.y*30.);
    o=ov(o,vec3(.85,.9,1.),step(r.z,.5)*(1.-smoothstep(0.,.09,length(loc)))*tw*(.8+high*.6));}
  vec2 q=p-vec2(A*.3,-.14);float d=length(q)-.11;
  vec2 rq=rot(.35)*q;float rd=abs(length(vec2(rq.x,rq.y*3.8))-.2);
  float ring=exp(-rd*85.)*.5*(1.-step(0.,rq.y)*(1.-step(0.,d)));
  o=ov(o,vec3(.9,.8,.7)*.8+c3*.2,ring);
  float lit=clamp(.5+.8*dot(normalize(q+1e-4),vec2(-.6,.7)),0.,1.);
  return ov(o,mix(vec3(.05,.04,.1),mix(mix(c2,vec3(.7,.75,.9),.6),vec3(1.),.15),lit),1.-smoothstep(-.004,.004,d));}
vec4 thWut(vec2 p){vec4 o=vec4(0.);
  o=ov(o,vec3(1.,.22,.04),(1.-smoothstep(-.55,-.05,p.y))*.3*(.55+low*.9));
  for(int L=0;L<3;L++){float fl=float(L);float sc=7.+fl*6.;
    vec2 q=p*sc;q.y-=time*(.9+.5*fl)+bt*.6;q.x+=sin(time*1.3+q.y*.7)*.5;
    vec4 r;vec2 loc;cellP(q,r,loc);loc.x+=sin(time*2.+r.x*9.)*.1;float d=length(loc);
    float fk=.6+.4*sin(time*9.+r.y*40.);
    float a=step(r.z,.4)*((1.-smoothstep(0.,.11-.02*fl,d))*fk+exp(-d*14.)*.15);
    o=ov(o,mix(vec3(1.,.3,.05),vec3(1.,.82,.25),r.w),a);}
  return o;}
vec4 thRetro(vec2 p){vec4 o=vec4(0.);
  float sl=.5+.5*sin(gl_FragCoord.y*2.2);o=ov(o,vec3(0.),.08*sl);
  float r=.2+.015*low;vec2 q=p-vec2(0.,.08);float d=length(q)-r;float yy=(r-q.y)/(2.*r);
  float cut=step(.45,yy)*step(fract(yy*11.-time*.1),(yy-.42)*1.5);
  float a=(1.-smoothstep(-.003,.003,d))*(1.-cut);
  o=ov(o,mix(vec3(1.,.85,.2),vec3(1.,.15,.55),clamp(yy,0.,1.)),a*.5);
  return ov(o,c1,exp(-abs(p.y+.12)*22.)*.12);}
void main(){float A=res.x/res.y;vec2 p=(uv-.5)*vec2(A,1.);vec4 o=vec4(0.);
  if(th<.5)o=thHerbst(p);else if(th<1.5)o=thWinter(p,A);else if(th<2.5)o=thSommer(p,A);else if(th<3.5)o=thFruehling(p);
  else if(th<4.5)o=thNacht(p,A);else if(th<5.5)o=thRegen(p);else if(th<6.5)o=thParty(p,A);else if(th<7.5)o=thLiebe(p);
  else if(th<8.5)o=thChill(p);else if(th<9.5)o=thMeer(p);else if(th<10.5)o=thStadt(p);else if(th<11.5)o=thWald(p);
  else if(th<12.5)o=thWeltraum(p,A);else if(th<13.5)o=thWut(p);else o=thRetro(p);
  gl_FragColor=o*amt;}`;
  // Farben der Themen-Ebene: Themenfarben, gemischt mit den Coverfarben
  function vizThemeCols(key, pal, cv) {
    const th = VIZ_THEMES[key];
    const a = hsl(hueMix(th.hues[0], pal.h, 0.25), 88, 56), b = hsl(th.hues[1], 85, 62);
    return [a, b, cv ? cv.c1 : hsl(th.hues[2], 80, 60)];
  }
  // welche Themen mit welchem Gewicht (Überblendung beim Mix-Übergang und bei Themenwechsel)
  function vizThemeLayers() {
    if (!viz.themeFx || viz.mode === "dock") return [];
    const out = []; let rest = 1;
    const add = (key, w) => { w = Math.max(0, Math.min(w, rest)); if (key && VIZ_THEMES[key] && w > 0.02) out.push({ key, w }); rest -= w; };
    if (viz.xf && viz.xf.kind !== "drop" && viz.pre) add(viz.pre.themeKey, viz.xf.ease);
    if (viz.ghost) add(viz.ghost.themeKey, viz.ghost.ease);
    if (viz.thPrev && viz.thFade > 0) add(viz.thPrev, viz.thFade);
    add(viz.themeKey, rest);
    return out;
  }
  function vizDrawTheme(pal, S, d) {
    const layers = vizThemeLayers();
    if (!layers.length) return;
    const gl = viz.gl, W = viz.canvas.width, H = viz.canvas.height;
    if (!viz.progTheme) viz.progTheme = glProgram(gl, VS_QUAD, FS_STYLE_HEAD + FS_THEME);
    const P = viz.progTheme, U = P.u;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, W, H);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(P.p);
    vizBindQuad(P.p);
    gl.uniform2f(U.res, W, H);
    gl.uniform1f(U.time, viz.thTime);
    gl.uniform1f(U.low, S.low); gl.uniform1f(U.mid, S.mid); gl.uniform1f(U.high, S.high); gl.uniform1f(U.pulse, S.pulse);
    gl.uniform1f(U.bt, viz.thBeat); gl.uniform1f(U.gust, viz.gust || 0);
    gl.uniform1f(U.strobe, viz.reduce ? 0 : Math.max(0, S.shock - 0.55) * 1.6);
    const sh = viz.shoot;
    gl.uniform3f(U.shoot, sh ? sh.p : -1, sh ? sh.y0 : 0, 0);
    const cv = d?.coverInfo;
    for (const L of layers) {
      const c = vizThemeCols(L.key, pal, cv);
      gl.uniform3f(U.c1, c[0][0], c[0][1], c[0][2]); gl.uniform3f(U.c2, c[1][0], c[1][1], c[1][2]); gl.uniform3f(U.c3, c[2][0], c[2][1], c[2][2]);
      gl.uniform1f(U.th, VIZ_THEME_KEYS.indexOf(L.key));
      gl.uniform1f(U.amt, L.w);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }
    gl.disable(gl.BLEND);
  }

  // Ein Stil in ein Ziel zeichnen (S = Musikwerte, d = Songdaten, tex = [Cover, Cover unscharf])
  function vizDrawLayer(style, S, d, tex, dst, pal, calm, main) {
    const gl = viz.gl;
    let prog = viz.progRay;
    if (style !== "3d") {
      try { prog = vizStyleProg(vizShaderKey(style, d)) || (main ? viz.lastProg || viz.progRay : null); } catch (e) { console.error(e); if (main) { viz.style = "3d"; prog = viz.progRay; } else return false; }
      if (!prog) return false;
      vizUpdateStyleData(S, 0.016);
    } else if (!main) return false;
    if (main) viz.lastProg = prog;
    gl.useProgram(prog.p);
    vizBindQuad(prog.p);
    const R = prog.u;
    let c1 = hsl(pal.h, pal.s, pal.l * 0.9), c2 = hsl(pal.h2, pal.s, pal.l), c3 = hsl(pal.h3, pal.s, Math.min(80, pal.l + 15));
    const vv = (pal.valence ?? 0.5) - 0.5, sat = calm ? 0.7 : 1;
    const cv = d?.coverInfo;
    let cbg = cv ? cv.bg : hsl(pal.h, 40, 10);
    // kräftigere, dunklere Fassung der Coverfarben (für Lava und Glut, damit sie nicht ausbleichen)
    const deepCols = () => { if (!cv.deepC) { const mk = (c, l) => { const h = hexToHsl("#" + c.map((v) => Math.round(v * 255).toString(16).padStart(2, "0")).join("")); return hsl(h.h, Math.max(82, h.s), l); }; cv.deepC = [mk(cv.c1, 50), mk(cv.c2, 57), mk(cv.c3, 44)]; } return cv.deepC; };
    const STYLE_COLS = {
      skulptur: () => (cv ? [cv.c1, cv.c2, cv.c3] : [hsl(pal.h, 80 * sat, 60), hsl(pal.h + 40, 85 * sat, 64), hsl(pal.h + 200, 70 * sat, 58)]),
      feuer: () => [hsl(22 + vv * 16, 90 * sat, 55), hsl(35, 95 * sat, 60), hsl(10, 90 * sat, 50)],
      glut: () => (cv ? deepCols() : [hsl(26 + vv * 18, 95 * sat, 56), hsl(38 + vv * 10, 95 * sat, 66), hsl(12 + vv * 10, 90 * sat, 46)]),
      retro: () => (cv ? [cv.c1, cv.c2, cv.c3] : vv > -0.05 ? [hsl(20, 90, 60), hsl(338, 85 * sat, 60), hsl(28, 95 * sat, 62)] : [hsl(300, 85, 60), hsl(282, 80 * sat, 55), hsl(318, 90 * sat, 68)]),
      mosaik: () => (cv ? [cv.c1, cv.c2, cv.c3] : [c1, c2, c3]),
      lava: () => (cv ? deepCols() : [hsl(16 + vv * 18, 72 * sat, 58), hsl(26 + vv * 10, 62 * sat, 78), hsl(266 + vv * 20, 62, 17)]),
      regen: () => (cv ? [cv.c1, cv.c2, cv.c3] : [c1, c2, c3]),
      neon: () => { const h0 = (cv ? hueMix(pal.h, cv.hue, 0.6) : pal.h) + (viz.hueOff || 0); return [hsl(h0, 100, 56), hsl(h0 + 150, 100, 57), hsl(h0 + 60, 100, 58)]; },
    };
    STYLE_COLS.neonr = STYLE_COLS.neong = STYLE_COLS.neonz = STYLE_COLS.neonk = STYLE_COLS.neon;
    STYLE_COLS.wirbel = STYLE_COLS.strahlen = STYLE_COLS.tunnel = STYLE_COLS.horizont = STYLE_COLS.netz = STYLE_COLS.neon; // kräftige Leuchtfarben aus dem Cover-Farbton
    STYLE_COLS.traum = () => (cv ? deepCols() : STYLE_COLS.neon());
    STYLE_COLS.oszi = STYLE_COLS.spektrum = () => (cv ? deepCols() : [hsl(pal.h, 95 * sat, 58), hsl(pal.h + 150, 95 * sat, 60), hsl(pal.h + 60, 95 * sat, 62)]);
    if (STYLE_COLS[style]) [c1, c2, c3] = STYLE_COLS[style]();
    if (style === "lava" && !cv) cbg = hsl(266 + vv * 20, 62, 17);
    gl.uniform2f(R.res, dst.w, dst.h);
    gl.uniform1f(R.time, S.time);
    // Form: überwiegend geglättete Werte, ein Drittel direkte Reaktion
    gl.uniform1f(R.low, (S.lowA * 0.65 + S.low * 0.35) * (calm ? 0.6 : 1));
    gl.uniform1f(R.mid, (S.midA * 0.65 + S.mid * 0.35) * (calm ? 0.6 : 1));
    gl.uniform1f(R.high, (S.highA * 0.6 + S.high * 0.4) * (calm ? 0.5 : 1));
    gl.uniform2f(R.jitter, (Math.random() - 0.5) / dst.w, (Math.random() - 0.5) / dst.h);
    gl.uniform1f(R.voc, S.voc);
    gl.uniform1f(R.pulse, S.pulse);
    gl.uniform1f(R.shock, S.shock);
    gl.uniform1f(R.energy, pal.energy * (calm ? 0.5 : 1));
    gl.uniform1f(R.sceneVar, viz.sceneVar);
    gl.uniform1i(R.scene, VIZ_SCENES.indexOf(viz.scene));
    gl.uniform3f(R.c1, c1[0], c1[1], c1[2]);
    gl.uniform3f(R.c2, c2[0], c2[1], c2[2]);
    gl.uniform3f(R.c3, c3[0], c3[1], c3[2]);
    gl.uniform1i(R.hist, 1);
    gl.uniform3f(R.cbg, cbg[0], cbg[1], cbg[2]);
    if (R.shape) { const sh = viz.shape || [1, 0.4, 1, 0]; gl.uniform4f(R.shape, sh[0], sh[1], sh[2], sh[3]); }
    gl.uniform1f(R.rainAmt, Math.min(1, 0.3 + pal.energy * 0.4 + (S.lowA ?? 0) * 0.35) * (calm ? 0.7 : 1));
    if (R.cover) { gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, tex[0]); gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D, tex[1]); gl.activeTexture(gl.TEXTURE0); gl.uniform1i(R.cover, 3); gl.uniform1i(R.coverBlur, 4); }
    if (R.spec) { gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, viz.specTex); gl.activeTexture(gl.TEXTURE0); gl.uniform1i(R.spec, 2); }
    if (R["blobs[0]"]) gl.uniform4fv(R["blobs[0]"], viz.blobArr);
    if (R["nw[0]"]) gl.uniformMatrix4fv(R["nw[0]"], false, vizDreamWeights(S, d));
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    return true;
  }

  function vizFrame(ts) {
    if (!viz.open) return;
    viz.raf = requestAnimationFrame(vizFrame);
    const dt = Math.min(0.05, (ts - viz.lastT) / 1000);
    viz.lastT = ts;
    const { gl, s } = viz;
    viz.fpsT += dt; viz.fpsN++;
    if (viz.fpsT > 1) {
      // Stilwechsel nach Zeit (Taste T), nur bei Stil · Auto und laufender Musik
      if (viz.timerMin && viz.styleChoice === "auto" && !viz.xf && !viz.ghost && viz.style !== "3d" && !viz.reduce && performance.now() - (viz.lastStyleAt || 0) > viz.timerMin * 60000
        && Spicetify.Player.isPlaying?.() && !(viz.xtr && (Spicetify.Player.getProgress?.() || 0) > viz.xtr.a - 14000)) vizStartXf(vizAltStyle(viz.style), 2);
      const fps = viz.fpsN / viz.fpsT;
      viz.fpsT = 0; viz.fpsN = 0;
      if (fps < 34 && viz.q > 0.6) { viz.fpsBad = (viz.fpsBad || 0) + 1; if (viz.fpsBad >= 2) { viz.q = Math.max(0.6, viz.q * 0.85); viz.fpsBad = 0; viz.fpsGood = 0; viz.onResize(); } }
      else viz.fpsBad = 0;
      if (false) {}
      else if (fps > 57 && viz.q < 1 && ++viz.fpsGood >= 4) { viz.q = Math.min(1, viz.q * 1.2); viz.fpsGood = 0; viz.onResize(); }
    }
    const d = viz.data;
    const playing = !!Spicetify.Player.isPlaying?.();
    const t = vizNow();
    if (viz.palTarget) viz.pal = vizLerpPal(viz.pal || viz.palTarget, viz.palTarget, Math.min(1, dt * 1.2));
    const base = viz.pal || vizPalette(null, null, null);
    let pal = viz.lyricMood ? { ...base, h: (base.h + viz.lyricMood * 25 + 360) % 360, l: base.l + viz.lyricMood * 6 } : base;
    const calm = viz.mode === "calm";
    if (calm) pal = { ...pal, h2: (pal.h + 24) % 360, h3: (pal.h + 336) % 360, h4: (pal.h + 12) % 360, s: pal.s * 0.62, l: pal.l * 0.95 };
    const fx = calm ? 0.3 : 1; // Stärke von Impulsen/Blitzen

    // Musikwerte zum aktuellen Zeitpunkt
    vizFollow(s, d, t, playing, dt);
    vizXfStep(dt, t, playing, calm);
    const mainS = viz.xf && viz.xf.kind === "mix" ? vizMixS(s, viz.xf.S, viz.xf.ease) : s; // gleicher Stil: Musikwerte A/B mischen

    // Beats
    if (d?.beats?.length && playing) {
      if (d.beatIdx >= d.beats.length || (d.beatIdx > 0 && d.beats[d.beatIdx - 1].t > t + 0.3)) {
        let lo = 0, hi = d.beats.length;
        while (lo < hi) { const m = (lo + hi) >> 1; d.beats[m].t < t ? (lo = m + 1) : (hi = m); }
        d.beatIdx = lo;
      }
      while (d.beatIdx < d.beats.length && d.beats[d.beatIdx].t <= t) {
        const b = d.beats[d.beatIdx++];
        if (t - b.t < 0.15) {
          s.pulse = Math.max(s.pulse, (b.down ? 0.6 : 0.28) * fx);
          if (b.down && viz.style === "regen" && pal.energy > 0.7 && !calm && Math.random() < 0.08) { s.flash = 1.6; viz.tint = [1, 1, 1]; }
          if (b.down && !calm && !viz.reduce && STYLE_CFG[viz.style]?.fx && viz.fxs.length < 6) viz.fxs.push({ type: "spark", life: 1, x0: (Math.random() - 0.5) * 1.4, seed: Math.random() * 100 });
          if (b.down) { s.shock = fx; if (!calm && viz.style !== "regen") { s.flash = Math.max(s.flash, 0.3 + pal.energy * 0.4); viz.tint = hsl(pal.h3, 80, 70); } }
        }
      }
    }
    // Songteile (Drops): Szene, Kaleidoskop und Farbe wechseln
    if (d?.sections?.length && playing) {
      let si = -1;
      while (si + 1 < d.sections.length && d.sections[si + 1].t <= t) si++;
      if (si !== viz.sectionIdx) {
        const fresh = si >= 0 && t - d.sections[si].t < 1;
        viz.sectionIdx = si;
        if (fresh) {
          viz.hueTarget = (viz.hueTarget || 0) + 26; // Farbverschiebung über die Songteile
          const now = performance.now();
          if (viz.sceneChoice === "auto" && now - (viz.lastSceneAt || 0) > (calm ? 60000 : 25000)) { viz.lastSceneAt = now; vizSetScene(vizPickScene()); }
          if (d.sections[si].up && !calm) {
            s.flash = 1.2; viz.tint = [1, 1, 1];
            viz.gust = 1; if (!viz.reduce) viz.shoot = { p: 0, y0: 0.1 + Math.random() * 0.3 }; // Böe und Sternschnuppe für die Themen-Ebene
            if (!viz.reduce && STYLE_CFG[viz.style]?.fx) viz.fxs.push({ type: "streak", life: 1, y0: (Math.random() - 0.5) * 0.7, sl: (Math.random() - 0.5) * 0.5 });
            // Stilwechsel bei Drops: frühestens 30 s nach dem letzten Wechsel, nicht kurz vor einem Übergang
            if (viz.dropSwitch && viz.styleChoice === "auto" && !viz.xf && !viz.ghost && viz.style !== "3d" && now - (viz.lastStyleAt || 0) > 30000 && !(viz.xtr && t * 1000 > viz.xtr.a - 14000)) vizStartXf(vizAltStyle(viz.style), 1.5);
          }
        }
      }
    }
    // Zustand der Themen-Ebene
    viz.thTime += dt * (viz.reduce ? 0.25 : 1) * (playing ? 1 : 0.3);
    viz.thBeat += dt * (0.2 + s.pulse * 3) * (viz.reduce ? 0.3 : 1);
    viz.gust *= Math.exp(-dt * 0.7);
    if (viz.thFade > 0) viz.thFade = Math.max(0, viz.thFade - dt / 1.6);
    if (viz.shoot) { viz.shoot.p += dt / 1.1; if (viz.shoot.p > 1) viz.shoot = null; }
    viz.hueOff = (viz.hueOff || 0) + ((viz.hueTarget || 0) - (viz.hueOff || 0)) * Math.min(1, dt * 0.7);
    // Lyrics
    if (d?.lyrics?.length) {
      const tl = t + (viz.lyOff || 0) + (viz.lyBase ?? -0.06); // PC: Position eilt dem Ton ~60 ms voraus
      if (viz.lyBuiltFor !== d) { viz.lyBuiltFor = d; vizBuildLyrics(); }
      let li = viz.lyricIdx < -1 ? -1 : viz.lyricIdx;
      if (li >= 0 && d.lyrics[li].t > tl + 0.3) li = -1;
      while (li + 1 < d.lyrics.length && d.lyrics[li + 1].t <= tl) li++;
      if (li !== viz.lyricIdx) {
        const fresh = li >= 0 && tl - d.lyrics[li].t < 1;
        viz.lyricIdx = li;
        vizLyricsGoto(li);
        if (fresh && playing) {
          const ev = lyricEvents(d.lyrics[li].text);
          viz.lyricMood = ev.mood;
          viz.events.push({ type: "ring", life: 1, hue: pal.h4 });
          for (const fx of ev.fx) {
            if (fx === "flash") { if (!calm) { s.flash = 1.5; viz.tint = [1, 1, 1]; } }
            else viz.events.push({ type: "burst", fx, life: 1, seed: Math.random() * 100 });
          }
        }
      }
      if (li >= 0 && viz.showLyrics) vizLyricsTick(tl);
    }
    viz.el.classList.toggle("nolyrics", !viz.showLyrics || !(d?.lyrics?.length));
    viz.lyricMood *= Math.exp(-dt * 0.35);
    s.pulse *= Math.exp(-dt * 4);
    s.shock *= Math.exp(-dt * 1.8);
    s.flash *= Math.exp(-dt * 4);
    s.speed = (0.4 + pal.energy * 1.2 + s.high) * (playing ? 1 : 0.15) * (calm ? 0.4 : 1);
    const tempo = d?.bpm ? Math.min(1.25, Math.max(0.75, d.bpm / 120)) : 1;
    s.time += dt * 0.32 * tempo * (playing ? 1 : 0.1) * (calm ? 0.55 : 1);

    // Cover links unten: leichtes Pulsieren auf Beats, Neigung zur Maus (aus bei reduzierter Bewegung)
    if (viz.coverWrap && !viz.reduce) {
      viz.tx += (viz.mx - viz.tx) * Math.min(1, dt * 5); viz.ty += (viz.my - viz.ty) * Math.min(1, dt * 5);
      viz.coverWrap.style.transform = `perspective(700px) rotateX(${(-viz.ty * 9).toFixed(2)}deg) rotateY(${(viz.tx * 12).toFixed(2)}deg) scale(${(1 + s.pulse * 0.08).toFixed(4)})`;
    }
    // HUD-Werte
    viz.hudT = (viz.hudT || 0) + dt;
    if (viz.hudT > 0.05) {
      viz.hudT = 0;
      for (const [k, v] of [["low", s.low], ["mid", s.mid], ["high", s.high], ["voc", s.voc]]) viz.$v(".m-" + k).style.transform = `scaleY(${0.05 + v * 0.95})`;
      vizUpdatePlayer();
    }

    // --- Rendern ---
    const [src, dst] = viz.targets;
    const A = viz.W / viz.H;
    const scfg = STYLE_CFG[viz.style] || STYLE_CFG["3d"];
    const fbp = viz.style === "3d" ? SCENE_FB[viz.scene] : scfg;
    gl.disable(gl.BLEND);
    // 1) Rückkopplung: letztes Bild leicht gezoomt/gedreht/verfärbt übernehmen
    gl.bindFramebuffer(gl.FRAMEBUFFER, dst.fb);
    gl.viewport(0, 0, dst.w, dst.h);
    gl.useProgram(viz.progFB.p);
    vizBindQuad(viz.progFB.p);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, src.tex);
    const U = viz.progFB.u;
    gl.uniform1i(U.tex, 0);
    gl.uniform2f(U.aspect, A, 1);
    gl.uniform1f(U.zoom, 1 + (fbp.zoom - 1) * 0.6 + s.pulse * 0.004 + (s.lowA ?? 0) * 0.002);
    gl.uniform1f(U.rot, fbp.rot * 0.6 * (1 + (s.midA ?? 0)));
    gl.uniform1f(U.decay, 0.985);
    gl.uniform1f(U.warp, fbp.warp * (0.3 + s.mid + s.voc * 0.6));
    gl.uniform1f(U.time, s.time);
    gl.uniform1f(U.hueShift, viz.style === "3d" ? 0.004 + s.high * 0.012 : (scfg.hue || 0) * (1 + s.high));
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    // 2) neue Geometrie additiv darüber
    geo.n = 0;
    // Verlauf der letzten Sekunden als Textur (für die Klanglandschaft)
    for (let k = 0; k < 128; k++) {
      viz.histBytes[k * 4] = Math.min(255, s.hist.low[k] * 255);
      viz.histBytes[k * 4 + 1] = Math.min(255, s.hist.mid[k] * 255);
      viz.histBytes[k * 4 + 2] = Math.min(255, s.hist.high[k] * 255);
      viz.histBytes[k * 4 + 3] = 255;
    }
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, viz.histTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 128, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, viz.histBytes);
    gl.activeTexture(gl.TEXTURE0);
    // 3D-Szene über die Spuren legen (Mischung = Länge der Bewegungsspur)
    const trail = viz.style === "3d" ? (calm ? 0.65 : viz.mode === "dock" ? 0.45 : 0.3) : Math.min(0.9, scfg.trail + (calm ? 0.15 : 0));
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.CONSTANT_ALPHA, gl.ONE_MINUS_CONSTANT_ALPHA);
    gl.blendColor(0, 0, 0, 1 - trail);
    vizDrawLayer(viz.style, mainS, d, [viz.coverTex, viz.coverBlurTex], dst, pal, calm, true);
    gl.disable(gl.BLEND);
    // Überblendung: zweiten Stil (nächster Song, Drop-Wechsel oder ausblendender alter Song) in ein Hilfsziel zeichnen und mit Gewicht k darüber mischen
    const layers = [];
    if (viz.xf && viz.xf.kind !== "mix") layers.push(viz.xf.kind === "drop"
      ? { style: viz.xf.style, S: mainS, d, pal, k: viz.xf.ease, tex: [viz.coverTex, viz.coverBlurTex] }
      : { style: viz.xf.style, S: viz.xf.S, d: viz.xf.d, pal: viz.xf.pal, k: viz.xf.ease, tex: [viz.coverTexB, viz.coverBlurTexB] });
    if (viz.ghost && viz.ghost.style !== viz.style) layers.push({ style: viz.ghost.style, S: viz.ghost.S, d: viz.ghost.d, pal: viz.ghost.pal, k: Math.max(0, viz.ghost.ease), tex: [viz.coverTexB, viz.coverBlurTexB] });
    if (layers.length) {
      if (!viz.progBlit) viz.progBlit = glProgram(gl, VS_QUAD, "precision mediump float;varying vec2 uv;uniform sampler2D tex;void main(){gl_FragColor=vec4(texture2D(tex,uv).rgb,1.);}");
      if (!viz.xt || viz.xt.w !== dst.w || viz.xt.h !== dst.h) {
        if (viz.xt) { gl.deleteTexture(viz.xt.tex); gl.deleteFramebuffer(viz.xt.fb); }
        viz.xt = glTarget(gl, dst.w, dst.h);
      }
      for (const L of layers) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, viz.xt.fb);
        gl.viewport(0, 0, viz.xt.w, viz.xt.h);
        gl.disable(gl.BLEND);
        if (!vizDrawLayer(L.style, L.S, L.d, L.tex, viz.xt, L.pal, calm, false)) continue;
        gl.bindFramebuffer(gl.FRAMEBUFFER, dst.fb);
        gl.viewport(0, 0, dst.w, dst.h);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.CONSTANT_ALPHA, gl.ONE_MINUS_CONSTANT_ALPHA);
        gl.blendColor(0, 0, 0, Math.min(1, L.k));
        gl.useProgram(viz.progBlit.p);
        vizBindQuad(viz.progBlit.p);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, viz.xt.tex);
        gl.uniform1i(viz.progBlit.u.tex, 0);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
        gl.disable(gl.BLEND);
      }
    }
    if (scfg.overlay !== false) vizEvents(A, s, pal, dt);
    if (scfg.fx) vizFx(A, dt, pal, d);
    if (s.voc > 0.2 && !calm && viz.mode !== "dock" && scfg.overlay !== false) { // Stimme als feine Welle
      const pts = [];
      for (let i = 0; i <= 120; i++) { const u = i / 120, x = (u * 2 - 1) * A; pts.push([x, Math.sin(u * 22 + s.time * 6) * s.voc * 0.08 * Math.sin(u * Math.PI)]); }
      gLine(pts, 0.004, (u) => col(pal.h4, pal.s, 75, s.voc * 0.7 * Math.sin(u * Math.PI)));
    }
    if (geo.n) {
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE);
      gl.useProgram(viz.progGeo.p);
      gl.bindBuffer(gl.ARRAY_BUFFER, viz.geoBuf);
      gl.bufferData(gl.ARRAY_BUFFER, geo.data.subarray(0, geo.n * 6), gl.DYNAMIC_DRAW);
      const lp = gl.getAttribLocation(viz.progGeo.p, "pos"), lc = gl.getAttribLocation(viz.progGeo.p, "col");
      gl.enableVertexAttribArray(lp); gl.vertexAttribPointer(lp, 2, gl.FLOAT, false, 24, 0);
      gl.enableVertexAttribArray(lc); gl.vertexAttribPointer(lc, 4, gl.FLOAT, false, 24, 8);
      gl.uniform1f(viz.progGeo.u.aspect, A);
      gl.drawArrays(gl.TRIANGLES, 0, geo.n);
      gl.disableVertexAttribArray(lc);
      gl.disable(gl.BLEND);
    }
    // 3) auf den Bildschirm: Kaleidoskop, Glühen, Farbsäume, Vignette, Korn
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, viz.canvas.width, viz.canvas.height);
    gl.useProgram(viz.progComp.p);
    vizBindQuad(viz.progComp.p);
    gl.bindTexture(gl.TEXTURE_2D, dst.tex);
    const C = viz.progComp.u;
    gl.uniform1i(C.tex, 0);
    gl.uniform2f(C.aspect, A, 1);
    gl.uniform1f(C.segs, viz.segs);
    gl.uniform1f(C.chroma, scfg.noChroma ? 0 : (0.0015 + s.pulse * 0.005 + s.voc * 0.002) * (calm ? 0.3 : 1));
    gl.uniform1f(C.flash, s.flash);
    gl.uniform1f(C.time, ts / 1000);
    gl.uniform1f(C.grain, (viz.grainMul ?? 1) * (calm ? 0.005 : 0.008)); // feine Körnung (weniger als früher)
    gl.uniform2f(C.res0, viz.canvas.width, viz.canvas.height);
    gl.uniform1f(C.glowAmt, scfg.noGlow ? 0 : scfg.glow || 1);
    gl.uniform3f(C.tint, viz.tint[0], viz.tint[1], viz.tint[2]);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    vizDrawTheme(pal, mainS, d); // Themen-Ebene (flach, über dem fertigen Bild)
    if (viz.probe) { const p = viz.probe; viz.probe = null; p(vizProbe()); } // Prüfhaken zum Testen
    viz.targets = [dst, src];
  }

  function vizBindQuad(prog) {
    const gl = viz.gl;
    gl.bindBuffer(gl.ARRAY_BUFFER, viz.quad);
    const lp = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(lp);
    gl.vertexAttribPointer(lp, 2, gl.FLOAT, false, 0, 0);
  }

  // Effekte aus den Lyrics: Ringe und abstrakte Partikel-Schauer
  // Flache Zusatzeffekte: Lichtblitz-Streifen auf Drops, Funken auf Downbeats
  function vizFx(A, dt, pal, d) {
    const neon = isNeon(viz.style), hue = neon ? pal.h + (viz.hueOff || 0) + 60 : 28;
    for (const ev of viz.fxs) {
      ev.life -= dt * (ev.type === "streak" ? 1.3 : 0.75);
      const k = 1 - ev.life;
      if (ev.type === "streak") {
        const pts = [];
        for (let i = 0; i <= 28; i++) { const u = i / 28; pts.push([(u * 2 - 1) * A * 1.15, ev.y0 + (u - 0.5) * ev.sl]); }
        const pos = -0.1 + k * 1.3;
        gLine(pts, 0.011 * (1 - k * 0.6), (u) => col(hue, 100, 72, Math.exp(-((u - pos) ** 2) / 0.006) * 0.9 * Math.max(0, ev.life)));
      } else {
        for (let i = 0; i < 14; i++) {
          const h = ((i * 37 + ev.seed * 7) % 17) / 17, h2 = ((i * 53 + ev.seed * 3) % 11) / 11;
          const x = ev.x0 * A * 0.5 + (h - 0.5) * k * 0.9, y = -0.5 + k * (0.35 + h2 * 0.7) - k * k * 0.35;
          gDot(x, y, 0.006 * (1 - k) + 0.002, col(hue + h * 40, 100, 72, Math.max(0, ev.life)));
        }
      }
    }
    viz.fxs = viz.fxs.filter((e) => e.life > 0);
  }
  function vizEvents(A, s, pal, dt) {
    for (const ev of viz.events) {
      ev.life -= dt * (ev.type === "ring" ? 0.9 : 0.6);
      const k = 1 - ev.life;
      if (ev.type === "ring") {
        const pts = [], r = 0.15 + k * 1.4;
        for (let i = 0; i < 90; i++) { const a = (i / 90) * Math.PI * 2; pts.push([Math.cos(a) * r, Math.sin(a) * r]); }
        gLine(pts, 0.006, () => col(ev.hue, pal.s, 75, Math.max(0, ev.life) * 0.6), true);
      } else {
        const hue = ev.fx === "cool" ? 200 : ev.fx === "warm" ? 18 : ev.fx === "gold" ? 45 : pal.h3;
        for (let i = 0; i < 70; i++) {
          const a = (i / 70) * Math.PI * 2 + ev.seed, sp = 0.4 + ((i * 37 + ev.seed * 10) % 13) / 13;
          const r = k * sp * 1.6;
          const x = Math.cos(a) * r * (ev.fx === "sky" ? 1.4 : 1), y = Math.sin(a) * r + (ev.fx === "cool" ? -k * 0.6 : ev.fx === "warm" ? k * 0.4 : 0);
          gDot(x, y, 0.01 + (ev.fx === "gold" ? 0.012 : 0.006) * (1 - k), col(hue + (i % 5) * 6, 90, 70, Math.max(0, ev.life)));
        }
      }
    }
    viz.events = viz.events.filter((e) => e.life > 0);
  }

