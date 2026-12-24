/* 极简 GIF89a 动图编码器（自带调色板 + LZW） */
(function (global) {
  function medianCut(pixels, maxColors) {
    // pixels: flat array of [r,g,b] samples
    var boxes = [pixels];
    function range(box) {
      var mn = [255, 255, 255], mx = [0, 0, 0];
      for (var i = 0; i < box.length; i++) {
        var p = box[i];
        for (var c = 0; c < 3; c++) { if (p[c] < mn[c]) mn[c] = p[c]; if (p[c] > mx[c]) mx[c] = p[c]; }
      }
      var r = [mx[0] - mn[0], mx[1] - mn[1], mx[2] - mn[2]];
      var ch = r[0] >= r[1] && r[0] >= r[2] ? 0 : (r[1] >= r[2] ? 1 : 2);
      return { box: box, ch: ch, span: r[ch], mn: mn, mx: mx, score: r[ch] };
    }
    while (boxes.length < maxColors) {
      var bi = -1, bs = -1;
      for (var i = 0; i < boxes.length; i++) {
        if (boxes[i].length < 2) continue;
        var r = range(boxes[i]).score;
        if (r > bs) { bs = r; bi = i; }
      }
      if (bi < 0) break;
      var info = range(boxes[bi]);
      if (info.span === 0) break;
      var box = boxes[bi].slice().sort(function (a, b) { return a[info.ch] - b[info.ch]; });
      var mid = box.length >> 1;
      boxes.splice(bi, 1, box.slice(0, mid), box.slice(mid));
    }
    return boxes.filter(function (b) { return b.length; }).map(function (box) {
      var s = [0, 0, 0];
      for (var i = 0; i < box.length; i++) { s[0] += box[i][0]; s[1] += box[i][1]; s[2] += box[i][2]; }
      var n = box.length;
      return [Math.round(s[0] / n), Math.round(s[1] / n), Math.round(s[2] / n)];
    });
  }

  function buildPalette(frames, maxColors) {
    var samples = [];
    var step = Math.max(1, Math.floor(frames.length / 8));
    for (var f = 0; f < frames.length; f += step) {
      var d = frames[f].data, n = d.length >> 2, s = Math.max(1, Math.floor(n / 1500));
      for (var i = 0; i < n; i += s) {
        var o = i << 2;
        if (d[o + 3] < 128) continue;
        samples.push([d[o], d[o + 1], d[o + 2]]);
        if (samples.length > 8000) break;
      }
    }
    if (!samples.length) samples = [[0, 0, 0]];
    return medianCut(samples, maxColors);
  }

  function nearest(pal, cache, r, g, b) {
    var key = ((r >> 3) << 10) | ((g >> 3) << 5) | (b >> 3);
    var v = cache[key];
    if (v !== undefined) return v;
    var best = 0, bd = 1e9;
    for (var i = 0; i < pal.length; i++) {
      var p = pal[i], dr = p[0] - r, dg = p[1] - g, db = p[2] - b;
      var dd = dr * dr + dg * dg + db * db;
      if (dd < bd) { bd = dd; best = i; }
    }
    cache[key] = best;
    return best;
  }

  function lzwEncode(indexed, minCodeSize) {
    var clearCode = 1 << minCodeSize, eoiCode = clearCode + 1;
    var nextCode = eoiCode + 1, codeSize = minCodeSize + 1;
    var dict = new Map();
    var out = [], bits = 0, bitCount = 0;
    function emit(code, size) {
      bits |= code << bitCount; bitCount += size;
      while (bitCount >= 8) { out.push(bits & 255); bits >>= 8; bitCount -= 8; }
    }
    emit(clearCode, codeSize);
    if (indexed.length) {
      var prefix = indexed[0];
      for (var i = 1; i < indexed.length; i++) {
        var k = indexed[i], key = (prefix << 8) | k;
        var code = dict.get(key);
        if (code !== undefined) { prefix = code; }
        else {
          emit(prefix, codeSize);
          if (nextCode < 4096) { dict.set(key, nextCode); nextCode++; if (nextCode > (1 << codeSize) && codeSize < 12) codeSize++; }
          else { emit(clearCode, codeSize); dict.clear(); nextCode = eoiCode + 1; codeSize = minCodeSize + 1; }
          prefix = k;
        }
      }
      emit(prefix, codeSize);
    }
    emit(eoiCode, codeSize);
    if (bitCount > 0) out.push(bits & 255);
    return out;
  }

  function u16(n) { return [n & 255, (n >> 8) & 255]; }

  /**
   * frames: [{ data: Uint8ClampedArray (RGBA), delay: centiseconds }]
   * 返回 GIF 的 Uint8Array
   */
  global.encodeGIF = function (frames, width, height, opts) {
    opts = opts || {};
    var hasAlpha = false;
    frames.forEach(function (fr) {
      var d = fr.data;
      for (var i = 3; i < d.length; i += 4) { if (d[i] < 250) { hasAlpha = true; break; } }
    });
    var maxColors = hasAlpha ? 255 : 256;
    var pal = buildPalette(frames, maxColors);
    var transIndex = hasAlpha ? 255 : -1;
    // 补齐到 256
    while (pal.length < 256) pal.push([0, 0, 0]);
    var bytes = [];
    function push(arr) { for (var i = 0; i < arr.length; i++) bytes.push(arr[i]); }
    push([71, 73, 70, 56, 57, 97]); // GIF89a
    push(u16(width)); push(u16(height));
    push([0xF7, 0, 0]); // 全局调色板 256 色
    for (var i = 0; i < 256; i++) push(pal[i]);
    // NETSCAPE 循环
    var loop = frames.length > 1 && opts.loop !== false;
    if (loop) { push([0x21, 0xFF, 0x0B]); push([78, 69, 84, 83, 67, 65, 80, 69, 50, 46, 48]); push([0x03, 0x01]); push(u16(0)); push([0]); }
    var cache = {};
    frames.forEach(function (fr) {
      var d = fr.data, n = width * height, idx = new Uint8Array(n);
      for (var p = 0; p < n; p++) {
        var o = p << 2;
        if (hasAlpha && d[o + 3] < 128) { idx[p] = transIndex; continue; }
        idx[p] = nearest(pal, cache, d[o], d[o + 1], d[o + 2]);
      }
      var gce = [0x21, 0xF9, 0x04, (hasAlpha ? 0x09 : 0x04), 0, 0, transIndex < 0 ? 0 : transIndex, 0];
      var delay = Math.max(2, Math.round(fr.delay || 10));
      gce[4] = delay & 255; gce[5] = (delay >> 8) & 255;
      push(gce);
      push([0x2C]); push(u16(0)); push(u16(0)); push(u16(width)); push(u16(height)); push([0]);
      push([8]);
      var lzw = lzwEncode(idx, 8);
      for (var j = 0; j < lzw.length; j += 255) {
        var chunk = lzw.slice(j, j + 255);
        push([chunk.length]); push(chunk);
      }
      push([0]);
    });
    push([0x3B]);
    return new Uint8Array(bytes);
  };
})(window);
