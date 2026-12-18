function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawFourPointStar(ctx, cx, cy, outerR, innerR, color) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 8; i += 1) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (Math.PI / 4) * i - Math.PI / 2;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export async function renderLetterToBlob(letter) {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const W = 1080;
  const H = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D no disponible');

  // 1. Deep evergreen festive backdrop
  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0, '#07231a');
  bgGrad.addColorStop(0.5, '#0c382b');
  bgGrad.addColorStop(1, '#08271d');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Subtle warm radial glow behind card
  const glow = ctx.createRadialGradient(W / 2, H * 0.45, 80, W / 2, H * 0.45, 680);
  glow.addColorStop(0, 'rgba(212, 163, 89, 0.22)');
  glow.addColorStop(1, 'rgba(212, 163, 89, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // Decorative background snow dots & subtle gold stars
  const accents = [
    [92, 86, 12, 4, 'rgba(235, 202, 138, 0.65)'],
    [986, 108, 14, 5, 'rgba(235, 202, 138, 0.7)'],
    [122, 1245, 11, 4, 'rgba(235, 202, 138, 0.6)'],
    [965, 1252, 13, 4.5, 'rgba(235, 202, 138, 0.65)'],
  ];
  for (const [sx, sy, oR, iR, col] of accents) {
    drawFourPointStar(ctx, sx, sy, oR, iR, col);
  }

  ctx.fillStyle = 'rgba(251, 247, 240, 0.22)';
  const dots = [
    [180, 56, 3.5], [320, 44, 2.5], [760, 52, 3], [885, 68, 2.5],
    [60, 410, 3], [1025, 520, 3.5], [52, 940, 2.5], [1032, 980, 3],
    [250, 1296, 3], [830, 1292, 2.5],
  ];
  for (const [dx, dy, dr] of dots) {
    ctx.beginPath();
    ctx.arc(dx, dy, dr, 0, Math.PI * 2);
    ctx.fill();
  }

  // 2. Top header label
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ebca8a';
  ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('NAVIDAD 2026  ·  COTTON ON', W / 2, 88);

  // 3. Parchment paper card
  const cardX = 76;
  const cardY = 128;
  const cardW = W - 152;
  const cardH = 1094;

  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
  ctx.shadowBlur = 44;
  ctx.shadowOffsetY = 20;
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 40);
  const paperGrad = ctx.createLinearGradient(0, cardY, 0, cardY + cardH);
  paperGrad.addColorStop(0, '#fffdf8');
  paperGrad.addColorStop(1, '#f6efe4');
  ctx.fillStyle = paperGrad;
  ctx.fill();
  ctx.restore();

  // Outer gold border
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 40);
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#d4a359';
  ctx.stroke();

  // Inner fine gold frame
  drawRoundedRect(ctx, cardX + 26, cardY + 26, cardW - 52, cardH - 52, 28);
  ctx.lineWidth = 1.8;
  ctx.strokeStyle = 'rgba(184, 132, 55, 0.4)';
  ctx.stroke();

  // Top burgundy ribbon accent inside card
  const pillText = `CARTA #${letter.number}  ·  ${letter.category.toUpperCase()}`;
  ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
  const pillW = ctx.measureText(pillText).width + 64;
  const pillH = 50;
  const pillX = (W - pillW) / 2;
  const pillY = cardY + 76;

  drawRoundedRect(ctx, pillX, pillY, pillW, pillH, 25);
  ctx.fillStyle = 'rgba(125, 22, 27, 0.1)';
  ctx.fill();
  ctx.fillStyle = '#7d161b';
  ctx.textBaseline = 'middle';
  ctx.fillText(pillText, W / 2, pillY + pillH / 2 + 1);

  // 4. Title
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#7d161b';
  ctx.font = '700 62px "Cormorant Garamond", Georgia, serif';
  const titleLines = wrapText(ctx, letter.title, cardW - 150);
  let y = pillY + pillH + 82;
  for (const line of titleLines) {
    ctx.fillText(line, W / 2, y);
    y += 70;
  }

  // Ornamental divider under title
  y += 4;
  ctx.strokeStyle = 'rgba(212, 163, 89, 0.7)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(W / 2 - 110, y);
  ctx.lineTo(W / 2 - 22, y);
  ctx.moveTo(W / 2 + 22, y);
  ctx.lineTo(W / 2 + 110, y);
  ctx.stroke();
  drawFourPointStar(ctx, W / 2, y, 10, 4, '#d4a359');

  // 5. Letter body paragraphs (auto-fit font size if long)
  const contentMaxW = cardW - 156;
  const bodyStartY = y + 58;
  const signatureReserve = 185;
  const availableBodyH = cardY + cardH - signatureReserve - bodyStartY;

  let fontSize = 31;
  let lineHeight = 47;
  let paragraphGap = 28;
  let wrappedParagraphs = [];

  while (fontSize >= 24) {
    ctx.font = `500 ${fontSize}px "Plus Jakarta Sans", sans-serif`;
    lineHeight = Math.round(fontSize * 1.52);
    paragraphGap = Math.round(fontSize * 0.9);
    wrappedParagraphs = letter.paragraphs.map((p) => wrapText(ctx, p, contentMaxW));
    const totalLines = wrappedParagraphs.reduce((sum, arr) => sum + arr.length, 0);
    const totalH = totalLines * lineHeight + (wrappedParagraphs.length - 1) * paragraphGap;
    if (totalH <= availableBodyH) break;
    fontSize -= 1;
  }

  ctx.textAlign = 'left';
  ctx.fillStyle = '#1c2421';
  ctx.font = `500 ${fontSize}px "Plus Jakarta Sans", sans-serif`;

  const totalLines = wrappedParagraphs.reduce((sum, arr) => sum + arr.length, 0);
  const totalBodyH = totalLines * lineHeight + (wrappedParagraphs.length - 1) * paragraphGap;
  let textY = bodyStartY + Math.max(0, (availableBodyH - totalBodyH) * 0.35);

  const leftX = cardX + 78;
  for (const lines of wrappedParagraphs) {
    for (const line of lines) {
      ctx.fillText(line, leftX, textY);
      textY += lineHeight;
    }
    textY += paragraphGap;
  }

  // 6. Signature block
  const sigLineY = cardY + cardH - 148;
  ctx.save();
  ctx.setLineDash([8, 8]);
  ctx.strokeStyle = 'rgba(184, 132, 55, 0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cardX + 78, sigLineY);
  ctx.lineTo(cardX + cardW - 78, sigLineY);
  ctx.stroke();
  ctx.restore();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#0c382b';
  ctx.font = 'italic 700 40px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(letter.signature, W / 2, sigLineY + 62);

  // 7. Bottom footer caption
  ctx.fillStyle = 'rgba(235, 202, 138, 0.85)';
  ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Al mejor equipo de Cotton On', W / 2, 1286);

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error('No se pudo generar la imagen'));
    }, 'image/png');
  });
}

export async function saveOrShareLetterImage(letter) {
  const blob = await renderLetterToBlob(letter);
  const fileName = `carta-navidad-${letter.number}-cotton-on.png`;
  const file = new File([blob], fileName, { type: 'image/png' });

  // On mobile devices that support Web Share API with files, open native share/save sheet
  if (
    typeof navigator !== 'undefined' &&
    typeof navigator.canShare === 'function' &&
    navigator.canShare({ files: [file] })
  ) {
    try {
      await navigator.share({
        files: [file],
        title: `Carta #${letter.number} — ${letter.title}`,
        text: 'Mi carta de Navidad 2026',
      });
      return 'shared';
    } catch (err) {
      if (err && err.name === 'AbortError') {
        return 'cancelled';
      }
      // Fall through to direct download
    }
  }

  // Fallback / Desktop: direct PNG download
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
  return 'downloaded';
}
