// Built from the supplied Kerala asset studios. All factories use the game's Three.js instance.
export function createKits(THREE){
    /* =========================================================================
       MODULE 1: PROCEDURAL PBR TEXTURE FACTORY (Zero External Image Assets)
       Copy-paste friendly for drop-in integration into any Three.js scene
       ========================================================================= */
    class CharacterTextureFactory {
      static makeCanvasTex(w, h, drawFn, repX = 1, repY = 1) {
        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        const ctx = c.getContext('2d');
        drawFn(ctx, w, h);
        const tex = new THREE.CanvasTexture(c);
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(repX, repY);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 4;
        return tex;
      }

      // Expressive stylized face texture (supports blinking, bindi, subtle cheeks)
      static createFaceTexture(skinHex, { eyesClosed = false, bindi = false, lipsHex = '#9e534a' } = {}) {
        return this.makeCanvasTex(512, 256, (ctx, w, h) => {
          ctx.fillStyle = skinHex;
          ctx.fillRect(0, 0, w, h);

          // Subtle warm cheek blush & shading around front face (u = 0.5)
          const cx = w * 0.5;
          const cy = h * 0.52;

          ctx.fillStyle = 'rgba(180, 75, 55, 0.11)';
          ctx.beginPath(); ctx.ellipse(cx - 46, cy + 16, 20, 12, 0, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.ellipse(cx + 46, cy + 16, 20, 12, 0, 0, Math.PI * 2); ctx.fill();

          // Eyebrows
          ctx.strokeStyle = '#1b1410';
          ctx.lineWidth = 5;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(cx - 52, cy - 22);
          ctx.quadraticCurveTo(cx - 34, cy - 30, cx - 16, cy - 22);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(cx + 16, cy - 22);
          ctx.quadraticCurveTo(cx + 34, cy - 30, cx + 52, cy - 22);
          ctx.stroke();

          // Eyes
          for (const side of [-1, 1]) {
            const ex = cx + side * 34;
            const ey = cy - 4;
            if (eyesClosed) {
              ctx.strokeStyle = '#1b1410';
              ctx.lineWidth = 4;
              ctx.beginPath();
              ctx.moveTo(ex - 13, ey);
              ctx.quadraticCurveTo(ex, ey + 6, ex + 13, ey);
              ctx.stroke();
            } else {
              // Sclera
              ctx.fillStyle = '#f8fafc';
              ctx.beginPath(); ctx.ellipse(ex, ey, 13, 9, 0, 0, Math.PI * 2); ctx.fill();
              // Dark iris
              ctx.fillStyle = '#1c1410';
              ctx.beginPath(); ctx.arc(ex, ey, 7.2, 0, Math.PI * 2); ctx.fill();
              // Catchlight
              ctx.fillStyle = '#ffffff';
              ctx.beginPath(); ctx.arc(ex - 2.5, ey - 2.5, 2.4, 0, Math.PI * 2); ctx.fill();
              // Upper lash line
              ctx.strokeStyle = '#14100d';
              ctx.lineWidth = 3.2;
              ctx.beginPath();
              ctx.arc(ex, ey + 1, 13, Math.PI * 1.12, Math.PI * 1.88);
              ctx.stroke();
            }
          }

          // Traditional bindi (for female preset)
          if (bindi) {
            ctx.fillStyle = '#991b1b';
            ctx.beginPath(); ctx.arc(cx, cy - 26, 4.5, 0, Math.PI * 2); ctx.fill();
          }

          // Gentle warm smile
          ctx.strokeStyle = lipsHex;
          ctx.lineWidth = 4.5;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(cx - 20, cy + 34);
          ctx.quadraticCurveTo(cx, cy + 45, cx + 20, cy + 34);
          ctx.stroke();
        });
      }

      // Authentic Kerala Checkered Lungi weave
      static createCheckeredLungi(primaryHex = '#1e4d6b', accentHex = '#f1f5f9') {
        return this.makeCanvasTex(256, 256, (ctx, w, h) => {
          ctx.fillStyle = primaryHex;
          ctx.fillRect(0, 0, w, h);

          // Woven cross bands
          ctx.fillStyle = 'rgba(0,0,0,0.22)';
          for (let i = 0; i < w; i += 64) {
            ctx.fillRect(i, 0, 22, h);
            ctx.fillRect(0, i, w, 22);
          }
          ctx.fillStyle = accentHex;
          ctx.globalAlpha = 0.72;
          for (let i = 28; i < w; i += 64) {
            ctx.fillRect(i, 0, 6, h);
            ctx.fillRect(0, i, w, 6);
          }
          ctx.globalAlpha = 0.25;
          for (let i = 40; i < w; i += 64) {
            ctx.fillRect(i, 0, 3, h);
            ctx.fillRect(0, i, w, 3);
          }
          ctx.globalAlpha = 1;
        }, 3, 2);
      }

      // Crisp off-white cotton with gold Kerala Kasavu border
      static createKasavuFabric(baseHex = '#f7f3e8', goldHex = '#d4a337') {
        return this.makeCanvasTex(256, 256, (ctx, w, h) => {
          ctx.fillStyle = baseHex;
          ctx.fillRect(0, 0, w, h);

          // Subtle handloom linen grain
          ctx.fillStyle = 'rgba(140, 125, 100, 0.08)';
          for (let y = 0; y < h; y += 4) ctx.fillRect(0, y, w, 1);
          for (let x = 0; x < w; x += 6) ctx.fillRect(x, 0, 1, h);

          // Golden Kasavu border near bottom
          ctx.fillStyle = goldHex;
          ctx.fillRect(0, h - 54, w, 38);
          ctx.fillStyle = '#b45309';
          ctx.fillRect(0, h - 58, w, 4);
          ctx.fillRect(0, h - 16, w, 4);
          // Shimmer thread pattern inside gold border
          ctx.fillStyle = 'rgba(255, 245, 200, 0.45)';
          for (let x = 0; x < w; x += 10) {
            ctx.fillRect(x, h - 50, 4, 30);
          }
        }, 2, 1);
      }

      // Ethnic patterned churidar fabric
      static createChuridarFabric(baseHex = '#9f1239', accentHex = '#fbbf24') {
        return this.makeCanvasTex(256, 256, (ctx, w, h) => {
          ctx.fillStyle = baseHex;
          ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = accentHex;
          ctx.globalAlpha = 0.42;
          for (let y = 16; y < h; y += 32) {
            for (let x = 16; x < w; x += 32) {
              ctx.beginPath();
              ctx.moveTo(x, y - 7);
              ctx.lineTo(x + 6, y);
              ctx.lineTo(x, y + 7);
              ctx.lineTo(x - 6, y);
              ctx.closePath();
              ctx.fill();
            }
          }
          ctx.globalAlpha = 1;
          ctx.fillStyle = accentHex;
          ctx.fillRect(0, h - 22, w, 12);
        }, 2, 2);
      }

      // Subtle cotton / denim weave
      static createWeave(baseHex = '#ffffff') {
        return this.makeCanvasTex(128, 128, (ctx, w, h) => {
          ctx.fillStyle = baseHex;
          ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = 'rgba(0, 0, 0, 0.045)';
          for (let y = 0; y < h; y += 4) ctx.fillRect(0, y, w, 1.5);
          ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
          for (let x = 0; x < w; x += 4) ctx.fillRect(x, 0, 1.5, h);
        }, 3, 3);
      }
    }

    /* =========================================================================
       MODULE 2: CHARACTER PRESETS & REUSABLE CHARACTER FACTORY
       ========================================================================= */
    const CHARACTER_PRESETS = {
      chef: {
        label: 'Porotta Master / Chef',
        gender: 'male',
        skin: '#9c6644',
        topColor: '#f1f5f9',
        bottomColor: '#1d4e6b',
        outfit: 'lungi',
        hair: 'curly',
        facial: 'mustache',
        glasses: false,
        towel: true,
        apron: true,
        prop: 'spatula',
        defaultAnim: 'cook',
      },
      cashier: {
        label: 'Cashier / Hotel Owner',
        gender: 'male',
        skin: '#b07a57',
        topColor: '#faf7f0',
        bottomColor: '#d4a337',
        outfit: 'mundu',
        hair: 'slick',
        facial: 'mustache',
        glasses: true,
        towel: false,
        apron: false,
        prop: 'none',
        watch: true,
        defaultAnim: 'idle',
      },
      waiter: {
        label: 'Waiter / Supplier',
        gender: 'male',
        skin: '#8d5939',
        topColor: '#93c5fd',
        bottomColor: '#1e293b',
        outfit: 'trousers',
        hair: 'parted',
        facial: 'none',
        glasses: false,
        towel: false,
        apron: false,
        prop: 'tray',
        defaultAnim: 'carry',
      },
      maleCustomer: {
        label: 'Male Customer',
        gender: 'male',
        skin: '#a9714b',
        topColor: '#2f6f5e',
        bottomColor: '#334155',
        outfit: 'trousers',
        hair: 'parted',
        facial: 'beard',
        glasses: false,
        towel: false,
        apron: false,
        prop: 'none',
        watch: true,
        defaultAnim: 'walk',
      },
      femaleCustomer: {
        label: 'Female Customer',
        gender: 'female',
        skin: '#bd8562',
        topColor: '#9f1239',
        bottomColor: '#d4a337',
        outfit: 'saree',
        hair: 'bun',
        facial: 'none',
        glasses: false,
        towel: false,
        apron: false,
        prop: 'none',
        bindi: true,
        jewelry: true,
        defaultAnim: 'idle',
      },
    };

    class CharacterFactory {
      static createKeralaCharacter(config = {}) {
        const cfg = { ...CHARACTER_PRESETS.chef, ...config };
        const isFemale = cfg.gender === 'female' || cfg.outfit === 'saree' || cfg.outfit === 'churidar';
        const scaleH = isFemale ? 0.955 : 1.0;

        // Materials
        const skinMat = new THREE.MeshStandardMaterial({ color: cfg.skin, roughness: 0.68, metalness: 0.02 });
        const faceTexOpen = CharacterTextureFactory.createFaceTexture(cfg.skin, { eyesClosed: false, bindi: !!cfg.bindi || isFemale });
        const faceTexClosed = CharacterTextureFactory.createFaceTexture(cfg.skin, { eyesClosed: true, bindi: !!cfg.bindi || isFemale });
        const faceMat = new THREE.MeshStandardMaterial({ map: faceTexOpen, roughness: 0.62, metalness: 0.02 });

        const hairMat = new THREE.MeshStandardMaterial({ color: 0x161210, roughness: 0.82, metalness: 0.04 });
        const greyHairMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.78 });
        const topMat = new THREE.MeshStandardMaterial({
          map: cfg.outfit === 'churidar'
            ? CharacterTextureFactory.createChuridarFabric(cfg.topColor, cfg.bottomColor)
            : CharacterTextureFactory.createWeave(cfg.topColor),
          roughness: 0.78,
        });

        let bottomMat;
        if (cfg.outfit === 'lungi') {
          bottomMat = new THREE.MeshStandardMaterial({
            map: CharacterTextureFactory.createCheckeredLungi(cfg.bottomColor, '#f8fafc'),
            roughness: 0.85,
          });
        } else if (cfg.outfit === 'mundu' || cfg.outfit === 'saree') {
          bottomMat = new THREE.MeshStandardMaterial({
            map: CharacterTextureFactory.createKasavuFabric('#faf6eb', cfg.bottomColor || '#d4a337'),
            roughness: 0.82,
          });
        } else {
          bottomMat = new THREE.MeshStandardMaterial({
            map: CharacterTextureFactory.createWeave(cfg.bottomColor),
            roughness: 0.82,
          });
        }

        const shoeMat = new THREE.MeshStandardMaterial({ color: cfg.outfit === 'trousers' ? 0x1f1916 : 0x4b2e1b, roughness: 0.55 });
        const steelMat = new THREE.MeshStandardMaterial({ color: 0xdbe2e8, roughness: 0.24, metalness: 0.88 });
        const goldMat = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.24, metalness: 0.88 });
        const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.85 });

        // Hierarchical Rig
        const root = new THREE.Group();
        root.scale.setScalar(scaleH);

        const hips = new THREE.Group();
        hips.position.y = 0.88;
        root.add(hips);

        const hipW = isFemale ? 0.16 : 0.165;
        const shoulderW = isFemale ? 0.175 : 0.205;

        // Pelvis
        const pelvis = new THREE.Mesh(
          new THREE.CylinderGeometry(hipW * 0.92, hipW, 0.14, 16),
          cfg.outfit === 'trousers' ? bottomMat : (cfg.outfit === 'churidar' ? topMat : bottomMat)
        );
        pelvis.position.y = 0.02;
        pelvis.scale.set(1.0, 1.0, 0.72);
        pelvis.castShadow = true;
        hips.add(pelvis);

        // Torso
        const torso = new THREE.Group();
        torso.position.y = 0.07;
        hips.add(torso);

        const chestTopR = isFemale ? 0.145 : 0.175;
        const waistR = isFemale ? 0.12 : 0.145;
        const torsoMesh = new THREE.Mesh(new THREE.CylinderGeometry(chestTopR, waistR, 0.44, 18), topMat);
        torsoMesh.position.y = 0.23;
        torsoMesh.scale.set(1.05, 1.0, 0.68);
        torsoMesh.castShadow = true;
        torso.add(torsoMesh);

        // Rounded shoulders cap
        const shoulderCap = new THREE.Mesh(new THREE.CapsuleGeometry(0.088, shoulderW * 1.45, 8, 12), topMat);
        shoulderCap.rotation.z = Math.PI / 2;
        shoulderCap.position.set(0, 0.41, 0);
        shoulderCap.scale.set(1.0, 1.0, 0.82);
        shoulderCap.castShadow = true;
        torso.add(shoulderCap);

        // Shirt collar & placket (for male shirts)
        if (!isFemale) {
          const collar = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.015, 8, 18), topMat);
          collar.rotation.x = Math.PI / 2;
          collar.position.set(0, 0.46, 0.01);
          torso.add(collar);

          // Front pocket + pen accent for Cashier/Waiter
          const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.075, 0.01), topMat);
          pocket.position.set(0.072, 0.31, 0.118);
          torso.add(pocket);
        }

        // Churidar long kurti skirt over hips
        if (cfg.outfit === 'churidar') {
          const kurti = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.195, 0.42, 18), topMat);
          kurti.position.y = -0.14;
          kurti.scale.set(1.0, 1.0, 0.78);
          kurti.castShadow = true;
          hips.add(kurti);

          // Draped dupatta scarf across torso
          const dupMat = new THREE.MeshStandardMaterial({ color: cfg.bottomColor, roughness: 0.7, transparent: true, opacity: 0.9 });
          const dup = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.56, 0.02), dupMat);
          dup.position.set(0.01, 0.24, 0.125);
          dup.rotation.z = -0.45;
          torso.add(dup);
        }

        // Kerala Saree diagonal pallu sash
        if (cfg.outfit === 'saree') {
          const pallu = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.54, 0.022), bottomMat);
          pallu.position.set(0.0, 0.24, 0.115);
          pallu.rotation.z = 0.48;
          pallu.castShadow = true;
          torso.add(pallu);
        }

        // Kitchen Apron
        if (cfg.apron) {
          const apronMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.85 });
          const apronBib = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.28, 0.02), apronMat);
          apronBib.position.set(0, 0.22, 0.124);
          const apronSkirt = new THREE.Mesh(new THREE.CylinderGeometry(0.172, 0.185, 0.44, 16, 1, true, -Math.PI * 0.42, Math.PI * 0.84), apronMat);
          apronSkirt.material.side = THREE.DoubleSide;
          apronSkirt.position.set(0, -0.17, 0.01);
          apronSkirt.scale.set(1.0, 1.0, 0.78);
          const apronBelt = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.014, 6, 18), apronMat);
          apronBelt.rotation.x = Math.PI / 2;
          apronBelt.position.set(0, 0.06, 0);
          apronBelt.scale.set(1.0, 0.76, 1.0);
          torso.add(apronBib, apronBelt);
          hips.add(apronSkirt);
        }

        // Traditional Cotton Thorthu (Towel) draped over left shoulder
        if (cfg.towel) {
          const towelTex = CharacterTextureFactory.createKasavuFabric('#f8fafc', '#dc2626');
          const towelMat = new THREE.MeshStandardMaterial({ map: towelTex, roughness: 0.92 });
          const tFront = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.34, 0.024), towelMat);
          tFront.position.set(-shoulderW * 0.72, 0.28, 0.11);
          tFront.rotation.x = -0.06;
          const tTop = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.03, 0.22), towelMat);
          tTop.position.set(-shoulderW * 0.72, 0.46, 0.0);
          const tBack = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.32, 0.024), towelMat);
          tBack.position.set(-shoulderW * 0.72, 0.29, -0.11);
          torso.add(tFront, tTop, tBack);
        }

        // Neck & Head
        const neck = new THREE.Group();
        neck.position.set(0, 0.47, 0);
        torso.add(neck);

        const neckMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.058, 0.09, 12), skinMat);
        neckMesh.position.y = 0.035;
        neck.add(neckMesh);

        const head = new THREE.Group();
        head.position.set(0, 0.16, 0.01);
        neck.add(head);

        // Sculpted slightly oval head (rotated so UV u=0.5 faces +Z)
        const headGeo = new THREE.SphereGeometry(0.115, 24, 20);
        const headMesh = new THREE.Mesh(headGeo, faceMat);
        headMesh.scale.set(0.92, 1.08, 0.95);
        headMesh.rotation.y = -Math.PI / 2;
        headMesh.castShadow = true;
        head.add(headMesh);

        // 3D Nose & Ears
        const nose = new THREE.Mesh(new THREE.ConeGeometry(0.016, 0.038, 8), skinMat);
        nose.position.set(0, -0.008, 0.112);
        nose.rotation.x = Math.PI * 0.42;
        head.add(nose);

        for (const side of [-1, 1]) {
          const ear = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 8), skinMat);
          ear.scale.set(0.55, 1.15, 0.8);
          ear.position.set(side * 0.105, -0.005, -0.005);
          head.add(ear);
          // Gold jhumka earrings for female preset
          if (isFemale || cfg.jewelry) {
            const jhumka = new THREE.Mesh(new THREE.ConeGeometry(0.011, 0.022, 10), goldMat);
            jhumka.position.set(side * 0.106, -0.036, -0.004);
            head.add(jhumka);
          }
        }

        // Hairstyles
        const hairGroup = new THREE.Group();
        head.add(hairGroup);
        const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.119, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.58), hairMat);
        hairCap.scale.set(0.95, 1.07, 0.99);
        hairCap.position.set(0, 0.012, -0.008);
        hairCap.rotation.x = -0.18;
        hairGroup.add(hairCap);

        if (cfg.hair === 'curly') {
          for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            const puff = new THREE.Mesh(new THREE.SphereGeometry(0.034, 8, 8), hairMat);
            puff.position.set(Math.sin(a) * 0.092, 0.092 + (i % 2) * 0.014, Math.cos(a) * 0.088 - 0.01);
            hairGroup.add(puff);
          }
        } else if (cfg.hair === 'slick') {
          const topSweep = new THREE.Mesh(new THREE.SphereGeometry(0.095, 14, 10), hairMat);
          topSweep.scale.set(1.0, 0.45, 1.18);
          topSweep.position.set(0, 0.105, -0.01);
          hairGroup.add(topSweep);
          // Subtle grey temple streaks
          for (const side of [-1, 1]) {
            const temple = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.04, 0.04), greyHairMat);
            temple.position.set(side * 0.102, 0.03, 0.025);
            hairGroup.add(temple);
          }
        } else if (cfg.hair === 'bun' || cfg.hair === 'braid') {
          // Back hair drape
          const backHair = new THREE.Mesh(new THREE.SphereGeometry(0.115, 16, 12), hairMat);
          backHair.scale.set(0.95, 1.02, 0.78);
          backHair.position.set(0, -0.01, -0.045);
          hairGroup.add(backHair);

          if (cfg.hair === 'bun') {
            const bun = new THREE.Mesh(new THREE.SphereGeometry(0.056, 14, 12), hairMat);
            bun.position.set(0, -0.01, -0.132);
            hairGroup.add(bun);
            // Mullappoo (Jasmine flower garland around bun)
            for (let j = 0; j < 10; j++) {
              const a = (j / 10) * Math.PI * 2;
              const fl = new THREE.Mesh(new THREE.SphereGeometry(0.013, 6, 6), whiteMat);
              fl.position.set(Math.cos(a) * 0.052, -0.01 + Math.sin(a) * 0.052, -0.11);
              hairGroup.add(fl);
            }
          } else {
            // Long braid down back
            for (let b = 0; b < 7; b++) {
              const seg = new THREE.Mesh(new THREE.SphereGeometry(0.028 - b * 0.002, 8, 8), hairMat);
              seg.position.set(0, -0.06 - b * 0.042, -0.115 - b * 0.003);
              hairGroup.add(seg);
            }
            // Jasmine strip at top of braid
            for (let j = -2; j <= 2; j++) {
              const fl = new THREE.Mesh(new THREE.SphereGeometry(0.012, 6, 6), whiteMat);
              fl.position.set(j * 0.018, -0.045, -0.125);
              hairGroup.add(fl);
            }
          }
        }

        // Facial Hair (Classic Kerala Mustache / Full Beard)
        if (cfg.facial === 'mustache' || cfg.facial === 'beard') {
          for (const side of [-1, 1]) {
            const stache = new THREE.Mesh(new THREE.CapsuleGeometry(0.011, 0.026, 4, 8), hairMat);
            stache.rotation.z = Math.PI / 2 - side * 0.28;
            stache.position.set(side * 0.022, -0.032, 0.106);
            head.add(stache);
          }
        }
        if (cfg.facial === 'beard') {
          const chin = new THREE.Mesh(new THREE.SphereGeometry(0.088, 14, 12, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55), hairMat);
          chin.scale.set(0.98, 1.02, 0.95);
          chin.position.set(0, -0.035, 0.012);
          head.add(chin);
        }

        // Spectacles / Glasses
        if (cfg.glasses) {
          const glassGroup = new THREE.Group();
          glassGroup.position.set(0, 0.014, 0.106);
          const lensMat = new THREE.MeshStandardMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.28, roughness: 0.05, metalness: 0.3 });
          for (const side of [-1, 1]) {
            const rim = new THREE.Mesh(new THREE.TorusGeometry(0.026, 0.0035, 8, 18), goldMat);
            rim.position.x = side * 0.036;
            const lens = new THREE.Mesh(new THREE.CircleGeometry(0.024, 14), lensMat);
            lens.position.x = side * 0.036;
            const temple = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.004, 0.11), goldMat);
            temple.position.set(side * 0.062, 0.004, -0.055);
            glassGroup.add(rim, lens, temple);
          }
          const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.004, 0.004), goldMat);
          glassGroup.add(bridge);
          head.add(glassGroup);
        }

        // --- Arms (Shoulders -> UpperArms -> Forearms -> Hands + PropSockets) ---
        function buildArm(side) {
          const shoulder = new THREE.Group();
          shoulder.position.set(side * shoulderW, 0.405, 0);
          torso.add(shoulder);

          const isShortSleeve = cfg.outfit === 'saree' || cfg.apron || cfg.outfit === 'lungi';
          const upperArm = new THREE.Group();
          shoulder.add(upperArm);

          const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.044, isShortSleeve ? 0.12 : 0.21, 8, 12), topMat);
          sleeve.position.y = isShortSleeve ? -0.08 : -0.13;
          sleeve.castShadow = true;
          upperArm.add(sleeve);

          if (isShortSleeve) {
            const bareUpper = new THREE.Mesh(new THREE.CapsuleGeometry(0.037, 0.12, 6, 10), skinMat);
            bareUpper.position.y = -0.19;
            upperArm.add(bareUpper);
          }

          const forearm = new THREE.Group();
          forearm.position.y = -0.27;
          upperArm.add(forearm);

          const fMat = (cfg.outfit === 'churidar' || cfg.outfit === 'mundu') ? topMat : skinMat;
          const fMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.034, 0.19, 8, 10), fMat);
          fMesh.position.y = -0.12;
          fMesh.castShadow = true;
          forearm.add(fMesh);

          // Wristwatch on left arm or gold bangles on female arms
          if (side === -1 && cfg.watch) {
            const strap = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.007, 6, 14), shoeMat);
            strap.rotation.x = Math.PI / 2;
            strap.position.y = -0.21;
            const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.008, 12), goldMat);
            dial.rotation.z = Math.PI / 2;
            dial.position.set(-0.036, -0.21, 0);
            forearm.add(strap, dial);
          }
          if (isFemale || cfg.jewelry) {
            for (let b = 0; b < 3; b++) {
              const bangle = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.004, 6, 14), goldMat);
              bangle.rotation.x = Math.PI / 2;
              bangle.position.y = -0.195 - b * 0.011;
              forearm.add(bangle);
            }
          }

          const hand = new THREE.Group();
          hand.position.y = -0.245;
          forearm.add(hand);

          const palm = new THREE.Mesh(new THREE.SphereGeometry(0.038, 10, 10), skinMat);
          palm.scale.set(0.85, 1.15, 0.65);
          palm.position.y = -0.025;
          hand.add(palm);

          const propSocket = new THREE.Group();
          propSocket.position.set(0, -0.04, 0.03);
          hand.add(propSocket);

          return { shoulder, upperArm, forearm, hand, propSocket };
        }

        const leftArm = buildArm(-1);
        const rightArm = buildArm(1);

        // --- Legs (Hips -> Thighs -> Shins -> Feet) ---
        const isDrapedLower = cfg.outfit === 'mundu' || cfg.outfit === 'lungi' || cfg.outfit === 'saree';
        let drapedSkirt = null;
        if (isDrapedLower) {
          const isFoldedLungi = cfg.outfit === 'lungi';
          const skirtH = isFoldedLungi ? 0.44 : 0.78;
          const skirtTopR = hipW * 1.02;
          const skirtBotR = isFoldedLungi ? hipW * 1.06 : hipW * 1.18;
          drapedSkirt = new THREE.Mesh(new THREE.CylinderGeometry(skirtTopR, skirtBotR, skirtH, 20), bottomMat);
          drapedSkirt.position.y = -skirtH / 2 + 0.02;
          drapedSkirt.scale.set(1.0, 1.0, 0.78);
          drapedSkirt.castShadow = true;
          hips.add(drapedSkirt);
        }

        function buildLeg(side) {
          const hip = new THREE.Group();
          hip.position.set(side * 0.088, -0.02, 0);
          hips.add(hip);

          const thighMat = isDrapedLower ? skinMat : bottomMat;
          const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.056, 0.31, 8, 12), thighMat);
          thigh.position.y = -0.2;
          thigh.castShadow = !isDrapedLower;
          hip.add(thigh);

          const shin = new THREE.Group();
          shin.position.y = -0.40;
          hip.add(shin);

          const shinMat = (cfg.outfit === 'trousers' || cfg.outfit === 'churidar') ? bottomMat : skinMat;
          const shinMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.044, 0.30, 8, 12), shinMat);
          shinMesh.position.y = -0.19;
          shinMesh.castShadow = true;
          shin.add(shinMesh);

          const foot = new THREE.Group();
          foot.position.y = -0.39;
          shin.add(foot);

          const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.082, 0.055, 0.19), shoeMat);
          shoe.position.set(0, -0.02, 0.045);
          shoe.castShadow = true;
          foot.add(shoe);

          return { hip, shin, foot };
        }

        const leftLeg = buildLeg(-1);
        const rightLeg = buildLeg(1);

        // --- Attach Hand Props (Spatula / Serving Tray) ---
        const props = { spatula: null, tray: null };

        // 1. Stainless-Steel Porotta Spatula
        const spatula = new THREE.Group();
        const sHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.013, 0.16, 8), shoeMat);
        sHandle.rotation.x = Math.PI / 2;
        sHandle.position.z = 0.05;
        const sNeck = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.005, 0.14), steelMat);
        sNeck.position.z = 0.18;
        const sBlade = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.005, 0.11), steelMat);
        sBlade.position.z = 0.28;
        spatula.add(sHandle, sNeck, sBlade);
        spatula.visible = cfg.prop === 'spatula';
        rightArm.propSocket.add(spatula);
        props.spatula = spatula;

        // 2. Stainless-Steel Serving Tray with Tea Tumblers & Porotta Plate
        const tray = new THREE.Group();
        const trayBase = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.18, 0.016, 20), steelMat);
        trayBase.position.set(0, 0.02, 0.14);
        trayBase.castShadow = true;
        const trayRim = new THREE.Mesh(new THREE.TorusGeometry(0.195, 0.009, 6, 20), steelMat);
        trayRim.rotation.x = Math.PI / 2;
        trayRim.position.set(0, 0.03, 0.14);
        // 2 Steel Tea Tumblers
        const teaMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.25 });
        for (const tx of [-0.08, 0.06]) {
          const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.022, 0.085, 12), steelMat);
          cup.position.set(tx, 0.068, 0.09);
          const tea = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.01, 10), teaMat);
          tea.position.set(tx, 0.105, 0.09);
          tray.add(cup, tea);
        }
        // Steel Plate with Layered Porottas
        const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.08, 0.012, 16), steelMat);
        plate.position.set(0.01, 0.035, 0.20);
        const porotta = new THREE.Mesh(
          new THREE.CylinderGeometry(0.075, 0.078, 0.022, 14),
          new THREE.MeshStandardMaterial({ color: 0xdfa754, roughness: 0.65 })
        );
        porotta.position.set(0.01, 0.052, 0.20);
        tray.add(trayBase, trayRim, plate, porotta);
        tray.visible = cfg.prop === 'tray';
        rightArm.propSocket.add(tray);
        props.tray = tray;

        const rig = {
          root, hips, torso, neck, head,
          leftArm, rightArm, leftLeg, rightLeg,
          drapedSkirt,
        };

        return {
          root,
          rig,
          props,
          config: cfg,
          heightMeters: +(1.72 * scaleH).toFixed(2),
          setBlink(closed) {
            faceMat.map = closed ? faceTexClosed : faceTexOpen;
            faceMat.needsUpdate = true;
          },
          setProp(propName) {
            props.spatula.visible = propName === 'spatula';
            props.tray.visible = propName === 'tray';
          },
          dispose() {
            root.traverse((obj) => {
              if (obj.geometry) obj.geometry.dispose();
              if (obj.material) {
                const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
                mats.forEach((m) => {
                  if (m.map) m.map.dispose();
                  m.dispose();
                });
              }
            });
            faceTexOpen.dispose();
            faceTexClosed.dispose();
          },
        };
      }
    }

    /* =========================================================================
       MODULE 3: PROCEDURAL SKELETAL ANIMATION STATE MACHINE
       Smoothly blends between Idle, Walk, Carry Tray, Cook, Sit & Wave
       ========================================================================= */
    class CharacterAnimator {
      constructor(character) {
        this.char = character;
        this.state = 'idle';
        this.time = 0;
        this.blinkTimer = 2.4;
        this.isBlinking = false;
      }

      setCharacter(character) {
        this.char = character;
      }

      setAnimation(state) {
        this.state = state;
        if (!this.char) return;
        // Automatically show matching prop for Carry / Cook previews
        if (state === 'carry') {
          this.char.setProp('tray');
        } else if (state === 'cook') {
          this.char.setProp('spatula');
        } else {
          this.char.setProp(this.char.config.prop);
        }
      }

      update(dt) {
        if (!this.char) return;
        this.time += dt;
        const t = this.time;
        const r = this.char.rig;
        const k = 1 - Math.exp(-10 * dt); // Smooth blend factor

        const lerp = (cur, tgt) => cur + (tgt - cur) * k;

        // Blinking timer
        this.blinkTimer -= dt;
        if (this.blinkTimer <= 0) {
          if (!this.isBlinking) {
            this.isBlinking = true;
            this.char.setBlink(true);
            this.blinkTimer = 0.13;
          } else {
            this.isBlinking = false;
            this.char.setBlink(false);
            this.blinkTimer = 2.6 + Math.random() * 2.8;
          }
        }

        // Default Neutral Target Pose
        let hipsY = 0.88, hipsZ = 0, hipsRotY = 0;
        let torsoX = 0, torsoY = 0, torsoZ = 0;
        let headX = 0, headY = 0;
        let lShX = 0, lShZ = 0.08, lElX = -0.14;
        let rShX = 0, rShZ = -0.08, rElX = -0.14, rHandX = 0;
        let lHipX = 0, lKneeX = 0;
        let rHipX = 0, rKneeX = 0;
        let skirtRotX = 0, skirtScaleZ = 0.78;

        if (this.state === 'idle') {
          hipsY = 0.88 + Math.sin(t * 2.1) * 0.008;
          torsoX = Math.sin(t * 2.1) * 0.015;
          torsoZ = Math.sin(t * 1.05) * 0.016;
          headY = Math.sin(t * 0.7) * 0.16;
          headX = Math.sin(t * 1.1) * 0.04;
          lShZ = 0.09 + Math.sin(t * 2.1) * 0.015;
          rShZ = -0.09 - Math.sin(t * 2.1) * 0.015;
        } else if (this.state === 'walk' || this.state === 'carry') {
          const w = t * 6.4;
          const stride = Math.sin(w);
          hipsY = 0.88 + Math.abs(Math.cos(w)) * 0.032;
          hipsRotY = stride * 0.07;
          torsoY = -stride * 0.08;
          torsoX = 0.05;
          headY = stride * 0.05;

          lHipX = stride * 0.56;
          rHipX = -stride * 0.56;
          lKneeX = Math.max(0, -Math.cos(w)) * 0.65;
          rKneeX = Math.max(0, Math.cos(w)) * 0.65;

          lShX = -stride * 0.48;
          lElX = -0.22 - Math.max(0, stride) * 0.25;

          if (this.state === 'carry') {
            // Keep right forearm raised & level holding serving tray
            rShX = -0.45 + Math.sin(w * 2) * 0.025;
            rShZ = -0.12;
            rElX = -1.12;
            rHandX = 1.57 - (-rShX - rElX); // Keep tray horizontal
          } else {
            rShX = stride * 0.48;
            rElX = -0.22 - Math.max(0, -stride) * 0.25;
          }
        } else if (this.state === 'cook') {
          const c = t * 5.2;
          hipsY = 0.86 + Math.sin(c) * 0.012;
          torsoX = 0.14;
          torsoY = -0.12 + Math.sin(c * 0.5) * 0.08;
          headX = 0.22;
          headY = 0.08;
          // Right arm rhythmic porotta flipping / stirring sweep
          rShX = -0.78 + Math.sin(c) * 0.26;
          rShZ = -0.22 + Math.cos(c) * 0.18;
          rElX = -0.72 + Math.sin(c + 0.6) * 0.22;
          rHandX = Math.sin(c) * 0.35;
          // Left hand steadying stance
          lShX = -0.45;
          lShZ = 0.22;
          lElX = -0.85;
          lHipX = -0.1;
          rHipX = 0.1;
        } else if (this.state === 'sit') {
          // Seated cleanly on a 0.45m high dining chair
          hipsY = 0.49;
          hipsZ = -0.05;
          torsoX = 0.04 + Math.sin(t * 1.8) * 0.018;
          headY = Math.sin(t * 0.9) * 0.18;
          lHipX = -1.52;
          rHipX = -1.52;
          lKneeX = 1.48;
          rKneeX = 1.48;
          skirtRotX = -0.88;
          skirtScaleZ = 1.05;
          // Gentle eating / resting arms on lap & table
          lShX = -0.42;
          lElX = -0.85;
          rShX = -0.58 + Math.sin(t * 2.6) * 0.16;
          rElX = -1.05 + Math.sin(t * 2.6) * 0.25;
        } else if (this.state === 'wave') {
          hipsY = 0.88 + Math.sin(t * 2.5) * 0.01;
          torsoZ = -0.05;
          headY = Math.sin(t * 2.2) * 0.1;
          headX = -0.05;
          // Raised friendly welcome wave
          rShX = -2.45;
          rShZ = -0.35 + Math.sin(t * 8.5) * 0.24;
          rElX = -0.55 + Math.sin(t * 8.5) * 0.18;
          lShZ = 0.12;
          lElX = -0.25;
        }

        // Apply smoothed transforms
        r.hips.position.y = lerp(r.hips.position.y, hipsY);
        r.hips.position.z = lerp(r.hips.position.z, hipsZ);
        r.hips.rotation.y = lerp(r.hips.rotation.y, hipsRotY);

        r.torso.rotation.x = lerp(r.torso.rotation.x, torsoX);
        r.torso.rotation.y = lerp(r.torso.rotation.y, torsoY);
        r.torso.rotation.z = lerp(r.torso.rotation.z, torsoZ);

        r.head.rotation.x = lerp(r.head.rotation.x, headX);
        r.head.rotation.y = lerp(r.head.rotation.y, headY);

        r.leftArm.shoulder.rotation.x = lerp(r.leftArm.shoulder.rotation.x, lShX);
        r.leftArm.shoulder.rotation.z = lerp(r.leftArm.shoulder.rotation.z, lShZ);
        r.leftArm.forearm.rotation.x = lerp(r.leftArm.forearm.rotation.x, lElX);

        r.rightArm.shoulder.rotation.x = lerp(r.rightArm.shoulder.rotation.x, rShX);
        r.rightArm.shoulder.rotation.z = lerp(r.rightArm.shoulder.rotation.z, rShZ);
        r.rightArm.forearm.rotation.x = lerp(r.rightArm.forearm.rotation.x, rElX);
        r.rightArm.hand.rotation.x = lerp(r.rightArm.hand.rotation.x, rHandX);

        r.leftLeg.hip.rotation.x = lerp(r.leftLeg.hip.rotation.x, lHipX);
        r.leftLeg.shin.rotation.x = lerp(r.leftLeg.shin.rotation.x, lKneeX);

        r.rightLeg.hip.rotation.x = lerp(r.rightLeg.hip.rotation.x, rHipX);
        r.rightLeg.shin.rotation.x = lerp(r.rightLeg.shin.rotation.x, rKneeX);

        if (r.drapedSkirt) {
          r.drapedSkirt.rotation.x = lerp(r.drapedSkirt.rotation.x, skirtRotX);
          r.drapedSkirt.scale.z = lerp(r.drapedSkirt.scale.z, skirtScaleZ);
        }
      }
    }
    /* =========================================================================
       MODULE 1: PROCEDURAL FOOD TEXTURE FACTORY (Zero External Image Assets)
       ========================================================================= */
    class FoodTextureFactory {
      static makeTex(w, h, drawFn, repX = 1, repY = 1) {
        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        const ctx = c.getContext('2d');
        drawFn(ctx, w, h);
        const tex = new THREE.CanvasTexture(c);
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(repX, repY);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 4;
        return tex;
      }

      // Flaky spiral layered Kerala Porotta
      static porotta() {
        return this.makeTex(256, 256, (ctx, w, h) => {
          const cx = w / 2, cy = h / 2;
          const grad = ctx.createRadialGradient(cx, cy, 12, cx, cy, w * 0.5);
          grad.addColorStop(0, '#f3d49c');
          grad.addColorStop(0.65, '#dfa85b');
          grad.addColorStop(1, '#b87630');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, w, h);

          // Concentric flaky spiral layers
          ctx.strokeStyle = 'rgba(130, 72, 20, 0.42)';
          for (let r = 14; r < w * 0.48; r += 13) {
            ctx.lineWidth = 2 + (r % 3);
            ctx.beginPath();
            ctx.arc(cx + (Math.random() - 0.5) * 4, cy + (Math.random() - 0.5) * 4, r, 0, Math.PI * 2);
            ctx.stroke();
          }
          // Toasted golden-brown spots
          for (let i = 0; i < 45; i++) {
            const a = Math.random() * Math.PI * 2;
            const d = Math.random() * w * 0.42;
            ctx.fillStyle = `rgba(122, 62, 16, ${0.15 + Math.random() * 0.25})`;
            ctx.beginPath();
            ctx.ellipse(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 4 + Math.random() * 8, 3 + Math.random() * 5, a, 0, Math.PI * 2);
            ctx.fill();
          }
        });
      }

      // Fresh Green Banana Leaf (Vazhayila) with midrib & parallel veins
      static bananaLeaf() {
        return this.makeTex(512, 256, (ctx, w, h) => {
          const grad = ctx.createLinearGradient(0, 0, 0, h);
          grad.addColorStop(0, '#2e7d32');
          grad.addColorStop(0.48, '#388e3c');
          grad.addColorStop(0.5, '#66bb6a');
          grad.addColorStop(0.52, '#388e3c');
          grad.addColorStop(1, '#256629');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, w, h);

          // Fine parallel diagonal veins
          ctx.strokeStyle = 'rgba(180, 240, 170, 0.24)';
          ctx.lineWidth = 1.5;
          for (let x = -40; x < w + 40; x += 8) {
            ctx.beginPath();
            ctx.moveTo(x, h / 2);
            ctx.lineTo(x + 26, 0);
            ctx.moveTo(x, h / 2);
            ctx.lineTo(x + 26, h);
            ctx.stroke();
          }
          // Bright central midrib
          ctx.fillStyle = '#81c784';
          ctx.fillRect(0, h / 2 - 4, w, 8);
        });
      }

      // Saffron & Jeerakasala Biryani Rice
      static biryaniRice() {
        return this.makeTex(256, 256, (ctx, w, h) => {
          ctx.fillStyle = '#f5e6c8';
          ctx.fillRect(0, 0, w, h);
          const grains = ['#fffbeb', '#fde68a', '#f59e0b', '#d97706', '#fef3c7', '#92400e'];
          for (let i = 0; i < 950; i++) {
            const x = Math.random() * w, y = Math.random() * h;
            const ang = Math.random() * Math.PI;
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(ang);
            ctx.fillStyle = grains[i % grains.length];
            ctx.fillRect(-4, -1.3, 8, 2.6);
            ctx.restore();
          }
        }, 2, 2);
      }

      // Kerala Red Matta Rice
      static mattaRice() {
        return this.makeTex(256, 256, (ctx, w, h) => {
          ctx.fillStyle = '#e8d5c4';
          ctx.fillRect(0, 0, w, h);
          const grains = ['#f3e5d8', '#d6b49c', '#c69378', '#f9f0e6'];
          for (let i = 0; i < 850; i++) {
            const x = Math.random() * w, y = Math.random() * h;
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(Math.random() * Math.PI);
            ctx.fillStyle = grains[i % grains.length];
            ctx.fillRect(-4.5, -1.8, 9, 3.6);
            ctx.restore();
          }
        }, 2, 2);
      }

      // Crispy Golden Masala Dosa texture
      static dosa() {
        return this.makeTex(256, 256, (ctx, w, h) => {
          const grad = ctx.createLinearGradient(0, 0, w, h);
          grad.addColorStop(0, '#c27824');
          grad.addColorStop(0.5, '#dd9b3c');
          grad.addColorStop(1, '#a85f16');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, w, h);
          for (let i = 0; i < 450; i++) {
            ctx.fillStyle = i % 2 === 0 ? 'rgba(92,45,10,0.22)' : 'rgba(255,230,170,0.22)';
            ctx.beginPath();
            ctx.arc(Math.random() * w, Math.random() * h, 1.2 + Math.random() * 2.5, 0, Math.PI * 2);
            ctx.fill();
          }
        });
      }

      // Lacy Palappam texture (white soft center, golden lacy rim)
      static appam() {
        return this.makeTex(256, 256, (ctx, w, h) => {
          const cx = w / 2, cy = h / 2;
          const grad = ctx.createRadialGradient(cx, cy, 18, cx, cy, w * 0.5);
          grad.addColorStop(0, '#ffffff');
          grad.addColorStop(0.55, '#faf6ee');
          grad.addColorStop(0.82, '#e2b777');
          grad.addColorStop(1, '#b67932');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, w, h);
          // Tiny fermented batter pores
          for (let i = 0; i < 360; i++) {
            const a = Math.random() * Math.PI * 2;
            const d = Math.random() * w * 0.44;
            ctx.fillStyle = 'rgba(160, 120, 75, 0.22)';
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 1 + Math.random() * 1.8, 0, Math.PI * 2);
            ctx.fill();
          }
        });
      }

      // Steamed Puttu with coconut bands
      static puttu() {
        return this.makeTex(256, 256, (ctx, w, h) => {
          ctx.fillStyle = '#f8f5ef';
          ctx.fillRect(0, 0, w, h);
          // Grated coconut horizontal layers
          for (const y of [40, 124, 210]) {
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, y, w, 24);
            for (let i = 0; i < 90; i++) {
              ctx.fillStyle = 'rgba(210, 200, 185, 0.5)';
              ctx.fillRect(Math.random() * w, y + Math.random() * 22, 6, 2);
            }
          }
          // Subtle rice flour grain
          for (let i = 0; i < 500; i++) {
            ctx.fillStyle = 'rgba(180, 170, 155, 0.24)';
            ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
          }
        });
      }

      // Crispy Parippu Vada (dal specks)
      static vada() {
        return this.makeTex(128, 128, (ctx, w, h) => {
          ctx.fillStyle = '#9a4f16';
          ctx.fillRect(0, 0, w, h);
          for (let i = 0; i < 240; i++) {
            ctx.fillStyle = i % 5 === 0 ? '#166534' : (i % 2 === 0 ? '#c97a2b' : '#6b320a');
            ctx.beginPath();
            ctx.arc(Math.random() * w, Math.random() * h, 1.5 + Math.random() * 2.5, 0, Math.PI * 2);
            ctx.fill();
          }
        });
      }

      // Brushed Stainless Steel
      static steel() {
        return this.makeTex(256, 256, (ctx, w, h) => {
          ctx.fillStyle = '#d4dbe2';
          ctx.fillRect(0, 0, w, h);
          for (let y = 0; y < h; y += 2) {
            ctx.fillStyle = y % 4 === 0 ? 'rgba(255,255,255,0.16)' : 'rgba(60,70,80,0.08)';
            ctx.fillRect(0, y, w, 1);
          }
        });
      }
    }

    /* =========================================================================
       MODULE 2: CATALOG METADATA & REUSABLE KERALA FOOD FACTORY (1 unit = 1m)
       ========================================================================= */
    const KERALA_FOOD_CATALOG = [
      {
        id: 'porotta_beef',
        name: 'Porotta & Beef Fry',
        ml: 'പൊറോട്ട & ബീഫ് ഫ്രൈ',
        category: 'Main Course',
        price: '₹ 190',
        hot: true,
        desc: 'Two flaky layered Malabar porottas on brushed steel with dark-roasted Nadan beef fry, curry leaves, and coconut bites.',
      },
      {
        id: 'chicken_biryani',
        name: 'Malabar Chicken Biryani',
        ml: 'മലബാർ ചിക്കൻ ബിരിയാണി',
        category: 'Main Course',
        price: '₹ 180',
        hot: true,
        desc: 'Aromatic jeerakasala saffron rice with spiced roasted chicken, boiled egg half, fried onions, and cool raita.',
      },
      {
        id: 'sadya',
        name: 'Kerala Sadya (Meals)',
        ml: 'കേരള സദ്യ (ഊണ്)',
        category: 'Traditional Feast',
        price: '₹ 150',
        hot: true,
        desc: 'Fresh green banana leaf laden with red matta rice, sambar, avial, thoran, pachadi, crisp pappadam, and payasam.',
      },
      {
        id: 'masala_dosa',
        name: 'Masala Dosa',
        ml: 'മസാല ദോശ',
        category: 'Breakfast / Tiffin',
        price: '₹ 85',
        hot: true,
        desc: 'Golden crispy rolled dosa served on steel with sambar, white coconut chutney, and spicy tomato chutney.',
      },
      {
        id: 'appam_stew',
        name: 'Appam & Stew',
        ml: 'അപ്പം & സ്റ്റൂ',
        category: 'Breakfast / Tiffin',
        price: '₹ 110',
        hot: true,
        desc: 'Soft-centered lacy palappam with crisp golden rims paired with creamy coconut vegetable stew.',
      },
      {
        id: 'puttu_kadala',
        name: 'Puttu & Kadala Curry',
        ml: 'പുട്ട് & കടലക്കറി',
        category: 'Breakfast / Tiffin',
        price: '₹ 90',
        hot: true,
        desc: 'Steamed cylindrical rice-flour puttu layered with coconut, served with spiced black chickpea curry and small banana.',
      },
      {
        id: 'chaya',
        name: 'Samovar Tea (Chaya)',
        ml: 'സമോവർ ചായ',
        category: 'Hot Beverages',
        price: '₹ 12',
        hot: true,
        desc: 'Classic glass tumbler of piping-hot frothy Kerala milk tea poured from the hotel samovar.',
      },
      {
        id: 'kaapi',
        name: 'Filter Coffee (Kaapi)',
        ml: 'ഫിൽട്ടർ കാപ്പി',
        category: 'Hot Beverages',
        price: '₹ 18',
        hot: true,
        desc: 'Rich frothy decoction filter coffee served in a traditional brass-steel tumbler and dabarah.',
      },
      {
        id: 'pazham_pori',
        name: 'Pazham Pori',
        ml: 'പഴം പൊരി',
        category: 'Tea-Time Snacks',
        price: '₹ 30',
        hot: true,
        desc: 'Three crispy golden battered nendran banana fritters served hot on a steel snack plate.',
      },
      {
        id: 'vada_samosa',
        name: 'Parippu Vada & Samosa',
        ml: 'പരിപ്പ് വട & സമൂസ',
        category: 'Tea-Time Snacks',
        price: '₹ 30',
        hot: true,
        desc: 'Crunchy lentil parippu vadas and golden triangular spiced samosas straight from the snack showcase.',
      },
      {
        id: 'sharjah_shake',
        name: 'Sharjah Shake',
        ml: 'ഷാർജ ഷേക്ക്',
        category: 'Cool Drinks',
        price: '₹ 75',
        hot: false,
        desc: 'Iconic chilled Kerala banana-Horlicks-chocolate milkshake topped with cream, roasted peanuts, and a striped straw.',
      },
      {
        id: 'fresh_lime',
        name: 'Fresh Lime Juice',
        ml: 'ഫ്രഷ് ലൈം',
        category: 'Cool Drinks',
        price: '₹ 30',
        hot: false,
        desc: 'Chilled citrus lime cooler with translucent ice cubes, fresh lime wheel garnish, mint leaf, and straw.',
      },
    ];

    class KeralaFoodFactory {
      static initSharedMats() {
        if (this._mats) return this._mats;
        this._mats = {
          steel:      new THREE.MeshStandardMaterial({ map: FoodTextureFactory.steel(), roughness: 0.22, metalness: 0.88 }),
          brass:      new THREE.MeshStandardMaterial({ color: 0xd9a742, roughness: 0.26, metalness: 0.88 }),
          ceramic:    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.16, metalness: 0.04 }),
          glass:      new THREE.MeshStandardMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.34, roughness: 0.05, metalness: 0.12, depthWrite: false }),
          porotta:    new THREE.MeshStandardMaterial({ map: FoodTextureFactory.porotta(), roughness: 0.62 }),
          bananaLeaf: new THREE.MeshStandardMaterial({ map: FoodTextureFactory.bananaLeaf(), roughness: 0.36, metalness: 0.04, side: THREE.DoubleSide }),
          biryani:    new THREE.MeshStandardMaterial({ map: FoodTextureFactory.biryaniRice(), roughness: 0.72 }),
          mattaRice:  new THREE.MeshStandardMaterial({ map: FoodTextureFactory.mattaRice(), roughness: 0.78 }),
          dosa:       new THREE.MeshStandardMaterial({ map: FoodTextureFactory.dosa(), roughness: 0.56, side: THREE.DoubleSide }),
          appam:      new THREE.MeshStandardMaterial({ map: FoodTextureFactory.appam(), roughness: 0.68, side: THREE.DoubleSide }),
          puttu:      new THREE.MeshStandardMaterial({ map: FoodTextureFactory.puttu(), roughness: 0.84 }),
          vada:       new THREE.MeshStandardMaterial({ map: FoodTextureFactory.vada(), roughness: 0.82 }),
          beef:       new THREE.MeshStandardMaterial({ color: 0x3b180b, roughness: 0.45, metalness: 0.08 }),
          chicken:    new THREE.MeshStandardMaterial({ color: 0x8c3b16, roughness: 0.5 }),
          curryLeaf:  new THREE.MeshStandardMaterial({ color: 0x166534, roughness: 0.45 }),
          coconutBit: new THREE.MeshStandardMaterial({ color: 0xf8f3e6, roughness: 0.65 }),
          sambar:     new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.28 }),
          kadala:     new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.32 }),
          stew:       new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.25 }),
          chutneyW:   new THREE.MeshStandardMaterial({ color: 0xf5f5f4, roughness: 0.52 }),
          chutneyR:   new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.36 }),
          pazham:     new THREE.MeshStandardMaterial({ color: 0xe6a124, roughness: 0.64 }),
          samosa:     new THREE.MeshStandardMaterial({ color: 0xd48426, roughness: 0.72 }),
          tea:        new THREE.MeshStandardMaterial({ color: 0xa15523, roughness: 0.18 }),
          foam:       new THREE.MeshStandardMaterial({ color: 0xf3e4d0, roughness: 0.72 }),
          coffee:     new THREE.MeshStandardMaterial({ color: 0x4a2511, roughness: 0.16 }),
          sharjah:    new THREE.MeshStandardMaterial({ color: 0x8d5b3c, roughness: 0.28 }),
          lime:       new THREE.MeshStandardMaterial({ color: 0xd9f99d, transparent: true, opacity: 0.68, roughness: 0.1 }),
          limeRind:   new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.5 }),
          bananaYel:  new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.5 }),
          pappadam:   new THREE.MeshStandardMaterial({ color: 0xf3d59b, roughness: 0.78 }),
        };
        return this._mats;
      }

      static makeSteelPlate(radius = 0.13) {
        const m = this.initSharedMats();
        const g = new THREE.Group();
        const base = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius * 0.86, 0.012, 28), m.steel);
        base.position.y = 0.006;
        base.castShadow = true;
        base.receiveShadow = true;
        const rim = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.006, 8, 28), m.steel);
        rim.rotation.x = Math.PI / 2;
        rim.position.y = 0.014;
        g.add(base, rim);
        return g;
      }

      static makeKatori(radius = 0.036, height = 0.03, fillMat = null, bowlMat = null) {
        const m = this.initSharedMats();
        const g = new THREE.Group();
        const bowl = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius * 0.74, height, 18), bowlMat || m.steel);
        bowl.position.y = height / 2;
        bowl.castShadow = true;
        g.add(bowl);
        if (fillMat) {
          const fill = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.88, radius * 0.88, 0.006, 16), fillMat);
          fill.position.y = height - 0.004;
          g.add(fill);
        }
        return g;
      }

      static createFoodItem(id) {
        const m = this.initSharedMats();
        const root = new THREE.Group();
        let steamOrigin = new THREE.Vector3(0, 0.08, 0);

        if (id === 'porotta_beef') {
          root.add(this.makeSteelPlate(0.145));
          // 2 Flaky Layered Porottas
          for (let i = 0; i < 2; i++) {
            const p = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.088, 0.012, 24), m.porotta);
            p.position.set(-0.035 + i * 0.02, 0.018 + i * 0.013, 0.015 - i * 0.015);
            p.rotation.z = i === 1 ? 0.08 : 0;
            p.castShadow = true;
            root.add(p);
          }
          // Nadan Beef Fry Mound
          for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            const r = (i % 3) * 0.016;
            const chunk = new THREE.Mesh(new THREE.DodecahedronGeometry(0.014 + (i % 3) * 0.003, 0), m.beef);
            chunk.scale.set(1.2, 0.75, 0.9);
            chunk.position.set(0.055 + Math.cos(a) * r, 0.022 + Math.floor(i / 6) * 0.014, -0.01 + Math.sin(a) * r);
            chunk.rotation.set(i, i * 0.6, 0);
            chunk.castShadow = true;
            root.add(chunk);
          }
          // Coconut bits (thenga kothu) & curry leaves
          for (let i = 0; i < 5; i++) {
            const bit = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.004, 0.008), m.coconutBit);
            bit.position.set(0.04 + (i - 2) * 0.014, 0.044, -0.01 + (i % 2) * 0.018);
            bit.rotation.y = i * 0.8;
            root.add(bit);
          }
          for (let i = 0; i < 4; i++) {
            const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.009, 6, 6), m.curryLeaf);
            leaf.scale.set(1.5, 0.25, 0.7);
            leaf.position.set(0.05 + (i - 1.5) * 0.015, 0.046, -0.02 + (i % 2) * 0.025);
            leaf.rotation.y = i;
            root.add(leaf);
          }
          steamOrigin.set(0.02, 0.06, 0);
        } else if (id === 'chicken_biryani') {
          root.add(this.makeSteelPlate(0.15));
          // Fragrant Biryani Rice Mound
          const mound = new THREE.Mesh(new THREE.SphereGeometry(0.095, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.55), m.biryani);
          mound.scale.set(1.05, 0.78, 1.0);
          mound.position.set(-0.01, 0.012, 0.01);
          mound.castShadow = true;
          root.add(mound);
          // Roasted Chicken Piece nestled on top
          const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.022, 0.048, 6, 10), m.chicken);
          leg.rotation.set(0.2, 0.5, 1.25);
          leg.position.set(0.01, 0.072, 0.015);
          leg.castShadow = true;
          root.add(leg);
          // Boiled Egg Half
          const eggW = new THREE.Mesh(new THREE.SphereGeometry(0.022, 14, 10), m.ceramic);
          eggW.scale.set(1.0, 0.5, 1.25);
          eggW.position.set(-0.055, 0.058, 0.045);
          const eggY = new THREE.Mesh(new THREE.SphereGeometry(0.011, 10, 8), m.bananaYel);
          eggY.scale.set(1.0, 0.5, 1.0);
          eggY.position.set(-0.055, 0.066, 0.045);
          root.add(eggW, eggY);
          // Mint / Coriander Garnish
          for (let i = 0; i < 5; i++) {
            const mint = new THREE.Mesh(new THREE.SphereGeometry(0.008, 6, 6), m.curryLeaf);
            mint.scale.set(1.4, 0.25, 0.8);
            mint.position.set((i - 2) * 0.018, 0.082, -0.01 + (i % 2) * 0.02);
            root.add(mint);
          }
          // Side Raita & Pickle Katoris
          const raita = this.makeKatori(0.032, 0.026, m.chutneyW);
          raita.position.set(0.115, 0, -0.085);
          const pickle = this.makeKatori(0.024, 0.022, m.chutneyR);
          pickle.position.set(0.135, 0, -0.02);
          root.add(raita, pickle);
          steamOrigin.set(0, 0.1, 0);
        } else if (id === 'sadya') {
          // Fresh Curved Banana Leaf (Vazhayila)
          const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.004, 0.25), m.bananaLeaf);
          leaf.position.y = 0.004;
          leaf.receiveShadow = true;
          root.add(leaf);
          // Red Matta Rice Mound
          const rice = new THREE.Mesh(new THREE.SphereGeometry(0.072, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.55), m.mattaRice);
          rice.scale.set(1.15, 0.72, 1.0);
          rice.position.set(0.01, 0.006, 0.045);
          rice.castShadow = true;
          root.add(rice);
          // Sambar poured in center well
          const sambarPool = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.036, 0.006, 16), m.sambar);
          sambarPool.position.set(0.01, 0.056, 0.045);
          root.add(sambarPool);
          // Row of Sadya Side Dishes along upper half of leaf
          const sides = [
            { x: -0.14, z: -0.055, col: 0xdc2626, r: 0.018 }, // Pickle
            { x: -0.085, z: -0.06, col: 0xeab308, r: 0.024 }, // Avial
            { x: -0.02, z: -0.062, col: 0x65a30d, r: 0.024 }, // Thoran
            { x: 0.045, z: -0.06, col: 0xf472b6, r: 0.022 },  // Beetroot Pachadi
            { x: 0.11, z: -0.058, col: 0xd97706, r: 0.024 },  // Erissery
          ];
          sides.forEach((s) => {
            const dish = new THREE.Mesh(
              new THREE.SphereGeometry(s.r, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.5),
              new THREE.MeshStandardMaterial({ color: s.col, roughness: 0.55 })
            );
            dish.scale.set(1.1, 0.55, 1.0);
            dish.position.set(s.x, 0.006, s.z);
            root.add(dish);
          });
          // Crisp Pappadam & Banana Chips on left
          const pappadam = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.004, 20), m.pappadam);
          pappadam.position.set(-0.135, 0.012, 0.048);
          pappadam.rotation.z = 0.08;
          root.add(pappadam);
          // Steel Payasam Bowl on right
          const payasam = this.makeKatori(0.034, 0.03, m.foam);
          payasam.position.set(0.15, 0.005, 0.045);
          root.add(payasam);
          steamOrigin.set(0.01, 0.075, 0.04);
        } else if (id === 'masala_dosa') {
          // Oval / Large Steel Plate
          const plate = this.makeSteelPlate(0.155);
          plate.scale.set(1.25, 1, 0.95);
          root.add(plate);
          // Golden Crispy Rolled Cone Dosa
          const dosa = new THREE.Mesh(new THREE.ConeGeometry(0.056, 0.30, 22, 1, true), m.dosa);
          dosa.rotation.z = Math.PI / 2 - 0.14;
          dosa.position.set(-0.01, 0.054, 0.02);
          dosa.castShadow = true;
          root.add(dosa);
          // 3 Katoris: Sambar, White Coconut Chutney, Red Chutney
          const k1 = this.makeKatori(0.032, 0.026, m.sambar);
          k1.position.set(-0.075, 0.012, -0.068);
          const k2 = this.makeKatori(0.028, 0.024, m.chutneyW);
          k2.position.set(0.0, 0.012, -0.078);
          const k3 = this.makeKatori(0.028, 0.024, m.chutneyR);
          k3.position.set(0.072, 0.012, -0.068);
          root.add(k1, k2, k3);
          steamOrigin.set(-0.02, 0.09, 0.01);
        } else if (id === 'appam_stew') {
          root.add(this.makeSteelPlate(0.135));
          // Bowl-shaped Palappam using LatheGeometry
          const pts = [
            new THREE.Vector2(0.0, 0.016),
            new THREE.Vector2(0.042, 0.018),
            new THREE.Vector2(0.075, 0.032),
            new THREE.Vector2(0.108, 0.056),
          ];
          const appam = new THREE.Mesh(new THREE.LatheGeometry(pts, 28), m.appam);
          appam.castShadow = true;
          root.add(appam);
          // Ceramic Bowl of Creamy Stew beside it
          const stewBowl = this.makeKatori(0.058, 0.048, m.stew, m.ceramic);
          stewBowl.position.set(0.16, 0, -0.03);
          // Carrot & Curry Leaf Garnish in Stew
          const carrotMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.4 });
          for (let i = 0; i < 4; i++) {
            const c = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.008, 0.01), carrotMat);
            c.position.set(0.15 + (i - 1.5) * 0.015, 0.046, -0.03 + (i % 2) * 0.016);
            root.add(c);
          }
          root.add(stewBowl);
          steamOrigin.set(0.16, 0.065, -0.03);
        } else if (id === 'puttu_kadala') {
          root.add(this.makeSteelPlate(0.145));
          // Steamed Cylindrical Puttu with coconut bands
          const puttu = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.038, 0.14, 20), m.puttu);
          puttu.rotation.z = Math.PI / 2;
          puttu.rotation.y = 0.22;
          puttu.position.set(-0.02, 0.048, 0.025);
          puttu.castShadow = true;
          root.add(puttu);
          // Small Yellow Banana (Cherupazham) beside Puttu
          const ban = new THREE.Mesh(new THREE.CapsuleGeometry(0.016, 0.075, 6, 10), m.bananaYel);
          ban.rotation.z = Math.PI / 2;
          ban.rotation.y = -0.3;
          ban.position.set(-0.015, 0.028, -0.052);
          root.add(ban);
          // Kadala Curry Bowl
          const kadala = this.makeKatori(0.056, 0.046, m.kadala, m.ceramic);
          kadala.position.set(0.16, 0, -0.02);
          root.add(kadala);
          steamOrigin.set(-0.02, 0.095, 0.02);
        } else if (id === 'chaya') {
          // Small Steel Saucer
          root.add(this.makeSteelPlate(0.068));
          // Ribbed Clear Glass Tumbler
          const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.028, 0.098, 16), m.glass);
          glass.position.y = 0.061;
          // Piping-Hot Milk Tea Liquid + Froth Top
          const tea = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.025, 0.076, 16), m.tea);
          tea.position.y = 0.052;
          const froth = new THREE.Mesh(new THREE.CylinderGeometry(0.033, 0.032, 0.012, 16), m.foam);
          froth.position.y = 0.094;
          root.add(tea, froth, glass);
          steamOrigin.set(0, 0.115, 0);
        } else if (id === 'kaapi') {
          // Traditional Brass/Steel Dabarah Bowl + Tumbler
          const dabarah = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.042, 0.034, 24), m.brass);
          dabarah.position.y = 0.017;
          dabarah.castShadow = true;
          const tumbler = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.028, 0.085, 22), m.brass);
          tumbler.position.y = 0.052;
          tumbler.castShadow = true;
          const coffee = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.008, 18), m.coffee);
          coffee.position.y = 0.091;
          const froth = new THREE.Mesh(new THREE.TorusGeometry(0.018, 0.006, 6, 16), m.foam);
          froth.rotation.x = Math.PI / 2;
          froth.position.y = 0.095;
          root.add(dabarah, tumbler, coffee, froth);
          steamOrigin.set(0, 0.105, 0);
        } else if (id === 'pazham_pori') {
          root.add(this.makeSteelPlate(0.13));
          // 3 Golden Crispy Battered Nendran Banana Fritters
          const offsets = [
            { x: -0.02, y: 0.026, z: -0.035, ry: 0.25 },
            { x: 0.015, y: 0.026, z: 0.025, ry: -0.18 },
            { x: 0.0, y: 0.048, z: -0.005, ry: 0.55 },
          ];
          offsets.forEach((o) => {
            const p = new THREE.Mesh(new THREE.CapsuleGeometry(0.022, 0.105, 6, 12), m.pazham);
            p.scale.set(1.15, 1.0, 0.55);
            p.rotation.z = Math.PI / 2;
            p.rotation.y = o.ry;
            p.position.set(o.x, o.y, o.z);
            p.castShadow = true;
            root.add(p);
          });
          steamOrigin.set(0, 0.07, 0);
        } else if (id === 'vada_samosa') {
          root.add(this.makeSteelPlate(0.135));
          // 3 Crispy Parippu Vadas
          for (let i = 0; i < 3; i++) {
            const v = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.038, 0.018, 16), m.vada);
            v.position.set(-0.042 + i * 0.018, 0.022 + (i === 2 ? 0.018 : 0), -0.022 + i * 0.022);
            v.rotation.z = i === 2 ? 0.15 : 0;
            v.castShadow = true;
            root.add(v);
          }
          // 2 Golden Triangular Samosas
          for (let i = 0; i < 2; i++) {
            const s = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.068, 3), m.samosa);
            s.position.set(0.052, 0.044, -0.028 + i * 0.058);
            s.rotation.y = i * 1.1 + 0.4;
            s.castShadow = true;
            root.add(s);
          }
          steamOrigin.set(0, 0.075, 0);
        } else if (id === 'sharjah_shake') {
          // Tall Clear Milkshake Glass
          const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.032, 0.165, 20), m.glass);
          glass.position.y = 0.0825;
          const shake = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.029, 0.145, 20), m.sharjah);
          shake.position.y = 0.075;
          // Whipped Cream Dome & Crushed Peanuts
          const cream = new THREE.Mesh(new THREE.SphereGeometry(0.036, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), m.foam);
          cream.position.y = 0.145;
          for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            const nut = new THREE.Mesh(new THREE.SphereGeometry(0.005, 6, 6), m.pazham);
            nut.position.set(Math.cos(a) * 0.018, 0.168 + (i % 2) * 0.008, Math.sin(a) * 0.018);
            root.add(nut);
          }
          // Striped Straw
          const straw = new THREE.Mesh(
            new THREE.CylinderGeometry(0.004, 0.004, 0.21, 8),
            new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.35 })
          );
          straw.position.set(0.018, 0.13, 0);
          straw.rotation.z = -0.18;
          root.add(shake, cream, straw, glass);
        } else if (id === 'fresh_lime') {
          const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.03, 0.15, 20), m.glass);
          glass.position.y = 0.075;
          const liq = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.027, 0.128, 18), m.lime);
          liq.position.y = 0.066;
          // Floating Ice Cubes
          const iceMat = new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.55, roughness: 0.08 });
          for (let i = 0; i < 3; i++) {
            const ice = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.018, 0.018), iceMat);
            ice.position.set((i - 1) * 0.014, 0.112 + (i % 2) * 0.008, (i % 2 - 0.5) * 0.014);
            ice.rotation.set(i * 0.5, i * 0.8, 0.3);
            root.add(ice);
          }
          // Lime Wheel Garnish on Rim
          const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.005, 16), m.limeRind);
          wheel.rotation.x = Math.PI / 2;
          wheel.position.set(0.038, 0.148, 0);
          const straw = new THREE.Mesh(
            new THREE.CylinderGeometry(0.0038, 0.0038, 0.19, 8),
            new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.35 })
          );
          straw.position.set(-0.015, 0.115, 0);
          straw.rotation.z = 0.16;
          root.add(liq, wheel, straw, glass);
        }

        const meta = KERALA_FOOD_CATALOG.find((c) => c.id === id) || KERALA_FOOD_CATALOG[0];
        return { root, meta, steamOrigin };
      }
    }
    /* =========================================================================
       MODULE 1: PROCEDURAL TRUCK TEXTURE FACTORY (Zero External Assets)
       ========================================================================= */
    class TruckTextureFactory {
      static makeTex(w, h, drawFn, repX = 1, repY = 1) {
        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        const ctx = c.getContext('2d');
        drawFn(ctx, w, h);
        const tex = new THREE.CanvasTexture(c);
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(repX, repY);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 4;
        return tex;
      }

      // Kerala Yellow Commercial License Plate
      static licensePlate(reg = 'KL 07 NH 2026') {
        return this.makeTex(512, 128, (ctx, w, h) => {
          ctx.fillStyle = '#facc15';
          ctx.fillRect(0, 0, w, h);
          ctx.strokeStyle = '#111827';
          ctx.lineWidth = 10;
          ctx.strokeRect(8, 8, w - 16, h - 16);
          ctx.fillStyle = '#1d4ed8';
          ctx.fillRect(14, 14, 48, h - 28);
          ctx.fillStyle = '#fff';
          ctx.font = 'bold 20px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('IND', 38, 84);
          ctx.fillStyle = '#111827';
          ctx.font = 'bold 58px monospace';
          ctx.fillText(reg, w / 2 + 20, 84);
        });
      }

      // Side Door Hotel Livery Decal
      static hotelDoorSign() {
        return this.makeTex(512, 192, (ctx, w, h) => {
          ctx.fillStyle = '#0f3b2c';
          ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = '#f59e0b';
          ctx.fillRect(0, 0, w, 16);
          ctx.fillRect(0, h - 16, w, 16);
          ctx.fillStyle = '#fde047';
          ctx.font = 'bold 42px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('മലബാർ ഹോട്ടൽ', w / 2, 78);
          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 30px sans-serif';
          ctx.fillText('MALABAR HOTEL • SUPPLY', w / 2, 134);
        });
      }

      // Tire Tread Texture
      static tireTread() {
        return this.makeTex(128, 256, (ctx, w, h) => {
          ctx.fillStyle = '#1d2024';
          ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = '#111315';
          for (let y = 0; y < h; y += 24) {
            ctx.fillRect(8, y, 42, 12);
            ctx.fillRect(w - 50, y + 12, 42, 12);
          }
        }, 1, 4);
      }

      // Burlap Rice Sack Texture
      static burlapSack() {
        return this.makeTex(256, 256, (ctx, w, h) => {
          ctx.fillStyle = '#c2a67c';
          ctx.fillRect(0, 0, w, h);
          ctx.strokeStyle = 'rgba(92, 68, 38, 0.28)';
          ctx.lineWidth = 2;
          for (let i = 0; i < w; i += 8) {
            ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, h); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(w, i); ctx.stroke();
          }
          ctx.fillStyle = '#991b1b';
          ctx.font = 'bold 26px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('JEERAKASALA', w / 2, 118);
          ctx.fillStyle = '#166534';
          ctx.font = 'bold 22px sans-serif';
          ctx.fillText('25 KG RICE', w / 2, 152);
        });
      }
    }

    /* =========================================================================
       MODULE 2: REUSABLE 4-SEATER KERALA RESTAURANT PICKUP TRUCK FACTORY
       Scale: 1 unit = 1 meter (4.9m long x 1.88m wide x 1.92m tall)
       ========================================================================= */
    class KeralaTruckFactory {
      static create4SeaterTruck(config = {}) {
        const bodyColor = config.bodyColor || '#f5f2e8';
        const accentColor = config.accentColor || '#0f4c3a';

        const root = new THREE.Group();

        // Shared PBR Materials
        const bodyMat = new THREE.MeshPhysicalMaterial({
          color: bodyColor,
          roughness: 0.24,
          metalness: 0.12,
          clearcoat: 0.85,
          clearcoatRoughness: 0.16,
        });
        const accentMat = new THREE.MeshStandardMaterial({ color: accentColor, roughness: 0.32, metalness: 0.2 });
        const trimMat = new THREE.MeshStandardMaterial({ color: 0x1e2228, roughness: 0.72, metalness: 0.15 });
        const chromeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.16, metalness: 0.92 });
        const bedMat = new THREE.MeshStandardMaterial({ color: 0x262b33, roughness: 0.82, metalness: 0.35 });
        const glassMat = new THREE.MeshPhysicalMaterial({
          color: 0x9ec5de,
          transparent: true,
          opacity: 0.36,
          roughness: 0.06,
          metalness: 0.12,
          depthWrite: false,
        });
        const seatMat = new THREE.MeshStandardMaterial({ color: 0x4b2e1e, roughness: 0.78 });
        const dashMat = new THREE.MeshStandardMaterial({ color: 0x1f242b, roughness: 0.75 });
        const headLightMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff3cc, emissiveIntensity: 2.6, roughness: 0.1 });
        const tailLightMat = new THREE.MeshStandardMaterial({ color: 0x991b1b, emissive: 0xdc2626, emissiveIntensity: 0.9, roughness: 0.2 });
        const indicatorMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xf59e0b, emissiveIntensity: 0.6 });
        const tireMat = new THREE.MeshStandardMaterial({ map: TruckTextureFactory.tireTread(), roughness: 0.88 });
        const doorDecalMat = new THREE.MeshStandardMaterial({ map: TruckTextureFactory.hotelDoorSign(), roughness: 0.35 });
        const plateMat = new THREE.MeshStandardMaterial({ map: TruckTextureFactory.licensePlate('KL 07 NH 2026'), roughness: 0.35 });

        const chassis = new THREE.Group();
        root.add(chassis);

        function box(w, h, d, x, y, z, mat, parent = chassis, cast = true) {
          const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
          m.position.set(x, y, z);
          m.castShadow = cast;
          m.receiveShadow = true;
          parent.add(m);
          return m;
        }

        // --- 1. Underbody Chassis Frame & Bumpers (Z: +2.45 Front to -2.45 Rear) ---
        box(1.52, 0.16, 4.55, 0, 0.44, 0.0, trimMat);
        // Side footboards / running boards under 4 doors
        box(0.16, 0.05, 2.05, 0.95, 0.38, 0.15, trimMat);
        box(0.16, 0.05, 2.05, -0.95, 0.38, 0.15, trimMat);

        // Front Heavy Commercial Bumper + Bull Bar
        box(1.92, 0.26, 0.24, 0, 0.56, 2.38, trimMat);
        box(1.25, 0.06, 0.06, 0, 0.94, 2.48, chromeMat);
        box(0.06, 0.42, 0.06, -0.45, 0.74, 2.48, chromeMat);
        box(0.06, 0.42, 0.06, 0.45, 0.74, 2.48, chromeMat);

        // Rear Steel Bumper + Mudflaps
        box(1.9, 0.22, 0.18, 0, 0.52, -2.38, trimMat);
        box(0.32, 0.24, 0.03, -0.78, 0.34, -1.96, trimMat);
        box(0.32, 0.24, 0.03, 0.78, 0.34, -1.96, trimMat);

        // License Plates (Front & Rear)
        const frontPlate = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 0.13), plateMat);
        frontPlate.position.set(0, 0.56, 2.505);
        chassis.add(frontPlate);
        const rearPlate = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 0.13), plateMat);
        rearPlate.rotation.y = Math.PI;
        rearPlate.position.set(0, 0.52, -2.475);
        chassis.add(rearPlate);

        // --- 2. Front Hood / Engine Bay (Z: +1.15 to +2.35) ---
        box(1.76, 0.56, 1.18, 0, 0.86, 1.75, bodyMat);
        // Slightly sloped hood cap
        const hoodTop = box(1.72, 0.08, 1.15, 0, 1.15, 1.73, bodyMat);
        hoodTop.rotation.x = 0.05;
        // Front Grille & Chrome Slats
        box(1.12, 0.34, 0.06, 0, 0.92, 2.34, trimMat);
        for (let gy = 0.82; gy <= 1.02; gy += 0.09) {
          box(1.06, 0.025, 0.08, 0, gy, 2.35, chromeMat);
        }
        // Headlights & Indicators
        for (const sx of [-0.68, 0.68]) {
          box(0.28, 0.18, 0.06, sx, 0.94, 2.34, headLightMat);
          box(0.11, 0.14, 0.06, sx + (sx > 0 ? 0.18 : -0.18), 0.94, 2.33, indicatorMat);
        }

        // Actual SpotLight beams for Headlights (soft non-shadow fill for 60 FPS)
        const headlightBeams = new THREE.Group();
        for (const sx of [-0.68, 0.68]) {
          const sl = new THREE.SpotLight(0xfff4d6, 16, 18, Math.PI * 0.24, 0.55, 1.4);
          sl.position.set(sx, 0.94, 2.4);
          sl.target.position.set(sx * 0.8, 0.2, 10.0);
          headlightBeams.add(sl, sl.target);
        }
        chassis.add(headlightBeams);

        // --- 3. 4-Seater Double Cab Structure (Z: -0.78 to +1.18) ---
        // Cab Floor & Rear Bulkhead Wall
        box(1.76, 0.08, 1.98, 0, 0.55, 0.20, bedMat);
        box(1.76, 1.24, 0.1, 0, 1.18, -0.76, bodyMat);
        // Rear Cab Window
        box(1.24, 0.44, 0.12, 0, 1.48, -0.76, glassMat, chassis, false);

        // Roof Panel & Roof Luggage Rack
        box(1.76, 0.09, 1.88, 0, 1.82, 0.12, bodyMat);
        // Accent stripe along roof edge
        box(1.78, 0.04, 1.9, 0, 1.77, 0.12, accentMat);
        // Roof carrier bars
        box(0.04, 0.09, 1.5, -0.72, 1.9, 0.1, trimMat);
        box(0.04, 0.09, 1.5, 0.72, 1.9, 0.1, trimMat);
        for (const rz of [-0.55, 0.1, 0.75]) {
          box(1.48, 0.035, 0.04, 0, 1.92, rz, trimMat);
        }

        // A, B, C Pillars
        for (const sx of [-0.84, 0.84]) {
          // A-pillar (sloped windshield post)
          const aPil = box(0.07, 0.72, 0.07, sx, 1.48, 1.07, bodyMat);
          aPil.rotation.x = -0.26;
          // B-pillar (between front & rear doors)
          box(0.07, 1.26, 0.09, sx, 1.18, 0.16, trimMat);
          // C-pillar (rear of cab)
          box(0.07, 1.26, 0.09, sx, 1.18, -0.74, bodyMat);
        }

        // Sloped Front Windshield
        const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.66, 0.03), glassMat);
        windshield.position.set(0, 1.48, 1.08);
        windshield.rotation.x = -0.26;
        chassis.add(windshield);

        // --- 4. Detailed 4-Seater Interior Cabin + Seat Anchors ---
        // Dashboard, Steering Wheel (Right-Hand Drive — Authentic India/Kerala!), Gear Lever
        box(1.64, 0.34, 0.42, 0, 0.96, 0.96, dashMat);
        const steeringCol = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.28, 10), trimMat);
        steeringCol.rotation.x = Math.PI / 2.4;
        steeringCol.position.set(-0.42, 1.05, 0.72); // Right-hand drive (facing +Z, right side is -X!)
        const steeringWheel = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.018, 8, 20), trimMat);
        steeringWheel.rotation.x = 0.38;
        steeringWheel.position.set(-0.42, 1.08, 0.62);
        const gearStick = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.014, 0.28, 8), chromeMat);
        gearStick.position.set(0, 0.72, 0.65);
        gearStick.rotation.x = -0.15;
        chassis.add(steeringCol, steeringWheel, gearStick);

        // 4 Cushioned Seats (2 Front + 2 Rear) + Anchor Points for 3D Characters
        const seatAnchors = [];
        const seatPositions = [
          { role: 'driver', x: -0.42, z: 0.42 },
          { role: 'coDriver', x: 0.42, z: 0.42 },
          { role: 'rearRight', x: -0.42, z: -0.34 },
          { role: 'rearLeft', x: 0.42, z: -0.34 },
        ];
        seatPositions.forEach((sp) => {
          const seatG = new THREE.Group();
          seatG.position.set(sp.x, 0.59, sp.z);
          // Seat base cushion
          box(0.48, 0.11, 0.46, 0, 0.06, 0, seatMat, seatG);
          // Seat backrest
          const back = box(0.46, 0.54, 0.1, 0, 0.34, -0.2, seatMat, seatG);
          back.rotation.x = -0.14;
          // Headrest
          box(0.24, 0.15, 0.08, 0, 0.68, -0.25, seatMat, seatG);
          chassis.add(seatG);

          const anchor = new THREE.Object3D();
          anchor.name = `seat_${sp.role}`;
          anchor.position.set(sp.x, 0.68, sp.z);
          chassis.add(anchor);
          seatAnchors.push(anchor);
        });

        // --- 5. Four Articulated Cab Doors (2 Front + 2 Rear) ---
        const doors = [];
        const doorConfigs = [
          { side: -1, zFront: 1.14, width: 0.94, isFront: true },
          { side:  1, zFront: 1.14, width: 0.94, isFront: true },
          { side: -1, zFront: 0.14, width: 0.86, isFront: false },
          { side:  1, zFront: 0.14, width: 0.86, isFront: false },
        ];

        doorConfigs.forEach((dc) => {
          const pivot = new THREE.Group();
          pivot.position.set(dc.side * 0.87, 0.58, dc.zFront);
          chassis.add(pivot);

          const dCenterZ = -dc.width / 2;
          // Lower solid door panel
          box(0.06, 0.64, dc.width - 0.04, 0, 0.32, dCenterZ, bodyMat, pivot);
          // Green accent stripe
          box(0.066, 0.12, dc.width - 0.04, 0, 0.22, dCenterZ, accentMat, pivot);
          // Upper window frame + glass
          box(0.05, 0.05, dc.width - 0.04, 0, 1.18, dCenterZ, bodyMat, pivot);
          box(0.05, 0.56, 0.05, 0, 0.90, -dc.width + 0.04, bodyMat, pivot);
          box(0.025, 0.52, dc.width - 0.12, 0, 0.90, dCenterZ, glassMat, pivot, false);
          // Door handle
          box(0.04, 0.04, 0.14, dc.side * 0.035, 0.52, -dc.width + 0.18, chromeMat, pivot);

          // Side mirror + Hotel Livery Sign on Front Doors
          if (dc.isFront) {
            box(0.16, 0.12, 0.06, dc.side * 0.12, 0.68, -0.14, trimMat, pivot);
            const decal = new THREE.Mesh(new THREE.PlaneGeometry(0.74, 0.28), doorDecalMat);
            decal.rotation.y = dc.side > 0 ? Math.PI / 2 : -Math.PI / 2;
            decal.position.set(dc.side * 0.036, 0.36, dCenterZ);
            pivot.add(decal);
          }

          doors.push({
            pivot,
            side: dc.side,
            openAngle: dc.side * -1.08,
            current: 0,
            target: 0,
          });
        });

        // --- 6. Rear Open Cargo Bed + Drop-Down Tailgate (Z: -2.32 to -0.82) ---
        box(1.78, 0.08, 1.52, 0, 0.60, -1.56, bedMat);
        // Left & Right Bed Side Walls
        for (const sx of [-0.87, 0.87]) {
          box(0.08, 0.62, 1.52, sx, 0.92, -1.56, bodyMat);
          box(0.086, 0.12, 1.52, sx, 0.80, -1.56, accentMat);
          // Wheel arch flares (Front & Rear)
          box(0.14, 0.14, 0.78, sx + (sx > 0 ? 0.04 : -0.04), 0.76, 1.55, trimMat);
          box(0.14, 0.14, 0.78, sx + (sx > 0 ? 0.04 : -0.04), 0.76, -1.45, trimMat);
        }
        // Taillights on rear corners
        for (const sx of [-0.80, 0.80]) {
          box(0.14, 0.28, 0.05, sx, 0.92, -2.33, tailLightMat);
        }

        // Protective Cab Headache Rack & Cargo Frame Hoops
        for (const rx of [-0.82, 0.82]) {
          box(0.04, 0.62, 0.04, rx, 1.52, -0.86, trimMat);
          box(0.04, 0.62, 0.04, rx, 1.52, -2.26, trimMat);
          box(0.04, 0.04, 1.44, rx, 1.82, -1.56, trimMat);
        }
        box(1.68, 0.04, 0.04, 0, 1.82, -0.86, trimMat);
        box(1.68, 0.04, 0.04, 0, 1.82, -2.26, trimMat);

        // Hinged Drop-Down Tailgate
        const tailgatePivot = new THREE.Group();
        tailgatePivot.position.set(0, 0.62, -2.32);
        chassis.add(tailgatePivot);
        box(1.68, 0.58, 0.07, 0, 0.29, 0, bodyMat, tailgatePivot);
        box(1.68, 0.12, 0.076, 0, 0.18, 0, accentMat, tailgatePivot);
        const tailgate = { pivot: tailgatePivot, current: 0, target: 0 };

        // --- 7. Authentic Kerala Restaurant Supply Cargo (in Rear Bed) ---
        const cargoGroup = new THREE.Group();
        chassis.add(cargoGroup);

        // Stacked Jeerakasala Rice Sacks
        const sackMat = new THREE.MeshStandardMaterial({ map: TruckTextureFactory.burlapSack(), roughness: 0.92 });
        for (let i = 0; i < 3; i++) {
          const sack = new THREE.Mesh(new THREE.CapsuleGeometry(0.18, 0.34, 6, 12), sackMat);
          sack.rotation.z = Math.PI / 2;
          sack.scale.set(0.65, 1.0, 1.0);
          sack.position.set(-0.42, 0.74 + i * 0.21, -1.25 + (i % 2) * 0.06);
          sack.castShadow = true;
          cargoGroup.add(sack);
        }

        // Commercial Red LPG Gas Cylinder
        const cylMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.35, metalness: 0.35 });
        const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.56, 16), cylMat);
        cyl.position.set(0.55, 0.92, -1.12);
        cyl.castShadow = true;
        const cylRing = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.018, 8, 16), cylMat);
        cylRing.rotation.x = Math.PI / 2;
        cylRing.position.set(0.55, 1.24, -1.12);
        cargoGroup.add(cyl, cylRing);

        // Plastic Vegetable Supply Crates (Green & Orange)
        const greenCrateMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.55 });
        const orangeCrateMat = new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.55 });
        box(0.54, 0.28, 0.38, 0.42, 0.78, -1.82, greenCrateMat, cargoGroup);
        box(0.54, 0.28, 0.38, 0.42, 1.06, -1.82, orangeCrateMat, cargoGroup);

        // Large Aluminum Biryani Chembu Pot in Bed
        const chembu = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.28, 0.34, 18), chromeMat);
        chembu.position.set(-0.42, 0.81, -1.88);
        chembu.castShadow = true;
        cargoGroup.add(chembu);

        // Fresh Banana Bunch resting on crate
        const banMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.5 });
        for (let b = 0; b < 7; b++) {
          const ban = new THREE.Mesh(new THREE.CapsuleGeometry(0.022, 0.12, 4, 8), banMat);
          ban.rotation.z = Math.PI / 2 + (b - 3) * 0.12;
          ban.position.set(0.32 + (b % 3) * 0.08, 1.24, -1.86 + Math.floor(b / 3) * 0.06);
          cargoGroup.add(ban);
        }

        // --- 8. Four Wheels with Front Steering Pivots ---
        const wheels = [];
        const frontSteerPivots = [];
        const wheelCoords = [
          { x: -0.92, z:  1.55, isFront: true },
          { x:  0.92, z:  1.55, isFront: true },
          { x: -0.92, z: -1.45, isFront: false },
          { x:  0.92, z: -1.45, isFront: false },
        ];

        wheelCoords.forEach((wc) => {
          const steerPivot = new THREE.Group();
          steerPivot.position.set(wc.x, 0.39, wc.z);
          root.add(steerPivot);

          const spinGroup = new THREE.Group();
          steerPivot.add(spinGroup);

          const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.39, 0.39, 0.25, 24), tireMat);
          tire.rotation.z = Math.PI / 2;
          tire.castShadow = true;
          const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.26, 16), chromeMat);
          rim.rotation.z = Math.PI / 2;
          const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.28, 12), trimMat);
          hub.rotation.z = Math.PI / 2;
          spinGroup.add(tire, rim, hub);

          // Wheel spokes so rotation is clearly visible
          for (let s = 0; s < 5; s++) {
            const a = (s / 5) * Math.PI * 2;
            const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.27, 0.035, 0.34), trimMat);
            spoke.rotation.x = a;
            spinGroup.add(spoke);
          }

          wheels.push(spinGroup);
          if (wc.isFront) frontSteerPivots.push(steerPivot);
        });

        return {
          root,
          chassis,
          wheels,
          frontSteerPivots,
          doors,
          tailgate,
          cargoGroup,
          seatAnchors,
          setBodyColor(hex) { bodyMat.color.set(hex); },
          setDoorsOpen(open) { doors.forEach((d) => { d.target = open ? d.openAngle : 0; }); },
          setTailgateOpen(open) { tailgate.target = open ? -Math.PI * 0.52 : 0; },
          setCargoVisible(vis) { cargoGroup.visible = vis; },
          setHeadlights(on) {
            headlightBeams.visible = on;
            headLightMat.emissiveIntensity = on ? 2.6 : 0.05;
          },
          setBraking(braking) {
            tailLightMat.emissiveIntensity = braking ? 3.8 : 0.9;
          },
          updateVisuals(dt) {
            const k = Math.min(1, dt * 8);
            doors.forEach((d) => {
              d.current += (d.target - d.current) * k;
              d.pivot.rotation.y = d.current;
            });
            tailgate.current += (tailgate.target - tailgate.current) * k;
            tailgate.pivot.rotation.x = tailgate.current;
          },
        };
      }
    }

return {CharacterFactory,CharacterAnimator,presets:CHARACTER_PRESETS,foods:KERALA_FOOD_CATALOG,KeralaFoodFactory,KeralaTruckFactory}
}
