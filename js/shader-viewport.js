/* ==========================================================================
   Real-Time GLSL Shader Viewport (WebGL + Graceful 2D Fallback)
   Adapts visual study to the active portfolio mode:
   - master (0): Analytic Ray-Traced Scene (Cook-Torrance GGX Metallic Sphere + Dielectric Glass + Soft Shadows)
   - licence (1): Interactive Julia Set / Complex Orbit Field (echoing L3 Parallel Julia & Systems)
   - perso (2): Procedural Ray-Marched SDF Octahedron Crystal
   ========================================================================== */

(function () {
  const canvas = document.getElementById('render-canvas');
  if (!canvas) return;

  const fpsEl = document.getElementById('hud-fps');
  const paramInput = document.getElementById('shader-param');

  let currentMode = 0; // 0 = master, 1 = licence, 2 = perso
  let mouseX = 0.62;
  let mouseY = 0.36;
  let targetMouseX = 0.62;
  let targetMouseY = 0.36;
  let paramValue = paramInput ? parseFloat(paramInput.value) : 0.18;

  canvas.addEventListener('pointermove', (e) => {
    const rect = canvas.getBoundingClientRect();
    targetMouseX = Math.max(0.05, Math.min(0.95, (e.clientX - rect.left) / rect.width));
    targetMouseY = Math.max(0.05, Math.min(0.95, 1.0 - (e.clientY - rect.top) / rect.height));
  });

  if (paramInput) {
    paramInput.addEventListener('input', () => {
      paramValue = parseFloat(paramInput.value);
    });
  }

  window.setViewportShaderMode = function (modeName) {
    if (modeName === 'licence') currentMode = 1;
    else if (modeName === 'perso') currentMode = 2;
    else currentMode = 0;
  };

  const gl = canvas.getContext('webgl', { antialias: true, powerPreference: 'high-performance' });

  if (!gl) {
    // Graceful 2D Canvas fallback if WebGL is unavailable
    const ctx = canvas.getContext('2d');
    function drawFallback(t) {
      const w = (canvas.width = canvas.clientWidth || 480);
      const h = (canvas.height = canvas.clientHeight || 360);
      const grad = ctx.createRadialGradient(w * targetMouseX, h * (1 - targetMouseY), 10, w * 0.5, h * 0.5, w * 0.8);
      grad.addColorStop(0, currentMode === 1 ? '#1e3a5f' : currentMode === 2 ? '#134e4a' : '#422c10');
      grad.addColorStop(1, '#08090d');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      requestAnimationFrame(drawFallback);
    }
    requestAnimationFrame(drawFallback);
    return;
  }

  const vsSource = `
    attribute vec2 a_pos;
    void main() {
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `;

  const fsSource = `
    precision highp float;
    uniform vec2 u_res;
    uniform float u_time;
    uniform vec2 u_mouse;
    uniform float u_param;
    uniform float u_mode;

    const float PI = 3.14159265359;

    // GGX / Trowbridge-Reitz NDF
    float D_GGX(float NoH, float a) {
      float a2 = a * a;
      float f = (NoH * a2 - NoH) * NoH + 1.0;
      return a2 / max(PI * f * f, 0.0001);
    }

    vec3 F_Schlick(float u, vec3 f0) {
      return f0 + (1.0 - f0) * pow(clamp(1.0 - u, 0.0, 1.0), 5.0);
    }

    float V_SmithGGX(float NoV, float NoL, float a) {
      float a2 = a * a;
      float gv = NoL * sqrt(NoV * NoV * (1.0 - a2) + a2);
      float gl = NoV * sqrt(NoL * NoL * (1.0 - a2) + a2);
      return 0.5 / max(gv + gl, 0.0001);
    }

    float sphIntersect(vec3 ro, vec3 rd, vec4 sph) {
      vec3 oc = ro - sph.xyz;
      float b = dot(oc, rd);
      float c = dot(oc, oc) - sph.w * sph.w;
      float h = b * b - c;
      if (h < 0.0) return -1.0;
      h = sqrt(h);
      float t = -b - h;
      return t > 0.001 ? t : (-b + h > 0.001 ? -b + h : -1.0);
    }

    vec3 envSky(vec3 rd, vec3 lightDir) {
      float sun = max(dot(rd, lightDir), 0.0);
      vec3 sky = mix(vec3(0.035, 0.042, 0.068), vec3(0.09, 0.13, 0.20), clamp(rd.y * 0.5 + 0.5, 0.0, 1.0));
      sky += vec3(0.95, 0.72, 0.36) * pow(sun, 48.0) * 1.35;
      sky += vec3(0.90, 0.60, 0.25) * pow(sun, 6.0) * 0.18;
      // Subtle Cornell-inspired warm/cool bounce tint
      sky += vec3(0.16, 0.04, 0.03) * max(-rd.x, 0.0) * 0.35;
      sky += vec3(0.03, 0.09, 0.18) * max(rd.x, 0.0) * 0.35;
      return sky;
    }

    vec3 renderMasterPBR(vec2 uv) {
      vec3 ro = vec3(0.0, 0.32, 3.15);
      vec3 ta = vec3(0.0, -0.05, 0.0);
      vec3 ww = normalize(ta - ro);
      vec3 uu = normalize(cross(ww, vec3(0.0, 1.0, 0.0)));
      vec3 vv = cross(uu, ww);
      vec3 rd = normalize(uv.x * uu + uv.y * vv + 1.65 * ww);

      float az = (u_mouse.x - 0.5) * 2.6;
      float el = 0.25 + u_mouse.y * 1.05;
      vec3 lightDir = normalize(vec3(sin(az) * 1.4, el, 1.15));

      vec4 sphGold  = vec4(-0.56, -0.05 + 0.03 * sin(u_time * 1.1), 0.15, 0.62);
      vec4 sphGlass = vec4( 0.62, -0.18 + 0.03 * cos(u_time * 1.1 + 1.2), 0.55, 0.48);
      float planeY = -0.67;

      float tMin = 1e9;
      int matId = 0; // 0 sky, 1 floor, 2 gold GGX, 3 dielectric

      float tFloor = (planeY - ro.y) / rd.y;
      if (tFloor > 0.001 && rd.y < 0.0) { tMin = tFloor; matId = 1; }

      float t1 = sphIntersect(ro, rd, sphGold);
      if (t1 > 0.0 && t1 < tMin) { tMin = t1; matId = 2; }

      float t2 = sphIntersect(ro, rd, sphGlass);
      if (t2 > 0.0 && t2 < tMin) { tMin = t2; matId = 3; }

      if (matId == 0) {
        return envSky(rd, lightDir);
      }

      vec3 pos = ro + rd * tMin;
      vec3 V = -rd;
      float rough = clamp(u_param, 0.045, 0.88);

      if (matId == 1) {
        vec3 N = vec3(0.0, 1.0, 0.0);
        vec2 grid = abs(fract(pos.xz * 1.25) - 0.5);
        float line = smoothstep(0.02, 0.0, min(grid.x, grid.y));
        vec3 baseCol = mix(vec3(0.045, 0.05, 0.07), vec3(0.09, 0.105, 0.14), line * 0.6);

        // Soft shadow & caustic hint under glass sphere
        float sh1 = sphIntersect(pos + N * 0.002, lightDir, sphGold) > 0.0 ? 0.12 : 1.0;
        float sh2 = sphIntersect(pos + N * 0.002, lightDir, sphGlass) > 0.0 ? 0.42 : 1.0;
        vec3 caustCenter = sphGlass.xyz - lightDir * ((sphGlass.y - planeY) / max(lightDir.y, 0.2));
        float caust = exp(-length(pos.xz - caustCenter.xz) * 5.2) * 0.85;

        float NoL = max(dot(N, lightDir), 0.0);
        vec3 refl = envSky(reflect(-V, N), lightDir);
        float fres = 0.04 + 0.96 * pow(1.0 - max(dot(N, V), 0.0), 5.0);
        vec3 col = baseCol * (0.25 + 1.35 * NoL * sh1 * sh2) + refl * fres * 0.45;
        col += vec3(0.95, 0.68, 0.30) * caust * NoL;
        float fog = exp(-0.045 * tMin * tMin);
        return mix(envSky(rd, lightDir), col, fog);
      }

      if (matId == 2) {
        vec3 N = normalize(pos - sphGold.xyz);
        vec3 H = normalize(V + lightDir);
        float NoV = max(dot(N, V), 0.001);
        float NoL = max(dot(N, lightDir), 0.0);
        float NoH = max(dot(N, H), 0.0);
        float LoH = max(dot(lightDir, H), 0.0);

        vec3 f0 = vec3(0.94, 0.72, 0.34); // Warm Copper-Gold PBR conductor
        float D = D_GGX(NoH, rough);
        vec3  F = F_Schlick(LoH, f0);
        float Vis = V_SmithGGX(NoV, NoL, rough);

        vec3 spec = D * Vis * F * NoL * 2.8;
        vec3 R = reflect(-V, N);
        // Roughness-modulated environment prefilter approximation
        vec3 env = mix(envSky(R, lightDir), envSky(N, lightDir), rough * rough * 0.75);
        vec3 envF = F_Schlick(NoV, f0);
        return spec + env * envF * (1.0 - rough * 0.35);
      }

      // Dielectric Glass Sphere (Fresnel reflection + refraction + dispersion hint)
      vec3 N = normalize(pos - sphGlass.xyz);
      float NoV = max(dot(N, V), 0.0);
      vec3 F = F_Schlick(NoV, vec3(0.045));
      vec3 reflCol = envSky(reflect(-V, N), lightDir);

      float ior = 1.0 / (1.38 + u_param * 0.35);
      vec3 refrDir = refract(rd, N, ior);
      vec3 refrCol = envSky(refrDir, lightDir);
      float tFl = (planeY - pos.y) / refrDir.y;
      if (tFl > 0.0 && refrDir.y < 0.0) {
        vec3 fp = pos + refrDir * tFl;
        vec2 g2 = abs(fract(fp.xz * 1.25) - 0.5);
        float ln = smoothstep(0.025, 0.0, min(g2.x, g2.y));
        refrCol = mix(vec3(0.05, 0.07, 0.11), vec3(0.22, 0.52, 0.78), ln * 0.85);
      }
      // Subtle beer/cyan glass absorption
      refrCol *= vec3(0.76, 0.91, 1.02);
      vec3 H = normalize(V + lightDir);
      float spec = D_GGX(max(dot(N, H), 0.0), 0.05) * 0.25;
      return mix(refrCol, reflCol, F) + vec3(1.0, 0.92, 0.8) * spec;
    }

    vec3 renderLicenceJulia(vec2 uv) {
      vec2 z = uv * (1.35 - u_param * 0.55);
      vec2 c = vec2(-0.745 + (u_mouse.x - 0.5) * 0.18, 0.186 + (u_mouse.y - 0.5) * 0.18 + 0.015 * sin(u_time * 0.5));
      float iter = 0.0;
      const float maxIter = 96.0;
      for (float i = 0.0; i < 96.0; i++) {
        z = vec2(z.x * z.x - z.y * z.y, 2.0 * z.x * z.y) + c;
        if (dot(z, z) > 16.0) break;
        iter += 1.0;
      }
      if (iter >= maxIter) return vec3(0.02, 0.035, 0.065);
      float sn = iter - log2(log2(dot(z, z))) + 4.0;
      float t = sn / maxIter;
      vec3 col = 0.5 + 0.5 * cos(3.0 + t * 14.0 + vec3(0.1, 0.6, 1.1));
      return col * smoothstep(0.0, 0.12, t) * vec3(0.45, 0.82, 1.08);
    }

    float sdOctahedron(vec3 p, float s) {
      p = abs(p);
      return (p.x + p.y + p.z - s) * 0.57735027;
    }

    mat2 rot(float a) {
      float c = cos(a), s = sin(a);
      return mat2(c, -s, s, c);
    }

    float mapCrystal(vec3 p) {
      p.xz *= rot(u_time * 0.45 + (u_mouse.x - 0.5) * 2.2);
      p.xy *= rot(0.35 + (u_mouse.y - 0.5) * 1.4);
      float d1 = sdOctahedron(p, 0.92);
      float d2 = length(p) - (0.68 + u_param * 0.25);
      return mix(d1, d2, 0.28);
    }

    vec3 renderPersoSDF(vec2 uv) {
      vec3 ro = vec3(0.0, 0.0, 2.75);
      vec3 rd = normalize(vec3(uv, -1.6));
      float t = 0.0;
      for (int i = 0; i < 64; i++) {
        vec3 p = ro + rd * t;
        float d = mapCrystal(p);
        if (d < 0.001 || t > 6.0) break;
        t += d;
      }
      vec3 bg = mix(vec3(0.035, 0.03, 0.06), vec3(0.07, 0.11, 0.13), uv.y * 0.5 + 0.5);
      if (t > 6.0) return bg;
      vec3 p = ro + rd * t;
      vec2 e = vec2(0.002, 0.0);
      vec3 n = normalize(vec3(
        mapCrystal(p + e.xyy) - mapCrystal(p - e.xyy),
        mapCrystal(p + e.yxy) - mapCrystal(p - e.yxy),
        mapCrystal(p + e.yyx) - mapCrystal(p - e.yyx)
      ));
      vec3 l = normalize(vec3(0.7, 0.9, 0.8));
      float diff = max(dot(n, l), 0.0);
      float rim = pow(1.0 - max(dot(n, -rd), 0.0), 3.0);
      return vec3(0.12, 0.55, 0.42) * (0.25 + diff) + vec3(0.55, 0.42, 0.95) * rim * 0.9;
    }

    void main() {
      vec2 uv = (2.0 * gl_FragCoord.xy - u_res.xy) / min(u_res.x, u_res.y);
      vec3 col;
      if (u_mode < 0.5) {
        col = renderMasterPBR(uv);
      } else if (u_mode < 1.5) {
        col = renderLicenceJulia(uv);
      } else {
        col = renderPersoSDF(uv);
      }
      // ACES-inspired filmic tonemapping + gamma
      col = (col * (2.51 * col + 0.03)) / (col * (2.43 * col + 0.59) + 0.14);
      col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));
      gl_FragColor = vec4(col, 1.0);
    }
  `;

  function compileShader(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.warn('Shader compile error:', gl.getShaderInfoLog(sh));
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  }

  const vs = compileShader(gl.VERTEX_SHADER, vsSource);
  const fs = compileShader(gl.FRAGMENT_SHADER, fsSource);
  if (!vs || !fs) return;

  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);

  const aPos = gl.getAttribLocation(prog, 'a_pos');
  const uRes = gl.getUniformLocation(prog, 'u_res');
  const uTime = gl.getUniformLocation(prog, 'u_time');
  const uMouse = gl.getUniformLocation(prog, 'u_mouse');
  const uParam = gl.getUniformLocation(prog, 'u_param');
  const uMode = gl.getUniformLocation(prog, 'u_mode');

  let frames = 0;
  let lastFpsTime = performance.now();

  function render(now) {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    const w = Math.floor(canvas.clientWidth * dpr);
    const h = Math.floor(canvas.clientHeight * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }

    mouseX += (targetMouseX - mouseX) * 0.08;
    mouseY += (targetMouseY - mouseY) * 0.08;

    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    gl.uniform2f(uRes, w, h);
    gl.uniform1f(uTime, now * 0.001);
    gl.uniform2f(uMouse, mouseX, mouseY);
    gl.uniform1f(uParam, paramValue);
    gl.uniform1f(uMode, currentMode);

    gl.drawArrays(gl.TRIANGLES, 0, 6);

    frames++;
    if (now - lastFpsTime >= 600) {
      const fps = Math.round((frames * 1000) / (now - lastFpsTime));
      if (fpsEl) fpsEl.textContent = `${fps} FPS`;
      frames = 0;
      lastFpsTime = now;
    }

    requestAnimationFrame(render);
  }

  requestAnimationFrame(render);
})();
