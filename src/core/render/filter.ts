/** Urutan kunci = nomor mode di shader: jangan diubah, tambahkan di akhir. */
export const FILTERS = { none: 'Original', warm: 'Warm film', pastel: 'Soft pastel', bw: 'Monochrome', grain: 'Grain', dreamy: 'Dreamy', glow: 'Glow', cinematic: 'Cinematic', film: 'Film', latte: 'Warm latte' } as const
/** Urutan tampil di tab Filter (D47). */
export const FILTER_ORDER = ['none', 'cinematic', 'bw', 'film', 'latte', 'warm', 'pastel', 'grain', 'dreamy', 'glow'] as const
export type Filter = keyof typeof FILTERS

const VS = `attribute vec2 p; uniform vec4 crop; varying vec2 uv;
void main(){ uv = crop.xy + vec2(p.x+1., 1.-p.y)*.5*crop.zw; gl_Position = vec4(p,0,1); }`
const FS = `precision mediump float; uniform sampler2D tex; uniform int mode; uniform float t; varying vec2 uv;
void main(){
  vec3 c = texture2D(tex,uv).rgb; float l = dot(c, vec3(.299,.587,.114));
  if(mode==1) c = mix(vec3(l),c,.9)*vec3(1.08,1.,.88)+.02;
  if(mode==2) c = mix(vec3(l),c,.75)*.82+vec3(.2,.17,.18);
  if(mode==3) c = vec3((l-.5)*1.15+.5);
  if(mode==4) c = c + (fract(sin(dot(uv+t,vec2(12.9898,78.233)))*43758.5453)-.5)*.18;
  if(mode==5||mode==6){
    vec3 b = vec3(0.);
    for(int i=-2;i<=2;i++) for(int j=-2;j<=2;j++) b += texture2D(tex, uv+vec2(i,j)*.005).rgb;
    b /= 25.; c = mode==5 ? 1.-(1.-c)*(1.-b*.4) : mix(c,b,.45)*1.04+.02;
  }
  if(mode==7){
    c = (c-.5)*1.12+.5;
    c = mix(c, c*vec3(.86,1.02,1.14), (1.-l)*.6);
    c = mix(c, c*vec3(1.14,1.,.86), l*.55);
    vec2 d = uv-.5; c *= 1.-dot(d,d)*1.1;
  }
  if(mode==8){
    c = c*.88+.07; c = mix(c, c*vec3(1.06,1.,.9), .7);
    c.g += .015; c += (fract(sin(dot(uv+t,vec2(12.9898,78.233)))*43758.5453)-.5)*.08;
  }
  if(mode==9){
    c = mix(vec3(l), c, .55); c = c*vec3(1.1,.98,.84)+vec3(.05,.03,.0); c = (c-.5)*.9+.53;
  }
  gl_FragColor = vec4(clamp(c,0.,1.),1);
}`

export function createFilter(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl', { preserveDrawingBuffer: true })
  if (!gl) throw new Error('WebGL')
  const prog = gl.createProgram()!
  for (const [type, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]] as const) {
    const s = gl.createShader(type)!
    gl.shaderSource(s, src)
    gl.compileShader(s)
    gl.attachShader(prog, s)
  }
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('shader')
  gl.useProgram(prog)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
  for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  const u = (n: string) => gl.getUniformLocation(prog, n)
  const [crop, mode, time] = [u('crop'), u('mode'), u('t')]
  return (src: TexImageSource, rect: number[], filter: Filter) => {
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, src)
    gl.uniform4f(crop, rect[0], rect[1], rect[2], rect[3])
    gl.uniform1i(mode, Object.keys(FILTERS).indexOf(filter))
    gl.uniform1f(time, (performance.now() % 1000) / 1000)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }
}
