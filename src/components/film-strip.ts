// The live film strip: one curved band drawn with WebGL, with the reels of one 6x2 video on it.
// Path, light and the wall behind it were measured from the Blender scene (hero-scene/bake.py).

export const PITCH = 1.03; // one reel plus its gap, along the strip
const TILES = 12;
const BAND = 2.16; // strip height
const [NS, NV] = [300, 7];

// kx, ky, focus and blur describe the Blender camera; rest is where reel 1 (Velora) starts when the strip stands still
export const shapes = {
  wide: { data: () => import("@/components/strip-wide"), ratio: 16 / 9, kx: 0.409091, ky: 0.230114, rest: 1.21914 - PITCH, focus: 6.1, blur: 0.00592 },
  tall: { data: () => import("@/components/strip-tall"), ratio: 9 / 20, kx: 0.3, ky: 0.666667, rest: 1.18474 - PITCH, focus: 5, blur: 0.0135 },
};
export type Shape = keyof typeof shapes;

const VERT = `#version 300 es
layout(location=0) in vec4 a_pos; layout(location=1) in float a_v;
layout(location=2) in vec3 a_gain; layout(location=3) in vec3 a_add; layout(location=4) in vec3 a_film;
uniform vec2 u_k; out float v_s, v_v, v_d; out vec3 v_gain, v_add, v_film;
void main(){ float d=a_pos.y+7.; gl_Position=vec4(a_pos.x/u_k.x,a_pos.z/u_k.y,d*1.0513-2.0513,d);
 v_s=a_pos.w; v_v=a_v; v_d=d; v_gain=a_gain*1.6; v_add=a_add*.4; v_film=a_film*1.6; }`;

const FRAG = `#version 300 es
precision highp float; in float v_s, v_v, v_d; in vec3 v_gain, v_add, v_film; out vec4 o;
uniform sampler2D u_reels; uniform float u_off, u_focus, u_blur;
const float P=${PITCH}; const vec2 PIC=vec2(1.,1.777778), TILE=vec2(320.,568.);
vec3 srgb(vec3 c){ c=clamp(c,0.,1.); return mix(c*12.92,1.055*pow(c,vec3(.41667))-.055,step(.0031308,c)); }
void main(){
 vec2 m=vec2(v_s-u_off,v_v), dx=dFdx(m), dy=dFdy(m);
 float px=max(length(vec2(dx.x,dy.x)),1e-5), py=max(length(vec2(dx.y,dy.y)),1e-5);
 float r=u_blur*abs(v_d-u_focus)/v_d, w=.6+r*.8;
 float cell=floor(m.x/P); vec2 f=vec2(m.x-(cell+.5)*P,m.y);
 vec2 e=(PIC*.5-abs(f))/vec2(px,py)/w; float pic=smoothstep(-1.,1.,e.x)*smoothstep(-1.,1.,e.y);
 vec2 h=abs(vec2(mod(m.x,P/6.)-P/12.,abs(m.y)-.9865))-vec2(.0435,.0535)+.024;
 float hole=(length(max(h,0.))+min(max(h.x,h.y),0.)-.024)/max(px,py)/w;
 float t=mod(cell-1.,12.); vec2 tile=vec2(mod(t,6.),floor(t/6.));
 vec2 fp=TILE/PIC*vec2(px,py); float lod=max(log2(max(fp.x,fp.y)*(1.+r*.7))-.35,0.);
 vec2 pad=min(vec2(.5)*exp2(lod)/TILE,.2); vec3 c=vec3(0.);
 for(int i=0;i<8;i++){ float a=float(i)*2.39996; vec2 q=vec2(cos(a),sin(a))*sqrt((float(i)+.5)/8.)*r;
  vec2 uv=(f+dx*q.x+dy*q.y)/PIC; uv=clamp(vec2(uv.x+.5,.5-uv.y),pad,1.-pad);
  c+=textureLod(u_reels,(tile+uv)/vec2(6.,2.),lod).rgb; }
 c=pow(c/8.,vec3(2.2)); float hi=max(c.r,max(c.g,c.b)), lo=min(c.r,min(c.g,c.b)); c=hi-(hi-c)*min(1.15,hi/max(hi-lo,1e-4));
 vec3 col=srgb(mix(v_film,c*v_gain+v_add,pic)); float a=smoothstep(-1.,1.,hole);
 o=vec4(col*a,a); }`;

export type Strip = {
  /** Take the current frame of the reels. */
  reels: (source: TexImageSource) => void;
  draw: (offset: number) => void;
  /** Place along the strip under a point of the picture (-1 to 1 both ways), or null beside the strip. */
  at: (x: number, y: number, anywhere?: boolean) => number | null;
  free: () => void;
};

export async function makeStrip(canvas: HTMLCanvasElement, shape: Shape): Promise<Strip | null> {
  const set = shapes[shape];
  const data = Uint8Array.from(atob((await set.data()).default), (c) => c.charCodeAt(0)).buffer;
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!gl) return null;

  const path = new Float32Array(data, 0, NS * 7);
  const light = new Uint8Array(data, NS * 28);
  const STRIDE = 32;
  const mesh = new ArrayBuffer(NS * NV * STRIDE);
  const view = new DataView(mesh);
  const edge: { x: number; top: number; bottom: number; s: number }[] = [];
  for (let i = 0; i < NS; i++) {
    const p = path.subarray(i * 7, i * 7 + 7);
    const seen = (v: number) => {
      const d = p[1] + p[4] * v + 7;
      return [(p[0] + p[3] * v) / set.kx / d, (p[2] + p[5] * v) / set.ky / d];
    };
    edge.push({ x: seen(0)[0], top: seen(BAND / 2)[1], bottom: seen(-BAND / 2)[1], s: p[6] });
    for (let j = 0; j < NV; j++) {
      const v = BAND * (j / (NV - 1) - 0.5);
      const at = (j * NS + i) * STRIDE;
      for (let k = 0; k < 3; k++) view.setFloat32(at + k * 4, p[k] + p[k + 3] * v, true);
      view.setFloat32(at + 12, p[6], true);
      view.setFloat32(at + 16, v, true);
      for (let k = 0; k < 9; k++) view.setUint8(at + 20 + k, light[(j * NS + i) * 9 + k]);
    }
  }
  const index: number[] = [];
  for (let j = 0; j < NV - 1; j++)
    for (let i = 0; i < NS - 1; i++) {
      const a = j * NS + i;
      index.push(a, a + 1, a + NS, a + 1, a + NS + 1, a + NS);
    }

  const program = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, code);
    gl.compileShader(s);
    gl.attachShader(program, s);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, mesh, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(index), gl.STATIC_DRAW);
  const parts = [[4, gl.FLOAT, 0], [1, gl.FLOAT, 16], [3, gl.UNSIGNED_BYTE, 20], [3, gl.UNSIGNED_BYTE, 23], [3, gl.UNSIGNED_BYTE, 26]];
  parts.forEach(([size, type, at], i) => {
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i, size, type, type === gl.UNSIGNED_BYTE, STRIDE, at);
  });
  const u = (name: string) => gl.getUniformLocation(program, name);
  gl.uniform2f(u("u_k"), set.kx, set.ky);
  gl.uniform1f(u("u_focus"), set.focus);
  const [offset, blur] = [u("u_off"), u("u_blur")];
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  return {
    reels(source) {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
      gl.generateMipmap(gl.TEXTURE_2D);
    },
    draw(at) {
      const turn = PITCH * TILES;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform1f(offset, ((at % turn) + turn) % turn);
      gl.uniform1f(blur, (set.blur * canvas.width) / 2);
      gl.drawElements(gl.TRIANGLES, index.length, gl.UNSIGNED_SHORT, 0);
    },
    at(x, y, anywhere) {
      let i = edge.findIndex((e) => e.x >= x);
      if (i < 0) i = NS - 1;
      i = Math.max(1, i);
      const [a, b] = [edge[i - 1], edge[i]];
      if (!anywhere && (y > b.top + 0.04 || y < b.bottom - 0.04)) return null;
      return a.s + ((b.s - a.s) * (x - a.x)) / (b.x - a.x || 1);
    },
    free: () => gl.getExtension("WEBGL_lose_context")?.loseContext(),
  };
}
