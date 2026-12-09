const SVG_NS = "http://www.w3.org/2000/svg";

function svgEl(tag, attrs = {}) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, String(v));
  }
  return el;
}

/**
 * Adds rich metallic gold, peacock teal, sapphire, and parchment gradients to an SVG.
 */
function addRoyalDefs(svg, prefix) {
  let defs = svg.querySelector("defs");
  if (!defs) {
    defs = svgEl("defs");
    svg.appendChild(defs);
  }

  const linearGrads = [
    {
      id: `${prefix}-gold`,
      x1: "0%",
      y1: "0%",
      x2: "100%",
      y2: "100%",
      stops: [
        ["0%", "#fff0be"],
        ["28%", "#e2bc57"],
        ["62%", "#a67822"],
        ["100%", "#f5df96"]
      ]
    },
    {
      id: `${prefix}-gold-dark`,
      x1: "0%",
      y1: "0%",
      x2: "0%",
      y2: "100%",
      stops: [
        ["0%", "#d9b14b"],
        ["55%", "#8e6216"],
        ["100%", "#593b09"]
      ]
    },
    {
      id: `${prefix}-barb`,
      x1: "0%",
      y1: "100%",
      x2: "100%",
      y2: "0%",
      stops: [
        ["0%", "#062c33"],
        ["45%", "#0d6464"],
        ["82%", "#1aa38b"],
        ["100%", "#d6b152"]
      ]
    },
    {
      id: `${prefix}-copper`,
      x1: "20%",
      y1: "0%",
      x2: "80%",
      y2: "100%",
      stops: [
        ["0%", "#f2cb72"],
        ["50%", "#b47824"],
        ["100%", "#5e3b0f"]
      ]
    },
    {
      id: `${prefix}-teal`,
      x1: "20%",
      y1: "0%",
      x2: "80%",
      y2: "100%",
      stops: [
        ["0%", "#42e3c8"],
        ["55%", "#12898d"],
        ["100%", "#07424c"]
      ]
    },
    {
      id: `${prefix}-sapphire`,
      x1: "25%",
      y1: "0%",
      x2: "75%",
      y2: "100%",
      stops: [
        ["0%", "#284ab5"],
        ["55%", "#111f59"],
        ["100%", "#070d2b"]
      ]
    },
    {
      id: `${prefix}-dhoti`,
      x1: "0%",
      y1: "0%",
      x2: "100%",
      y2: "100%",
      stops: [
        ["0%", "#ffe58a"],
        ["50%", "#e2a92e"],
        ["100%", "#a86b11"]
      ]
    },
    {
      id: `${prefix}-cushion`,
      x1: "0%",
      y1: "0%",
      x2: "0%",
      y2: "100%",
      stops: [
        ["0%", "#2ca8a8"],
        ["55%", "#116f75"],
        ["100%", "#073f47"]
      ]
    },
    {
      id: `${prefix}-skin`,
      x1: "30%",
      y1: "0%",
      x2: "70%",
      y2: "100%",
      stops: [
        ["0%", "#ffe7ca"],
        ["55%", "#e9be92"],
        ["100%", "#c89062"]
      ]
    }
  ];

  for (const g of linearGrads) {
    const lg = svgEl("linearGradient", {
      id: g.id,
      x1: g.x1,
      y1: g.y1,
      x2: g.x2,
      y2: g.y2
    });
    for (const [offset, color] of g.stops) {
      lg.appendChild(svgEl("stop", { offset, "stop-color": color }));
    }
    defs.appendChild(lg);
  }

  // Soft parchment radial gradient for the oval mirror
  const parch = svgEl("radialGradient", {
    id: `${prefix}-parchment`,
    cx: "50%",
    cy: "46%",
    r: "56%"
  });
  parch.appendChild(svgEl("stop", { offset: "0%", "stop-color": "#fffaf0" }));
  parch.appendChild(svgEl("stop", { offset: "72%", "stop-color": "#f6ecd8" }));
  parch.appendChild(svgEl("stop", { offset: "100%", "stop-color": "#e5d3b2" }));
  defs.appendChild(parch);
}

/**
 * Draws a sculpted peacock feather pointing along (0, 0) -> (0, -len).
 */
function buildPeacockFeather(prefix, { x = 0, y = 0, angle = 0, scale = 1, len = 140, curve = 8, barbs = 18 } = {}) {
  const g = svgEl("g", {
    transform: `translate(${x}, ${y}) rotate(${angle}) scale(${scale})`
  });

  const tipX = curve;
  const tipY = -len;
  const ctrlX = curve * 0.4;
  const ctrlY = -len * 0.55;

  // Barbs fanning along stem
  for (let i = 2; i <= barbs; i++) {
    const t = i / barbs;
    const mt = 1 - t;
    const sx = mt * mt * 0 + 2 * mt * t * ctrlX + t * t * tipX;
    const sy = mt * mt * 0 + 2 * mt * t * ctrlY + t * t * (tipY + 26);
    const spread = (8 + Math.sin(Math.pow(t, 0.75) * Math.PI) * 26) * (len / 140);
    const rise = (12 + t * 14) * (len / 140);
    const op = (0.45 + t * 0.45).toFixed(2);

    g.appendChild(
      svgEl("path", {
        d: `M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${(sx - spread * 0.55).toFixed(1)} ${(sy - rise * 0.55).toFixed(1)} ${(sx - spread).toFixed(1)} ${(sy - rise).toFixed(1)}`,
        fill: "none",
        stroke: `url(#${prefix}-barb)`,
        "stroke-width": "1.3",
        "stroke-linecap": "round",
        opacity: op
      })
    );
    g.appendChild(
      svgEl("path", {
        d: `M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${(sx + spread * 0.55).toFixed(1)} ${(sy - rise * 0.55).toFixed(1)} ${(sx + spread).toFixed(1)} ${(sy - rise).toFixed(1)}`,
        fill: "none",
        stroke: `url(#${prefix}-barb)`,
        "stroke-width": "1.3",
        "stroke-linecap": "round",
        opacity: op
      })
    );
  }

  // Stem
  g.appendChild(
    svgEl("path", {
      d: `M 0 0 Q ${ctrlX} ${ctrlY} ${tipX} ${tipY + 24}`,
      fill: "none",
      stroke: `url(#${prefix}-gold)`,
      "stroke-width": "1.8",
      "stroke-linecap": "round"
    })
  );

  // Eye (ocellus) at tip
  const eye = svgEl("g", { transform: `translate(${tipX}, ${tipY + 12})` });

  for (let a = -140; a <= 140; a += 20) {
    const rad = ((a - 90) * Math.PI) / 180;
    eye.appendChild(
      svgEl("line", {
        x1: (Math.cos(rad) * 14).toFixed(1),
        y1: (Math.sin(rad) * 17).toFixed(1),
        x2: (Math.cos(rad) * 28).toFixed(1),
        y2: (Math.sin(rad) * 33).toFixed(1),
        stroke: Math.abs(a) % 40 === 0 ? "#e2bc57" : "#158f82",
        "stroke-width": "1.05",
        opacity: "0.78"
      })
    );
  }

  eye.appendChild(
    svgEl("ellipse", {
      cx: 0,
      cy: 0,
      rx: 17,
      ry: 21,
      fill: `url(#${prefix}-copper)`,
      stroke: "#f7e3a1",
      "stroke-width": "0.6"
    })
  );
  eye.appendChild(svgEl("ellipse", { cx: 0, cy: 1, rx: 13.5, ry: 17, fill: "#0f7a66" }));
  eye.appendChild(svgEl("ellipse", { cx: 0, cy: 1.5, rx: 10.2, ry: 13.5, fill: `url(#${prefix}-teal)` }));
  eye.appendChild(
    svgEl("path", {
      d: "M 0 -8.5 C 5.8 -8.5 8.5 -2.5 7 3.2 C 5.8 7 2.5 9 0 5.5 C -2.5 9 -5.8 7 -7 3.2 C -8.5 -2.5 -5.8 -8.5 0 -8.5 Z",
      fill: `url(#${prefix}-sapphire)`
    })
  );
  eye.appendChild(
    svgEl("ellipse", {
      cx: -2.8,
      cy: -3.5,
      rx: 1.7,
      ry: 1.1,
      transform: "rotate(-20 -2.8 -3.5)",
      fill: "#fff5d2",
      opacity: "0.9"
    })
  );

  g.appendChild(eye);
  return g;
}

/**
 * Scene 1: Renders the lush symmetrical peacock-feather double doors + central lotus medallion.
 */
function renderPeacockDoors() {
  const leftSvg = document.getElementById("door-left-svg");
  const rightSvg = document.getElementById("door-right-svg");

  addRoyalDefs(leftSvg, "dL");
  addRoyalDefs(rightSvg, "dR");

  function populateDoor(svg, prefix, isRight) {
    // Rich dark emerald door surface
    svg.appendChild(
      svgEl("rect", {
        x: 0,
        y: 0,
        width: 260,
        height: 880,
        fill: "#072b32"
      })
    );

    // Subtle vertical embossed gold panel lines
    svg.appendChild(
      svgEl("rect", {
        x: isRight ? 10 : 8,
        y: 12,
        width: 242,
        height: 856,
        fill: "none",
        stroke: `url(#${prefix}-gold-dark)`,
        "stroke-width": "2.4",
        opacity: "0.75"
      })
    );

    // Dense cascading peacock feathers fanned across the door (mirrored cleanly)
    const rows = [
      { y: 125, xs: [228, 152, 72], angles: [-30, -45, -58], scale: 1.05 },
      { y: 235, xs: [232, 148, 62], angles: [-24, -40, -52], scale: 1.12 },
      { y: 345, xs: [236, 156, 70], angles: [-18, -34, -48], scale: 1.16 },
      { y: 455, xs: [230, 146, 62], angles: [-22, -38, -50], scale: 1.18 },
      { y: 565, xs: [232, 152, 68], angles: [-18, -32, -46], scale: 1.15 },
      { y: 675, xs: [228, 145, 62], angles: [-16, -28, -42], scale: 1.12 },
      { y: 785, xs: [232, 150, 66], angles: [-12, -24, -36], scale: 1.08 },
      { y: 878, xs: [220, 134, 48], angles: [-8, -18, -28], scale: 1.05 }
    ];

    const featherLayer = svgEl("g");
    for (const row of rows) {
      row.xs.forEach((rawX, idx) => {
        const x = isRight ? 260 - rawX : rawX;
        const angle = isRight ? -row.angles[idx] : row.angles[idx];
        const curve = isRight ? -8 : 8;
        featherLayer.appendChild(
          buildPeacockFeather(prefix, {
            x,
            y: row.y,
            angle,
            scale: row.scale,
            len: 128,
            curve,
            barbs: 15
          })
        );
      });
    }
    svg.appendChild(featherLayer);

    // Sculpted gold border molding along the center seam
    const seamX = isRight ? 0 : 252;
    svg.appendChild(
      svgEl("rect", {
        x: seamX,
        y: 0,
        width: 8,
        height: 880,
        fill: `url(#${prefix}-gold)`
      })
    );

    // Ornate gold floral scrolls along the center seam
    for (let y = 90; y <= 790; y += 116) {
      const cx = isRight ? 16 : 244;
      const dir = isRight ? 1 : -1;
      svg.appendChild(
        svgEl("path", {
          d: `M ${cx - dir * 8} ${y - 26} Q ${cx + dir * 24} ${y - 12} ${cx + dir * 8} ${y} Q ${cx + dir * 24} ${y + 12} ${cx - dir * 8} ${y + 26}`,
          fill: "none",
          stroke: `url(#${prefix}-gold)`,
          "stroke-width": "2.6",
          opacity: "0.85"
        })
      );
    }
  }

  populateDoor(leftSvg, "dL", false);
  populateDoor(rightSvg, "dR", true);

  // Golden lotus petals behind the clickable S V circle
  const lotusSvg = document.querySelector(".lotus-backplate");
  addRoyalDefs(lotusSvg, "lot");
  const petalCount = 16;
  for (let i = 0; i < petalCount; i++) {
    const deg = (i * 360) / petalCount;
    const isOuter = i % 2 === 0;
    const p = svgEl("path", {
      d: isOuter
        ? "M 110 6 C 122 32 124 58 110 74 C 96 58 98 32 110 6 Z"
        : "M 110 18 C 119 40 120 60 110 74 C 100 60 101 40 110 18 Z",
      fill: `url(#lot-gold${isOuter ? "" : "-dark"})`,
      stroke: "#fff2c2",
      "stroke-width": "0.8",
      transform: `rotate(${deg} 110 110)`
    });
    lotusSvg.appendChild(p);
  }
}

/**
 * Scene 2: Renders Lord Ganesha seated gracefully on the peacock-feather circular jhoola swing.
 */
function renderGaneshaSwing() {
  const svg = document.getElementById("ganesha-swing-svg");
  addRoyalDefs(svg, "gan");

  // Top hanging gold chain
  for (let y = 0; y < 148; y += 16) {
    svg.appendChild(
      svgEl("ellipse", {
        cx: 230,
        cy: y + 8,
        rx: 4.5,
        ry: 8.5,
        fill: "none",
        stroke: "url(#gan-gold)",
        "stroke-width": "2.6"
      })
    );
  }

  // Diagonal support chains to the ring
  svg.appendChild(
    svgEl("line", {
      x1: 230,
      y1: 146,
      x2: 112,
      y2: 392,
      stroke: "url(#gan-gold)",
      "stroke-width": "2.4",
      "stroke-dasharray": "5 3"
    })
  );
  svg.appendChild(
    svgEl("line", {
      x1: 230,
      y1: 146,
      x2: 348,
      y2: 392,
      stroke: "url(#gan-gold)",
      "stroke-width": "2.4",
      "stroke-dasharray": "5 3"
    })
  );

  const cx = 230;
  const cy = 408;
  const ringR = 168;

  // Radiating peacock feathers around the circular jhoola
  const feathersGroup = svgEl("g");
  for (let deg = -58; deg <= 58; deg += 14.5) {
    const rad = ((deg - 90) * Math.PI) / 180;
    const bx = cx + Math.cos(rad) * (ringR - 6);
    const by = cy + Math.sin(rad) * (ringR - 6);
    feathersGroup.appendChild(
      buildPeacockFeather("gan", {
        x: bx,
        y: by,
        angle: deg,
        scale: 0.72,
        len: 120,
        curve: deg * 0.1,
        barbs: 13
      })
    );
  }
  for (let deg = 128; deg <= 232; deg += 13) {
    const rad = ((deg - 90) * Math.PI) / 180;
    const bx = cx + Math.cos(rad) * (ringR - 4);
    const by = cy + Math.sin(rad) * (ringR - 4);
    feathersGroup.appendChild(
      buildPeacockFeather("gan", {
        x: bx,
        y: by,
        angle: deg,
        scale: 0.66,
        len: 112,
        curve: 0,
        barbs: 12
      })
    );
  }
  svg.appendChild(feathersGroup);

  // Outer & inner sculpted gold circular swing frame
  svg.appendChild(
    svgEl("circle", {
      cx,
      cy,
      r: ringR,
      fill: "none",
      stroke: "url(#gan-gold)",
      "stroke-width": "13"
    })
  );
  svg.appendChild(
    svgEl("circle", {
      cx,
      cy,
      r: ringR - 11,
      fill: "none",
      stroke: "#0c4b52",
      "stroke-width": "4"
    })
  );
  svg.appendChild(
    svgEl("circle", {
      cx,
      cy,
      r: ringR + 8,
      fill: "none",
      stroke: "url(#gan-gold-dark)",
      "stroke-width": "2.2",
      "stroke-dasharray": "4 6"
    })
  );

  // Peacock-teal silk swing seat & bolsters
  svg.appendChild(
    svgEl("path", {
      d: "M 106 472 Q 230 526 354 472 L 340 502 Q 230 552 120 502 Z",
      fill: "url(#gan-cushion)",
      stroke: "url(#gan-gold)",
      "stroke-width": "2.2"
    })
  );
  svg.appendChild(
    svgEl("ellipse", {
      cx: 128,
      cy: 472,
      rx: 26,
      ry: 16,
      transform: "rotate(16 128 472)",
      fill: "url(#gan-cushion)",
      stroke: "url(#gan-gold)",
      "stroke-width": "1.6"
    })
  );
  svg.appendChild(
    svgEl("ellipse", {
      cx: 332,
      cy: 472,
      rx: 26,
      ry: 16,
      transform: "rotate(-16 332 472)",
      fill: "url(#gan-cushion)",
      stroke: "url(#gan-gold)",
      "stroke-width": "1.6"
    })
  );

  // Lord Ganesha Seated Idol
  const ganesha = svgEl("g", { transform: "translate(230, 392)" });

  // Radiant golden halo behind Ganesha
  ganesha.appendChild(
    svgEl("circle", {
      cx: 0,
      cy: -54,
      r: 56,
      fill: "rgba(255, 224, 130, 0.28)",
      stroke: "url(#gan-gold)",
      "stroke-width": "1.5",
      "stroke-dasharray": "3 4"
    })
  );

  // Upper Arms (Left & Right)
  ganesha.appendChild(
    svgEl("path", {
      d: "M -28 -18 Q -68 -36 -74 -66 Q -62 -72 -56 -58 Q -50 -40 -22 -28 Z",
      fill: "url(#gan-skin)",
      stroke: "#a8744b",
      "stroke-width": "0.9"
    })
  );
  ganesha.appendChild(
    svgEl("path", {
      d: "M 28 -18 Q 68 -36 74 -66 Q 62 -72 56 -58 Q 50 -40 22 -28 Z",
      fill: "url(#gan-skin)",
      stroke: "#a8744b",
      "stroke-width": "0.9"
    })
  );
  // Lotus / sacred emblems in upper hands
  ganesha.appendChild(svgEl("circle", { cx: -67, cy: -72, r: 9, fill: "#d96b86", stroke: "url(#gan-gold)", "stroke-width": "1.4" }));
  ganesha.appendChild(svgEl("circle", { cx: 67, cy: -72, r: 9, fill: "#d96b86", stroke: "url(#gan-gold)", "stroke-width": "1.4" }));

  // Lower Blessing Arm (Right - viewer's left) & Modak Arm (Left - viewer's right)
  ganesha.appendChild(
    svgEl("path", {
      d: "M -32 -2 Q -68 18 -64 46 Q -54 52 -46 42 Q -46 24 -24 12 Z",
      fill: "url(#gan-skin)",
      stroke: "#a8744b",
      "stroke-width": "0.9"
    })
  );
  ganesha.appendChild(
    svgEl("path", {
      d: "M 32 -2 Q 66 20 62 46 Q 50 52 44 42 Q 44 24 24 12 Z",
      fill: "url(#gan-skin)",
      stroke: "#a8744b",
      "stroke-width": "0.9"
    })
  );
  // Gold bowl of modaks in lower right hand
  ganesha.appendChild(
    svgEl("path", {
      d: "M 42 46 Q 56 58 68 46 Z",
      fill: "url(#gan-gold)"
    })
  );
  ganesha.appendChild(svgEl("circle", { cx: 55, cy: 42, r: 5.5, fill: "#f6c95e" }));

  // Crossed legs & golden saffron silk dhoti
  ganesha.appendChild(
    svgEl("path", {
      d: "M -58 62 Q -52 28 -18 30 L 18 30 Q 52 28 58 62 Q 42 88 0 88 Q -42 88 -58 62 Z",
      fill: "url(#gan-dhoti)",
      stroke: "#8f5b0d",
      "stroke-width": "1.2"
    })
  );
  // Dhoti pleats & sash
  ganesha.appendChild(
    svgEl("path", {
      d: "M -14 34 L -18 86 M 0 32 L 0 88 M 14 34 L 18 86",
      stroke: "#b57415",
      "stroke-width": "1.3",
      opacity: "0.7"
    })
  );

  // Torso
  ganesha.appendChild(
    svgEl("ellipse", {
      cx: 0,
      cy: 6,
      rx: 38,
      ry: 34,
      fill: "url(#gan-skin)",
      stroke: "#a8744b",
      "stroke-width": "1"
    })
  );
  // Sacred thread & gold necklace
  ganesha.appendChild(
    svgEl("path", {
      d: "M -24 -20 Q 0 18 28 32",
      fill: "none",
      stroke: "#fff0be",
      "stroke-width": "2"
    })
  );
  ganesha.appendChild(
    svgEl("path", {
      d: "M -22 -24 Q 0 -6 22 -24",
      fill: "none",
      stroke: "url(#gan-gold)",
      "stroke-width": "4.5",
      "stroke-linecap": "round"
    })
  );

  // Large Elephant Ears
  ganesha.appendChild(
    svgEl("path", {
      d: "M -22 -64 Q -56 -72 -58 -40 Q -54 -18 -26 -24 Z",
      fill: "url(#gan-skin)",
      stroke: "#a8744b",
      "stroke-width": "1"
    })
  );
  ganesha.appendChild(
    svgEl("path", {
      d: "M 22 -64 Q 56 -72 58 -40 Q 54 -18 26 -24 Z",
      fill: "url(#gan-skin)",
      stroke: "#a8744b",
      "stroke-width": "1"
    })
  );

  // Head
  ganesha.appendChild(
    svgEl("ellipse", {
      cx: 0,
      cy: -50,
      rx: 28,
      ry: 27,
      fill: "url(#gan-skin)",
      stroke: "#a8744b",
      "stroke-width": "1"
    })
  );

  // Ornate Golden Crown (Mukut)
  ganesha.appendChild(
    svgEl("path", {
      d: "M -23 -68 L -18 -96 L -8 -88 L 0 -114 L 8 -88 L 18 -96 L 23 -68 Q 0 -62 -23 -68 Z",
      fill: "url(#gan-gold)",
      stroke: "#7c520d",
      "stroke-width": "1"
    })
  );
  ganesha.appendChild(svgEl("circle", { cx: 0, cy: -84, r: 4.5, fill: "#138c8d", stroke: "#fff2c2", "stroke-width": "1" }));

  // Serene eyes & vermilion tilak
  ganesha.appendChild(
    svgEl("path", {
      d: "M -14 -52 Q -10 -56 -6 -52 M 6 -52 Q 10 -56 14 -52",
      fill: "none",
      stroke: "#4a2a14",
      "stroke-width": "1.8",
      "stroke-linecap": "round"
    })
  );
  ganesha.appendChild(
    svgEl("path", {
      d: "M 0 -64 L 0 -55",
      stroke: "#c93b2b",
      "stroke-width": "2.4",
      "stroke-linecap": "round"
    })
  );

  // Tusks
  ganesha.appendChild(
    svgEl("path", {
      d: "M -12 -38 Q -20 -28 -16 -22 Q -10 -24 -7 -34 Z",
      fill: "#fff9ec",
      stroke: "#d8c39b",
      "stroke-width": "0.8"
    })
  );
  ganesha.appendChild(
    svgEl("path", {
      d: "M 12 -38 Q 18 -31 15 -27 Q 10 -28 8 -34 Z",
      fill: "#fff9ec",
      stroke: "#d8c39b",
      "stroke-width": "0.8"
    })
  );

  // Graceful Curved Trunk
  ganesha.appendChild(
    svgEl("path", {
      d: "M -7 -46 Q -6 -18 4 -10 Q 16 -4 14 10 Q 12 18 4 14 Q 6 6 0 2 Q -12 -6 -13 -32 Z",
      fill: "url(#gan-skin)",
      stroke: "#a8744b",
      "stroke-width": "1"
    })
  );

  svg.appendChild(ganesha);
}

/**
 * Scene 3: Renders the ornate oval peacock-feather & gold frame around the blank ivory center.
 */
function renderOvalInvitationFrame() {
  const svg = document.getElementById("oval-frame-svg");
  addRoyalDefs(svg, "ovl");

  const cx = 250;
  const cy = 382;
  const rx = 182;
  const ry = 270;

  // Perimeter radiating peacock feathers around the entire oval
  const featherRing = svgEl("g");
  const count = 34;
  for (let i = 0; i < count; i++) {
    const theta = (i / count) * Math.PI * 2 - Math.PI / 2;
    const px = cx + Math.cos(theta) * (rx + 2);
    const py = cy + Math.sin(theta) * (ry + 2);

    // Outward normal angle of an ellipse
    const nx = Math.cos(theta) / rx;
    const ny = Math.sin(theta) / ry;
    const angleDeg = (Math.atan2(ny, nx) * 180) / Math.PI + 90;

    // Slightly larger feather crown at top & bottom
    const isApex = Math.abs(Math.sin(theta)) > 0.88;
    featherRing.appendChild(
      buildPeacockFeather("ovl", {
        x: px,
        y: py,
        angle: angleDeg,
        scale: isApex ? 0.62 : 0.48,
        len: isApex ? 112 : 95,
        curve: 0,
        barbs: 11
      })
    );
  }
  svg.appendChild(featherRing);

  // Sculpted outer gold scrollwork ring
  svg.appendChild(
    svgEl("ellipse", {
      cx,
      cy,
      rx: rx + 10,
      ry: ry + 10,
      fill: "none",
      stroke: "url(#ovl-gold-dark)",
      "stroke-width": "5"
    })
  );

  // Cream-ivory parchment oval background
  svg.appendChild(
    svgEl("ellipse", {
      cx,
      cy,
      rx,
      ry,
      fill: "url(#ovl-parchment)",
      stroke: "url(#ovl-gold)",
      "stroke-width": "9"
    })
  );

  // Delicate inner antique-gold bezel
  svg.appendChild(
    svgEl("ellipse", {
      cx,
      cy,
      rx: rx - 11,
      ry: ry - 11,
      fill: "none",
      stroke: "url(#ovl-gold-dark)",
      "stroke-width": "1.6",
      opacity: "0.75"
    })
  );

  // Top & Bottom ornate gold medallions
  [cy - ry - 4, cy + ry + 4].forEach((my) => {
    svg.appendChild(
      svgEl("circle", {
        cx,
        cy: my,
        r: 13,
        fill: "#0d5760",
        stroke: "url(#ovl-gold)",
        "stroke-width": "3.5"
      })
    );
    svg.appendChild(svgEl("circle", { cx, cy: my, r: 5, fill: "#32d6bd" }));
  });
}

/**
 * Scene 3 Courtyard Props: Hanging brass temple bells + potted palms & flickering diyas.
 */
function renderTempleProps() {
  ["bell-left-svg", "bell-right-svg"].forEach((id, idx) => {
    const svg = document.getElementById(id);
    const p = `bl${idx}`;
    addRoyalDefs(svg, p);

    svg.appendChild(
      svgEl("line", {
        x1: 55,
        y1: 0,
        x2: 55,
        y2: 64,
        stroke: `url(#${p}-gold)`,
        "stroke-width": "3",
        "stroke-dasharray": "6 3"
      })
    );
    svg.appendChild(
      svgEl("circle", {
        cx: 55,
        cy: 66,
        r: 7,
        fill: `url(#${p}-gold)`
      })
    );
    svg.appendChild(
      svgEl("path", {
        d: "M 55 70 C 34 72 28 102 22 126 L 88 126 C 82 102 76 72 55 70 Z",
        fill: `url(#${p}-gold)`,
        stroke: "#6e4a0d",
        "stroke-width": "1.2"
      })
    );
    svg.appendChild(
      svgEl("ellipse", {
        cx: 55,
        cy: 127,
        rx: 34,
        ry: 6,
        fill: `url(#${p}-gold-dark)`
      })
    );
    svg.appendChild(svgEl("circle", { cx: 55, cy: 135, r: 6, fill: `url(#${p}-gold)` }));
  });

  ["decor-left-svg", "decor-right-svg"].forEach((id, idx) => {
    const svg = document.getElementById(id);
    const p = `dc${idx}`;
    addRoyalDefs(svg, p);

    // Potted Palm Silhouette
    const palmX = idx === 0 ? 48 : 122;
    const palmFronds = [-46, -24, -4, 18, 42];
    for (const ang of palmFronds) {
      svg.appendChild(
        svgEl("path", {
          d: `M ${palmX} 165 Q ${palmX + ang * 0.7} 105 ${palmX + ang * 1.45} 62 Q ${palmX + ang * 0.4} 102 ${palmX} 165 Z`,
          fill: "#174837",
          opacity: "0.9"
        })
      );
    }
    svg.appendChild(
      svgEl("path", {
        d: `M ${palmX - 24} 162 L ${palmX + 24} 162 L ${palmX + 18} 208 L ${palmX - 18} 208 Z`,
        fill: "#6b4728",
        stroke: "#9e703a",
        "stroke-width": "1.5"
      })
    );

    // Ornate Brass Diya (Oil Lamp)
    const diyaX = idx === 0 ? 114 : 56;
    // Warm glow halo
    svg.appendChild(
      svgEl("circle", {
        cx: diyaX,
        cy: 162,
        r: 28,
        fill: "rgba(255, 204, 92, 0.28)",
        class: "diya-glow"
      })
    );
    // Flame
    svg.appendChild(
      svgEl("path", {
        d: `M ${diyaX} 142 C ${diyaX + 7} 154 ${diyaX + 6} 166 ${diyaX} 168 C ${diyaX - 6} 166 ${diyaX - 7} 154 ${diyaX} 142 Z`,
        fill: "#ffd86b",
        stroke: "#ff9b21",
        "stroke-width": "1.2",
        class: "diya-flame"
      })
    );
    // Brass bowl & stand
    svg.appendChild(
      svgEl("path", {
        d: `M ${diyaX - 20} 170 Q ${diyaX} 188 ${diyaX + 20} 170 Z`,
        fill: `url(#${p}-gold)`
      })
    );
    svg.appendChild(
      svgEl("path", {
        d: `M ${diyaX - 5} 180 L ${diyaX + 5} 180 L ${diyaX + 12} 206 L ${diyaX - 12} 206 Z`,
        fill: `url(#${p}-gold-dark)`
      })
    );
  });
}

window.PeacockArtwork = {
  renderPeacockDoors,
  renderGaneshaSwing,
  renderOvalInvitationFrame,
  renderTempleProps
};
