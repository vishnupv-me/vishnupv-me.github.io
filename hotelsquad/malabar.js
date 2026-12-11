// Malabar Hotel | restaurant geometry and textures from kerala_hotel_3d.html.
// Local metres. The front wall is at +7, facing Ravi's store across the road.
export function buildHotel(THREE,scene,compact,mainTables,familyTables){
    const ROOM = {
      W: 18,
      D: 14,
      H: 3.5,
      HALF_W: 9,
      HALF_D: 7,
      WALL_T: 0.22,
      EYE_H: 1.62,
      PLAYER_R: 0.34,
    };
    function makeCanvasTex(w, h, drawFn, repeatX = 1, repeatY = 1, isColor = true) {
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      drawFn(ctx, w, h);
      const tex = new THREE.CanvasTexture(canvas);
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(repeatX, repeatY);
      tex.anisotropy = 4;
      if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    }

    const Textures = {
      // Polished vitrified / speckled granite floor for Non-AC Hall
      vitrifiedFloor() {
        return makeCanvasTex(512, 512, (ctx, w, h) => {
          ctx.fillStyle = '#e7e1d5';
          ctx.fillRect(0, 0, w, h);
          // Subtle speckled granite flecks
          for (let i = 0; i < 2400; i++) {
            const x = Math.random() * w;
            const y = Math.random() * h;
            const r = 0.7 + Math.random() * 1.8;
            ctx.fillStyle = i % 3 === 0 ? 'rgba(130,118,104,0.16)' : (i % 3 === 1 ? 'rgba(255,255,255,0.35)' : 'rgba(92,84,74,0.10)');
            ctx.beginPath();
            ctx.arc(x, y, r, 0, Math.PI * 2);
            ctx.fill();
          }
          // 2x2 tile grout lines
          ctx.strokeStyle = 'rgba(120, 112, 102, 0.42)';
          ctx.lineWidth = 3;
          ctx.strokeRect(1.5, 1.5, w / 2 - 3, h / 2 - 3);
          ctx.strokeRect(w / 2 + 1.5, 1.5, w / 2 - 3, h / 2 - 3);
          ctx.strokeRect(1.5, h / 2 + 1.5, w / 2 - 3, h / 2 - 3);
          ctx.strokeRect(w / 2 + 1.5, h / 2 + 1.5, w / 2 - 3, h / 2 - 3);
        }, 9, 7);
      },

      // Warm wood-look tile for AC Family Room
      acFloor() {
        return makeCanvasTex(512, 512, (ctx, w, h) => {
          ctx.fillStyle = '#b99b7b';
          ctx.fillRect(0, 0, w, h);
          const rows = 4;
          const rh = h / rows;
          for (let r = 0; r < rows; r++) {
            ctx.fillStyle = r % 2 === 0 ? '#be9f7e' : '#b29170';
            ctx.fillRect(0, r * rh, w, rh);
            // Wood grain streaks
            for (let g = 0; g < 36; g++) {
              ctx.strokeStyle = `rgba(92, 62, 34, ${0.06 + Math.random() * 0.08})`;
              ctx.lineWidth = 1 + Math.random() * 2;
              const y = r * rh + Math.random() * rh;
              ctx.beginPath();
              ctx.moveTo(0, y);
              ctx.bezierCurveTo(w * 0.3, y + (Math.random() - 0.5) * 6, w * 0.7, y + (Math.random() - 0.5) * 6, w, y);
              ctx.stroke();
            }
            ctx.strokeStyle = 'rgba(70, 48, 28, 0.42)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(0, r * rh);
            ctx.lineTo(w, r * rh);
            ctx.stroke();
            const splitX = (r % 2 === 0 ? 0.35 : 0.7) * w;
            ctx.beginPath();
            ctx.moveTo(splitX, r * rh);
            ctx.lineTo(splitX, (r + 1) * rh);
            ctx.stroke();
          }
        }, 5, 4);
      },

      // Anti-skid dark grey floor tiles for Kitchen
      kitchenFloor() {
        return makeCanvasTex(512, 512, (ctx, w, h) => {
          ctx.fillStyle = '#3d434a';
          ctx.fillRect(0, 0, w, h);
          // Anti-skid micro bumps
          for (let y = 8; y < h; y += 16) {
            for (let x = 8; x < w; x += 16) {
              ctx.fillStyle = 'rgba(255,255,255,0.05)';
              ctx.fillRect(x, y, 4, 4);
              ctx.fillStyle = 'rgba(0,0,0,0.16)';
              ctx.fillRect(x + 2, y + 2, 3, 3);
            }
          }
          // 4x4 tile grout
          ctx.strokeStyle = '#252a30';
          ctx.lineWidth = 4;
          for (let i = 0; i <= 4; i++) {
            const p = (i * w) / 4;
            ctx.beginPath(); ctx.moveTo(p, 0); ctx.lineTo(p, h); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(0, p); ctx.lineTo(w, p); ctx.stroke();
          }
        }, 6, 5);
      },

      // Glossy white ceramic tiles for Kitchen walls
      kitchenWallTiles() {
        return makeCanvasTex(512, 512, (ctx, w, h) => {
          ctx.fillStyle = '#f4f7f9';
          ctx.fillRect(0, 0, w, h);
          const cols = 4, rows = 6;
          const cw = w / cols, ch = h / rows;
          for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
              const shade = 242 + Math.floor(Math.random() * 8);
              ctx.fillStyle = `rgb(${shade}, ${shade + 2}, ${shade + 4})`;
              ctx.fillRect(c * cw + 2, r * ch + 2, cw - 4, ch - 4);
            }
          }
          ctx.strokeStyle = '#cbd5e1';
          ctx.lineWidth = 3;
          for (let c = 0; c <= cols; c++) {
            ctx.beginPath(); ctx.moveTo(c * cw, 0); ctx.lineTo(c * cw, h); ctx.stroke();
          }
          for (let r = 0; r <= rows; r++) {
            ctx.beginPath(); ctx.moveTo(0, r * ch); ctx.lineTo(w, r * ch); ctx.stroke();
          }
        }, 6, 3);
      },

      // Half-height ceramic dado tile for Non-AC Dining Hall
      dadoTiles() {
        return makeCanvasTex(512, 512, (ctx, w, h) => {
          ctx.fillStyle = '#d6d0c4';
          ctx.fillRect(0, 0, w, h);
          const cols = 4, rows = 4;
          const cw = w / cols, ch = h / rows;
          for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
              ctx.fillStyle = (r + c) % 2 === 0 ? '#dfd8cb' : '#d8d0c2';
              ctx.fillRect(c * cw + 2, r * ch + 2, cw - 4, ch - 4);
            }
          }
          // Decorative border band along top
          ctx.fillStyle = '#8b5e3c';
          ctx.fillRect(0, 0, w, 26);
          ctx.fillStyle = '#d4a359';
          ctx.fillRect(0, 26, w, 10);
          ctx.strokeStyle = '#aba294';
          ctx.lineWidth = 2.5;
          for (let c = 0; c <= cols; c++) {
            ctx.beginPath(); ctx.moveTo(c * cw, 36); ctx.lineTo(c * cw, h); ctx.stroke();
          }
          for (let r = 1; r <= rows; r++) {
            ctx.beginPath(); ctx.moveTo(0, r * ch); ctx.lineTo(w, r * ch); ctx.stroke();
          }
        }, 8, 1);
      },

      // Handwash mosaic backsplash
      handwashMosaic() {
        return makeCanvasTex(256, 256, (ctx, w, h) => {
          ctx.fillStyle = '#cbd5e1';
          ctx.fillRect(0, 0, w, h);
          const palette = ['#e0f2fe', '#bae6fd', '#f0f9ff', '#7dd3fc', '#e2e8f0'];
          const n = 8, s = w / n;
          for (let r = 0; r < n; r++) {
            for (let c = 0; c < n; c++) {
              ctx.fillStyle = palette[(r * 3 + c * 7) % palette.length];
              ctx.fillRect(c * s + 2, r * s + 2, s - 4, s - 4);
            }
          }
        }, 3, 2);
      },

      // Wood grain (rich teak / walnut)
      woodGrain(baseHex = '#6b4226', darkHex = '#422512', repX = 1, repY = 1) {
        return makeCanvasTex(512, 512, (ctx, w, h) => {
          ctx.fillStyle = baseHex;
          ctx.fillRect(0, 0, w, h);
          for (let i = 0; i < 160; i++) {
            ctx.strokeStyle = i % 2 === 0 ? darkHex : 'rgba(255,220,175,0.08)';
            ctx.globalAlpha = 0.14 + Math.random() * 0.22;
            ctx.lineWidth = 1 + Math.random() * 3.5;
            const y = Math.random() * h;
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.bezierCurveTo(w * 0.33, y + (Math.random() - 0.5) * 20, w * 0.66, y + (Math.random() - 0.5) * 20, w, y);
            ctx.stroke();
          }
          ctx.globalAlpha = 1;
        }, repX, repY);
      },

      // Vertical wood slats for AC Family Room accent wall
      woodSlats() {
        return makeCanvasTex(512, 512, (ctx, w, h) => {
          ctx.fillStyle = '#23170e';
          ctx.fillRect(0, 0, w, h);
          const slats = 12;
          const sw = w / slats;
          for (let i = 0; i < slats; i++) {
            const x = i * sw;
            const grad = ctx.createLinearGradient(x, 0, x + sw - 7, 0);
            grad.addColorStop(0, '#7c4d2b');
            grad.addColorStop(0.5, '#925d36');
            grad.addColorStop(1, '#633c20');
            ctx.fillStyle = grad;
            ctx.fillRect(x + 3, 0, sw - 7, h);
            // Subtle vertical grain
            ctx.fillStyle = 'rgba(40, 20, 8, 0.14)';
            ctx.fillRect(x + sw * 0.35, 0, 2, h);
            ctx.fillRect(x + sw * 0.62, 0, 1.5, h);
          }
        }, 4, 1);
      },

      // Black Galaxy Granite for Cash Counter top
      blackGranite() {
        return makeCanvasTex(256, 256, (ctx, w, h) => {
          ctx.fillStyle = '#181a1d';
          ctx.fillRect(0, 0, w, h);
          for (let i = 0; i < 900; i++) {
            const x = Math.random() * w, y = Math.random() * h;
            const r = 0.5 + Math.random() * 1.4;
            ctx.fillStyle = i % 5 === 0 ? 'rgba(218, 192, 130, 0.45)' : 'rgba(180, 190, 205, 0.22)';
            ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
          }
        }, 3, 1);
      },

      // Brushed Stainless Steel
      brushedSteel() {
        return makeCanvasTex(256, 256, (ctx, w, h) => {
          ctx.fillStyle = '#cbd2d9';
          ctx.fillRect(0, 0, w, h);
          for (let y = 0; y < h; y += 2) {
            ctx.fillStyle = y % 4 === 0 ? 'rgba(255,255,255,0.12)' : 'rgba(80,90,100,0.08)';
            ctx.fillRect(0, y, w, 1);
          }
        }, 2, 2);
      },

      // Malayalam + English Menu Board
      menuBoard() {
        return makeCanvasTex(1024, 640, (ctx, w, h) => {
          // Deep Kerala green board with gold frame
          ctx.fillStyle = '#0f2d22';
          ctx.fillRect(0, 0, w, h);
          ctx.strokeStyle = '#d4a343';
          ctx.lineWidth = 14;
          ctx.strokeRect(16, 16, w - 32, h - 32);
          ctx.strokeStyle = 'rgba(212, 163, 67, 0.45)';
          ctx.lineWidth = 3;
          ctx.strokeRect(30, 30, w - 60, h - 60);

          // Header
          ctx.fillStyle = '#f5c451';
          ctx.font = 'bold 46px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('മലബാർ ഹോട്ടൽ  •  MALABAR HOTEL', w / 2, 95);

          ctx.fillStyle = '#a7f3d0';
          ctx.font = '600 22px sans-serif';
          ctx.fillText('AUTHENTIC KERALA SPECIALS  •  TODAY\'S MENU', w / 2, 134);

          ctx.strokeStyle = '#d4a343';
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(70, 154); ctx.lineTo(w - 70, 154); ctx.stroke();

          const items = [
            ['അപ്പം  /  Appam & stew', '₹ 110'],
            ['ദോശ  /  Masala dosa', '₹ 85'],
            ['ചായ  /  Chaya', '₹ 12'],
            ['ബിരിയാണി  /  Chicken biryani', '₹ 180'],
            ['പൊറോട്ട  /  Porotta & beef fry', '₹ 190'],
            ['സദ്യ  /  Sadya', '₹ 150'],
            ['പുട്ട്  /  Puttu & kadala curry', '₹ 90'],
            ['കാപ്പി  /  Filter coffee', '₹ 18'],
            ['പഴം പൊരി  /  Pazham pori', '₹ 30'],
            ['വട  /  Vada & samosa', '₹ 30'],
            ['ഷാർജ ഷേക്ക്  /  Sharjah shake', '₹ 75'],
            ['നാരങ്ങ  /  Fresh lime', '₹ 30']
          ];
          ctx.textAlign = 'left';
          items.forEach(([name, price], idx) => {
            const y = 199 + idx * 35;
            ctx.fillStyle = '#f8fafc';
            ctx.font = '600 30px sans-serif';
            ctx.fillText(name, 78, y);

            // Dotted leader
            ctx.fillStyle = 'rgba(245, 196, 81, 0.35)';
            ctx.font = '24px monospace';
            ctx.fillText('........................', 560, y);

            ctx.fillStyle = '#fde047';
            ctx.font = 'bold 32px sans-serif';
            ctx.textAlign = 'right';
            ctx.fillText(price, w - 78, y);
            ctx.textAlign = 'left';
          });
        }, 1, 1);
      },

      // Frosted glass sticker for AC Family Room
      acGlassSticker(text = 'A/C FAMILY ROOM') {
        return makeCanvasTex(1024, 256, (ctx, w, h) => {
          ctx.clearRect(0, 0, w, h);
          // Translucent frosted band
          ctx.fillStyle = 'rgba(226, 238, 248, 0.72)';
          ctx.fillRect(0, 32, w, h - 64);
          // Accent gold/teal pinstripes
          ctx.fillStyle = 'rgba(15, 76, 92, 0.85)';
          ctx.fillRect(0, 24, w, 8);
          ctx.fillRect(0, h - 32, w, 8);
          ctx.fillStyle = 'rgba(217, 155, 45, 0.9)';
          ctx.fillRect(0, 34, w, 4);
          ctx.fillRect(0, h - 38, w, 4);

          ctx.fillStyle = '#0f3d4c';
          ctx.font = 'bold 74px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(text, w / 2, h / 2 + 2);
        }, 1, 1);
      },

      // POS Monitor Screen
      posScreen() {
        return makeCanvasTex(512, 384, (ctx, w, h) => {
          ctx.fillStyle = '#0f172a';
          ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = '#1e293b';
          ctx.fillRect(0, 0, w, 52);
          ctx.fillStyle = '#38bdf8';
          ctx.font = 'bold 22px sans-serif';
          ctx.fillText('MALABAR POS v3.2  —  TABLE #04', 18, 34);

          const lines = [
            ['2x Kerala Porotta', '₹30'],
            ['1x Nadan Beef Fry', '₹160'],
            ['2x Samovar Tea', '₹24'],
            ['2x Pazham Pori', '₹30'],
          ];
          ctx.font = '18px monospace';
          lines.forEach(([l, r], i) => {
            const y = 96 + i * 38;
            ctx.fillStyle = '#e2e8f0';
            ctx.fillText(l, 22, y);
            ctx.fillStyle = '#fbbf24';
            ctx.fillText(r, w - 90, y);
          });
          ctx.fillStyle = '#10b981';
          ctx.fillRect(20, 286, w - 40, 70);
          ctx.fillStyle = '#052e16';
          ctx.font = 'bold 30px sans-serif';
          ctx.fillText('TOTAL:  ₹ 244.00   [PAID]', 42, 332);
        }, 1, 1);
      },

      // Framed Kerala Art (Backwaters / Palm sunset)
      keralaArt() {
        return makeCanvasTex(512, 320, (ctx, w, h) => {
          const grad = ctx.createLinearGradient(0, 0, 0, h);
          grad.addColorStop(0, '#f59e0b');
          grad.addColorStop(0.55, '#ea580c');
          grad.addColorStop(0.6, '#1e3a5f');
          grad.addColorStop(1, '#0f172a');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, w, h);
          // Sun
          ctx.fillStyle = '#fef08a';
          ctx.beginPath(); ctx.arc(w * 0.52, h * 0.45, 42, 0, Math.PI * 2); ctx.fill();
          // Water shimmer
          ctx.fillStyle = 'rgba(254, 240, 138, 0.35)';
          for (let i = 0; i < 9; i++) {
            ctx.fillRect(w * 0.42 + i * 4, h * 0.62 + i * 11, 95 - i * 8, 4);
          }
          // Kettuvallam (houseboat) silhouette
          ctx.fillStyle = '#111827';
          ctx.beginPath();
          ctx.moveTo(150, h * 0.62);
          ctx.lineTo(340, h * 0.62);
          ctx.lineTo(315, h * 0.68);
          ctx.lineTo(175, h * 0.68);
          ctx.closePath();
          ctx.fill();
          ctx.beginPath();
          ctx.arc(245, h * 0.62, 54, Math.PI, 0);
          ctx.fill();
        }, 1, 1);
      },

      // Exterior signboard
      shopSign() {
        return makeCanvasTex(1024, 220, (ctx, w, h) => {
          ctx.fillStyle = '#0c3b2e';
          ctx.fillRect(0, 0, w, h);
          ctx.strokeStyle = '#f5b731';
          ctx.lineWidth = 10;
          ctx.strokeRect(10, 10, w - 20, h - 20);
          ctx.fillStyle = '#fde047';
          ctx.font = 'bold 68px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('മലബാർ ഹോട്ടൽ  •  MALABAR HOTEL', w / 2, 105, w - 55);
          ctx.fillStyle = '#ecfdf5';
          ctx.font = '600 30px sans-serif';
          ctx.fillText('A/C FAMILY RESTAURANT  •  PURE KERALA CUISINE', w / 2, 168);
        }, 1, 1);
      },
    };
    const Mats = {
      vitrifiedFloor: new THREE.MeshStandardMaterial({ map: Textures.vitrifiedFloor(), roughness: 0.24, metalness: 0.05 }),
      acFloor:        new THREE.MeshStandardMaterial({ map: Textures.acFloor(), roughness: 0.36, metalness: 0.05 }),
      kitchenFloor:   new THREE.MeshStandardMaterial({ map: Textures.kitchenFloor(), roughness: 0.78, metalness: 0.08 }),
      creamWall:      new THREE.MeshStandardMaterial({ color: 0xf6f1e6, roughness: 0.85 }),
      acWarmWall:     new THREE.MeshStandardMaterial({ color: 0xe7d6c1, roughness: 0.78 }),
      acWoodSlats:    new THREE.MeshStandardMaterial({ map: Textures.woodSlats(), roughness: 0.58, metalness: 0.05 }),
      dadoWall:       new THREE.MeshStandardMaterial({ map: Textures.dadoTiles(), roughness: 0.32, metalness: 0.05 }),
      kitchenWall:    new THREE.MeshStandardMaterial({ map: Textures.kitchenWallTiles(), roughness: 0.18, metalness: 0.06 }),
      handwashTile:   new THREE.MeshStandardMaterial({ map: Textures.handwashMosaic(), roughness: 0.22, metalness: 0.08 }),
      ceiling:        new THREE.MeshStandardMaterial({ color: 0xf4f5f7, roughness: 0.9 }),
      acCeiling:      new THREE.MeshStandardMaterial({ color: 0xede3d5, roughness: 0.85 }),
      teakWood:       new THREE.MeshStandardMaterial({ map: Textures.woodGrain('#6e4022', '#3d200d', 2, 1), roughness: 0.45, metalness: 0.05 }),
      darkWoodTop:    new THREE.MeshStandardMaterial({ map: Textures.woodGrain('#4e2d18', '#2b160a', 1, 1), roughness: 0.3, metalness: 0.08 }),
      blackGranite:   new THREE.MeshStandardMaterial({ map: Textures.blackGranite(), roughness: 0.16, metalness: 0.18 }),
      steel:          new THREE.MeshStandardMaterial({ map: Textures.brushedSteel(), color: 0xdbe2e8, roughness: 0.26, metalness: 0.85 }),
      darkSteel:      new THREE.MeshStandardMaterial({ color: 0x333a42, roughness: 0.42, metalness: 0.75 }),
      aluminum:       new THREE.MeshStandardMaterial({ color: 0xb9c2cb, roughness: 0.32, metalness: 0.8 }),
      castIron:       new THREE.MeshStandardMaterial({ color: 0x1e2022, roughness: 0.75, metalness: 0.55 }),
      brass:          new THREE.MeshStandardMaterial({ color: 0xd4a441, roughness: 0.28, metalness: 0.86 }),
      ceramicWhite:   new THREE.MeshStandardMaterial({ color: 0xfafafa, roughness: 0.14, metalness: 0.05 }),
      mirror:         new THREE.MeshStandardMaterial({ color: 0xdbeafe, roughness: 0.04, metalness: 0.96 }),
      clearGlass:     new THREE.MeshStandardMaterial({ color: 0xdcf4ff, transparent: true, opacity: 0.24, roughness: 0.06, metalness: 0.15, depthWrite: false }),
      moldedChair:    new THREE.MeshStandardMaterial({ color: 0x2b5a68, roughness: 0.42, metalness: 0.08 }),
      cushion:        new THREE.MeshStandardMaterial({ color: 0x7c2d2d, roughness: 0.82, metalness: 0.02 }),
      ledTube:        new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xe8f6ff, emissiveIntensity: 2.2, roughness: 0.2 }),
      warmBulb:       new THREE.MeshStandardMaterial({ color: 0xfff3d6, emissive: 0xffc670, emissiveIntensity: 2.4, roughness: 0.2 }),
      bananaLeaf:     new THREE.MeshStandardMaterial({ color: 0x2d7a31, roughness: 0.38, metalness: 0.04 }),
      bananaYellow:   new THREE.MeshStandardMaterial({ color: 0xf4c430, roughness: 0.52 }),
      acSticker:      new THREE.MeshStandardMaterial({ map: Textures.acGlassSticker('A/C FAMILY ROOM'), transparent: true, opacity: 0.92, roughness: 0.45, depthWrite: false }),
      doorSticker:    new THREE.MeshStandardMaterial({ map: Textures.acGlassSticker('A/C FAMILY'), transparent: true, opacity: 0.95, roughness: 0.45, depthWrite: false }),
      entranceSticker:new THREE.MeshStandardMaterial({ map: Textures.acGlassSticker('WELCOME'), transparent: true, opacity: 0.88, roughness: 0.45, depthWrite: false }),
    };

    /* =========================================================================
       4. COLLISION REGISTRY & INTERACTIVE DOORS
       ========================================================================= */
    const colliders = []; // { minX, maxX, minZ, maxZ, active: () => true }
    const doors = [];     // Interactive animated doors
    const ceilingFans = [];
    const clockHands = { hour: null, minute: null, second: null };

    function addCollider(minX, maxX, minZ, maxZ, activeFn = null) {
      colliders.push({
        minX: Math.min(minX, maxX),
        maxX: Math.max(minX, maxX),
        minZ: Math.min(minZ, maxZ),
        maxZ: Math.max(minZ, maxZ),
        active: activeFn || (() => true),
      });
    }

    function addBox(w, h, d, x, y, z, mat, opts = {}) {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      mesh.position.set(x, y, z);
      if (opts.castShadow) mesh.castShadow = true;
      if (opts.receiveShadow !== false) mesh.receiveShadow = true;
      if (opts.rotY) mesh.rotation.y = opts.rotY;
      scene.add(mesh);
      if (opts.collide) {
        addCollider(x - w / 2, x + w / 2, z - d / 2, z + d / 2);
      }
      return mesh;
    }

    /* =========================================================================
       5. ARCHITECTURE: FLOORS, CEILINGS, WALLS & PARTITIONS (Leak-Free 18x14m)
       ========================================================================= */
    function buildArchitecture() {
      const H = ROOM.H;
      const T = ROOM.WALL_T;

      // --- Zone-specific Floors ---
      // 1. Non-AC Hall + Entrance + Handwash Nook (Z: -1..+7, X: -9..+9 + nook X:-1..+1, Z:-3.2..-1)
      const nonAcFloor = new THREE.Mesh(new THREE.PlaneGeometry(18, 8), Mats.vitrifiedFloor);
      nonAcFloor.rotation.x = -Math.PI / 2;
      nonAcFloor.position.set(0, 0, 3);
      nonAcFloor.receiveShadow = true;
      scene.add(nonAcFloor);

      const nookFloor = new THREE.Mesh(new THREE.PlaneGeometry(2, 2.2), Mats.vitrifiedFloor);
      nookFloor.rotation.x = -Math.PI / 2;
      nookFloor.position.set(0, 0.002, -2.1);
      nookFloor.receiveShadow = true;
      scene.add(nookFloor);

      // 2. AC Family Room Floor (X: +1..+9, Z: -7..-1)
      const acFloor = new THREE.Mesh(new THREE.PlaneGeometry(8, 6), Mats.acFloor);
      acFloor.rotation.x = -Math.PI / 2;
      acFloor.position.set(5, 0.004, -4);
      acFloor.receiveShadow = true;
      scene.add(acFloor);

      // 3. Kitchen Floor (X: -9..-1, Z: -7..-1)
      const kitchenFloor = new THREE.Mesh(new THREE.PlaneGeometry(8, 6), Mats.kitchenFloor);
      kitchenFloor.rotation.x = -Math.PI / 2;
      kitchenFloor.position.set(-5, 0.004, -4);
      kitchenFloor.receiveShadow = true;
      scene.add(kitchenFloor);

      // --- Ceilings ---
      const mainCeiling = new THREE.Mesh(new THREE.PlaneGeometry(18, 14), Mats.ceiling);
      mainCeiling.rotation.x = Math.PI / 2;
      mainCeiling.position.set(0, H, 0);
      scene.add(mainCeiling);

      // Warm dropped soffit ceiling in AC Room
      const acCeil = new THREE.Mesh(new THREE.PlaneGeometry(7.9, 5.9), Mats.acCeiling);
      acCeil.rotation.x = Math.PI / 2;
      acCeil.position.set(5, H - 0.04, -4);
      scene.add(acCeil);

      // Instanced acoustic ceiling tiles over Non-AC Hall & Entrance (Z: -1..+7)
      const tileGeo = new THREE.BoxGeometry(0.94, 0.03, 0.94);
      const tileMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.88 });
      const tilesCount = 18 * 8;
      const tileInst = new THREE.InstancedMesh(tileGeo, tileMat, tilesCount);
      const dummy = new THREE.Object3D();
      let ti = 0;
      for (let gx = -8.5; gx <= 8.5; gx += 1) {
        for (let gz = -0.5; gz <= 6.5; gz += 1) {
          dummy.position.set(gx, H - 0.02, gz);
          dummy.rotation.set(0, 0, 0);
          dummy.updateMatrix();
          tileInst.setMatrixAt(ti++, dummy.matrix);
        }
      }
      scene.add(tileInst);

      // --- Outer Perimeter Walls (Solid & Leak-Free) ---
      // North Rear Wall (Z = -7)
      addBox(8, H, T, -5, H / 2, -7, Mats.kitchenWall, { collide: true }); // Kitchen rear
      addBox(2, H, T, 0, H / 2, -7, Mats.creamWall, { collide: true });    // Utility rear
      addBox(8, H, T, 5, H / 2, -7, Mats.acWarmWall, { collide: true });   // AC room rear

      // West Left Wall (X = -9)
      addBox(T, H, 6, -9, H / 2, -4, Mats.kitchenWall, { collide: true }); // Kitchen west
      addBox(T, H, 8, -9, H / 2, 3, Mats.creamWall, { collide: true });    // Entrance & Non-AC west
      // Dado tile on West wall (Z: -1..+7)
      addBox(0.03, 1.35, 8, -8.88, 0.675, 3, Mats.dadoWall);

      // East Right Wall (X = +9)
      addBox(T, H, 6, 9, H / 2, -4, Mats.acWarmWall, { collide: true });   // AC room east
      addBox(T, H, 8, 9, H / 2, 3, Mats.creamWall, { collide: true });     // Non-AC east
      addBox(0.03, 1.35, 8, 8.88, 0.675, 3, Mats.dadoWall);

      // South Front Wall (Z = +7) with Entrance Door (X: -6.6..-5.0) & Storefront Glass
      addBox(2.4, H, T, -7.8, H / 2, 7, Mats.creamWall, { collide: true }); // Pillar left of door
      addBox(1.6, 1.1, T, -5.8, 2.95, 7, Mats.creamWall);                   // Header above door
      addBox(14.0, 0.72, T, 2.0, 0.36, 7, Mats.creamWall, { collide: true }); // Low sill under storefront
      addBox(14.0, 0.55, T, 2.0, 3.225, 7, Mats.creamWall);                   // Header above storefront
      addBox(0.4, H, T, 8.8, H / 2, 7, Mats.creamWall, { collide: true });    // Corner pillar right
      // Storefront glass & aluminum mullions (X: -5.0..+8.6, Y: 0.72..2.95)
      addBox(13.6, 2.23, 0.04, 1.8, 1.835, 7, Mats.clearGlass, { receiveShadow: false });
      addCollider(-5.0, 8.6, 6.85, 7.15);
      for (const mx of [-5.0, -2.3, 0.4, 3.1, 5.8, 8.6]) {
        addBox(0.08, 2.3, 0.12, mx, 1.85, 7, Mats.aluminum);
      }
      addBox(13.6, 0.07, 0.12, 1.8, 0.75, 7, Mats.aluminum);
      addBox(13.6, 0.07, 0.12, 1.8, 2.93, 7, Mats.aluminum);


      const overhang = addBox(18.6, 0.18, 2.2, 0, 3.45, 8.1, Mats.darkSteel);
      overhang.castShadow = true;
      // Overhead signboard outside front facade
      const signMat = new THREE.MeshStandardMaterial({ map: Textures.shopSign(), roughness: 0.4 });
      addBox(7.2, 1.07, 0.12, 0.8, 3.68, 9.26, signMat);

      addBox(18.2,0.045,1.22,0,-.021,7.6,Mats.creamWall);
      // --- Interior Partition Walls ---
      // 1. Kitchen East Wall (X = -1, Z: -7..-1)
      addBox(T, H, 6, -1, H / 2, -4, Mats.kitchenWall, { collide: true });
      // Handwash tile facing East into the nook (Z: -3.2..-1)
      addBox(0.03, H, 2.2, -0.87, H / 2, -2.1, Mats.handwashTile);

      // 2. Kitchen South Wall (Z = -1, X: -9..-1) with Service Door & Pass-Through Window
      // Pillar left of swinging door (X: -9..-8.2)
      addBox(0.8, H, T, -8.6, H / 2, -1, Mats.creamWall, { collide: true });
      addBox(0.8, H, 0.03, -8.6, H / 2, -1.12, Mats.kitchenWall);
      // Header above swinging door (X: -8.2..-7.0, Y: 2.25..3.5)
      addBox(1.2, 1.25, T, -7.6, 2.875, -1, Mats.creamWall);
      addBox(1.2, 1.25, 0.03, -7.6, 2.875, -1.12, Mats.kitchenWall);
      // Wall between door & serving window (X: -7.0..-5.6)
      addBox(1.4, H, T, -6.3, H / 2, -1, Mats.creamWall, { collide: true });
      addBox(1.4, 1.35, 0.03, -6.3, 0.675, -0.87, Mats.dadoWall);
      addBox(1.4, H, 0.03, -6.3, H / 2, -1.12, Mats.kitchenWall);
      // Serving Pass-Through Window (X: -5.6..-2.6): lower wall 0..1.05, open 1.05..2.05, upper 2.05..3.5
      addBox(3.0, 1.05, T, -4.1, 0.525, -1, Mats.creamWall, { collide: true });
      addBox(3.0, 1.05, 0.03, -4.1, 0.525, -0.87, Mats.dadoWall);
      addBox(3.0, 1.05, 0.03, -4.1, 0.525, -1.12, Mats.kitchenWall);
      addBox(3.0, 1.45, T, -4.1, 2.775, -1, Mats.creamWall);
      addBox(3.0, 1.45, 0.03, -4.1, 2.775, -1.12, Mats.kitchenWall);
      // Brushed stainless-steel pass-through counter ledge & frame
      addBox(3.15, 0.07, 0.54, -4.1, 1.08, -1.0, Mats.steel, { castShadow: true });
      addBox(0.06, 1.0, 0.28, -5.58, 1.58, -1.0, Mats.steel);
      addBox(0.06, 1.0, 0.28, -2.62, 1.58, -1.0, Mats.steel);
      addBox(3.04, 0.06, 0.28, -4.1, 2.06, -1.0, Mats.steel);
      // Wall right of serving window (X: -2.6..-1.0)
      addBox(1.6, H, T, -1.8, H / 2, -1, Mats.creamWall, { collide: true });
      addBox(1.6, 1.35, 0.03, -1.8, 0.675, -0.87, Mats.dadoWall);
      addBox(1.6, H, 0.03, -1.8, H / 2, -1.12, Mats.kitchenWall);

      // 3. Handwash Nook Back Wall (Z = -3.2, X: -1..+1)
      addBox(2.0, H, T, 0, H / 2, -3.2, Mats.handwashTile, { collide: true });

      // 4. AC Family Room West Wall (X = +1, Z: -7..-1) — Wooden accent wall on AC side
      addBox(T, H, 6, 1, H / 2, -4, Mats.acWarmWall, { collide: true });
      addBox(0.05, H, 5.9, 1.13, H / 2, -4, Mats.acWoodSlats); // Rich vertical wood slats inside AC room
      addBox(0.03, H, 2.2, 0.87, H / 2, -2.1, Mats.handwashTile); // Tile on Handwash nook side

      // 5. AC Family Room South Aluminum-Framed Clear Glass Partition (Z = -1, X: +1..+9)
      // Door opening at X: +1.8..+3.0 (width 1.2m, height 2.35m)
      // Left fixed glass panel (X: 1.0..1.8)
      addBox(0.8, H, 0.04, 1.4, H / 2, -1, Mats.clearGlass, { receiveShadow: false });
      addCollider(1.0, 1.8, -1.12, -0.88);
      // Transom glass above AC door (X: 1.8..3.0, Y: 2.35..3.5)
      addBox(1.2, 1.15, 0.04, 2.4, 2.925, -1, Mats.clearGlass, { receiveShadow: false });
      // Right fixed glass panels (X: 3.0..9.0)
      addBox(6.0, H, 0.04, 6.0, H / 2, -1, Mats.clearGlass, { receiveShadow: false });
      addCollider(3.0, 9.0, -1.12, -0.88);

      // Aluminum framing posts & rails
      for (const gx of [1.04, 1.8, 3.0, 5.0, 7.0, 8.94]) {
        addBox(0.08, H, 0.1, gx, H / 2, -1, Mats.aluminum);
      }
      addBox(8.0, 0.08, 0.1, 5.0, 3.46, -1, Mats.aluminum); // Top rail
      addBox(8.0, 0.08, 0.1, 5.0, 2.36, -1, Mats.aluminum); // Transom rail
      addBox(0.8, 0.08, 0.1, 1.4, 0.04, -1, Mats.aluminum); // Bottom rail left
      addBox(6.0, 0.08, 0.1, 6.0, 0.04, -1, Mats.aluminum); // Bottom rail right

      // Frosted "A/C FAMILY ROOM" sticker band across the right fixed glass
      const stickerPlane = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 0.62), Mats.acSticker);
      stickerPlane.position.set(6.0, 1.38, -0.96);
      scene.add(stickerPlane);
      const stickerBack = stickerPlane.clone();
      stickerBack.rotation.y = Math.PI;
      stickerBack.position.z = -1.04;
      scene.add(stickerBack);

      // --- Interactive Hinged Doors ---
      createInteractiveDoor({
        id: 'ac_door',
        name: 'A/C Family Room Door',
        hingePos: [1.84, 0, -1.0],
        width: 1.12,
        height: 2.32,
        openAngle: -Math.PI * 0.48, // Swings outward into Non-AC hall
        type: 'glass',
        colliderBox: [1.8, 3.0, -1.15, -0.85],
      });

      createInteractiveDoor({
        id: 'kitchen_door',
        name: 'Kitchen Service Door',
        hingePos: [-8.16, 0, -1.0],
        width: 1.12,
        height: 2.22,
        openAngle: Math.PI * 0.48, // Swings into kitchen
        type: 'kitchen',
        colliderBox: [-8.2, -7.0, -1.15, -0.85],
      });

      createInteractiveDoor({
        id: 'entrance_door',
        name: 'Main Entrance Door',
        hingePos: [-6.56, 0, 7.0],
        width: 1.52,
        height: 2.36,
        openAngle: -Math.PI * 0.46,
        type: 'entrance',
        colliderBox: [-6.6, -5.0, 6.85, 7.15],
      });
    }

    function createInteractiveDoor(cfg) {
      const pivot = new THREE.Group();
      pivot.position.set(...cfg.hingePos);
      scene.add(pivot);

      const w = cfg.width, h = cfg.height;
      if (cfg.type === 'glass' || cfg.type === 'entrance') {
        // Aluminum frame around clear glass door
        const glass = new THREE.Mesh(new THREE.BoxGeometry(w - 0.1, h - 0.1, 0.03), Mats.clearGlass);
        glass.position.set(w / 2, h / 2, 0);
        pivot.add(glass);

        const topF = new THREE.Mesh(new THREE.BoxGeometry(w, 0.07, 0.07), Mats.aluminum);
        topF.position.set(w / 2, h - 0.035, 0);
        const botF = new THREE.Mesh(new THREE.BoxGeometry(w, 0.12, 0.07), Mats.aluminum);
        botF.position.set(w / 2, 0.06, 0);
        const leftF = new THREE.Mesh(new THREE.BoxGeometry(0.06, h, 0.07), Mats.aluminum);
        leftF.position.set(0.03, h / 2, 0);
        const rightF = new THREE.Mesh(new THREE.BoxGeometry(0.06, h, 0.07), Mats.aluminum);
        rightF.position.set(w - 0.03, h / 2, 0);
        pivot.add(topF, botF, leftF, rightF);

        // Stainless steel vertical pull handles (both sides)
        const handleGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.45, 10);
        for (const side of [-0.07, 0.07]) {
          const handle = new THREE.Mesh(handleGeo, Mats.steel);
          handle.position.set(w - 0.15, 1.08, side);
          pivot.add(handle);
        }

        // Frosted sticker label on door
        const stMat = cfg.type === 'glass' ? Mats.doorSticker : Mats.entranceSticker;
        const st = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.16, 0.24), stMat);
        st.position.set(w / 2, 1.38, 0.022);
        pivot.add(st);
        const st2 = st.clone();
        st2.rotation.y = Math.PI;
        st2.position.z = -0.022;
        pivot.add(st2);
      } else {
        // Commercial Kitchen Swinging Service Door (Teak/Aluminum + Stainless kick plate + Round Porthole)
        const leaf = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.06), Mats.teakWood);
        leaf.position.set(w / 2, h / 2, 0);
        leaf.castShadow = true;
        pivot.add(leaf);

        // Stainless steel kick plate & push plate
        const kick = new THREE.Mesh(new THREE.BoxGeometry(w - 0.04, 0.42, 0.072), Mats.steel);
        kick.position.set(w / 2, 0.22, 0);
        pivot.add(kick);

        const pushPlate = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.42, 0.072), Mats.steel);
        pushPlate.position.set(w - 0.18, 1.08, 0);
        pivot.add(pushPlate);

        // Round porthole window
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.024, 10, 20), Mats.aluminum);
        ring.position.set(w / 2, 1.56, 0.032);
        const ringBack = ring.clone();
        ringBack.position.z = -0.032;
        const pane = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.065, 18), Mats.clearGlass);
        pane.rotation.x = Math.PI / 2;
        pane.position.set(w / 2, 1.56, 0);
        pivot.add(ring, ringBack, pane);
      }

      const doorObj = {
        id: cfg.id,
        name: cfg.name,
        pivot,
        center: new THREE.Vector3(
          cfg.hingePos[0] + w / 2,
          1.2,
          cfg.hingePos[2]
        ),
        isOpen: false,
        currentAngle: 0,
        targetAngle: 0,
        openAngle: cfg.openAngle,
      };
      doors.push(doorObj);



      // Auto-open before contact. Only the fixed frame is solid.
    }

    /* =========================================================================
       6. ZONE 1: ENTRANCE, CASH COUNTER & SNACK DISPLAY (Front-Left)
       ========================================================================= */
    function buildCashCounterZone() {
      // L-shaped wooden & black granite billing counter
      // Front wing facing East (X: -7.75..-7.15, Z: 3.4..6.4)
      addBox(0.62, 0.94, 3.0, -7.45, 0.47, 4.9, Mats.teakWood, { collide: true, castShadow: true });
      addBox(0.72, 0.05, 3.1, -7.45, 0.965, 4.9, Mats.blackGranite, { castShadow: true });

      // North return wing (X: -8.85..-7.45, Z: 3.4..4.05)
      addBox(1.4, 0.94, 0.62, -8.15, 0.47, 3.72, Mats.teakWood, { collide: true, castShadow: true });
      addBox(1.46, 0.05, 0.72, -8.15, 0.965, 3.72, Mats.blackGranite);

      // Cashier stool behind counter
      const stoolSeat = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.05, 14), Mats.darkSteel);
      stoolSeat.position.set(-8.2, 0.56, 4.8);
      scene.add(stoolSeat);
      const stoolLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.54, 8), Mats.steel);
      stoolLeg.position.set(-8.2, 0.27, 4.8);
      scene.add(stoolLeg);

      // POS Monitor + Stand + Cash Drawer + Receipt Printer (at Z = 4.45)
      addBox(0.42, 0.09, 0.44, -7.45, 1.035, 4.45, Mats.darkSteel); // Cash drawer
      addBox(0.08, 0.24, 0.08, -7.45, 1.18, 4.45, Mats.darkSteel);  // Monitor stand
      const posBody = addBox(0.05, 0.28, 0.38, -7.42, 1.34, 4.45, Mats.darkSteel);
      posBody.rotation.z = -0.18;
      const posScreen = new THREE.Mesh(
        new THREE.PlaneGeometry(0.35, 0.25),
        new THREE.MeshStandardMaterial({ map: Textures.posScreen(), emissive: 0x1e3a5f, emissiveIntensity: 0.45, roughness: 0.2 })
      );
      posScreen.position.set(-7.455, 1.34, 4.45);
      posScreen.rotation.y = -Math.PI / 2;
      posScreen.rotation.x = 0.18;
      scene.add(posScreen);

      // Receipt printer with white paper strip
      addBox(0.16, 0.13, 0.18, -7.42, 1.055, 4.08, Mats.darkSteel);
      const receipt = new THREE.Mesh(new THREE.PlaneGeometry(0.07, 0.11), Mats.ceramicWhite);
      receipt.position.set(-7.42, 1.15, 4.08);
      receipt.rotation.y = Math.PI / 4;
      scene.add(receipt);

      // --- Glass Bake / Snack Display Cabinet (Z: 5.15..6.35) ---
      const cabX = -7.42, cabZ = 5.75, cabW = 0.58, cabD = 1.18, cabH = 0.72;
      // Stainless steel frame corners
      for (const sx of [-cabW / 2, cabW / 2]) {
        for (const sz of [-cabD / 2, cabD / 2]) {
          addBox(0.03, cabH, 0.03, cabX + sx, 0.99 + cabH / 2, cabZ + sz, Mats.steel);
        }
      }
      addBox(cabW, 0.03, cabD, cabX, 0.99 + cabH, cabZ, Mats.steel); // Top cap
      // Glass enclosure
      addBox(cabW - 0.02, cabH - 0.02, cabD - 0.02, cabX, 0.99 + cabH / 2, cabZ, Mats.clearGlass, { receiveShadow: false });
      // 2 internal glass shelves
      addBox(cabW - 0.06, 0.015, cabD - 0.06, cabX, 1.24, cabZ, Mats.clearGlass);
      addBox(cabW - 0.06, 0.015, cabD - 0.06, cabX, 1.48, cabZ, Mats.clearGlass);

      // Recognizable Kerala Tea-Time Snacks on stainless trays!
      // Tray 1 (Bottom-South): Pazham Pori (golden elongated banana fritters)
      addBox(0.42, 0.02, 0.46, cabX, 1.01, 6.02, Mats.steel);
      const pazhamMat = new THREE.MeshStandardMaterial({ color: 0xe6a124, roughness: 0.65 });
      for (let i = 0; i < 6; i++) {
        const p = new THREE.Mesh(new THREE.CapsuleGeometry(0.026, 0.11, 5, 8), pazhamMat);
        p.rotation.z = Math.PI / 2;
        p.rotation.y = (i % 2) * 0.25;
        p.position.set(cabX + ((i % 2) - 0.5) * 0.14, 1.045 + Math.floor(i / 4) * 0.035, 5.88 + (i % 3) * 0.11);
        scene.add(p);
      }

      // Tray 2 (Bottom-North): Parippu Vada (golden-brown crispy lentil discs)
      addBox(0.42, 0.02, 0.46, cabX, 1.01, 5.48, Mats.steel);
      const vadaMat = new THREE.MeshStandardMaterial({ color: 0x9c5518, roughness: 0.78 });
      for (let i = 0; i < 8; i++) {
        const v = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.046, 0.022, 12), vadaMat);
        v.position.set(cabX + ((i % 2) - 0.5) * 0.13, 1.032 + Math.floor(i / 4) * 0.023, 5.36 + (i % 4) * 0.085);
        scene.add(v);
      }

      // Tray 3 (Middle Shelf): Samosas (golden triangular pyramids)
      addBox(0.42, 0.02, 0.48, cabX, 1.26, 5.98, Mats.steel);
      const samosaMat = new THREE.MeshStandardMaterial({ color: 0xd98a2b, roughness: 0.72 });
      for (let i = 0; i < 6; i++) {
        const s = new THREE.Mesh(new THREE.ConeGeometry(0.046, 0.075, 3), samosaMat);
        s.position.set(cabX + ((i % 2) - 0.5) * 0.13, 1.305, 5.82 + Math.floor(i / 2) * 0.14);
        s.rotation.y = i * 0.7;
        scene.add(s);
      }

      // Tray 4 (Middle Shelf): Cutlets (dark-golden breaded ovals)
      addBox(0.42, 0.02, 0.48, cabX, 1.26, 5.46, Mats.steel);
      const cutletMat = new THREE.MeshStandardMaterial({ color: 0x7c3f14, roughness: 0.85 });
      for (let i = 0; i < 6; i++) {
        const c = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), cutletMat);
        c.scale.set(1.2, 0.45, 0.9);
        c.position.set(cabX + ((i % 2) - 0.5) * 0.14, 1.29, 5.34 + Math.floor(i / 2) * 0.12);
        scene.add(c);
      }

      // --- Stainless-Steel Tea/Coffee Samovar (Boiler) on North Return Counter ---
      const samX = -8.15, samZ = 3.72;
      const samBase = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.21, 0.14, 18), Mats.steel);
      samBase.position.set(samX, 1.06, samZ);
      const samBody = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.19, 0.48, 20), Mats.steel);
      samBody.position.set(samX, 1.36, samZ);
      samBody.castShadow = true;
      const samLid = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.21, 0.08, 18), Mats.brass);
      samLid.position.set(samX, 1.64, samZ);
      const samKnob = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 8), Mats.darkSteel);
      samKnob.position.set(samX, 1.7, samZ);
      // Tap nozzle
      const samTap = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.12, 8), Mats.brass);
      samTap.rotation.z = Math.PI / 2;
      samTap.position.set(samX + 0.23, 1.22, samZ);
      scene.add(samBase, samBody, samLid, samKnob, samTap);

      // --- Hanging Bunches of Small Yellow Bananas (Cherupazham) ---
      // Horizontal hanging rod above snack counter
      addBox(0.03, 0.03, 1.5, -7.25, 2.58, 5.65, Mats.steel);
      addBox(0.025, 0.92, 0.025, -7.25, 3.04, 5.05, Mats.steel);
      addBox(0.025, 0.92, 0.025, -7.25, 3.04, 6.25, Mats.steel);

      for (const bz of [5.35, 5.92]) {
        const bunch = new THREE.Group();
        bunch.position.set(-7.25, 2.55, bz);
        // Rope & green stalk
        const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.022, 0.42, 8), Mats.bananaLeaf);
        stalk.position.y = -0.22;
        bunch.add(stalk);
        // Cluster of small curved yellow bananas
        for (let row = 0; row < 3; row++) {
          for (let b = 0; b < 7; b++) {
            const angle = (b / 7) * Math.PI * 2 + row * 0.4;
            const banana = new THREE.Mesh(new THREE.CapsuleGeometry(0.015, 0.075, 4, 6), Mats.bananaYellow);
            banana.position.set(Math.cos(angle) * 0.055, -0.18 - row * 0.095, Math.sin(angle) * 0.055);
            banana.rotation.z = Math.cos(angle) * 0.55;
            banana.rotation.x = Math.sin(angle) * 0.55;
            bunch.add(banana);
          }
        }
        scene.add(bunch);
      }

      // --- Menu Board & Framed Wall Clock on West Wall behind Counter (X = -8.86) ---
      addBox(0.04, 1.32, 2.1, -8.87, 2.18, 4.95, Mats.teakWood);
      const menuMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(2.04, 1.26),
        new THREE.MeshStandardMaterial({ map: Textures.menuBoard(), roughness: 0.32 })
      );
      menuMesh.position.set(-8.845, 2.18, 4.95);
      menuMesh.rotation.y = Math.PI / 2;
      scene.add(menuMesh);

      // Framed Wall Clock at Z = 6.35
      const clockGroup = new THREE.Group();
      clockGroup.position.set(-8.86, 2.38, 6.38);
      clockGroup.rotation.y = Math.PI / 2;
      const clockRim = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.025, 10, 24), Mats.teakWood);
      const clockFace = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.02, 24), Mats.ceramicWhite);
      clockFace.rotation.x = Math.PI / 2;
      clockGroup.add(clockRim, clockFace);

      // Hour ticks
      for (let h = 0; h < 12; h++) {
        const a = (h / 12) * Math.PI * 2;
        const tick = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.028, 0.008), Mats.darkSteel);
        tick.position.set(Math.sin(a) * 0.17, Math.cos(a) * 0.17, 0.014);
        tick.rotation.z = -a;
        clockGroup.add(tick);
      }

      const makeHand = (len, thick, zOff, color) => {
        const pivot = new THREE.Group();
        pivot.position.z = zOff;
        const bar = new THREE.Mesh(new THREE.BoxGeometry(thick, len, 0.006), new THREE.MeshStandardMaterial({ color }));
        bar.position.y = len * 0.38;
        pivot.add(bar);
        clockGroup.add(pivot);
        return pivot;
      };
      clockHands.hour = makeHand(0.11, 0.014, 0.018, 0x111827);
      clockHands.minute = makeHand(0.155, 0.01, 0.022, 0x1e293b);
      clockHands.second = makeHand(0.165, 0.005, 0.026, 0xdc2626);
      scene.add(clockGroup);
    }

    /* =========================================================================
       7. ZONE 2: NON-AC DINING HALL (Instanced Tables, Chairs, Tumblers, Fans, Handwash)
       ========================================================================= */
    function buildNonAcDiningHall() {
      const tableCoords = mainTables;
      const numTables = tableCoords.length; // 8 tables
      const numChairs = numTables * 4;      // 32 chairs
      const numTumblers = numTables * 4;    // 32 steel tumblers

      // InstancedMesh for Table Tops & Legs
      const topInst = new THREE.InstancedMesh(new THREE.BoxGeometry(1.22, 0.045, 0.82), Mats.steel, numTables);
      topInst.castShadow = true;
      topInst.receiveShadow = true;

      const legInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.022, 0.022, 0.74, 8), Mats.darkSteel, numTables * 4);
      const jugInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.055, 0.068, 0.21, 12), Mats.steel, numTables);
      const tissueInst = new THREE.InstancedMesh(new THREE.BoxGeometry(0.13, 0.08, 0.09), Mats.ceramicWhite, numTables);
      const tumblerInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.032, 0.025, 0.09, 10), Mats.steel, numTumblers);

      // InstancedMesh for Molded Dining Chairs (seat, backrest, 4 legs)
      const chairSeatInst = new THREE.InstancedMesh(new THREE.BoxGeometry(0.42, 0.04, 0.4), Mats.moldedChair, numChairs);
      chairSeatInst.castShadow = true;
      const chairBackInst = new THREE.InstancedMesh(new THREE.BoxGeometry(0.42, 0.42, 0.04), Mats.moldedChair, numChairs);
      chairBackInst.castShadow = true;
      const chairLegInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.014, 0.012, 0.45, 6), Mats.steel, numChairs * 4);

      const d = new THREE.Object3D();
      let legIdx = 0, chairIdx = 0, cLegIdx = 0, tumbIdx = 0;

      tableCoords.forEach(([tx, tz], ti) => {
        // Table top
        d.position.set(tx, 0.75, tz);
        d.rotation.set(0, 0, 0);
        d.updateMatrix();
        topInst.setMatrixAt(ti, d.matrix);

        // Collision box covering table + tucked chairs
        addCollider(tx - 0.65, tx + 0.65, tz - 0.79, tz + 0.79);

        // 4 Table legs
        for (const lx of [-0.52, 0.52]) {
          for (const lz of [-0.33, 0.33]) {
            d.position.set(tx + lx, 0.37, tz + lz);
            d.updateMatrix();
            legInst.setMatrixAt(legIdx++, d.matrix);
          }
        }

        // Water jug & tissue holder
        d.position.set(tx, 0.88, tz);
        d.updateMatrix();
        jugInst.setMatrixAt(ti, d.matrix);

        d.position.set(tx + 0.36, 0.81, tz);
        d.updateMatrix();
        tissueInst.setMatrixAt(ti, d.matrix);

        // 4 Steel tumblers
        const tOffsets = [[-0.36, -0.22], [0.36, -0.22], [-0.535, 0.28], [0.36, 0.22]];
        tOffsets.forEach(([ox, oz]) => {
          d.position.set(tx + ox, 0.82, tz + oz);
          d.updateMatrix();
          tumblerInst.setMatrixAt(tumbIdx++, d.matrix);
        });

        // 4 Chairs around table (2 North, 2 South)
        const chairOffsets = [
          { x: -0.32, z: -0.58, rot: 0 },
          { x:  0.32, z: -0.58, rot: 0 },
          { x: -0.32, z:  0.58, rot: Math.PI },
          { x:  0.32, z:  0.58, rot: Math.PI },
        ];
        chairOffsets.forEach((co) => {
          const cx = tx + co.x;
          const cz = tz + co.z;
          d.position.set(cx, 0.45, cz);
          d.rotation.set(0, co.rot, 0);
          d.updateMatrix();
          chairSeatInst.setMatrixAt(chairIdx, d.matrix);

          const backZ = cz + (co.rot === 0 ? -0.19 : 0.19);
          d.position.set(cx, 0.67, backZ);
          d.rotation.set(0, co.rot, 0);
          d.updateMatrix();
          chairBackInst.setMatrixAt(chairIdx, d.matrix);
          chairIdx++;

          for (const lx of [-0.17, 0.17]) {
            for (const lz of [-0.16, 0.16]) {
              d.position.set(cx + lx, 0.225, cz + lz);
              d.rotation.set(0, 0, 0);
              d.updateMatrix();
              chairLegInst.setMatrixAt(cLegIdx++, d.matrix);
            }
          }
        });
      });

      scene.add(topInst, legInst, jugInst, tissueInst, tumblerInst, chairSeatInst, chairBackInst, chairLegInst);

      // --- Spinning Ceiling Fans (4 units) ---
      const fanPositions = [[-2.0, 2.8], [2.2, 2.8], [6.4, 2.8], [-6.2, 1.4]];
      fanPositions.forEach(([fx, fz]) => {
        const fan = new THREE.Group();
        fan.position.set(fx, ROOM.H, fz);

        const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.55, 8), Mats.teakWood);
        rod.position.y = -0.275;
        fan.add(rod);

        const rotor = new THREE.Group();
        rotor.position.y = -0.55;
        const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.07, 16), Mats.teakWood);
        rotor.add(hub);
        for (let b = 0; b < 3; b++) {
          const a = (b / 3) * Math.PI * 2;
          const blade = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.014, 0.11), Mats.teakWood);
          blade.position.set(Math.cos(a) * 0.34, 0, Math.sin(a) * 0.34);
          blade.rotation.y = -a;
          blade.rotation.x = 0.08;
          rotor.add(blade);
        }
        fan.add(rotor);
        scene.add(fan);
        ceilingFans.push(rotor);
      });

      // --- Bright Cool-White LED Tube Lights ---
      for (const lx of [-4.0, 0.5, 5.2]) {
        for (const lz of [0.8, 5.2]) {
          addBox(1.25, 0.04, 0.08, lx, ROOM.H - 0.06, lz, Mats.ceramicWhite);
          addBox(1.18, 0.03, 0.04, lx, ROOM.H - 0.09, lz, Mats.ledTube);
        }
      }

      // Framed Kerala Backwater Art on East Wall
      const artFrame = addBox(0.06, 0.92, 1.42, 8.86, 2.05, 3.0, Mats.teakWood);
      const artCanvas = new THREE.Mesh(
        new THREE.PlaneGeometry(1.3, 0.8),
        new THREE.MeshStandardMaterial({ map: Textures.keralaArt(), roughness: 0.4 })
      );
      artCanvas.position.set(8.825, 2.05, 3.0);
      artCanvas.rotation.y = -Math.PI / 2;
      scene.add(artCanvas);

      // --- Dedicated Handwash Station (Nook X: -1..+1, Z: -3.2..-1) ---
      // Granite vanity counter at Z = -2.85
      addBox(1.86, 0.07, 0.55, 0, 0.82, -2.82, Mats.blackGranite, { collide: true });
      addBox(1.82, 0.14, 0.48, 0, 0.72, -2.82, Mats.ceramicWhite);
      // 2 Ceramic Washbasins + Chrome Taps
      for (const bx of [-0.46, 0.46]) {
        const basin = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.14, 0.16, 18), Mats.ceramicWhite);
        basin.position.set(bx, 0.92, -2.78);
        const hollow = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.12, 0.05, 16), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.2 }));
        hollow.position.set(bx, 0.985, -2.78);
        const tapStem = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.018, 0.22, 10), Mats.steel);
        tapStem.position.set(bx, 0.96, -3.02);
        const tapSpout = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.14, 8), Mats.steel);
        tapSpout.rotation.x = Math.PI / 2.4;
        tapSpout.position.set(bx, 1.05, -2.95);
        scene.add(basin, hollow, tapStem, tapSpout);
      }
      // Large Wall Mirror
      addBox(1.66, 0.98, 0.04, 0, 1.72, -3.07, Mats.aluminum);
      addBox(1.58, 0.9, 0.02, 0, 1.72, -3.04, Mats.mirror);
      // Wall-mounted Liquid Soap Dispenser
      addBox(0.09, 0.18, 0.08, 0, 1.15, -3.04, Mats.ceramicWhite);
      addBox(0.05, 0.08, 0.085, 0, 1.17, -3.035, new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.3 }));
      // Overhead Handwash Vanity Light
      addBox(0.9, 0.05, 0.08, 0, 2.38, -3.02, Mats.ledTube);
    }

    /* =========================================================================
       8. ZONE 3: AC FAMILY DINING HALL (Rear-Right, X: +1..+9, Z: -7..-1)
       ========================================================================= */
    function buildAcFamilyRoom() {
      const acTables = familyTables;
      const nT = acTables.length;
      const nC = nT * 4;

      // Instanced dark wood-grain tables & cushioned chairs
      const topInst = new THREE.InstancedMesh(new THREE.BoxGeometry(1.36, 0.055, 0.88), Mats.darkWoodTop, nT);
      topInst.castShadow = true;
      topInst.receiveShadow = true;
      const pedInst = new THREE.InstancedMesh(new THREE.BoxGeometry(0.14, 0.74, 0.52), Mats.darkWoodTop, nT);
      const seatInst = new THREE.InstancedMesh(new THREE.BoxGeometry(0.45, 0.07, 0.44), Mats.cushion, nC);
      seatInst.castShadow = true;
      const backInst = new THREE.InstancedMesh(new THREE.BoxGeometry(0.44, 0.48, 0.06), Mats.cushion, nC);
      backInst.castShadow = true;
      const cLegInst = new THREE.InstancedMesh(new THREE.BoxGeometry(0.036, 0.45, 0.036), Mats.darkWoodTop, nC * 4);
      const jugInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.052, 0.065, 0.22, 12), Mats.brass, nT);
      const tumbInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.032, 0.026, 0.095, 10), Mats.steel, nC);

      const d = new THREE.Object3D();
      let ci = 0, cli = 0, ti = 0;

      acTables.forEach(([tx, tz], idx) => {
        d.position.set(tx, 0.76, tz);
        d.rotation.set(0, 0, 0);
        d.updateMatrix();
        topInst.setMatrixAt(idx, d.matrix);

        d.position.set(tx, 0.37, tz);
        d.updateMatrix();
        pedInst.setMatrixAt(idx, d.matrix);

        addCollider(tx - 0.72, tx + 0.72, tz - 0.84, tz + 0.84);

        d.position.set(tx, 0.89, tz);
        d.updateMatrix();
        jugInst.setMatrixAt(idx, d.matrix);

        // 4 tumblers
        for (const [ox, oz] of [[-0.4, -0.24], [0.4, -0.24], [-0.555, 0.28], [0.4, 0.24]]) {
          d.position.set(tx + ox, 0.83, tz + oz);
          d.updateMatrix();
          tumbInst.setMatrixAt(ti++, d.matrix);
        }

        // 4 cushioned chairs
        const cOffs = [
          { x: -0.36, z: -0.62, rot: 0 },
          { x:  0.36, z: -0.62, rot: 0 },
          { x: -0.36, z:  0.62, rot: Math.PI },
          { x:  0.36, z:  0.62, rot: Math.PI },
        ];
        cOffs.forEach((co) => {
          const cx = tx + co.x, cz = tz + co.z;
          d.position.set(cx, 0.46, cz);
          d.rotation.set(0, co.rot, 0);
          d.updateMatrix();
          seatInst.setMatrixAt(ci, d.matrix);

          d.position.set(cx, 0.72, cz + (co.rot === 0 ? -0.2 : 0.2));
          d.updateMatrix();
          backInst.setMatrixAt(ci, d.matrix);
          ci++;

          for (const lx of [-0.18, 0.18]) {
            for (const lz of [-0.17, 0.17]) {
              d.position.set(cx + lx, 0.225, cz + lz);
              d.rotation.set(0, 0, 0);
              d.updateMatrix();
              cLegInst.setMatrixAt(cli++, d.matrix);
            }
          }
        });

        // Hanging warm pendant lamp over each AC table
        const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 1.05, 6), Mats.darkSteel);
        cord.position.set(tx, ROOM.H - 0.525, tz);
        const shade = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.18, 18, 1, true), Mats.brass);
        shade.material.side = THREE.DoubleSide;
        shade.position.set(tx, ROOM.H - 1.08, tz);
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), Mats.warmBulb);
        bulb.position.set(tx, ROOM.H - 1.13, tz);
        scene.add(cord, shade, bulb);
      });

      scene.add(topInst, pedInst, seatInst, backInst, cLegInst, jugInst, tumbInst);

      // --- 2 Wall-Mounted Split AC Units with Subtle Indicator LEDs ---
      const acUnits = [
        { pos: [4.8, 2.95, -6.78], rotY: 0 },
        { pos: [8.78, 2.95, -4.0], rotY: -Math.PI / 2 },
      ];
      acUnits.forEach((u) => {
        const g = new THREE.Group();
        g.position.set(...u.pos);
        g.rotation.y = u.rotY;
        const body = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.32, 0.24), Mats.ceramicWhite);
        const vent = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.06, 0.03), Mats.darkSteel);
        vent.position.set(0, -0.09, 0.115);
        const led = new THREE.Mesh(
          new THREE.BoxGeometry(0.04, 0.018, 0.01),
          new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x22c55e, emissiveIntensity: 3.0 })
        );
        led.position.set(0.42, 0.02, 0.122);
        const display = new THREE.Mesh(
          new THREE.BoxGeometry(0.09, 0.04, 0.01),
          new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x38bdf8, emissiveIntensity: 1.8 })
        );
        display.position.set(0.28, 0.02, 0.122);
        g.add(body, vent, led, display);
        scene.add(g);
      });

      // Warm Recessed Ceiling Spotlights (emissive cans)
      for (const sx of [2.4, 5.2, 8.0]) {
        for (const sz of [-1.8, -6.2]) {
          const trim = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.03, 14), Mats.darkSteel);
          trim.position.set(sx, ROOM.H - 0.05, sz);
          const glow = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.032, 12), Mats.warmBulb);
          glow.position.set(sx, ROOM.H - 0.052, sz);
          scene.add(trim, glow);
        }
      }

      // Artwork on AC Rear Wall
      addBox(1.5, 0.94, 0.06, 5.2, 1.9, -6.86, Mats.darkWoodTop);
      const acArt = new THREE.Mesh(
        new THREE.PlaneGeometry(1.38, 0.82),
        new THREE.MeshStandardMaterial({ map: Textures.keralaArt(), roughness: 0.4 })
      );
      acArt.position.set(5.2, 1.9, -6.825);
      scene.add(acArt);
    }

    /* =========================================================================
       9. ZONE 4: SEPARATE COMMERCIAL KITCHEN (Rear-Left, X: -9..-1, Z: -7..-1)
       ========================================================================= */
    function buildCommercialKitchen() {
      // --- Multi-Burner Commercial Gas Stove (Z = -6.35, X: -8.3..-5.7) ---
      addBox(2.5, 0.84, 0.88, -7.0, 0.42, -6.38, Mats.steel, { collide: true, castShadow: true });
      const flameMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0ea5e9, emissiveIntensity: 3.5 });
      for (const bx of [-7.8, -7.0, -6.2]) {
        // Heavy cast-iron burner grate
        addBox(0.56, 0.04, 0.56, bx, 0.86, -6.38, Mats.castIron);
        const flame = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.015, 6, 16), flameMat);
        flame.rotation.x = Math.PI / 2;
        flame.position.set(bx, 0.87, -6.38);
        scene.add(flame);
      }

      // --- Flat Iron Porotta Tawa / Griddle Station (X: -5.5..-3.7, Z = -6.38) ---
      addBox(1.7, 0.84, 0.88, -4.6, 0.42, -6.38, Mats.steel, { collide: true });
      // Thick seasoned cast-iron tawa slab
      addBox(1.52, 0.055, 0.76, -4.6, 0.87, -6.38, Mats.castIron);
      // Golden layered Kerala porottas sizzling on the tawa!
      const porottaMat = new THREE.MeshStandardMaterial({ color: 0xdfa754, roughness: 0.62 });
      for (const [px, pz] of [[-4.95, -6.45], [-4.55, -6.32], [-4.15, -6.48], [-4.3, -6.18]]) {
        const p = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.115, 0.018, 16), porottaMat);
        p.position.set(px, 0.91, pz);
        scene.add(p);
      }
      // Steel turner / spatula
      addBox(0.08, 0.01, 0.28, -5.18, 0.91, -6.2, Mats.steel);

      // --- Overhead Stainless-Steel Exhaust Hood ---
      addBox(4.8, 0.58, 1.15, -5.9, 2.38, -6.32, Mats.steel, { castShadow: true });
      addBox(1.2, 0.85, 0.65, -5.9, 3.08, -6.42, Mats.steel); // Exhaust duct to ceiling
      // Baffle grease filter slats underneath hood
      for (let i = 0; i < 6; i++) {
        addBox(0.68, 0.03, 0.72, -7.8 + i * 0.76, 2.09, -6.32, Mats.darkSteel);
      }

      // --- Large Aluminum Biryani Chembu (Traditional Tapered Pots) ---
      function makeChembu(x, y, z, scale = 1) {
        const g = new THREE.Group();
        g.position.set(x, y, z);
        const body = new THREE.Mesh(new THREE.CylinderGeometry(0.24 * scale, 0.33 * scale, 0.38 * scale, 20), Mats.aluminum);
        body.position.y = 0.19 * scale;
        body.castShadow = true;
        const rim = new THREE.Mesh(new THREE.TorusGeometry(0.24 * scale, 0.018 * scale, 8, 20), Mats.steel);
        rim.rotation.x = Math.PI / 2;
        rim.position.y = 0.38 * scale;
        const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.25 * scale, 0.26 * scale, 0.03 * scale, 18), Mats.aluminum);
        lid.position.y = 0.395 * scale;
        g.add(body, rim, lid);
        scene.add(g);
      }

      // One Biryani Chembu cooking on the stove
      makeChembu(-7.8, 0.88, -6.38, 0.92);

      // Rear-Right Stainless Worktable (X: -3.5..-1.2, Z = -6.38) with 2 Biryani Chembus
      addBox(2.2, 0.84, 0.88, -2.35, 0.42, -6.38, Mats.steel, { collide: true });
      makeChembu(-2.9, 0.84, -6.38, 1.05);
      makeChembu(-1.85, 0.84, -6.38, 0.88);

      // --- Center Stainless-Steel Island Prep Table ---
      addBox(2.2, 0.06, 0.95, -4.3, 0.85, -3.7, Mats.steel, { collide: true, castShadow: true });
      addBox(2.05, 0.04, 0.82, -4.3, 0.28, -3.7, Mats.steel); // Lower shelf
      for (const lx of [-5.3, -3.3]) {
        for (const lz of [-4.1, -3.3]) {
          addBox(0.05, 0.84, 0.05, lx, 0.42, lz, Mats.steel);
        }
      }

      // --- East Wall Prep Table (X = -1.52, Z: -5.4..-1.8) ---
      addBox(0.76, 0.84, 3.4, -1.52, 0.42, -3.6, Mats.steel, { collide: true });

      // Fresh Green Banana Leaves stacked on East Prep Table & Center Island
      for (let i = 0; i < 6; i++) {
        const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.012, 0.72), Mats.bananaLeaf);
        leaf.position.set(-1.52, 0.86 + i * 0.015, -2.65);
        leaf.rotation.y = (i - 3) * 0.04;
        scene.add(leaf);
      }
      for (let i = 0; i < 4; i++) {
        const leaf2 = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.012, 0.42), Mats.bananaLeaf);
        leaf2.position.set(-4.7, 0.89 + i * 0.014, -3.7);
        leaf2.rotation.y = (i - 2) * 0.05;
        scene.add(leaf2);
      }

      // --- Wall Shelves with Spice Jars & Stacked Steel Plates (InstancedMesh) ---
      // East Wall Shelves (X = -1.26, Z: -5.2..-2.0)
      addBox(0.32, 0.04, 3.2, -1.26, 1.56, -3.6, Mats.steel);
      addBox(0.32, 0.04, 3.2, -1.26, 2.08, -3.6, Mats.steel);

      // West Wall Storage Shelf (X = -8.68, Z: -5.2..-2.4)
      addBox(0.36, 0.04, 2.6, -8.68, 1.48, -3.8, Mats.steel);
      addBox(0.36, 0.04, 2.6, -8.68, 2.02, -3.8, Mats.steel);

      // Instanced Colorful Spice Jars (turmeric, chili, pepper, cardamom, coriander)
      const spiceColors = [0xeab308, 0xdc2626, 0x27272a, 0x16a34a, 0xb45309, 0xd97706];
      const jarGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.16, 10);
      const jarMat = new THREE.MeshStandardMaterial({ roughness: 0.35, metalness: 0.1 });
      const jarPositions = [];
      for (let i = 0; i < 12; i++) jarPositions.push([-1.26, 1.66, -4.95 + i * 0.24]);
      for (let i = 0; i < 10; i++) jarPositions.push([-8.68, 1.58, -4.9 + i * 0.24]);

      const jarInst = new THREE.InstancedMesh(jarGeo, jarMat, jarPositions.length);
      const d = new THREE.Object3D();
      const col = new THREE.Color();
      jarPositions.forEach(([jx, jy, jz], idx) => {
        d.position.set(jx, jy, jz);
        d.rotation.set(0, 0, 0);
        d.updateMatrix();
        jarInst.setMatrixAt(idx, d.matrix);
        col.setHex(spiceColors[idx % spiceColors.length]);
        jarInst.setColorAt(idx, col);
      });
      scene.add(jarInst);

      // Instanced Stacked Stainless-Steel Plates (on shelves & serving pass-through)
      const plateGeo = new THREE.CylinderGeometry(0.14, 0.12, 0.016, 16);
      const plateCoords = [];
      // 3 stacks on upper East shelf
      for (const pz of [-4.6, -3.9, -3.2]) {
        for (let s = 0; s < 8; s++) plateCoords.push([-1.26, 2.11 + s * 0.018, pz]);
      }
      // 2 stacks ready at the Pass-Through Serving Window (Z = -1.0)
      for (const px of [-3.3, -3.8]) {
        for (let s = 0; s < 6; s++) plateCoords.push([px, 1.13 + s * 0.018, -1.0]);
      }
      const plateInst = new THREE.InstancedMesh(plateGeo, Mats.steel, plateCoords.length);
      plateCoords.forEach(([px, py, pz], idx) => {
        d.position.set(px, py, pz);
        d.updateMatrix();
        plateInst.setMatrixAt(idx, d.matrix);
      });
      scene.add(plateInst);

      // Bright Cool-White Kitchen Tube Lights
      for (const kx of [-6.8, -3.0]) {
        for (const kz of [-5.2, -2.5]) {
          addBox(1.3, 0.04, 0.08, kx, ROOM.H - 0.05, kz, Mats.ceramicWhite);
          addBox(1.22, 0.03, 0.04, kx, ROOM.H - 0.08, kz, Mats.ledTube);
        }
      }
    }

    buildArchitecture();
    buildCashCounterZone();
    buildNonAcDiningHall();
    buildAcFamilyRoom();
    buildCommercialKitchen();
    addCollider(-8.9,-8.47,-5.12,-2.48);
    // One shadow-casting roof, including a finished exterior ridge.
    addBox(18.45,.20,14.45,0,3.62,0,Mats.darkSteel);
    addBox(18.55,.09,14.55,0,3.755,0,Mats.teakWood);
    addBox(18.65,.10,.18,0,3.48,9.18,Mats.brass);
    // Cool light above the steel tables, warm light over the family booths.
    for(const [x,y,z,c,p,r] of [
      [-4.7,2.92,3.4,0xffefd9,10,9],[4.3,3.05,3,0xeef7ff,16,10],
      [5,2.9,-4,0xffbf78,18,8],[-5.2,3,-4.2,0xe8f7ff,14,8],
      ...compact?[]:[[-6.9,1.9,5.6,0xffcb81,1.7,3],[.2,3.1,1.5,0xfff7e8,5,6]]
    ]){
      const light=new THREE.PointLight(c,p,r,1.55)
      light.position.set(x,y,z);scene.add(light)
    }
    // Metal retains a diffuse component where phones have no reflection probe.
    for(const mat of Object.values(Mats))if(mat.metalness>.5)mat.metalness*=.63
    // Batch static boxes and repeated cylindrical details, preserving moving pivots.
    const animated=new Set([...doors.map(d=>d.pivot),...ceilingFans,...Object.values(clockHands)])
    const boxGeo=new THREE.BoxGeometry(),shared=new Map(),sets=new Map()
    function collect(o){
      if(animated.has(o)||o.isInstancedMesh)return
      if(o.isMesh&&!o.material.transparent){
        const g=o.geometry
        if(g.type==='BoxGeometry'){
          const {width,height,depth}=g.parameters
          o.scale.multiply(new THREE.Vector3(width,height,depth));o.geometry=boxGeo
        }else if(['CylinderGeometry','SphereGeometry','TorusGeometry'].includes(g.type)){
          const key=g.type+JSON.stringify(g.parameters)
          if(!shared.has(key))shared.set(key,g)
          o.geometry=shared.get(key)
        }
        const key=o.material.uuid+o.geometry.uuid
        if(!sets.has(key))sets.set(key,[])
        sets.get(key).push(o)
      }
      o.children.forEach(collect)
    }
    collect(scene)
    scene.updateWorldMatrix(true,true)
    const inv=scene.matrixWorld.clone().invert()
    for(const parts of sets.values()){
      if(parts.length<2)continue
      const m=new THREE.InstancedMesh(parts[0].geometry,parts[0].material,parts.length)
      parts.forEach((o,i)=>{
        m.setMatrixAt(i,new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld))
        o.removeFromParent()
      })
      scene.add(m)
    }
    // Use the same doorway positions for guests and players on every client.
    function update(t,f,actors){
      for(const d of doors){
        const open=actors.some(o=>Math.hypot(o.x-d.center.x,o.z-scene.position.z-d.center.z)<2.12)
        d.isOpen=open
        d.currentAngle+=((open?d.openAngle:0)-d.currentAngle)*f
        d.pivot.rotation.y=d.currentAngle
      }
      for(const rotor of ceilingFans)rotor.rotation.y=4.8*t
      const now=new Date(),sec=now.getSeconds()+now.getMilliseconds()/1000
      const min=now.getMinutes()+sec/60
      clockHands.second.rotation.z=-sec*Math.PI/30
      clockHands.minute.rotation.z=-min*Math.PI/30
      clockHands.hour.rotation.z=-(now.getHours()+min/60)*Math.PI/6
    }
    return {colliders,update}
}
