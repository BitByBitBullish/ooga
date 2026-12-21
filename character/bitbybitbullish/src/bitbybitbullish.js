(() => {
  "use strict";
  const BL = window.BL;
  const { box, bevelBox, lathe, tube, merge, forward, moved, turnedZ } = BL.models;
  const { createNode, addChild } = BL.scene;
  const GOLD = "#d79a35", GOLD_LT = "#ffd36b", GOLD_PALE = "#ffe6a3", GOLD_DK = "#8a5518";
  const BRONZE = "#5a3812", DARK = "#211407", ORANGE = "#f7931a", MUZZLE = "#e9b45e", INNER = "#c47434";
  const bb = (w, h, d, color, x, y, z, bevel) => bevelBox({
    w, h, d, color, bevel: bevel || Math.min(w, h, d) * 0.22, offset: { x, y, z }
  });
  const coinFace = (u, r, thick, face, glyphColor) => {
    const disc = lathe({
      profile: [[0.01 * u, -thick * u], [r * u, -thick * u], [r * u, thick * u], [0.01 * u, thick * u]],
      segments: 28, color: face
    });
    const rim = lathe({
      profile: [[r * 0.84 * u, thick * u], [r * 0.98 * u, thick * u], [r * 0.98 * u, (thick + 0.14) * u], [r * 0.84 * u, (thick + 0.14) * u]],
      segments: 28, color: GOLD_LT
    });
    const p = r / 5.2, z = (thick + 0.18) * u;
    const bar = (x0, x1, y0, y1) => box({
      w: (x1 - x0) * p * u, h: (y1 - y0) * p * u, d: 0.24 * u,
      offset: { x: (x0 + x1) / 2 * p * u, y: (y0 + y1) / 2 * p * u, z }, color: glyphColor
    });
    const glyph = merge(
      bar(-1.7, -0.6, -3.1, 3.1), bar(-1.7, 0.9, 2.1, 3.1), bar(-1.7, 1.1, -0.5, 0.5),
      bar(-1.7, 1.3, -3.1, -2.1), bar(0.9, 1.9, 0.5, 2.1), bar(1.1, 2.2, -2.1, -0.5),
      bar(-1.2, -0.6, 3.1, 4.1), bar(0.1, 0.7, 3.1, 4.1),
      bar(-1.2, -0.6, -4.1, -3.1), bar(0.1, 0.7, -4.1, -3.1)
    );
    return merge(forward(disc), forward(rim), glyph);
  };
  BL.characters.add({
    handle: "bitbybitbullish",
    joined: 1797838217, lastCommit: 1797838217,
    look: {
      build: "normal", height: 1.18, skin: "#c98a35", hair: "#4a2c0d", fur: "#2e1c0a",
      eyeColor: "#ff9a1f", eyeGlow: 0.55, bald: true, cleanShaven: true, noBrow: true, face: "none"
    },
    voice: {
      poke: "Bitcoin Bull. Hands off the horns.",
      idle: ["Bitcoin only.", "Remember why you bought.", "Stack sats. Stay humble.", "The bull does not blink.", "Patient money wins."]
    },
    dress: {
      torso(k, v) {
        v.fill(0, 8, 0, 9, 0, 5, k.color(GOLD));
        v.fill(0, 0, 5, 9, 0, 5, k.color(GOLD_DK));
        v.fill(8, 8, 5, 9, 0, 5, k.color(GOLD_DK));
        v.fill(1, 3, 7, 9, 5, 5, k.color(GOLD_LT));
        v.fill(5, 7, 7, 9, 5, 5, k.color(GOLD_LT));
        v.fill(4, 4, 5, 9, 5, 5, k.color(GOLD_DK));
        v.fill(2, 3, 5, 6, 5, 5, k.color("#bd7d28"));
        v.fill(5, 6, 5, 6, 5, 5, k.color("#bd7d28"));
        v.fill(0, 8, 4, 4, 0, 5, k.color(DARK));
        for (const x of [1, 3, 5, 7]) v.set(x, 4, 5, k.color(ORANGE));
        v.fill(0, 8, 0, 3, 0, 5, k.color(BRONZE));
        k.loin = [k.color(DARK), k.color(ORANGE)];
      },
      gear(k) {
        const arm = BL.models.makeVox();
        arm.fill(-1, 3, 0, 1, -1, 3, k.skinJ);
        arm.fill(0, 2, 2, 2, 0, 2, k.color(DARK));
        arm.fill(0, 2, 3, 5, 0, 2, k.color(GOLD_DK));
        arm.fill(0, 2, 6, 7, 0, 2, k.color(GOLD));
        arm.fill(-1, 3, 8, 10, -1, 3, k.color(GOLD));
        arm.fill(0, 2, 8, 10, 3, 3, k.color(GOLD_LT));
        k.parts.armR.geometry = k.parts.armL.geometry = k.vg(arm, { x: -1.5 * k.u, y: -11 * k.u, z: -1.5 * k.u });
        const leg = BL.models.makeVox();
        leg.fill(0, 3, 2, 4, 0, 3, k.color(GOLD_DK));
        leg.fill(0, 3, 4, 4, 3, 3, k.color(GOLD));
        leg.fill(0, 3, 0, 1, 0, 5, k.color(DARK));
        leg.fill(0, 3, 0, 0, 5, 5, k.color(ORANGE));
        leg.fill(1, 2, 1, 1, 5, 5, k.color(GOLD_LT));
        k.parts.legR.geometry = k.parts.legL.geometry = k.vg(leg, { x: -2 * k.u, y: -5 * k.u, z: -2.5 * k.u });
      },
      headgear(k) {
        const u = k.u, parts = [];
        for (const s of [-1, 1]) {
          parts.push(tube({
            rings: 20, segments: 10,
            path: (t) => ({
              x: s * (2.75 + Math.sin(t * Math.PI * 0.58) * 4.9) * u,
              y: (7.05 + t * 1.15 + Math.sin(t * Math.PI) * 0.55 + t * t * 5.15) * u,
              z: (-0.55 + Math.sin(t * Math.PI) * 0.35) * u
            }),
            radius: (t) => (1.32 - t * 1.13) * u,
            colorFn: (t) => t < 0.28 ? BRONZE : t < 0.58 ? GOLD_DK : t < 0.86 ? GOLD : GOLD_PALE
          }));
          const ear = bb(3.8 * u, 1.7 * u, 1.15 * u, GOLD_DK, 0, 0, 0, 0.42 * u);
          parts.push(moved(turnedZ(ear, s * -0.16), s * 4.9 * u, 5.8 * u, -0.25 * u));
          const inner = bb(2.6 * u, 0.92 * u, 0.42 * u, INNER, 0, 0, 0, 0.3 * u);
          parts.push(moved(turnedZ(inner, s * -0.16), s * 5.0 * u, 5.8 * u, 0.34 * u));
          const brow = bb(2.55 * u, 0.62 * u, 0.72 * u, BRONZE, 0, 0, 0, 0.24 * u);
          parts.push(moved(turnedZ(brow, s * 0.18), s * 1.95 * u, 4.72 * u, 3.62 * u));
          parts.push(bb(1.65 * u, 2.7 * u, 3.7 * u, GOLD_DK, s * 3.35 * u, 1.55 * u, 2.15 * u, 0.45 * u));
          parts.push(bb(1.15 * u, 0.78 * u, 0.55 * u, DARK, s * 1.42 * u, 0.72 * u, 6.98 * u, 0.34 * u));
        }
        parts.push(bb(5.9 * u, 1.55 * u, 5.7 * u, GOLD_DK, 0, 7.55 * u, 0.05 * u, 0.55 * u));
        parts.push(bb(4.7 * u, 0.95 * u, 4.9 * u, GOLD, 0, 8.25 * u, 0.15 * u, 0.42 * u));
        parts.push(bb(3.4 * u, 0.72 * u, 2.2 * u, BRONZE, 0, 8.82 * u, 0.35 * u, 0.32 * u));
        parts.push(bb(2.15 * u, 3.15 * u, 2.35 * u, GOLD, 0, 3.15 * u, 3.65 * u, 0.55 * u));
        parts.push(bb(6.15 * u, 3.45 * u, 2.5 * u, GOLD, 0, 0.55 * u, 4.55 * u, 0.72 * u));
        parts.push(bb(5.55 * u, 3.05 * u, 1.65 * u, MUZZLE, 0, 0.55 * u, 5.65 * u, 0.68 * u));
        parts.push(bb(5.05 * u, 2.7 * u, 1.05 * u, "#e3a94f", 0, 0.62 * u, 6.42 * u, 0.55 * u));
        parts.push(bb(3.25 * u, 0.55 * u, 0.72 * u, GOLD_LT, 0, 1.82 * u, 6.72 * u, 0.3 * u));
        parts.push(bb(2.65 * u, 0.48 * u, 0.52 * u, BRONZE, 0, -0.92 * u, 6.92 * u, 0.2 * u));
        for (const s of [-1, 1]) {
          const smile = bb(1.15 * u, 0.42 * u, 0.48 * u, BRONZE, 0, 0, 0, 0.18 * u);
          parts.push(moved(turnedZ(smile, s * -0.38), s * 1.72 * u, -0.72 * u, 6.82 * u));
        }
        parts.push(bb(3.7 * u, 1.25 * u, 2.7 * u, GOLD_DK, 0, -1.72 * u, 3.65 * u, 0.48 * u));
        addChild(k.parts.head, createNode({ geometry: merge(...parts) }));
      },
      extras(k) {
        const u = k.u, parts = [];
        for (const s of [-1, 1]) {
          parts.push(bb(3.65 * u, 2.15 * u, 4.75 * u, GOLD_DK, s * 4.85 * u, 8.05 * u, 0, 0.72 * u));
          parts.push(bb(3.05 * u, 1.05 * u, 4.05 * u, GOLD, s * 4.9 * u, 8.95 * u, 0.08 * u, 0.48 * u));
          parts.push(bb(3.25 * u, 2.55 * u, 0.85 * u, GOLD, s * 2.05 * u, 7.15 * u, 3.08 * u, 0.5 * u));
          parts.push(bb(2.55 * u, 0.62 * u, 0.55 * u, ORANGE, s * 2.05 * u, 5.72 * u, 3.22 * u, 0.24 * u));
        }
        parts.push(bb(5.4 * u, 1.65 * u, 3.9 * u, GOLD_DK, 0, 9.15 * u, -0.35 * u, 0.62 * u));
        parts.push(bb(3.15 * u, 3.35 * u, 0.72 * u, DARK, 0, 1.55 * u, 3.12 * u, 0.42 * u));
        parts.push(bb(3.35 * u, 0.52 * u, 0.82 * u, ORANGE, 0, 3.12 * u, 3.18 * u, 0.2 * u));
        parts.push(bb(1.15 * u, 0.52 * u, 0.82 * u, ORANGE, 0, 0.28 * u, 3.24 * u, 0.2 * u));
        addChild(k.parts.torso, createNode({ geometry: merge(...parts) }));
        const chain = tube({
          rings: 42, segments: 7,
          path: (t) => {
            const a = t * Math.PI * 2, front = Math.max(0, Math.cos(a));
            return {
              x: Math.sin(a) * 4.35 * u,
              y: (8.95 - front * front * 2.35) * u,
              z: (Math.cos(a) * 3.45 + 0.55) * u
            };
          },
          radius: () => 0.39 * u,
          colorFn: (t) => Math.floor(t * 28) % 2 ? GOLD_PALE : GOLD
        });
        addChild(k.parts.torso, createNode({ geometry: chain }));
        const pendant = createNode({ geometry: coinFace(u, 1.68, 0.34, GOLD, BRONZE) });
        pendant.position.x = 0; pendant.position.y = 5.35 * u; pendant.position.z = 4.28 * u;
        addChild(k.parts.torso, pendant);
        const tail = tube({
          rings: 14, segments: 7,
          path: (t) => ({ x: Math.sin(t * 2.05) * 0.72 * u, y: (3.55 - t * 6.55) * u, z: (-3.05 - Math.sin(t * Math.PI) * 1.35) * u }),
          radius: (t) => (0.46 - t * 0.2) * u,
          colorFn: () => GOLD_DK
        });
        const tuft = lathe({
          profile: [[0.01, -1.45], [0.72, -0.95], [0.92, 0.05], [0.62, 0.95], [0.01, 1.35]].map(([r, y]) => [r * u, y * u]),
          segments: 12, color: DARK
        });
        addChild(k.parts.torso, createNode({ geometry: merge(tail, moved(tuft, 0.64 * u, -3.85 * u, -3.08 * u)) }));
      },
      club(k) {
        const u = k.u;
        const empty = box({ w: 0.01 * u, h: 0.01 * u, d: 0.01 * u, color: GOLD, offset: { x: 0, y: 0, z: 0 } });
        return { default: empty, rest: { x: 0.24, z: 0.1 }, carry: { x: 0.95, z: 0 } };
      }
    }
  });
})();
