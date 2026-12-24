/* core.js v88 —— 状态 + 渲染 + 手势 + 三模式效果 + 新交互 */
(function () {
  var KEY = "ss-app-v10";
  function $(i) { return document.getElementById(i); }
  var B = $("board"), ART = $("art"), SC = $("scene"), FR = $("frame"), MAIN = document.querySelector("main");
  var rgb = function (o) { return "rgb(" + o.r + "," + o.g + "," + o.b + ")"; };
  var clone = function (o) { return JSON.parse(JSON.stringify(o)); };

  function asset(u) { return (window.ASSETS && window.ASSETS[u]) || u; }
  var SCENES = [{"id":"cloud-01","cat":"☁️ 云端","src":"assets/bg2/cloud-01.jpg"},{"id":"cloud-02","cat":"☁️ 云端","src":"assets/bg2/cloud-02.jpg"},{"id":"cloud-03","cat":"☁️ 云端","src":"assets/bg2/cloud-03.jpg"},{"id":"cloud-04","cat":"☁️ 云端","src":"assets/bg2/cloud-04.jpg"},{"id":"cloud-05","cat":"☁️ 云端","src":"assets/bg2/cloud-05.jpg"},{"id":"cloud-06","cat":"☁️ 云端","src":"assets/bg2/cloud-06.jpg"},{"id":"cloud-07","cat":"☁️ 云端","src":"assets/bg2/cloud-07.jpg"},{"id":"cloud-08","cat":"☁️ 云端","src":"assets/bg2/cloud-08.jpg"},{"id":"cloud-09","cat":"☁️ 云端","src":"assets/bg2/cloud-09.jpg"},{"id":"cloud-10","cat":"☁️ 云端","src":"assets/bg2/cloud-10.jpg"},{"id":"cloud-11","cat":"☁️ 云端","src":"assets/bg2/cloud-11.jpg"},{"id":"cloud-12","cat":"☁️ 云端","src":"assets/bg2/cloud-12.jpg"},{"id":"cloud-13","cat":"☁️ 云端","src":"assets/bg2/cloud-13.jpg"},{"id":"y2k-01","cat":"💿 千禧","src":"assets/bg2/y2k-01.jpg"},{"id":"y2k-02","cat":"💿 千禧","src":"assets/bg2/y2k-02.jpg"},{"id":"y2k-03","cat":"💿 千禧","src":"assets/bg2/y2k-03.jpg"},{"id":"y2k-04","cat":"💿 千禧","src":"assets/bg2/y2k-04.jpg"},{"id":"y2k-05","cat":"💿 千禧","src":"assets/bg2/y2k-05.jpg"},{"id":"y2k-06","cat":"💿 千禧","src":"assets/bg2/y2k-06.jpg"},{"id":"y2k-07","cat":"💿 千禧","src":"assets/bg2/y2k-07.jpg"},{"id":"y2k-08","cat":"💿 千禧","src":"assets/bg2/y2k-08.jpg"},{"id":"y2k-09","cat":"💿 千禧","src":"assets/bg2/y2k-09.jpg"},{"id":"y2k-10","cat":"💿 千禧","src":"assets/bg2/y2k-10.jpg"},{"id":"y2k-11","cat":"💿 千禧","src":"assets/bg2/y2k-11.jpg"},{"id":"y2k-12","cat":"💿 千禧","src":"assets/bg2/y2k-12.jpg"},{"id":"y2k-13","cat":"💿 千禧","src":"assets/bg2/y2k-13.jpg"},{"id":"y2k-14","cat":"💿 千禧","src":"assets/bg2/y2k-14.jpg"},{"id":"y2k-15","cat":"💿 千禧","src":"assets/bg2/y2k-15.jpg"},{"id":"y2k-16","cat":"💿 千禧","src":"assets/bg2/y2k-16.jpg"},{"id":"y2k-17","cat":"💿 千禧","src":"assets/bg2/y2k-17.jpg"},{"id":"y2k-18","cat":"💿 千禧","src":"assets/bg2/y2k-18.jpg"},{"id":"y2k-19","cat":"💿 千禧","src":"assets/bg2/y2k-19.jpg"},{"id":"y2k-20","cat":"💿 千禧","src":"assets/bg2/y2k-20.jpg"},{"id":"y2k-21","cat":"💿 千禧","src":"assets/bg2/y2k-21.jpg"},{"id":"y2k-22","cat":"💿 千禧","src":"assets/bg2/y2k-22.jpg"},{"id":"y2k-23","cat":"💿 千禧","src":"assets/bg2/y2k-23.jpg"},{"id":"y2k-24","cat":"💿 千禧","src":"assets/bg2/y2k-24.jpg"},{"id":"y2k-25","cat":"💿 千禧","src":"assets/bg2/y2k-25.jpg"},{"id":"y2k-26","cat":"💿 千禧","src":"assets/bg2/y2k-26.jpg"},{"id":"y2k-27","cat":"💿 千禧","src":"assets/bg2/y2k-27.jpg"},{"id":"y2k-28","cat":"💿 千禧","src":"assets/bg2/y2k-28.jpg"},{"id":"y2k-29","cat":"💿 千禧","src":"assets/bg2/y2k-29.jpg"},{"id":"y2k-30","cat":"💿 千禧","src":"assets/bg2/y2k-30.jpg"},{"id":"xmas-01","cat":"🎄 圣诞","src":"assets/bg2/xmas-01.jpg"},{"id":"xmas-02","cat":"🎄 圣诞","src":"assets/bg2/xmas-02.jpg"},{"id":"xmas-03","cat":"🎄 圣诞","src":"assets/bg2/xmas-03.jpg"},{"id":"xmas-04","cat":"🎄 圣诞","src":"assets/bg2/xmas-04.jpg"},{"id":"xmas-05","cat":"🎄 圣诞","src":"assets/bg2/xmas-05.jpg"},{"id":"xmas-06","cat":"🎄 圣诞","src":"assets/bg2/xmas-06.jpg"},{"id":"xmas-07","cat":"🎄 圣诞","src":"assets/bg2/xmas-07.jpg"},{"id":"xmas-08","cat":"🎄 圣诞","src":"assets/bg2/xmas-08.jpg"},{"id":"dreamcore-01","cat":"🌀 梦核","src":"assets/bg2/dreamcore-01.jpg"},{"id":"dreamcore-02","cat":"🌀 梦核","src":"assets/bg2/dreamcore-02.jpg"},{"id":"dreamcore-03","cat":"🌀 梦核","src":"assets/bg2/dreamcore-03.jpg"},{"id":"dreamcore-04","cat":"🌀 梦核","src":"assets/bg2/dreamcore-04.jpg"},{"id":"dreamcore-05","cat":"🌀 梦核","src":"assets/bg2/dreamcore-05.jpg"},{"id":"dreamcore-06","cat":"🌀 梦核","src":"assets/bg2/dreamcore-06.jpg"},{"id":"dreamcore-07","cat":"🌀 梦核","src":"assets/bg2/dreamcore-07.jpg"},{"id":"dreamcore-08","cat":"🌀 梦核","src":"assets/bg2/dreamcore-08.jpg"},{"id":"dreamcore-09","cat":"🌀 梦核","src":"assets/bg2/dreamcore-09.jpg"},{"id":"dreamcore-10","cat":"🌀 梦核","src":"assets/bg2/dreamcore-10.jpg"},{"id":"dreamcore-11","cat":"🌀 梦核","src":"assets/bg2/dreamcore-11.jpg"},{"id":"dreamcore-12","cat":"🌀 梦核","src":"assets/bg2/dreamcore-12.jpg"},{"id":"dreamcore-13","cat":"🌀 梦核","src":"assets/bg2/dreamcore-13.jpg"},{"id":"dreamcore-14","cat":"🌀 梦核","src":"assets/bg2/dreamcore-14.jpg"},{"id":"dreamcore-15","cat":"🌀 梦核","src":"assets/bg2/dreamcore-15.jpg"},{"id":"dreamcore-16","cat":"🌀 梦核","src":"assets/bg2/dreamcore-16.jpg"},{"id":"dreamcore-17","cat":"🌀 梦核","src":"assets/bg2/dreamcore-17.jpg"},{"id":"dreamcore-18","cat":"🌀 梦核","src":"assets/bg2/dreamcore-18.jpg"},{"id":"dreamcore-19","cat":"🌀 梦核","src":"assets/bg2/dreamcore-19.jpg"},{"id":"dreamcore-20","cat":"🌀 梦核","src":"assets/bg2/dreamcore-20.jpg"},{"id":"dreamcore-21","cat":"🌀 梦核","src":"assets/bg2/dreamcore-21.jpg"},{"id":"dreamcore-22","cat":"🌀 梦核","src":"assets/bg2/dreamcore-22.jpg"},{"id":"colorful-01","cat":"✨ 炫彩","src":"assets/bg2/colorful-01.jpg"},{"id":"colorful-02","cat":"✨ 炫彩","src":"assets/bg2/colorful-02.jpg"},{"id":"colorful-03","cat":"✨ 炫彩","src":"assets/bg2/colorful-03.jpg"},{"id":"colorful-04","cat":"✨ 炫彩","src":"assets/bg2/colorful-04.jpg"},{"id":"colorful-05","cat":"✨ 炫彩","src":"assets/bg2/colorful-05.jpg"},{"id":"colorful-06","cat":"✨ 炫彩","src":"assets/bg2/colorful-06.jpg"},{"id":"colorful-07","cat":"✨ 炫彩","src":"assets/bg2/colorful-07.jpg"},{"id":"colorful-08","cat":"✨ 炫彩","src":"assets/bg2/colorful-08.jpg"},{"id":"colorful-09","cat":"✨ 炫彩","src":"assets/bg2/colorful-09.jpg"},{"id":"colorful-10","cat":"✨ 炫彩","src":"assets/bg2/colorful-10.jpg"},{"id":"colorful-11","cat":"✨ 炫彩","src":"assets/bg2/colorful-11.jpg"},{"id":"colorful-12","cat":"✨ 炫彩","src":"assets/bg2/colorful-12.jpg"},{"id":"colorful-13","cat":"✨ 炫彩","src":"assets/bg2/colorful-13.jpg"},{"id":"shine-01","cat":"💫 闪闪","src":"assets/bg2/shine-01.jpg"},{"id":"shine-02","cat":"💫 闪闪","src":"assets/bg2/shine-02.jpg"},{"id":"shine-03","cat":"💫 闪闪","src":"assets/bg2/shine-03.jpg"},{"id":"shine-04","cat":"💫 闪闪","src":"assets/bg2/shine-04.jpg"},{"id":"shine-05","cat":"💫 闪闪","src":"assets/bg2/shine-05.jpg"},{"id":"shine-06","cat":"💫 闪闪","src":"assets/bg2/shine-06.jpg"},{"id":"shine-07","cat":"💫 闪闪","src":"assets/bg2/shine-07.jpg"},{"id":"shine-08","cat":"💫 闪闪","src":"assets/bg2/shine-08.jpg"},{"id":"shine-09","cat":"💫 闪闪","src":"assets/bg2/shine-09.jpg"}];
  var COLORS = ["#FFFFFF", "#FBF3E2", "#DFF4EC", "#EADCFB", "#FBDCE8", "#111827"];
  var Y2K = [{ bg: "#F7A8C8", fg: "#77E4EC" }, { bg: "#9FBFE8", fg: "#FFFFFF" }, { bg: "#E9208A", fg: "#F9D63B" }, { bg: "#F2F21E", fg: "#2A63D9" }, { bg: "#39EE1F", fg: "#C79BF0" }, { bg: "#EE9F00", fg: "#FFFFFF" }];
  var TXTCOLORS = ["#000000", "#FFFFFF", "#7B3FF2", "#E23E6B", "#0B8F6F", "#0B1F8C", "#FF8A00", "#F2D34B"];
  var FONTS = { system: 'system-ui,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif', serif: '"Songti SC","SimSun",serif', round: '"PingFang SC","Microsoft YaHei",system-ui,sans-serif' };
  var STICKERS = [{"cat":"常规鼠鼠","src":"assets/stickers/mouse-regular-01.webp"},{"cat":"常规鼠鼠","src":"assets/stickers/mouse-regular-02.webp"},{"cat":"常规鼠鼠","src":"assets/stickers/mouse-regular-03.webp"},{"cat":"常规鼠鼠","src":"assets/stickers/mouse-regular-04.webp"},{"cat":"常规鼠鼠","src":"assets/stickers/mouse-regular-05.webp"},{"cat":"常规鼠鼠","src":"assets/stickers/mouse-regular-06.webp"},{"cat":"常规鼠鼠","src":"assets/stickers/mouse-regular-07.webp"},{"cat":"常规鼠鼠","src":"assets/stickers/mouse-regular-08.webp"},{"cat":"常规鼠鼠","src":"assets/stickers/mouse-regular-09.webp"},{"cat":"常规鼠鼠","src":"assets/stickers/mouse-regular-10.webp"},{"cat":"常规鼠鼠","src":"assets/stickers/mouse-regular-11.webp"},{"cat":"常规鼠鼠","src":"assets/stickers/mouse-regular-12.webp"},{"cat":"常规鼠鼠","src":"assets/stickers/mouse-regular-13.webp"},{"cat":"常规鼠鼠","src":"assets/stickers/mouse-regular-14.webp"},{"cat":"常规鼠鼠","src":"assets/stickers/mouse-regular-15.webp"},{"cat":"常规鼠鼠","src":"assets/stickers/mouse-regular-16.webp"},{"cat":"常规鼠鼠","src":"assets/stickers/mouse-regular-17.webp"},{"cat":"常规鼠鼠","src":"assets/stickers/mouse-regular-18.webp"},{"cat":"常规鼠鼠","src":"assets/stickers/mouse-regular-19.webp"},{"cat":"常规鼠鼠","src":"assets/stickers/mouse-regular-20.webp"},{"cat":"常规鼠鼠","src":"assets/stickers/mouse-regular-21.webp"},{"cat":"常规鼠鼠","src":"assets/stickers/mouse-regular-22.webp"},{"cat":"常规鼠鼠","src":"assets/stickers/mouse-regular-23.webp"},{"cat":"常规鼠鼠","src":"assets/stickers/mouse-regular-24.webp"},{"cat":"常规鼠鼠","src":"assets/stickers/mouse-regular-25.webp"},{"cat":"常规鼠鼠","src":"assets/stickers/mouse-regular-26.webp"},{"cat":"常规鼠鼠","src":"assets/stickers/mouse-regular-27.webp"},{"cat":"常规鼠鼠","src":"assets/stickers/mouse-regular-28.webp"},{"cat":"常规鼠鼠","src":"assets/stickers/mouse-regular-29.webp"},{"cat":"常规鼠鼠","src":"assets/stickers/mouse-regular-30.webp"},{"cat":"常规鼠鼠","src":"assets/stickers/mouse-regular-31.webp"},{"cat":"常规鼠鼠","src":"assets/stickers/mouse-regular-32.webp"},{"cat":"常规鼠鼠","src":"assets/stickers/mouse-regular-33.webp"},{"cat":"常规鼠鼠","src":"assets/stickers/mouse-regular-34.webp"},{"cat":"常规鼠鼠","src":"assets/stickers/mouse-regular-35.webp"},{"cat":"常规鼠鼠","src":"assets/stickers/mouse-regular-36.webp"},{"cat":"常规鼠鼠","src":"assets/stickers/mouse-regular-37.webp"},{"cat":"常规鼠鼠","src":"assets/stickers/mouse-regular-38.webp"},{"cat":"常规鼠鼠","src":"assets/stickers/mouse-regular-39.webp"},{"cat":"常规鼠鼠","src":"assets/stickers/mouse-regular-40.webp"},{"cat":"常规鼠鼠","src":"assets/stickers/mouse-regular-41.webp"},{"cat":"圣诞鼠鼠","src":"assets/stickers/mouse-xmas-01.webp"},{"cat":"圣诞鼠鼠","src":"assets/stickers/mouse-xmas-02.webp"},{"cat":"圣诞鼠鼠","src":"assets/stickers/mouse-xmas-03.webp"},{"cat":"圣诞鼠鼠","src":"assets/stickers/mouse-xmas-04.webp"},{"cat":"圣诞鼠鼠","src":"assets/stickers/mouse-xmas-05.webp"},{"cat":"圣诞鼠鼠","src":"assets/stickers/mouse-xmas-06.webp"},{"cat":"圣诞鼠鼠","src":"assets/stickers/mouse-xmas-07.webp"},{"cat":"圣诞鼠鼠","src":"assets/stickers/mouse-xmas-08.webp"},{"cat":"圣诞鼠鼠","src":"assets/stickers/mouse-xmas-09.webp"},{"cat":"圣诞鼠鼠","src":"assets/stickers/mouse-xmas-10.webp"},{"cat":"眼镜鼠鼠","src":"assets/stickers/mouse-glasses-01.webp"},{"cat":"眼镜鼠鼠","src":"assets/stickers/mouse-glasses-02.webp"},{"cat":"眼镜鼠鼠","src":"assets/stickers/mouse-glasses-03.webp"},{"cat":"眼镜鼠鼠","src":"assets/stickers/mouse-glasses-04.webp"},{"cat":"眼镜鼠鼠","src":"assets/stickers/mouse-glasses-05.webp"},{"cat":"眼镜鼠鼠","src":"assets/stickers/mouse-glasses-06.webp"},{"cat":"眼镜鼠鼠","src":"assets/stickers/mouse-glasses-07.webp"},{"cat":"眼镜鼠鼠","src":"assets/stickers/mouse-glasses-08.webp"},{"cat":"眼镜鼠鼠","src":"assets/stickers/mouse-glasses-09.webp"},{"cat":"眼镜鼠鼠","src":"assets/stickers/mouse-glasses-10.webp"},{"cat":"眼镜鼠鼠","src":"assets/stickers/mouse-glasses-11.webp"},{"cat":"眼镜鼠鼠","src":"assets/stickers/mouse-glasses-12.webp"},{"cat":"眼镜鼠鼠","src":"assets/stickers/mouse-glasses-13.webp"},{"cat":"发型鼠鼠","src":"assets/stickers/mouse-hair-01.webp"},{"cat":"发型鼠鼠","src":"assets/stickers/mouse-hair-02.webp"},{"cat":"发型鼠鼠","src":"assets/stickers/mouse-hair-03.webp"},{"cat":"发型鼠鼠","src":"assets/stickers/mouse-hair-04.webp"},{"cat":"发型鼠鼠","src":"assets/stickers/mouse-hair-05.webp"},{"cat":"发型鼠鼠","src":"assets/stickers/mouse-hair-06.webp"},{"cat":"发型鼠鼠","src":"assets/stickers/mouse-hair-07.webp"},{"cat":"发型鼠鼠","src":"assets/stickers/mouse-hair-08.webp"},{"cat":"发型鼠鼠","src":"assets/stickers/mouse-hair-09.webp"},{"cat":"发型鼠鼠","src":"assets/stickers/mouse-hair-10.webp"},{"cat":"发型鼠鼠","src":"assets/stickers/mouse-hair-11.webp"},{"cat":"发型鼠鼠","src":"assets/stickers/mouse-hair-12.webp"},{"cat":"发型鼠鼠","src":"assets/stickers/mouse-hair-13.webp"},{"cat":"发型鼠鼠","src":"assets/stickers/mouse-hair-14.webp"},{"cat":"发型鼠鼠","src":"assets/stickers/mouse-hair-15.webp"},{"cat":"发型鼠鼠","src":"assets/stickers/mouse-hair-16.webp"},{"cat":"发型鼠鼠","src":"assets/stickers/mouse-hair-17.webp"},{"cat":"发型鼠鼠","src":"assets/stickers/mouse-hair-18.webp"},{"cat":"发型鼠鼠","src":"assets/stickers/mouse-hair-19.webp"},{"cat":"发型鼠鼠","src":"assets/stickers/mouse-hair-20.webp"},{"cat":"发型鼠鼠","src":"assets/stickers/mouse-hair-21.webp"},{"cat":"发型鼠鼠","src":"assets/stickers/mouse-hair-22.webp"},{"cat":"发型鼠鼠","src":"assets/stickers/mouse-hair-23.webp"},{"cat":"发型鼠鼠","src":"assets/stickers/mouse-hair-24.webp"},{"cat":"发型鼠鼠","src":"assets/stickers/mouse-hair-25.webp"},{"cat":"发型鼠鼠","src":"assets/stickers/mouse-hair-26.webp"},{"cat":"发型鼠鼠","src":"assets/stickers/mouse-hair-27.webp"},{"cat":"发型鼠鼠","src":"assets/stickers/mouse-hair-28.webp"},{"cat":"职业鼠鼠","src":"assets/stickers/mouse-career-01.webp"},{"cat":"职业鼠鼠","src":"assets/stickers/mouse-career-02.webp"},{"cat":"职业鼠鼠","src":"assets/stickers/mouse-career-03.webp"},{"cat":"职业鼠鼠","src":"assets/stickers/mouse-career-04.webp"},{"cat":"职业鼠鼠","src":"assets/stickers/mouse-career-05.webp"},{"cat":"职业鼠鼠","src":"assets/stickers/mouse-career-06.webp"},{"cat":"职业鼠鼠","src":"assets/stickers/mouse-career-07.webp"},{"cat":"职业鼠鼠","src":"assets/stickers/mouse-career-08.webp"},{"cat":"职业鼠鼠","src":"assets/stickers/mouse-career-09.webp"},{"cat":"职业鼠鼠","src":"assets/stickers/mouse-career-10.webp"},{"cat":"职业鼠鼠","src":"assets/stickers/mouse-career-11.webp"},{"cat":"职业鼠鼠","src":"assets/stickers/mouse-career-12.webp"},{"cat":"电子","src":"assets/stickers/electron-01.webp"},{"cat":"电子","src":"assets/stickers/electron-02.webp"},{"cat":"电子","src":"assets/stickers/electron-03.webp"},{"cat":"电子","src":"assets/stickers/electron-04.webp"},{"cat":"电子","src":"assets/stickers/electron-05.webp"},{"cat":"电子","src":"assets/stickers/electron-06.webp"},{"cat":"电子","src":"assets/stickers/electron-07.webp"},{"cat":"电子","src":"assets/stickers/electron-08.webp"},{"cat":"电子","src":"assets/stickers/electron-09.webp"},{"cat":"电子","src":"assets/stickers/electron-10.webp"},{"cat":"电子","src":"assets/stickers/electron-11.webp"},{"cat":"电子","src":"assets/stickers/electron-12.webp"},{"cat":"电子","src":"assets/stickers/electron-13.webp"},{"cat":"电子","src":"assets/stickers/electron-14.webp"},{"cat":"电子","src":"assets/stickers/electron-15.webp"},{"cat":"电子","src":"assets/stickers/electron-16.webp"},{"cat":"电子","src":"assets/stickers/electron-17.webp"},{"cat":"电子","src":"assets/stickers/electron-18.webp"},{"cat":"电子","src":"assets/stickers/electron-19.webp"},{"cat":"电子","src":"assets/stickers/electron-20.webp"},{"cat":"电子","src":"assets/stickers/electron-21.webp"},{"cat":"电子","src":"assets/stickers/electron-22.webp"},{"cat":"电子","src":"assets/stickers/electron-23.webp"},{"cat":"电子","src":"assets/stickers/electron-24.webp"},{"cat":"电子","src":"assets/stickers/electron-25.webp"},{"cat":"电子","src":"assets/stickers/electron-26.webp"},{"cat":"电子","src":"assets/stickers/electron-27.webp"},{"cat":"电子","src":"assets/stickers/electron-28.webp"},{"cat":"电子","src":"assets/stickers/electron-29.webp"},{"cat":"电子","src":"assets/stickers/electron-30.webp"},{"cat":"电子","src":"assets/stickers/electron-31.webp"},{"cat":"电子","src":"assets/stickers/electron-32.webp"},{"cat":"电子","src":"assets/stickers/electron-33.webp"},{"cat":"电子","src":"assets/stickers/electron-34.webp"},{"cat":"电子","src":"assets/stickers/electron-35.webp"},{"cat":"电子","src":"assets/stickers/electron-36.webp"},{"cat":"电子","src":"assets/stickers/electron-37.webp"},{"cat":"电子","src":"assets/stickers/electron-38.webp"},{"cat":"电子","src":"assets/stickers/electron-39.webp"},{"cat":"电子","src":"assets/stickers/electron-40.webp"},{"cat":"电子","src":"assets/stickers/electron-41.webp"},{"cat":"电子","src":"assets/stickers/electron-42.webp"},{"cat":"电子","src":"assets/stickers/electron-43.webp"},{"cat":"电子","src":"assets/stickers/electron-44.webp"},{"cat":"电子","src":"assets/stickers/electron-45.webp"},{"cat":"电子","src":"assets/stickers/electron-46.webp"},{"cat":"电子","src":"assets/stickers/electron-47.webp"},{"cat":"电子","src":"assets/stickers/electron-48.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-01.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-02.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-03.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-04.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-05.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-06.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-07.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-08.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-09.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-10.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-11.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-12.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-13.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-14.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-15.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-16.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-17.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-18.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-19.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-20.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-21.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-22.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-23.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-24.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-25.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-26.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-27.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-28.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-29.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-30.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-31.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-32.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-33.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-34.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-35.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-36.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-37.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-38.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-39.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-40.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-41.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-42.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-43.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-44.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-45.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-46.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-47.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-48.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-49.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-50.webp"},{"cat":"千禧","src":"assets/stickers/qianxi-51.webp"},{"cat":"食物","src":"assets/stickers/food-01.webp"},{"cat":"食物","src":"assets/stickers/food-02.webp"},{"cat":"食物","src":"assets/stickers/food-03.webp"},{"cat":"食物","src":"assets/stickers/food-04.webp"},{"cat":"食物","src":"assets/stickers/food-05.webp"},{"cat":"食物","src":"assets/stickers/food-06.webp"},{"cat":"食物","src":"assets/stickers/food-07.webp"},{"cat":"食物","src":"assets/stickers/food-08.webp"},{"cat":"食物","src":"assets/stickers/food-09.webp"},{"cat":"食物","src":"assets/stickers/food-10.webp"},{"cat":"食物","src":"assets/stickers/food-11.webp"},{"cat":"食物","src":"assets/stickers/food-12.webp"},{"cat":"食物","src":"assets/stickers/food-13.webp"},{"cat":"食物","src":"assets/stickers/food-14.webp"},{"cat":"食物","src":"assets/stickers/food-15.webp"},{"cat":"食物","src":"assets/stickers/food-16.webp"},{"cat":"食物","src":"assets/stickers/food-17.webp"},{"cat":"食物","src":"assets/stickers/food-18.webp"},{"cat":"食物","src":"assets/stickers/food-19.webp"},{"cat":"食物","src":"assets/stickers/food-20.webp"},{"cat":"食物","src":"assets/stickers/food-21.webp"},{"cat":"食物","src":"assets/stickers/food-22.webp"},{"cat":"食物","src":"assets/stickers/food-23.webp"},{"cat":"食物","src":"assets/stickers/food-24.webp"},{"cat":"食物","src":"assets/stickers/food-25.webp"},{"cat":"食物","src":"assets/stickers/food-26.webp"},{"cat":"食物","src":"assets/stickers/food-27.webp"},{"cat":"食物","src":"assets/stickers/food-28.webp"},{"cat":"食物","src":"assets/stickers/food-29.webp"},{"cat":"食物","src":"assets/stickers/food-30.webp"},{"cat":"食物","src":"assets/stickers/food-31.webp"},{"cat":"食物","src":"assets/stickers/food-32.webp"},{"cat":"食物","src":"assets/stickers/food-33.webp"},{"cat":"食物","src":"assets/stickers/food-34.webp"},{"cat":"食物","src":"assets/stickers/food-35.webp"},{"cat":"食物","src":"assets/stickers/food-36.webp"},{"cat":"食物","src":"assets/stickers/food-37.webp"},{"cat":"食物","src":"assets/stickers/food-38.webp"},{"cat":"食物","src":"assets/stickers/food-39.webp"},{"cat":"食物","src":"assets/stickers/food-40.webp"},{"cat":"食物","src":"assets/stickers/food-41.webp"},{"cat":"食物","src":"assets/stickers/food-42.webp"},{"cat":"食物","src":"assets/stickers/food-43.webp"},{"cat":"食物","src":"assets/stickers/food-44.webp"},{"cat":"食物","src":"assets/stickers/food-45.webp"},{"cat":"食物","src":"assets/stickers/food-46.webp"},{"cat":"食物","src":"assets/stickers/food-47.webp"},{"cat":"食物","src":"assets/stickers/food-48.webp"},{"cat":"食物","src":"assets/stickers/food-49.webp"},{"cat":"食物","src":"assets/stickers/food-50.webp"},{"cat":"食物","src":"assets/stickers/food-51.webp"},{"cat":"食物","src":"assets/stickers/food-52.webp"},{"cat":"食物","src":"assets/stickers/food-53.webp"},{"cat":"食物","src":"assets/stickers/food-54.webp"},{"cat":"食物","src":"assets/stickers/food-55.webp"},{"cat":"食物","src":"assets/stickers/food-56.webp"},{"cat":"食物","src":"assets/stickers/food-57.webp"},{"cat":"食物","src":"assets/stickers/food-58.webp"},{"cat":"食物","src":"assets/stickers/food-59.webp"},{"cat":"食物","src":"assets/stickers/food-60.webp"},{"cat":"食物","src":"assets/stickers/food-61.webp"},{"cat":"食物","src":"assets/stickers/food-62.webp"},{"cat":"食物","src":"assets/stickers/food-63.webp"},{"cat":"食物","src":"assets/stickers/food-64.webp"},{"cat":"食物","src":"assets/stickers/food-65.webp"},{"cat":"食物","src":"assets/stickers/food-66.webp"},{"cat":"食物","src":"assets/stickers/food-67.webp"},{"cat":"食物","src":"assets/stickers/food-68.webp"},{"cat":"食物","src":"assets/stickers/food-69.webp"},{"cat":"食物","src":"assets/stickers/food-70.webp"},{"cat":"食物","src":"assets/stickers/food-71.webp"},{"cat":"食物","src":"assets/stickers/food-72.webp"},{"cat":"食物","src":"assets/stickers/food-73.webp"},{"cat":"食物","src":"assets/stickers/food-74.webp"},{"cat":"食物","src":"assets/stickers/food-75.webp"},{"cat":"食物","src":"assets/stickers/food-76.webp"},{"cat":"食物","src":"assets/stickers/food-77.webp"},{"cat":"食物","src":"assets/stickers/food-78.webp"},{"cat":"食物","src":"assets/stickers/food-79.webp"},{"cat":"食物","src":"assets/stickers/food-80.webp"},{"cat":"食物","src":"assets/stickers/food-81.webp"},{"cat":"食物","src":"assets/stickers/food-82.webp"},{"cat":"食物","src":"assets/stickers/food-83.webp"},{"cat":"食物","src":"assets/stickers/food-84.webp"},{"cat":"食物","src":"assets/stickers/food-85.webp"},{"cat":"食物","src":"assets/stickers/food-86.webp"},{"cat":"食物","src":"assets/stickers/food-87.webp"},{"cat":"食物","src":"assets/stickers/food-88.webp"},{"cat":"食物","src":"assets/stickers/food-89.webp"},{"cat":"食物","src":"assets/stickers/food-90.webp"},{"cat":"食物","src":"assets/stickers/food-91.webp"},{"cat":"食物","src":"assets/stickers/food-92.webp"},{"cat":"食物","src":"assets/stickers/food-93.webp"},{"cat":"食物","src":"assets/stickers/food-94.webp"},{"cat":"食物","src":"assets/stickers/food-95.webp"},{"cat":"食物","src":"assets/stickers/food-96.webp"},{"cat":"食物","src":"assets/stickers/food-97.webp"},{"cat":"食物","src":"assets/stickers/food-98.webp"},{"cat":"食物","src":"assets/stickers/food-99.webp"},{"cat":"食物","src":"assets/stickers/food-100.webp"},{"cat":"食物","src":"assets/stickers/food-101.webp"},{"cat":"食物","src":"assets/stickers/food-102.webp"},{"cat":"食物","src":"assets/stickers/food-103.webp"},{"cat":"食物","src":"assets/stickers/food-104.webp"},{"cat":"食物","src":"assets/stickers/food-105.webp"},{"cat":"食物","src":"assets/stickers/food-106.webp"},{"cat":"食物","src":"assets/stickers/food-107.webp"},{"cat":"物品","src":"assets/stickers/item-01.webp"},{"cat":"物品","src":"assets/stickers/item-02.webp"},{"cat":"物品","src":"assets/stickers/item-03.webp"},{"cat":"物品","src":"assets/stickers/item-04.webp"},{"cat":"物品","src":"assets/stickers/item-05.webp"},{"cat":"物品","src":"assets/stickers/item-06.webp"},{"cat":"物品","src":"assets/stickers/item-07.webp"},{"cat":"物品","src":"assets/stickers/item-08.webp"},{"cat":"物品","src":"assets/stickers/item-09.webp"},{"cat":"物品","src":"assets/stickers/item-10.webp"},{"cat":"物品","src":"assets/stickers/item-11.webp"},{"cat":"物品","src":"assets/stickers/item-12.webp"},{"cat":"物品","src":"assets/stickers/item-13.webp"},{"cat":"物品","src":"assets/stickers/item-14.webp"},{"cat":"物品","src":"assets/stickers/item-15.webp"},{"cat":"物品","src":"assets/stickers/item-16.webp"},{"cat":"物品","src":"assets/stickers/item-17.webp"},{"cat":"物品","src":"assets/stickers/item-18.webp"},{"cat":"物品","src":"assets/stickers/item-19.webp"},{"cat":"物品","src":"assets/stickers/item-20.webp"},{"cat":"物品","src":"assets/stickers/item-21.webp"},{"cat":"物品","src":"assets/stickers/item-22.webp"},{"cat":"物品","src":"assets/stickers/item-23.webp"},{"cat":"物品","src":"assets/stickers/item-24.webp"},{"cat":"物品","src":"assets/stickers/item-25.webp"},{"cat":"物品","src":"assets/stickers/item-26.webp"},{"cat":"物品","src":"assets/stickers/item-27.webp"},{"cat":"物品","src":"assets/stickers/item-28.webp"},{"cat":"物品","src":"assets/stickers/item-29.webp"},{"cat":"物品","src":"assets/stickers/item-30.webp"},{"cat":"物品","src":"assets/stickers/item-31.webp"},{"cat":"物品","src":"assets/stickers/item-32.webp"},{"cat":"物品","src":"assets/stickers/item-33.webp"},{"cat":"物品","src":"assets/stickers/item-34.webp"},{"cat":"物品","src":"assets/stickers/item-35.webp"},{"cat":"物品","src":"assets/stickers/item-36.webp"},{"cat":"物品","src":"assets/stickers/item-37.webp"},{"cat":"物品","src":"assets/stickers/item-38.webp"},{"cat":"物品","src":"assets/stickers/item-39.webp"},{"cat":"物品","src":"assets/stickers/item-40.webp"},{"cat":"物品","src":"assets/stickers/item-41.webp"},{"cat":"物品","src":"assets/stickers/item-42.webp"},{"cat":"物品","src":"assets/stickers/item-43.webp"},{"cat":"物品","src":"assets/stickers/item-44.webp"},{"cat":"物品","src":"assets/stickers/item-45.webp"},{"cat":"物品","src":"assets/stickers/item-46.webp"},{"cat":"物品","src":"assets/stickers/item-47.webp"},{"cat":"物品","src":"assets/stickers/item-48.webp"},{"cat":"物品","src":"assets/stickers/item-49.webp"}];
  SCENES.forEach(function (s) { if (s.src) s.src = asset(s.src); });
  function fnv1a(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    return ("00000000" + h.toString(16)).slice(-8);
  }
  function sheetOf(src) { return window.STICKER_SHEETS && window.STICKER_SHEETS[src]; }

  // 滤镜参数化：强度 0-100 映射
  var FILTERS = [
    { id: "none", css: "" },
    { id: "bw", css: "grayscale(1)", f: function (t) { return "grayscale(" + t + ")"; } },
    { id: "neg", css: "invert(1)", f: function (t) { return "invert(" + t + ")"; } },
    { id: "acid", css: "hue-rotate(70deg) saturate(1.6)", f: function (t) { return "hue-rotate(" + 70 * t + "deg) saturate(" + (1 + .6 * t) + ")"; } },
    { id: "violet", css: "hue-rotate(250deg) saturate(1.3)", f: function (t) { return "hue-rotate(" + 250 * t + "deg) saturate(" + (1 + .3 * t) + ")"; } },
    { id: "blue", css: "hue-rotate(200deg) saturate(1.8) brightness(1.05)", f: function (t) { return "hue-rotate(" + 200 * t + "deg) saturate(" + (1 + .8 * t) + ") brightness(" + (1 + .05 * t) + ")"; } }
  ];


  function filterCss(fx) {
    if (!fx) return "";
    var fd = FILTERS.filter(function (x) { return x.id === (fx.filter || "none"); })[0];
    var t = (fx.fStrength == null ? 100 : fx.fStrength) / 100;
    return (fd && fd.f && t > 0) ? fd.f(t) : "";
  }

  /* 像素级特殊滤镜：不依赖 CanvasRenderingContext2D.filter，导出 PNG/GIF 稳定生效 */
  function _mul3(A, B) {
    var C = [];
    for (var r = 0; r < 3; r++) for (var k = 0; k < 3; k++) {
      C[r * 3 + k] = A[r * 3] * B[k] + A[r * 3 + 1] * B[3 + k] + A[r * 3 + 2] * B[6 + k];
    }
    return C;
  }
  function _hueMat(deg) {
    var a = deg * Math.PI / 180, cs = Math.cos(a), sn = Math.sin(a);
    return [
      .213 + cs * .787 - sn * .213, .715 - cs * .715 - sn * .715, .072 - cs * .072 + sn * .928,
      .213 - cs * .213 + sn * .143, .715 + cs * .285 + sn * .140, .072 - cs * .072 - sn * .283,
      .213 - cs * .213 - sn * .787, .715 - cs * .715 + sn * .715, .072 + cs * .928 + sn * .072
    ];
  }
  function _satMat(s) {
    return [
      .213 + .787 * s, .715 - .715 * s, .072 - .072 * s,
      .213 - .213 * s, .715 + .285 * s, .072 - .072 * s,
      .213 - .213 * s, .715 - .715 * s, .072 + .928 * s
    ];
  }
  function _brightMat(b) { return [b, 0, 0, 0, b, 0, 0, 0, b]; }
  function _specialMatrix(id, t) {
    if (id === "bw") {
      var k = t, lr = .2126, lg = .7152, lb = .0722;
      return [1 - k + k * lr, k * lg, k * lb, k * lr, 1 - k + k * lg, k * lb, k * lr, k * lg, 1 - k + k * lb];
    }
    if (id === "neg") return [(1 - 2 * t), 0, 0, 0, (1 - 2 * t), 0, 0, 0, (1 - 2 * t)];
    if (id === "acid") return _mul3(_satMat(1 + .6 * t), _hueMat(70 * t));
    if (id === "violet") return _mul3(_satMat(1 + .3 * t), _hueMat(250 * t));
    if (id === "blue") return _mul3(_brightMat(1 + .05 * t), _mul3(_satMat(1 + .8 * t), _hueMat(200 * t)));
    return null;
  }
  function _fxStrength(fx) {
    if (!fx || !fx.filter || fx.filter === "none") return 0;
    var t = (fx.fStrength == null ? 100 : fx.fStrength) / 100;
    return t > 0 ? Math.min(1, t) : 0;
  }
  function _needsPixelFilter(fx) { return _fxStrength(fx) > 0 && !!_specialMatrix(fx.filter, _fxStrength(fx)); }
  function applyPixelFilter(cv, fx) {
    var t = _fxStrength(fx); if (!t) return cv;
    var id = fx.filter, M = _specialMatrix(id, t); if (!M) return cv;
    var ctx = cv.getContext("2d"), w = cv.width, h = cv.height, img;
    try { img = ctx.getImageData(0, 0, w, h); } catch (e) { return cv; }
    var d = img.data, negOff = id === "neg" ? 255 * t : 0;
    for (var i = 0; i < d.length; i += 4) {
      if (d[i + 3] === 0) continue;
      var r = d[i], g = d[i + 1], b = d[i + 2];
      var nr = M[0] * r + M[1] * g + M[2] * b + negOff;
      var ng = M[3] * r + M[4] * g + M[5] * b + negOff;
      var nb = M[6] * r + M[7] * g + M[8] * b + negOff;
      d[i] = nr < 0 ? 0 : nr > 255 ? 255 : nr;
      d[i + 1] = ng < 0 ? 0 : ng > 255 ? 255 : ng;
      d[i + 2] = nb < 0 ? 0 : nb > 255 ? 255 : nb;
    }
    ctx.putImageData(img, 0, 0);
    return cv;
  }
  function drawFilteredLayer(g, size, fx, alpha, drawFn) {
    if (!_needsPixelFilter(fx)) {
      g.save(); g.globalAlpha = alpha; drawFn(g); g.restore(); return;
    }
    var tc = document.createElement("canvas"); tc.width = tc.height = size;
    var tg = tc.getContext("2d");
    drawFn(tg);
    applyPixelFilter(tc, fx);
    g.save(); g.globalAlpha = alpha; g.drawImage(tc, 0, 0); g.restore();
  }

  function colorToRgb(c) {
    c = String(c || "#000000").trim();
    if (c.charAt(0) === "#") {
      var h = c.slice(1);
      if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
      return { r: parseInt(h.slice(0, 2), 16) || 0, g: parseInt(h.slice(2, 4), 16) || 0, b: parseInt(h.slice(4, 6), 16) || 0 };
    }
    var m = c.match(/^rgba?\(([^)]+)\)$/i);
    if (m) { var p = m[1].split(","); return { r: parseFloat(p[0]) || 0, g: parseFloat(p[1]) || 0, b: parseFloat(p[2]) || 0 }; }
    return { r: 0, g: 0, b: 0 };
  }
  function withAlpha(c, a) {
    if (a == null) a = 1; if (a < 0) a = 0; if (a > 1) a = 1;
    var o = colorToRgb(c);
    return "rgba(" + o.r + "," + o.g + "," + o.b + "," + a + ")";
  }
  function normText(l) {
    if (!l || l.type !== "text") return l;
    l.opacity = 100;
    if (l.bold == null) l.bold = true;
    if (l.italic == null) l.italic = false;
    if (l.underline == null) l.underline = false;
    if (l.strike == null) l.strike = false;
    if (!l.stroke) l.stroke = { color: "#FFFFFF", opacity: (l.preset === "plain" || l.preset === "block") ? 0 : 100 };
    if (l.stroke.opacity == null) l.stroke.opacity = (l.preset === "plain" || l.preset === "block") ? 0 : 100;
    l.stroke.opacity = l.stroke.opacity > 0 ? 100 : 0;
    if (l.shadow) delete l.shadow;
    if (!l.block) l.block = { color: "#FFFFFF", opacity: l.preset === "block" ? 100 : 0 };
    return l;
  }
  function textShadowCSS(l) {
    normText(l);
    var list = [], st = l.stroke || {};
    var sa = (st.opacity == null ? 0 : st.opacity) / 100;
    if (sa > 0) {
      var sc = withAlpha(st.color || "#FFFFFF", sa);
      var dirs = ["-0.075em 0", "0.075em 0", "0 -0.075em", "0 0.075em", "-0.055em -0.055em", "0.055em -0.055em", "-0.055em 0.055em", "0.055em 0.055em"];
      dirs.forEach(function (d) { list.push(d + " 0 " + sc); });
    }
    return list.length ? list.join(",") : "none";
  }
  function drawTextCanvas(g, l, fs) {
    normText(l);
    var bold = l.bold !== false;
    g.font = (l.italic ? "italic " : "") + (bold ? "800 " : "400 ") + fs + "px " + FONTS.system;
    g.textAlign = "center"; g.textBaseline = "middle";
    var tw = g.measureText(l.text || " ").width;
    var bk = l.block || {}, ba = (bk.opacity == null ? 0 : bk.opacity) / 100;
    if (ba > 0) {
      var padX = fs * .26, padY = fs * .10;
      g.fillStyle = withAlpha(bk.color || "#FFFFFF", ba);
      g.fillRect(-tw / 2 - padX, -fs * .58 - padY, tw + padX * 2, fs * 1.16 + padY * 2);
    }
    var st = l.stroke || {}, sa = (st.opacity == null ? 0 : st.opacity) / 100;
    if (sa > 0) {
      g.lineWidth = fs * .16; g.lineJoin = "round";
      g.strokeStyle = withAlpha(st.color || "#FFFFFF", sa);
      g.strokeText(l.text || " ", 0, 0);
    }
    var ta = (l.opacity == null ? 100 : l.opacity) / 100;
    g.fillStyle = withAlpha(l.color || "#000000", ta);
    g.fillText(l.text || " ", 0, 0);
    if (l.underline || l.strike) {
      g.strokeStyle = g.fillStyle; g.lineWidth = Math.max(1, fs * .06);
      if (l.underline) { g.beginPath(); g.moveTo(-tw / 2, fs * .44); g.lineTo(tw / 2, fs * .44); g.stroke(); }
      if (l.strike) { g.beginPath(); g.moveTo(-tw / 2, fs * .02); g.lineTo(tw / 2, fs * .02); g.stroke(); }
    }
  }

  function ZERO_LAYER() { return { opacity: 100, blur: 0, grain: 0, exp: 0, erase: [], erSize: 18, erHard: 80, filter: "none", fStrength: 100 }; }
  function ZERO_ALL() { return { opacity: 100, blur: 0, grain: 0, vig: 0, leak: 0, scan: 0, exp: 0, filter: "none", fStrength: 100 }; }
  var DEF = {
    bg: { kind: "scene", scene: "cloud-08", color: { r: 255, g: 255, b: 255 }, pat: "none", patBg: { r: 198, g: 183, b: 255 }, patFg: { r: 255, g: 255, b: 255 }, patSize: 14, patGap: 6, patAng: 90, x: 0, y: 0, scale: 1, rot: 0, locked: false },
    layers: [
      { id: "s1", type: "sticker", src: "assets/stickers/mouse-regular-25.webp", x: 66, y: 50, w: 52, r: 0, hidden: false, locked: false, fx: ZERO_LAYER() }
    ],
    fx: { mode: "all", all: ZERO_ALL(), mos: { size: 10, brush: 14, hard: 80, strokes: [] } },
    lockRatio: true
  };
  var S = load(), sel = null, drag = null, uiKind = "scene", hist = [], hi = -1, bgEdit = false, tool = null, animChosen = false, frameHidden = false, textStyleTab = "text", eraseSid = 0, curEraseSid = 0;
  function load() {
    try {
      var r = localStorage.getItem(KEY);
      if (r) {
        var o = JSON.parse(r);
        if (o && o.bg && o.bg.scene === "street") o.bg.scene = "d6";
        var merged = Object.assign(clone(DEF), o);
        if (merged.layers) merged.layers.forEach(function (l) {
          if (!l || l.type !== "sticker") return;
          if (typeof l.src === "string") {
            if (l.src.indexOf("data:") === 0) {
              var k = (window.STICKER_HASH || {})[fnv1a(l.src)];
              if (k) l.src = k;
            } else if (window.STICKER_LEGACY && window.STICKER_LEGACY[l.src]) {
              l.src = window.STICKER_LEGACY[l.src];
            }
          }
          if (l.cut && typeof l.cut.orig === "string") {
            if (l.cut.orig.indexOf("data:") === 0) {
              var k2 = (window.STICKER_HASH || {})[fnv1a(l.cut.orig)];
              if (k2) l.cut.orig = k2;
            } else if (window.STICKER_LEGACY && window.STICKER_LEGACY[l.cut.orig]) {
              l.cut.orig = window.STICKER_LEGACY[l.cut.orig];
            }
          }
        });
        return merged;
      }
    } catch (e) {}
    return clone(DEF);
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function snap() { hist = hist.slice(0, hi + 1); hist.push(JSON.stringify(S)); if (hist.length > 40) hist.shift(); hi = hist.length - 1; }
  function commit() { snap(); save(); }

  /* ---------- 背景 ---------- */
  function sceneOf() { var x = SCENES.filter(function (s) { return s.id === S.bg.scene; })[0]; if (!x) { x = SCENES.filter(function (s) { return s.id === "cloud-08"; })[0] || SCENES[0]; if (x) S.bg.scene = x.id; } return x; }
  function patLayer() {
    var b = S.bg; if (b.kind !== "pattern" || b.pat === "none") return "";
    var step = b.patSize + b.patGap;
    if (b.pat === "dots") return "radial-gradient(" + rgb(b.patFg) + " " + (b.patSize / 2) + "px, rgba(0,0,0,0) " + (b.patSize / 2 + .6) + "px) 0 0/" + step + "px " + step + "px, ";
    return "repeating-linear-gradient(" + b.patAng + "deg," + rgb(b.patFg) + " 0 " + b.patSize + "px, rgba(0,0,0,0) " + b.patSize + "px " + step + "px), ";
  }
  function paintBg() {
    var b = S.bg, sc = sceneOf();
    var base = b.kind === "none" ? "repeating-conic-gradient(#e2e5ec 0 25%, #fbfcff 0 50%) 0 0/18px 18px" : b.kind === "color" ? rgb(b.color) : b.kind === "pattern" ? rgb(b.patBg) : (sc.src ? "url(" + sc.src + ") center/cover no-repeat" : sc.css);
    SC.style.background = patLayer() + base;
    SC.style.transform = "translate(" + b.x + "px," + b.y + "px) scale(" + b.scale + ") rotate(" + b.rot + "deg)";
    if ($("cwBg")) $("cwBg").style.background = rgb(b.patBg);
    if ($("cwFg")) $("cwFg").style.background = rgb(b.patFg);
    if (S.fx.mode === "mos") setTimeout(mosaicPaint, 0);
  }

  /* ---------- 渲染 ---------- */
  function render() {
    paintBg();
    [].slice.call(ART.querySelectorAll(".layer")).forEach(function (n) { n.remove(); });
    S.layers.forEach(function (l, i) {
      if (l.hidden) return;
      var n = document.createElement("div");
      n.className = "layer"; n.dataset.id = l.id;
      n.style.cssText = "left:" + l.x + "%;top:" + l.y + "%;width:" + l.w + "%;z-index:" + (10 + i) + ";transform:" + layerTransform(l);
      if (l.type === "text") {
        normText(l);
        var t = document.createElement("span");
        t.className = "txt"; t.textContent = l.text;
        t.style.fontSize = Math.max(11, B.getBoundingClientRect().width * l.size / 100) + "px";
        t.style.fontFamily = FONTS.system;
        t.style.color = withAlpha(l.color || "#000000", (l.opacity == null ? 100 : l.opacity) / 100);
        t.style.fontWeight = l.bold === false ? "400" : "800";
        t.style.fontStyle = l.italic ? "italic" : "normal";
        var deco = []; if (l.underline) deco.push("underline"); if (l.strike) deco.push("line-through");
        t.style.textDecoration = deco.length ? deco.join(" ") : "none";
        t.style.textShadow = textShadowCSS(l);
        var bk = l.block || {}, ba = (bk.opacity == null ? 0 : bk.opacity) / 100;
        if (ba > 0) {
          t.style.background = withAlpha(bk.color || "#FFFFFF", ba);
          t.style.padding = "0.1em 0.26em";
          t.style.borderRadius = "0.18em";
          t.style.width = "fit-content";
          t.style.margin = "0 auto";
        }
        n.appendChild(t);
      } else {
        var cv = document.createElement("canvas"); cv.className = "cvs";
        cv.style.cssText = "display:block;width:100%;height:auto";
        if (l.h != null) { n.style.height = l.h + "%"; cv.style.height = "100%"; }
        n.appendChild(cv);
        drawSticker(l, cv);
        applyAnim(l, cv);
      }
      ART.appendChild(n);
    });
    applyFx(); buildLayers(); drawFrame(); if (S.fx.mode === "anim") syncAnimUI(); syncTextPh();
  }
  function syncTextPh() {
    var ph = $("textPh"); if (!ph) return;
    var tb = document.querySelector("#tabs button.on[data-p]");
    var onText = tb && tb.dataset.p === "text";
    var hasText = S.layers.some(function (l) { return l.type === "text"; });
    ph.hidden = !onText || hasText;
  }
  function animOf(l) { if (!l.anim) l.anim = { type: "none", amp: 1, speed: 1, loop: true }; return l.anim; }
  var AN_BASE = { bounce: .9, jump: 1.1, shake: .35, vibe: .16, no: .9, sway: 1.1, breathe: 1.6, pulse: .9, spin: 1.6, float: 2.2, pop: .8 };
  function applyAnim(l, cv) {
    if (!cv) return;
    var a = l.anim || { type: "none", amp: 1, speed: 1, loop: true };
    var types = ["bounce", "jump", "shake", "vibe", "no", "sway", "breathe", "pulse", "spin", "float", "pop"];
    types.forEach(function (t) { cv.classList.remove("an-" + t); });
    cv.style.animation = ""; cv.style.removeProperty("--a");
    if (!a.type || a.type === "none" || !AN_BASE[a.type]) return;
    cv.style.setProperty("--a", a.amp || 1);
    cv.classList.add("an-" + a.type);
    var _it = (a.type === "pop" || a.loop === false) ? "1" : "infinite";
    cv.style.animation = "an-" + a.type + " " + (AN_BASE[a.type] / (a.speed || 1)).toFixed(2) + "s ease-in-out " + _it + (a.type === "pop" ? " both" : "");
  }
  function syncAnimUI() {
    var l = sel && sel !== "__bg" ? layerOf(sel) : null;
    var a = l && l.type === "sticker" ? animOf(l) : { type: "none", amp: 1, speed: 1, loop: true };
    [].slice.call($("animType").children).forEach(function (b) { b.classList.toggle("on", b.dataset.a === (a.type || "none")); });
    [].slice.call($("animAmp").children).forEach(function (b) { b.classList.toggle("on", parseFloat(b.dataset.m) === (a.amp || 1)); });
    [].slice.call($("animSpd").children).forEach(function (b) { b.classList.toggle("on", parseFloat(b.dataset.s) === (a.speed || 1)); });
    $("animLoop").classList.toggle("on", a.loop !== false);
  }
  function setAnim(fn) {
    var l = sel && sel !== "__bg" ? layerOf(sel) : null;
    if (!l) { showToast("请先选中贴纸"); return; }
    if (l.type !== "sticker") { showToast("动画只对贴纸生效"); return; }
    fn(animOf(l)); animChosen = true; render(); commit();
  }
  function fxOf(l) { if (!l.fx) l.fx = ZERO_LAYER(); if (l.fx.filter == null) l.fx.filter = "none"; if (l.fx.fStrength == null) l.fx.fStrength = 100; return l.fx; }
  function nodeOf(id) { return ART.querySelector('.layer[data-id="' + id + '"]'); }
  function layerOf(id) { for (var i = 0; i < S.layers.length; i++) if (S.layers[i].id === id) return S.layers[i]; return null; }

  function strokeXY(l, s, CW, CH) {
    var ar = ART.getBoundingClientRect(), aw = ar.width, ah = ar.height;
    var rad = (l.r || 0) * Math.PI / 180;
    var dx = (s.x - l.x) / 100 * aw, dy = (s.y - l.y) / 100 * ah;
    var rx = dx * Math.cos(-rad) - dy * Math.sin(-rad);
    var ry = dx * Math.sin(-rad) + dy * Math.cos(-rad);
    if (l.flipX) rx = -rx;
    if (l.flipY) ry = -ry;
    var unitX = l.w / 100 * aw;
    var unitY = (l.h != null ? l.h / 100 * ah : unitX * CH / CW);
    return { x: CW / 2 + rx / unitX * CW, y: CH / 2 + ry / unitY * CH, r: s.r / 100 * aw / unitX * CW };
  }
  function eraseDab(g, x, y, r, hard) {
    var h = Math.max(0, Math.min(100, hard == null ? 80 : hard)) / 100;
    if (h >= .98) { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); return; }
    var outer = r, inner = r * h;
    if (outer <= inner + .01) { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); return; }
    var gr = g.createRadialGradient(x, y, inner, x, y, outer);
    gr.addColorStop(0, "rgba(0,0,0,1)");
    gr.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = gr;
    g.beginPath(); g.arc(x, y, outer, 0, Math.PI * 2); g.fill();
  }
  function redrawStickerOf(l) {
    if (!l || l.type !== "sticker") return;
    var n = nodeOf(l.id), cv = n && n.querySelector("canvas");
    if (cv) { var f = fxOf(l); drawSticker(l, cv); }
  }
  function drawSticker(l, cv) {
    var f = fxOf(l), sp = sheetOf(l.src), im = new Image();
    im.onload = function () {
      var ar = sp ? (sp[10] / sp[9]) : (im.naturalHeight / im.naturalWidth);
      var CW = 620, CH = Math.max(1, Math.round(CW * ar));
      cv.width = CW; cv.height = CH;
      var g = cv.getContext("2d");
      g.clearRect(0, 0, CW, CH);
      if (sp) g.drawImage(im, sp[7], sp[8], sp[9], sp[10], 0, 0, CW, CH);
      else g.drawImage(im, 0, 0, CW, CH);
      g.globalCompositeOperation = "destination-out";
      (f.erase || []).forEach(function (s) {
        var p = strokeXY(l, s, CW, CH);
        eraseDab(g, p.x, p.y, p.r, f.erHard);
      });
      g.globalCompositeOperation = "source-over";
    };
    im.src = sp ? sp[0] : asset(l.src);
  }
  function maskShow(strokes, hard) {
    if (!strokes || !strokes.length) return "";
    var blur = (100 - hard) / 100 * 6;
    var svg = "<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'>" +
      "<defs><filter id='b' x='-30%' y='-30%' width='160%' height='160%'><feGaussianBlur stdDeviation='" + blur + "'/></filter></defs>" +
      "<g filter='url(#b)'>" + strokes.map(function (s) { return '<circle cx="' + s.x + '" cy="' + s.y + '" r="' + s.r + '" fill="#fff"/>'; }).join("") + "</g></svg>";
    return "url(\"data:image/svg+xml;utf8," + encodeURIComponent(svg) + "\")";
  }

  function applyFx() {
    var a = S.fx.all;
    ART.style.opacity = String(a.opacity == null ? 1 : a.opacity / 100);
    var g = [];
    if (a.blur) g.push("blur(" + a.blur + "px)");
    if (a.exp) g.push("brightness(" + (1 + a.exp / 100) + ")");
    var af = filterCss(a);
    if (af) g.push(af);
    ART.style.filter = g.join(" ");
    SC.style.filter = "";
    $("grain").style.opacity = String(a.grain / 100 * .9);
    $("vig").style.opacity = String(a.vig / 100);
    $("leak").style.opacity = String(a.leak / 100 * .85);
    $("scan").style.opacity = String(a.scan / 100 * .7);

    S.layers.forEach(function (l) {
      var n = nodeOf(l.id); if (!n) return;
      var f = fxOf(l), lf = [];
      n.style.opacity = String(f.opacity == null ? 1 : f.opacity / 100);
      if (f.blur) lf.push("blur(" + f.blur + "px)");
      if (f.exp) lf.push("brightness(" + (1 + f.exp / 100) + ")");
      var lfSpecial = filterCss(f);
      if (lfSpecial) lf.push(lfSpecial);
      n.style.filter = lf.join(" ");
      [].slice.call(n.querySelectorAll(".lox")).forEach(function (o) { o.remove(); });
      if (f.grain) {
        var d = document.createElement("div"); d.className = "lox";
        d.style.cssText = "position:absolute;inset:0;pointer-events:none;opacity:" + (f.grain / 100 * .9) + ";mix-blend-mode:multiply;background-image:url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/><feColorMatrix type='saturate' values='0'/></filter><rect width='100' height='100' filter='url(%23n)' opacity='.6'/></svg>\")";
        n.appendChild(d);
      }
    });
    if (S.fx.mode === "mos") { mosaicPaint(); if (!S.fx.mos.strokes.length) $("mosaic").style.display = "none"; }
    else { $("mosaic").style.display = "none"; }
  }

  /* 光栅化 */
  function toCanvas(size, cb, transparent) {
    var cv = document.createElement("canvas"); cv.width = cv.height = size;
    var g = cv.getContext("2d"), k = size / B.getBoundingClientRect().width, b = S.bg;
    var baseF = filterCss(S.fx.all);
    var oa = (S.fx.all.opacity == null ? 100 : S.fx.all.opacity) / 100;
    var done = false;
    function finish() {
      if (done) return; done = true;
      applyPixelFilter(cv, S.fx.all);
      if (oa >= 1) { cb(cv); return; }
      var out = document.createElement("canvas"); out.width = out.height = size;
      var og = out.getContext("2d"); og.globalAlpha = oa; og.drawImage(cv, 0, 0);
      cb(out);
    }
    function drawLayers() {
      var items = S.layers.filter(function (l) { return !l.hidden; });
      items.forEach(function (l) {
        if (l.type === "text") {
          var cx = l.x / 100 * size, cy = l.y / 100 * size;
          var fs = Math.max(11, B.getBoundingClientRect().width * l.size / 100) * k;
          var lfx = l.fx || {};
          drawFilteredLayer(g, size, l.fx, lfx.opacity == null ? 1 : lfx.opacity / 100, function (c) {
            c.save(); c.translate(cx, cy); c.rotate((l.r || 0) * Math.PI / 180); drawTextCanvas(c, l, fs); c.restore();
          });
        }
      });
      var imgs = items.filter(function (l) { return l.type === "sticker"; }), left = imgs.length;
      if (!left) { finish(); return; }
      imgs.forEach(function (l) {
        var sp = sheetOf(l.src), im = new Image();
        im.onload = function () {
          var ar = sp ? (sp[10] / sp[9]) : (im.naturalHeight / im.naturalWidth);
          var w = l.w / 100 * size, h = (l.h != null ? l.h / 100 * size : w * ar), cx = l.x / 100 * size, cy = l.y / 100 * size;
          var lfx = l.fx || {};
          drawFilteredLayer(g, size, l.fx, lfx.opacity == null ? 1 : lfx.opacity / 100, function (c) {
            c.save(); c.translate(cx, cy); c.rotate((l.r || 0) * Math.PI / 180);
            c.scale(l.flipX ? -1 : 1, l.flipY ? -1 : 1);
            if (sp) c.drawImage(im, sp[7], sp[8], sp[9], sp[10], -w / 2, -h / 2, w, h);
            else c.drawImage(im, -w / 2, -h / 2, w, h);
            c.restore();
          });
          if (--left === 0) finish();
        };
        im.onerror = function () { if (--left === 0) finish(); };
        im.src = sp ? sp[0] : asset(l.src);
      });
      if (!imgs.length) finish();
    }
    if (!transparent && S.bg.kind !== "none") {
      if (b.kind === "color") { g.fillStyle = rgb(b.color); g.fillRect(0, 0, size, size); }
      else if (b.kind === "pattern") {
        g.fillStyle = rgb(b.patBg); g.fillRect(0, 0, size, size); g.fillStyle = rgb(b.patFg);
        var step = (b.patSize + b.patGap) * k;
        if (b.pat === "dots") { for (var y = step / 2; y < size; y += step) for (var x = step / 2; x < size; x += step) { g.beginPath(); g.arc(x, y, b.patSize / 2 * k, 0, 7); g.fill(); } }
        else { g.save(); g.translate(size / 2, size / 2); g.rotate((b.patAng - 90) * Math.PI / 180); g.translate(-size, -size); for (var xx = 0; xx < size * 3; xx += step) g.fillRect(xx, 0, b.patSize * k, size * 3); g.restore(); }
      } else {
        var sc = sceneOf();
        if (sc.src) {
          var bi = new Image();
          bi.onload = function () { g.drawImage(bi, 0, 0, size, size); drawLayers(); };
          bi.onerror = drawLayers;
          bi.src = sc.src; return;
        }
        g.fillStyle = "#EEF2FA"; g.fillRect(0, 0, size, size);
      }
    }
    drawLayers();
  }

  /* ---------- 动画逐帧采样（和 CSS keyframes 对应） ---------- */
  var _sceneImgCache = {};
  function loadImg(src) {
    return new Promise(function (resolve) {
      if (!src) return resolve(null);
      if (_sceneImgCache[src]) return resolve(_sceneImgCache[src]);
      var im = new Image();
      im.onload = function () { _sceneImgCache[src] = im; resolve(im); };
      im.onerror = function () { resolve(null); };
      im.src = src;
    });
  }
  function smooth(p) { return p * p * (3 - 2 * p); }
  function animEval(a, t) {
    var type = a && a.type, base = AN_BASE[type];
    var st = { sx: 1, sy: 1, tx: 0, ty: 0, rot: 0, op: 1, ob: false };
    if (!type || type === "none" || !base) return st;
    var amp = a.amp || 1, dur = base / (a.speed || 1);
    st.ob = (type === "bounce" || type === "jump" || type === "sway");
    var p = dur > 0 ? (t / dur) : 0;
    if (type === "pop" || a.loop === false) p = Math.min(1, p); else p = p - Math.floor(p);
    if (type === "spin") { st.rot = 360 * p; return st; }
    var seqs = {
      bounce: [[0, { sx: 1, sy: 1, ty: 0 }], [.20, { sx: 1 + .12 * amp, sy: 1 - .12 * amp, ty: 0 }], [.45, { sx: 1 - .08 * amp, sy: 1 + .10 * amp, ty: -.10 * amp }], [.65, { sx: 1 + .05 * amp, sy: 1 - .05 * amp, ty: 0 }], [1, { sx: 1, sy: 1, ty: 0 }]],
      jump: [[0, { sx: 1, sy: 1, ty: 0 }], [.15, { sx: 1 + .1 * amp, sy: 1 - .1 * amp, ty: 0 }], [.40, { sx: 1 - .05 * amp, sy: 1 + .08 * amp, ty: -.22 * amp }], [.65, { sx: 1 + .1 * amp, sy: 1 - .1 * amp, ty: 0 }], [.80, { sx: 1, sy: 1, ty: 0 }], [1, { sx: 1, sy: 1, ty: 0 }]],
      shake: [[0, { tx: 0, rot: 0 }], [.25, { tx: -.04 * amp, rot: -2 * amp }], [.75, { tx: .04 * amp, rot: 2 * amp }], [1, { tx: 0, rot: 0 }]],
      vibe: [[0, { tx: 0, ty: 0, rot: 0 }], [.10, { tx: -.016 * amp, ty: .008 * amp, rot: -1.2 * amp }], [.20, { tx: .016 * amp, ty: -.008 * amp, rot: 1.2 * amp }], [.30, { tx: -.013 * amp, ty: -.006 * amp, rot: .9 * amp }], [.40, { tx: .013 * amp, ty: .006 * amp, rot: -.9 * amp }], [.50, { tx: -.009 * amp, ty: .004 * amp, rot: -.6 * amp }], [.60, { tx: .009 * amp, ty: -.004 * amp, rot: .6 * amp }], [.70, { tx: -.005 * amp, ty: -.002 * amp, rot: .3 * amp }], [.80, { tx: .005 * amp, ty: .002 * amp, rot: -.3 * amp }], [.90, { tx: -.002 * amp, ty: 0, rot: 0 }], [1, { tx: 0, ty: 0, rot: 0 }]],
      no: [[0, { rot: 0 }], [.25, { rot: -7 * amp }], [.75, { rot: 7 * amp }], [1, { rot: 0 }]],
      sway: [[0, { rot: 0 }], [.25, { rot: 8 * amp }], [.75, { rot: -8 * amp }], [1, { rot: 0 }]],
      breathe: [[0, { sy: 1 }], [.5, { sy: 1 + .05 * amp }], [1, { sy: 1 }]],
      pulse: [[0, { sx: 1, sy: 1 }], [.5, { sx: 1 + .1 * amp, sy: 1 + .1 * amp }], [1, { sx: 1, sy: 1 }]],
      float: [[0, { ty: 0 }], [.5, { ty: -.08 * amp }], [1, { ty: 0 }]],
      pop: [[0, { sx: .4, sy: .4, op: 0 }], [.60, { sx: 1 + .1 * amp, sy: 1 + .1 * amp, op: 1 }], [.80, { sx: 1 - .04 * amp, sy: 1 - .04 * amp, op: 1 }], [1, { sx: 1, sy: 1, op: 1 }]]
    };
    var seq = seqs[type]; if (!seq) return st;
    var i = 0; while (i < seq.length - 2 && p > seq[i + 1][0]) i++;
    var k0 = seq[i], k1 = seq[i + 1];
    var u = (p - k0[0]) / (k1[0] - k0[0]); if (u < 0) u = 0; if (u > 1) u = 1; u = smooth(u);
    function mix(key, def) { var v0 = k0[1][key] === undefined ? def : k0[1][key]; var v1 = k1[1][key] === undefined ? def : k1[1][key]; return v0 + (v1 - v0) * u; }
    st.sx = mix("sx", 1); st.sy = mix("sy", 1); st.tx = mix("tx", 0); st.ty = mix("ty", 0); st.rot = mix("rot", 0); st.op = mix("op", 1);
    return st;
  }

  function snapshot(size, t, transparent) {
    return new Promise(function (resolve) {
      var cv = document.createElement("canvas"); cv.width = cv.height = size;
      var g = cv.getContext("2d"), b = S.bg, Bw = ART.getBoundingClientRect().width || 320, k = size / Bw;
      var baseF = filterCss(S.fx.all);
      var oa = (S.fx.all.opacity == null ? 100 : S.fx.all.opacity) / 100;
      function finish() {
        applyPixelFilter(cv, S.fx.all);
        if (oa >= 1) { resolve(cv); return; }
        var out = document.createElement("canvas"); out.width = out.height = size;
        var og = out.getContext("2d"); og.globalAlpha = oa; og.drawImage(cv, 0, 0);
        resolve(out);
      }
      function drawLayers() {
        S.layers.filter(function (l) { return !l.hidden; }).forEach(function (l) {
          if (l.type === "text") {
            var cx = l.x / 100 * size, cy = l.y / 100 * size;
            var fs = Math.max(11 * k, size * l.size / 100);
            var lfx = l.fx || {};
            drawFilteredLayer(g, size, l.fx, lfx.opacity == null ? 1 : lfx.opacity / 100, function (c) {
              c.save(); c.translate(cx, cy); c.rotate((l.r || 0) * Math.PI / 180); drawTextCanvas(c, l, fs); c.restore();
            });
          } else {
            var node = nodeOf(l.id), scv = node && node.querySelector(".cvs");
            if (!scv || !scv.width) return;
            var w = l.w / 100 * size, h = (l.h != null ? l.h / 100 * size : w * scv.height / scv.width);
            var st = animEval(l.anim || { type: "none" }, t);
            var fx = l.fx || {};
            drawFilteredLayer(g, size, fx, (fx.opacity == null ? 1 : fx.opacity / 100) * st.op, function (c) {
              c.save();
              c.translate(l.x / 100 * size, l.y / 100 * size);
              c.rotate((l.r || 0) * Math.PI / 180);
              c.scale(l.flipX ? -1 : 1, l.flipY ? -1 : 1);
              var oy = st.ob ? h / 2 : 0;
              c.translate(0, oy);
              if (st.rot) c.rotate(st.rot * Math.PI / 180);
              c.scale(st.sx, st.sy);
              c.translate(st.tx * w, st.ty * h);
              c.translate(0, -oy);
              c.drawImage(scv, -w / 2, -h / 2, w, h);
              c.restore();
            });
          }
        });
        finish();
      }
      function withBgTransform(fn) {
        var s = b.scale == null ? 1 : b.scale, r = (b.rot || 0) * Math.PI / 180;
        g.save();
        g.translate(size / 2 + (b.x || 0) * k, size / 2 + (b.y || 0) * k);
        g.scale(s, s); g.rotate(r); g.translate(-size / 2, -size / 2);
        fn();
        g.restore();
      }
      if (transparent || b.kind === "none") return drawLayers();
      if (b.kind === "color") {
        withBgTransform(function () { g.fillStyle = rgb(b.color); g.fillRect(0, 0, size, size); });
        return drawLayers();
      }
      if (b.kind === "pattern") {
        withBgTransform(function () {
          g.fillStyle = rgb(b.patBg); g.fillRect(0, 0, size, size); g.fillStyle = rgb(b.patFg);
          var step = (b.patSize + b.patGap) * k;
          if (b.pat === "dots") { for (var y = step / 2; y < size; y += step) for (var x = step / 2; x < size; x += step) { g.beginPath(); g.arc(x, y, b.patSize / 2 * k, 0, 7); g.fill(); } }
          else { g.save(); g.translate(size / 2, size / 2); g.rotate((b.patAng - 90) * Math.PI / 180); g.translate(-size, -size); for (var xx = 0; xx < size * 3; xx += step) g.fillRect(xx, 0, b.patSize * k, size * 3); g.restore(); }
        });
        return drawLayers();
      }
      var sc = sceneOf();
      if (sc.src) {
        loadImg(sc.src).then(function (im) {
          withBgTransform(function () { if (im) g.drawImage(im, 0, 0, size, size); });
          drawLayers();
        });
        return;
      }
      var gr = g.createLinearGradient(0, 0, 0, size);
      gr.addColorStop(0, "#DFE9F6"); gr.addColorStop(.55, "#EEF2FA"); gr.addColorStop(.60, "#F6F7FB"); gr.addColorStop(1, "#EDF1F7");
      g.fillStyle = gr; g.fillRect(0, 0, size, size); drawLayers();
    });
  }

  function animDuration(a) {
    if (!a || !a.type || a.type === "none" || !AN_BASE[a.type]) return 0;
    return AN_BASE[a.type] / (a.speed || 1);
  }
  function exportGIF(size, transparent, onProgress) {
    return new Promise(function (resolve, reject) {
      try {
        var acts = S.layers.filter(function (l) { return !l.hidden && l.type === "sticker" && l.anim && l.anim.type !== "none"; });
        if (!acts.length) { showToast("先给贴纸选一个动画"); return resolve(null); }
        var dur = 0, loop = false;
        acts.forEach(function (l) { dur = Math.max(dur, animDuration(l.anim)); if (l.anim.type !== "pop" && l.anim.loop !== false) loop = true; });
        var fps = 12, n = Math.max(4, Math.min(60, Math.ceil(dur * fps)));
        var frames = [], i = 0, canvasTmp = document.createElement("canvas");
        function step() {
          if (i >= n) {
            var gif = window.encodeGIF(frames, size, size, { loop: loop });
            resolve(new Blob([gif], { type: "image/gif" }));
            return;
          }
          if (onProgress) onProgress(i + 1, n);
          snapshot(size, i / fps, transparent).then(function (cv) {
            canvasTmp.width = canvasTmp.height = size;
            var g = canvasTmp.getContext("2d"); g.clearRect(0, 0, size, size); g.drawImage(cv, 0, 0);
            frames.push({ data: g.getImageData(0, 0, size, size).data, delay: Math.round(100 / fps) });
            i++; setTimeout(step, 0);
          }).catch(reject);
        }
        step();
      } catch (e) { reject(e); }
    });
  }

  var mosBase = "", mosSig = "", mosSeq = 0, mosPendingSig = null;
  function mosSignature() {
    try { return JSON.stringify({ bg: S.bg, layers: S.layers, all: S.fx.all, px: S.fx.mos.size }); } catch (e) { return ""; }
  }
  function applyMosMask() {
    var el = $("mosaic"), m = S.fx.mos;
    var url = maskShow(m.strokes, m.hard);
    el.style.webkitMaskImage = url; el.style.maskImage = url;
    el.style.webkitMaskSize = "100% 100%"; el.style.maskSize = "100% 100%";
  }
  function mosaicPaint() {
    var m = S.fx.mos, el = $("mosaic"), sig = mosSignature();
    if (mosBase && mosSig === sig) {
      if (!m.strokes.length) { el.style.display = "none"; return; }
      el.style.display = "block"; applyMosMask(); return;
    }
    if (mosPendingSig === sig) return;
    mosPendingSig = sig;
    var my = ++mosSeq, px = Math.max(4, m.size), res = Math.round(1200 / px);
    snapshot(res, 0, false).then(function (cv) {
      if (my !== mosSeq) return;
      mosPendingSig = null;
      var u = ""; try { u = cv.toDataURL(); } catch (e) {}
      if (!u) { el.style.display = "none"; SC.style.filter = "blur(6px) contrast(1.35)"; ART.style.filter = "blur(6px) contrast(1.35)"; return; }
      mosBase = u; mosSig = sig;
      SC.style.filter = "";
      el.style.backgroundImage = "url(" + u + ")";
      el.style.imageRendering = "pixelated";
      if (!S.fx.mos.strokes.length) { el.style.display = "none"; return; }
      el.style.display = "block"; applyMosMask();
    }).catch(function () { mosPendingSig = null; });
  }

  /* 选中框 */
  function updateSelUI() {
    var chip = $("selChip"), txt = $("selChipText");
    [].slice.call(document.querySelectorAll("#layers .field")).forEach(function (el) {
      el.classList.toggle("selrow", !!sel && (el.dataset.lid || "__bg") === sel);
    });
    if (!chip) return;
    if (!sel) { chip.hidden = true; return; }
    var label;
    if (sel === "__bg") { label = "背景 · 第 0 层"; }
    else {
      var l = layerOf(sel);
      if (!l) { chip.hidden = true; return; }
      var lv = S.layers.indexOf(l) + 1;
      label = (l.type === "text" ? ("文字「" + (l.text || "文字").slice(0, 8) + "」") : "贴纸") + " · 第 " + lv + " 层";
    }
    chip.hidden = false;
    txt.textContent = "已选中：" + label;
  }
  document.addEventListener("DOMContentLoaded", function () {
    var x = $("selChipX"), show = $("selChipShow");
    if (x) x.addEventListener("click", function (e) { e.stopPropagation(); sel = null; frameHidden = false; drawFrame(); });
    if (show) show.addEventListener("click", function (e) { e.stopPropagation(); frameHidden = false; animChosen = false; drawFrame(); });
  });

  function layerTransform(l) { return "translate(-50%,-50%) rotate(" + (l.r || 0) + "deg)" + (l.flipX ? " scaleX(-1)" : "") + (l.flipY ? " scaleY(-1)" : ""); }
  function normAngle(a) { return ((a + 180) % 360 + 360) % 360 - 180; }
  function snapAngle(a) { var s = Math.round(a / 45) * 45; return Math.abs(a - s) <= 6 ? s : a; }
  var angleTip = null;
  function showAngle(a) {
    if (!angleTip) { angleTip = document.createElement("div"); angleTip.id = "angleTip"; document.body.appendChild(angleTip); }
    angleTip.textContent = Math.round(((a % 360) + 360) % 360) + "°";
    angleTip.style.display = "block";
    var r = FR.getBoundingClientRect();
    angleTip.style.left = (r.left + r.width / 2) + "px";
    angleTip.style.top = Math.max(6, r.top - 32) + "px";
  }
  function hideAngle() { if (angleTip) angleTip.style.display = "none"; }

  function drawFrame() {
    updateSelUI(); syncTextUI();
    if (tool || !sel || frameHidden || (S.fx.mode === "anim" && animChosen)) { FR.style.display = "none"; return; }
    if (sel === "__bg") {
      [].slice.call(FR.querySelectorAll(".stickerOnly")).forEach(function (x) { x.style.display = "none"; });
      if (!bgEdit || S.bg.kind !== "scene" || S.bg.locked) { FR.style.display = "none"; return; }
      var b = S.bg;
      FR.style.cssText = "display:block;left:0;top:0;width:100%;height:100%;transform:translate(" + b.x + "px," + b.y + "px) scale(" + b.scale + ") rotate(" + b.rot + "deg)";
      [].slice.call(FR.children).forEach(function (h) { h.style.transform = "scale(" + (1 / b.scale) + ")"; });
      return;
    }
    var l = layerOf(sel), n = nodeOf(sel);
    if (!l || !n) { FR.style.display = "none"; return; }
    var hh = n.offsetHeight / B.clientHeight * 100 || 14;
    FR.style.cssText = "display:block;left:" + l.x + "%;top:" + l.y + "%;width:" + l.w + "%;height:" + hh + "%;transform:translate(-50%,-50%) rotate(" + (l.r || 0) + "deg)";
    var _isSt = l.type === "sticker", _idx = S.layers.indexOf(l);
    [].slice.call(FR.querySelectorAll(".stickerOnly")).forEach(function (x) {
      x.style.transform = "scale(1)";
      x.style.display = _isSt ? "grid" : "none";
      if (x.classList.contains("up")) x.style.opacity = (_idx >= S.layers.length - 1) ? ".35" : "1";
      if (x.classList.contains("down")) x.style.opacity = (_idx <= 0) ? ".35" : "1";
    });
  }

  function angleAt(e) { var r = FR.getBoundingClientRect(); return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180 / Math.PI; }
  function startDrag(e, mode) {
    var r = B.getBoundingClientRect();
    drag = { mode: mode, sx: e.clientX, sy: e.clientY, bw: r.width, bh: r.height };
    if (sel === "__bg") { drag.bx = S.bg.x; drag.by = S.bg.y; drag.bs = S.bg.scale; }
    else {
      var l = layerOf(sel); drag.bx = l.x; drag.by = l.y; drag.bw0 = l.w;
      if (l.type === "sticker") {
        var n0 = nodeOf(l.id);
        drag.bh0 = l.h != null ? l.h : (n0 ? n0.offsetHeight / B.clientHeight * 100 : l.w);
        drag.ratio = l.h != null ? l.h / l.w : null;
      }
    }
  }

  function paintAt(ev) {
    var r = ART.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width * 100, y = (ev.clientY - r.top) / r.height * 100;
    if (tool === "erase") {
      var l = layerOf(sel); if (!l || l.type !== "sticker") return;
      var f = fxOf(l), last = f.erase[f.erase.length - 1];
      if (last && Math.hypot(x - last.x, y - last.y) < f.erSize / 6) return;
      f.erase.push({ x: x, y: y, r: f.erSize / 2, sid: curEraseSid });
      var n = nodeOf(sel), cv = n && n.querySelector("canvas");
      if (cv && cv.width) {
        var s = f.erase[f.erase.length - 1], p = strokeXY(l, s, cv.width, cv.height);
        var g = cv.getContext("2d");
        g.globalCompositeOperation = "destination-out";
        eraseDab(g, p.x, p.y, p.r, f.erHard);
        g.globalCompositeOperation = "source-over";
      }
    } else if (tool === "brush") {
      var m = S.fx.mos, last2 = m.strokes[m.strokes.length - 1];
      if (last2 && Math.hypot(x - last2.x, y - last2.y) < m.brush / 6) return;
      m.strokes.push({ x: x, y: y, r: m.brush / 2 });
    }
    applyFx();
  }

  function setTool(t) {
    tool = (tool === t) ? null : t;
    $("erBtn").classList.toggle("on", tool === "erase");
    $("mosBtn").classList.toggle("on", tool === "brush");
    B.style.cursor = tool ? "none" : "";
    if (!tool) $("bcursor").style.display = "none";
    $("toolDone").classList.toggle("on", !!tool);
    if (tool === "erase") L();
    if (tool === "brush") mosaicPaint();
    syncCursor(); drawFrame();
  }
  var lastBrushPt = null, previewTimer = null;
  function brushSize(kind) { return kind === "erase" ? (L() ? L().erSize : 18) : S.fx.mos.brush; }
  function sizePx(kind) { return ART.getBoundingClientRect().width * brushSize(kind) / 100; }
  function syncCursor() {
    var el = $("bcursor");
    if (!tool) { el.style.display = "none"; return; }
    var sz = sizePx(tool === "erase" ? "erase" : "brush");
    el.style.width = el.style.height = sz + "px";
  }
  function previewSize(kind) {
    var el = $("bcursor"), ar = ART.getBoundingClientRect(), br = B.getBoundingClientRect();
    var sz = sizePx(kind);
    el.style.display = "block";
    el.style.width = el.style.height = sz + "px";
    var px = lastBrushPt ? lastBrushPt.x : ar.left + ar.width / 2;
    var py = lastBrushPt ? lastBrushPt.y : ar.top + ar.height / 2;
    el.style.left = (px - br.left) + "px";
    el.style.top = (py - br.top) + "px";
    clearTimeout(previewTimer);
    previewTimer = setTimeout(function () { if (!tool) el.style.display = "none"; }, 900);
  }
  document.addEventListener("pointermove", function (e) {
    if (!tool) return;
    var el = $("bcursor"), ar = ART.getBoundingClientRect(), br = B.getBoundingClientRect();
    if (!e.isTrusted) return;
    if (e.clientX < ar.left || e.clientX > ar.right || e.clientY < ar.top || e.clientY > ar.bottom) { el.style.display = "none"; return; }
    lastBrushPt = { x: e.clientX, y: e.clientY };
    el.style.display = "block";
    el.style.left = (e.clientX - br.left) + "px";
    el.style.top = (e.clientY - br.top) + "px";
    syncCursor();
  });

  /* 触屏手势：双指缩放当前选中的贴纸或背景 */
  var pinch = null;
  function pinchAngle(pts) {
    var ids = Object.keys(pts); if (ids.length < 2) return 0;
    return Math.atan2(pts[ids[1]].y - pts[ids[0]].y, pts[ids[1]].x - pts[ids[0]].x) * 180 / Math.PI;
  }
  function pinchDist(pts) {
    var ids = Object.keys(pts); if (ids.length < 2) return 0;
    return Math.hypot(pts[ids[0]].x - pts[ids[1]].x, pts[ids[0]].y - pts[ids[1]].y);
  }
  document.addEventListener("pointerdown", function (e) {
    if (e.pointerType !== "touch") return;
    var t = e.target;
    if (!t.closest || !t.closest(".bwrap")) return;
    if (!pinch) pinch = { pts: {}, changed: false };
    pinch.pts[e.pointerId] = { x: e.clientX, y: e.clientY };
    var ids = Object.keys(pinch.pts);
    if (ids.length === 2) {
      if (!sel) return;
      var kind = null, obj = null, base = 1;
      if (sel === "__bg") {
        if (!bgEdit || S.bg.locked) return;
        kind = "bg"; base = S.bg.scale;
      } else {
        var l = layerOf(sel); if (!l || l.locked || l.type !== "sticker") return;
        kind = "sticker"; obj = l; base = l.w;
      }
      pinch.kind = kind; pinch.obj = obj; pinch.base = base;
      pinch.d0 = pinchDist(pinch.pts) || 1; pinch.a0 = pinchAngle(pinch.pts);
      pinch.r0 = kind === "bg" ? S.bg.rot : (obj ? (obj.r || 0) : 0);
      pinch.changed = false;
      drag = null; hideAngle();
      e.preventDefault(); e.stopImmediatePropagation();
    } else if (ids.length > 2) {
      e.preventDefault();
    }
  }, true);
  document.addEventListener("pointermove", function (e) {
    if (!pinch || !pinch.pts[e.pointerId]) return;
    pinch.pts[e.pointerId].x = e.clientX; pinch.pts[e.pointerId].y = e.clientY;
    var ids = Object.keys(pinch.pts);
    if (ids.length === 2 && pinch.d0 && pinch.kind) {
      e.preventDefault();
      var f = pinchDist(pinch.pts) / pinch.d0;
      var da = normAngle(pinchAngle(pinch.pts) - (pinch.a0 || 0));
      var rot = normAngle(snapAngle(normAngle((pinch.r0 || 0) + da)));
      if (pinch.kind === "bg") {
        S.bg.scale = Math.min(3, Math.max(.3, pinch.base * f));
        S.bg.rot = rot;
        paintBg();
      } else {
        var l = pinch.obj;
        var nw = Math.max(6, Math.min(160, pinch.base * f));
        if (l.h != null && S.lockRatio !== false) {
          var rr = l.h / l.w;
          l.w = nw; l.h = nw * rr;
        } else l.w = nw;
        l.r = rot;
        var n = nodeOf(l.id);
        if (n) {
          n.style.width = l.w + "%";
          if (l.type === "sticker") {
            var cvn = n.querySelector(".cvs");
            if (l.h != null) { n.style.height = l.h + "%"; if (cvn) cvn.style.height = "100%"; }
            else { n.style.height = ""; if (cvn) cvn.style.height = "auto"; }
          }
          n.style.transform = layerTransform(l);
        }
      }
      pinch.changed = true;
      drawFrame(); showAngle(rot);
      e.stopPropagation();
    }
  }, true);
  function pinchEnd(e) {
    if (!pinch) return;
    if (pinch.pts[e.pointerId]) delete pinch.pts[e.pointerId];
    if (pinch.kind && Object.keys(pinch.pts).length < 2) {
      hideAngle();
      if (pinch.changed) commit();
      pinch = null;
    } else if (!Object.keys(pinch.pts).length) pinch = null;
  }
  document.addEventListener("pointerup", pinchEnd, true);
  document.addEventListener("pointercancel", pinchEnd, true);

  document.addEventListener("pointerdown", function (e) {
    var t = e.target;
    if (t.closest && t.closest('.txt[contenteditable="true"]')) return;
    var inPanel = t.closest && t.closest(".panel, .bar, #exportDialog");
    if (!t.closest || !t.closest(".bwrap")) {
      if (inPanel) { if (sel && !frameHidden) { frameHidden = true; drawFrame(); } return; }
      if (tool) setTool(null);
      if (sel) { frameHidden = true; drawFrame(); }
      return;
    }
    if (tool) { if (tool === "erase") curEraseSid = ++eraseSid; e.preventDefault(); paintAt(e); function mv(ev) { paintAt(ev); } function up() { window.removeEventListener("pointermove", mv); window.removeEventListener("pointerup", up); commit(); } window.addEventListener("pointermove", mv); window.addEventListener("pointerup", up); return; }
    if (FR.contains(t)) {
      if (t.classList.contains("del")) { del(); return; }
      if (t.classList.contains("dup")) { dup(); return; }
      if (t.classList.contains("up")) { moveSelLayer(1); return; }
      if (t.classList.contains("down")) { moveSelLayer(-1); return; }
      if (t.classList.contains("fxl")) { flipSel("x"); return; }
      if (t.classList.contains("fyl")) { flipSel("y"); return; }
      if (t.classList.contains("tl")) { var l0 = sel === "__bg" ? null : layerOf(sel); startDrag(e, "rotate"); drag.a0 = angleAt(e); drag.r0 = sel === "__bg" ? S.bg.rot : (l0 ? (l0.r || 0) : 0); return; }
      startDrag(e, "scale"); return;
    }
    var lay = t.closest(".layer");
    if (lay) { var lid = lay.dataset.id, ll = layerOf(lid); if (ll && ll.locked) { e.preventDefault(); return; } sel = lid; animChosen = false; frameHidden = false; drawFrame(); startDrag(e, "move"); if (ll && ll.type === "text") drag.tapText = ll.id; return; }
    if (bgEdit && !S.bg.locked) { sel = "__bg"; frameHidden = false; drawFrame(); startDrag(e, "move"); return; }
    if (sel) { frameHidden = true; drawFrame(); }
  }, true);

  window.addEventListener("pointermove", function (e) {
    if (!drag) return;
    var dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
    if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = true;
    if (drag.mode === "rotate") {
      var a = angleAt(e) - (drag.a0 || 0);
      var raw = normAngle(snapAngle(normAngle((drag.r0 || 0) + a)));
      if (sel === "__bg") { S.bg.rot = raw; paintBg(); }
      else { var lr = layerOf(sel); if (lr) { lr.r = raw; var nr = nodeOf(lr.id); if (nr) nr.style.transform = layerTransform(lr); } }
      drawFrame(); showAngle(raw); return;
    }
    if (sel === "__bg") {
      if (drag.mode === "scale") S.bg.scale = Math.min(3, Math.max(.3, drag.bs + dx / drag.bw * 2));
      else { S.bg.x = drag.bx + dx; S.bg.y = drag.by + dy; }
      paintBg(); drawFrame(); return;
    }
    var l = layerOf(sel); if (!l || l.locked) return;
    if (drag.mode === "scale") {
      l.w = Math.max(6, Math.min(160, drag.bw0 + dx / drag.bw * 100));
      if (l.type === "sticker") {
        if (S.lockRatio === false) {
          l.h = Math.max(6, Math.min(160, (drag.bh0 == null ? l.w : drag.bh0) + dy / drag.bh * 100));
        } else if (l.h != null && drag.ratio) {
          l.h = l.w * drag.ratio;
        }
      }
    } else { l.x = Math.max(-20, Math.min(120, drag.bx + dx / drag.bw * 100)); l.y = Math.max(-20, Math.min(120, drag.by + dy / drag.bh * 100)); }
    var n = nodeOf(l.id);
    if (n) {
      n.style.left = l.x + "%"; n.style.top = l.y + "%"; n.style.width = l.w + "%";
      if (l.type === "sticker") {
        var cvn = n.querySelector(".cvs");
        if (l.h != null) { n.style.height = l.h + "%"; if (cvn) cvn.style.height = "100%"; }
        else { n.style.height = ""; if (cvn) cvn.style.height = "auto"; }
      }
    }
    drawFrame();
  });
  var lastTextTap = { id: null, t: 0 };
  window.addEventListener("pointerup", function () {
    if (drag) {
      var d = drag; drag = null; hideAngle(); commit();
      if (d.mode === "move" && d.tapText && !d.moved) {
        var now = Date.now();
        if (lastTextTap.id === d.tapText && now - lastTextTap.t < 360) {
          lastTextTap = { id: null, t: 0 };
          var tl = layerOf(d.tapText); if (tl && !tl.locked) startTextEdit(tl);
        } else lastTextTap = { id: d.tapText, t: now };
      } else if (d.moved) lastTextTap = { id: null, t: 0 };
    }
  });
  window.addEventListener("pointercancel", function () { if (drag) { drag = null; hideAngle(); } });

  function del() {
    if (sel === "__bg") { S.bg.kind = "color"; S.bg.color = { r: 255, g: 255, b: 255 }; }
    else S.layers = S.layers.filter(function (l) { return l.id !== sel; });
    sel = null; render(); commit();
  }
  function dup() {
    if (!sel || sel === "__bg") return;
    var c = clone(layerOf(sel)); c.id = "c" + Date.now(); c.x += 6; c.y += 6;
    S.layers.push(c); sel = c.id; render(); commit();
  }
  function flipSel(axis) {
    if (!sel || sel === "__bg") return;
    var l = layerOf(sel); if (!l || l.type !== "sticker") return;
    if (axis === "x") l.flipX = !l.flipX; else l.flipY = !l.flipY;
    render(); commit();
  }
  function moveSelLayer(dir) {
    if (!sel || sel === "__bg") return;
    var i = S.layers.findIndex(function (l) { return l.id === sel; });
    if (i < 0) return;
    var j = i + dir;
    if (j < 0 || j >= S.layers.length) return;
    var tmp = S.layers[j]; S.layers[j] = S.layers[i]; S.layers[i] = tmp;
    render(); commit();
  }

  /* ---------- 面板 ---------- */
  $("tabs").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-p]"); if (!b) return;
    [].slice.call(this.children).forEach(function (x) { x.classList.toggle("on", x === b); });
    ["bg", "sticker", "text", "effect", "layer"].forEach(function (p) { $("p-" + p).hidden = p !== b.dataset.p; });
    if (tool) setTool(null);
    syncTextPh();
    if (b.dataset.p === "text") { sel = null; frameHidden = false; drawFrame(); }
  });
  $("bgKind").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-k]"); if (!b) return;
    uiKind = b.dataset.k; syncBg();
  });
  function syncBg() {
    [].slice.call($("bgKind").children).forEach(function (x) { x.classList.toggle("on", x.dataset.k === uiKind); });
    $("bgScene").hidden = uiKind !== "scene"; $("bgColor").hidden = uiKind !== "color"; $("bgPattern").hidden = uiKind !== "pattern";
    [].slice.call($("scenes").children).forEach(function (b) { b.classList.toggle("on", S.bg.kind === "scene" && b.dataset.scene === S.bg.scene); });
  }
  var scCats = ["☁️ 云端","💿 千禧","🎄 圣诞","🌀 梦核","✨ 炫彩","💫 闪闪"];
  var scCat = (function () { var cur = SCENES.filter(function (s) { return s.id === S.bg.scene; })[0]; return cur && cur.cat ? cur.cat : scCats[0]; })();
  function renderScenes() {
    $("scCat").innerHTML = scCats.map(function (c) { return '<button data-sccat="' + c + '" class="' + (c === scCat ? "on" : "") + '">' + c + "</button>"; }).join("");
    $("scenes").innerHTML = SCENES.filter(function (s) { return (s.cat || scCats[0]) === scCat; }).map(function (s) { return '<button class="thumb" data-scene="' + s.id + '">' + (s.src ? '<img src="' + s.src + '">' : '<span style="width:100%;height:100%;background:' + s.css + '"></span>') + "</button>"; }).join("");
    syncBg();
  }
  renderScenes();
  $("scCat").addEventListener("click", function (e) { var b = e.target.closest("[data-sccat]"); if (!b) return; scCat = b.dataset.sccat; renderScenes(); });
  $("scenes").addEventListener("click", function (e) {
    var b = e.target.closest("[data-scene]"); if (!b) return;
    if (tool) setTool(null);
    S.bg.scene = b.dataset.scene; S.bg.kind = "scene"; paintBg(); syncBg(); commit();
  });
  $("fBg").addEventListener("change", function () {
    var f = this.files[0]; if (!f) return; var r = new FileReader();
    r.onload = function () { if (tool) setTool(null); var id = "u" + Date.now(); SCENES.push({ id: id, src: r.result, cat: scCat }); S.bg.scene = id; S.bg.kind = "scene"; renderScenes(); paintBg(); syncBg(); commit(); showToast("导入成功：已设为背景"); };
    r.readAsDataURL(f);
  });
  $("colors").innerHTML = '<button class="sw sw--none" data-c="none" title="透明"></button>' + COLORS.map(function (c) { return '<button class="sw" data-c="' + c + '" style="background:' + c + '"></button>'; }).join("");
  $("colors").addEventListener("click", function (e) {
    var b = e.target.closest("[data-c]"); if (!b) return;
    if (tool) setTool(null);
    [].slice.call($("colors").children).forEach(function (x) { x.classList.toggle("on", x === b); });
    if (b.dataset.c === "none") { S.bg.kind = "none"; paintBg(); commit(); return; }
    S.bg.color = hex2rgb(b.dataset.c); S.bg.kind = "color"; syncRGB(cIds, S.bg.color); paintBg(); commit();
  });
  function hex2rgb(h) { h = h.replace("#", ""); return { r: parseInt(h.substr(0, 2), 16), g: parseInt(h.substr(2, 2), 16), b: parseInt(h.substr(4, 2), 16) }; }
  function bindRGB(ids, get, set) { ids.forEach(function (k) { $(k[0]).addEventListener("input", function () { var v = get(); v[k[1]] = +this.value; $(k[2]).textContent = this.value; set(v); }); }); }
  function syncRGB(ids, v) { ids.forEach(function (k) { $(k[0]).value = v[k[1]]; $(k[2]).textContent = v[k[1]]; }); }
  var cIds = [["bR", "r", "boR"], ["bG", "g", "boG"], ["bB", "b", "boB"]];
  var pbIds = [["pR", "r", "poR"], ["pG", "g", "poG"], ["pB", "b", "poB"]];
  var pfIds = [["qR", "r", "qoR"], ["qG", "g", "qoG"], ["qB", "b", "qoB"]];
  bindRGB(cIds, function () { return S.bg.color; }, function (v) { S.bg.color = v; S.bg.kind = "color"; paintBg(); });
  bindRGB(pbIds, function () { return S.bg.patBg; }, function (v) { S.bg.patBg = v; S.bg.kind = "pattern"; paintBg(); if (typeof markSwatches === "function") markSwatches(); });
  bindRGB(pfIds, function () { return S.bg.patFg; }, function (v) { S.bg.patFg = v; S.bg.kind = "pattern"; paintBg(); if (typeof markSwatches === "function") markSwatches(); });
  $("patType").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-v]"); if (!b) return;
    if (tool) setTool(null);
    var prevPat = S.bg.pat;
    S.bg.pat = b.dataset.v; S.bg.kind = "pattern";
    if (S.bg.pat === "stripes" && prevPat !== "stripes") { S.bg.patAng = 90; if ($("pAng")) $("pAng").value = 90; if ($("poAng")) $("poAng").textContent = 90; }
    if ($("pAngRow")) $("pAngRow").hidden = S.bg.pat !== "stripes";
    [].slice.call(this.children).forEach(function (x) { x.classList.toggle("on", x === b); });
    renderSwatches(); paintBg(); commit();
  });
  [["pSize", "patSize", "poSize"], ["pGap", "patGap", "poGap"], ["pAng", "patAng", "poAng"]].forEach(function (k) {
    $(k[0]).addEventListener("input", function () { $(k[2]).textContent = this.value; S.bg[k[1]] = +this.value; S.bg.kind = "pattern"; paintBg(); });
  });
  function patPreviewStyle(y, type) {
    if (type === "stripes") return "background-color:" + y.bg + ";background-image:repeating-linear-gradient(90deg," + y.fg + " 0 3px," + y.bg + " 3px 7px)";
    return "background-color:" + y.bg + ";background-image:radial-gradient(" + y.fg + " 1.6px,transparent 1.7px);background-size:7px 7px";
  }
  function markSwatches() {
    var box = $("y2kBg"); if (!box) return;
    [].slice.call(box.children).forEach(function (b) {
      var y = Y2K[+b.dataset.y], bg = hex2rgb(y.bg), fg = hex2rgb(y.fg);
      var on = S.bg.kind === "pattern" && (S.bg.pat === "dots" || S.bg.pat === "stripes") &&
        S.bg.patBg.r === bg.r && S.bg.patBg.g === bg.g && S.bg.patBg.b === bg.b &&
        S.bg.patFg.r === fg.r && S.bg.patFg.g === fg.g && S.bg.patFg.b === fg.b;
      b.classList.toggle("on", on);
    });
  }
  function renderSwatches() {
    var box = $("y2kBg"); if (!box) return;
    var type = S.bg.pat === "stripes" ? "stripes" : "dots";
    box.innerHTML = Y2K.map(function (y, i) { return '<button class="sw" data-y="' + i + '" aria-label="配色方案' + (i + 1) + '" title="配色方案' + (i + 1) + '" style="' + patPreviewStyle(y, type) + '"></button>'; }).join("");
    markSwatches();
  }
  renderSwatches();
  $("y2kBg").addEventListener("click", function (e) {
    var b = e.target.closest("[data-y]"); if (!b) return;
    if (tool) setTool(null);
    var y = Y2K[+b.dataset.y];
    var type = S.bg.pat === "stripes" ? "stripes" : "dots";
    S.bg.kind = "pattern"; S.bg.pat = type; S.bg.patBg = hex2rgb(y.bg); S.bg.patFg = hex2rgb(y.fg);
    if (type === "stripes" && S.bg.patAng == null) S.bg.patAng = 90;
    syncRGB(pbIds, S.bg.patBg); syncRGB(pfIds, S.bg.patFg);
    [].slice.call($("patType").children).forEach(function (x) { x.classList.toggle("on", x.dataset.v === type); });
    if ($("pAngRow")) $("pAngRow").hidden = type !== "stripes";
    if ($("pAng")) { $("pAng").value = S.bg.patAng; $("poAng").textContent = S.bg.patAng; }
    markSwatches(); paintBg(); commit();
  });

  /* 背景：重置 + 锁 */
  var bgTools = document.createElement("div");
  bgTools.style.cssText = "display:flex;gap:8px;margin-top:8px";
  bgTools.innerHTML = '<button id="bgReset" class="chip">重置背景</button><button id="bgLock" class="chip">🔓 背景锁</button>';
  $("bgAdjust").parentNode.insertBefore(bgTools, $("bgAdjust").nextSibling);
  $("bgReset").addEventListener("click", function () { S.bg.x = 0; S.bg.y = 0; S.bg.scale = 1; S.bg.rot = 0; paintBg(); drawFrame(); commit(); });
  $("bgLock").addEventListener("click", function () { S.bg.locked = !S.bg.locked; $("bgLock").textContent = S.bg.locked ? "🔒 已锁" : "🔓 背景锁"; $("bgLock").classList.toggle("on", S.bg.locked); if (S.bg.locked) { bgEdit = false; $("bgAdjust").classList.remove("on"); if (sel === "__bg") sel = null; } drawFrame(); commit(); });

  var stTop = "鼠鼠贴纸", stSub = "全部";
  var topCats = [["🐹 鼠鼠贴纸", "鼠鼠贴纸"], ["📱 电子", "电子"], ["💿 千禧", "千禧"], ["🍰 食物", "食物"], ["📦 物品", "物品"]];
  var subCats = [["✨ 全部", "全部", null], ["🐹 常规", "常规", "常规鼠鼠"], ["🎄 圣诞", "圣诞", "圣诞鼠鼠"], ["🕶️ 眼镜", "眼镜", "眼镜鼠鼠"], ["💇 发型", "发型", "发型鼠鼠"], ["💼 职业", "职业", "职业鼠鼠"]];
  function paintTop() {
    $("stCat").innerHTML = topCats.map(function (c) { return '<button data-top="' + c[1] + '" class="' + (c[1] === stTop ? "on" : "") + '">' + c[0] + "</button>"; }).join("");
    $("stSub").style.display = stTop === "鼠鼠贴纸" ? "" : "none";
    $("stSub").innerHTML = subCats.map(function (x) { return '<button data-label="' + x[1] + '" class="' + (x[1] === stSub ? "on" : "") + '">' + x[0] + "</button>"; }).join("");
  }
  function paintStickers() {
    var arr;
    if (stTop === "鼠鼠贴纸") {
      var one = subCats.filter(function (x) { return x[1] === stSub; })[0];
      arr = STICKERS.filter(function (s) { return one && one[2] ? s.cat === one[2] : /鼠鼠$/.test(s.cat); });
    } else arr = STICKERS.filter(function (s) { return s.cat === stTop; });
    $("stickers").innerHTML = arr.map(function (s) {
      var sp = sheetOf(s.src);
      if (sp) {
        var bx = sp[1] > 1 ? (sp[3] / (sp[1] - 1) * 100) : 0;
        var by = sp[2] > 1 ? (sp[4] / (sp[2] - 1) * 100) : 0;
        return '<button class="thumb" data-st="' + s.src + '"><span class="sthumb" style="background-image:url(\'' + sp[0] + '\');background-size:' + (sp[1] * 100) + '% ' + (sp[2] * 100) + '%;background-position:' + bx.toFixed(2) + '% ' + by.toFixed(2) + '%"></span></button>';
      }
      return '<button class="thumb" data-st="' + s.src + '"><img src="' + asset(s.src) + '"></button>';
    }).join("");
  }
  paintTop(); paintStickers();
  $("lockRatio").checked = S.lockRatio !== false;
  $("lockRatio").addEventListener("change", function () { S.lockRatio = this.checked; save(); });
  $("stCat").addEventListener("click", function (e) {
    var b = e.target.closest("[data-top]"); if (!b) return;
    stTop = b.dataset.top; stSub = "全部";
    paintTop(); paintStickers();
  });
  $("stSub").addEventListener("click", function (e) {
    var b = e.target.closest("[data-label]"); if (!b) return;
    stSub = b.dataset.label;
    paintTop(); paintStickers();
  });
  $("stickers").addEventListener("click", function (e) { var b = e.target.closest("[data-st]"); if (b) addSticker(b.dataset.st); });
  $("fSticker").addEventListener("change", function () { var f = this.files[0]; if (!f) return; var r = new FileReader(); r.onload = function () { openCrop(r.result); }; r.readAsDataURL(f); });
  var statusText = document.getElementById("statusText");
  var toastTimer = null;
  function showToast(msg) {
    if (!statusText) return;
    statusText.textContent = msg || "就绪";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { statusText.textContent = "就绪"; }, 2400);
  }
  function addSticker(src) {
    if (tool) setTool(null);
    var l = { id: "s" + Date.now(), type: "sticker", src: src, x: 50, y: 50, w: 22, r: 0, hidden: false, locked: false, fx: ZERO_LAYER() };
    var fi = S.layers.findIndex(function (x) { return x.type === "text"; });
    if (fi < 0) S.layers.push(l); else S.layers.splice(fi, 0, l);
    sel = l.id; render(); commit(); showToast("已添加贴纸，可拖动");
    return l;
  }

  /* 文字 */
  function firstText() { return S.layers.filter(function (l) { return l.type === "text"; })[0]; }
  function curText() { var l = sel && sel !== "__bg" ? layerOf(sel) : null; if (l && l.type === "text") return normText(l); var f = firstText(); return f ? normText(f) : null; }
  $("txt").addEventListener("input", function () { var x = curText(); if (x) { x.text = this.value; render(); } });
  $("rSize").addEventListener("input", function () { $("oSize").textContent = this.value; var x = curText(); if (x) { x.size = +this.value; render(); } });
  $("tStyleTabs").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-ts]"); if (!b) return;
    textStyleTab = b.dataset.ts;
    [].slice.call(this.children).forEach(function (x) { x.classList.toggle("on", x === b); });
    var map = { text: "tsText", stroke: "tsStroke", block: "tsBlock" };
    Object.keys(map).forEach(function (k) { $(map[k]).hidden = k !== textStyleTab; });
  });
  $("textFlags").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-flag]"); if (!b) return;
    var x = curText(); if (!x) return;
    var k = b.dataset.flag; x[k] = !x[k]; b.classList.toggle("on", !!x[k]); render(); commit();
  });
  function bindTextRange(id, oid, set) {
    var el = $(id); if (!el) return;
    el.addEventListener("input", function () { var x = curText(); if (!x) return; var o = $(oid); if (o) o.textContent = this.value; set(x, +this.value); render(); });
    el.addEventListener("change", function () { commit(); });
  }
  bindTextRange("rBlockOp", "oBlockOp", function (x, v) { x.block.opacity = v; });
  $("tColors").innerHTML = TXTCOLORS.map(function (c) { return '<button class="sw" data-tc="' + c + '" style="background:' + c + '"></button>'; }).join("");
  $("tColors").addEventListener("click", function (e) { var b = e.target.closest("[data-tc]"); if (!b) return; var x = curText(); if (x) { x.color = b.dataset.tc; render(); commit(); } });
  var tIds = [["tR", "r", "toR"], ["tG", "g", "toG"], ["tB", "b", "toB"]];
  bindRGB(tIds, function () { var x = curText(); return colorToRgb(x ? x.color : "#000000"); }, function (v) { var x = curText(); if (x) { x.color = "rgb(" + v.r + "," + v.g + "," + v.b + ")"; render(); } });
  var strIds = [["strR", "r", "stroR"], ["strG", "g", "stroG"], ["strB", "b", "stroB"]];
  bindRGB(strIds, function () { var x = curText(); return colorToRgb(x && x.stroke ? x.stroke.color : "#FFFFFF"); }, function (v) { var x = curText(); if (x) { x.stroke.color = "rgb(" + v.r + "," + v.g + "," + v.b + ")"; x.stroke.opacity = 100; render(); } });
  strIds.forEach(function (k) { $(k[0]).addEventListener("change", commit); });
  function initSwRow(id, attr, setter) {
    var row = $(id); if (!row) return;
    row.innerHTML = TXTCOLORS.map(function (c) { return '<button class="sw" data-' + attr + '="' + c + '" style="background:' + c + '"></button>'; }).join("");
    row.addEventListener("click", function (e) {
      var b = e.target.closest("[data-" + attr + "]"); if (!b) return;
      var x = curText(); if (!x) return;
      setter(x, b.getAttribute("data-" + attr)); render(); commit();
    });
  }
  initSwRow("strColors", "sc", function (x, v) { x.stroke.color = v; x.stroke.opacity = 100; });
  initSwRow("blkColors", "bkc", function (x, v) { x.block.color = v; });
  function syncTextUI() {
    var x = curText();
    if (!x) return;
    var txt = $("txt"); if (txt && document.activeElement !== txt) txt.value = x.text;
    $("rSize").value = x.size; $("oSize").textContent = x.size;
    [].slice.call($("textFlags").children).forEach(function (b) { b.classList.toggle("on", !!x[b.dataset.flag]); });
    $("rBlockOp").value = x.block.opacity; $("oBlockOp").textContent = x.block.opacity;
    syncRGB(tIds, colorToRgb(x.color || "#000000"));
    syncRGB(strIds, colorToRgb(x.stroke.color || "#FFFFFF"));
  }

  /* 加文字按钮 + 双击文字编辑 */
  var addTxt = document.createElement("button");
  addTxt.id = "addText"; addTxt.className = "chip on"; addTxt.textContent = "＋ 加文字";
  addTxt.style.cssText = "margin:0 0 10px";
  $("p-text").insertBefore(addTxt, $("p-text").firstChild);
  addTxt.addEventListener("click", function () {
    var l = { id: "t" + Date.now(), type: "text", text: "点我改字", x: 50, y: 55, w: 60, size: 9, r: 0, color: "#000000", font: "system", preset: "outline", hidden: false, locked: false, fx: ZERO_LAYER() };
    S.layers.push(l); sel = l.id; render(); commit(); openTextPanel(l); var ph = $("textPh"); if (ph) ph.hidden = true;
  });
  function startTextEdit(l) {
    var n = nodeOf(l.id); if (!n) return;
    var sp = n.querySelector(".txt"); if (!sp || sp.isContentEditable) return;
    sp.contentEditable = "true"; sp.style.outline = "1px dashed var(--brand)"; sp.style.cursor = "text";
    sp.focus();
    var r = document.createRange(); r.selectNodeContents(sp);
    var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
    var done = function () {
      sp.contentEditable = "false"; sp.style.outline = "none"; sp.style.cursor = "";
      l.text = sp.textContent || " "; render(); commit();
      sp.removeEventListener("blur", done); sp.removeEventListener("keydown", onKey);
    };
    var onKey = function (e) {
      if (e.key === "Enter" || e.key === "Escape") { e.preventDefault(); sp.blur(); }
    };
    sp.addEventListener("blur", done);
    sp.addEventListener("keydown", onKey);
  }
  function openTextPanel(l) {
    var ph = $("textPh"); if (ph) ph.hidden = true;
    sel = l.id; frameHidden = false; drawFrame();
    var tb = document.querySelector("#tabs button[data-p=text]"); if (tb) tb.click();
    var inp = $("txt"); if (inp) { inp.value = l.text; inp.focus(); try { inp.setSelectionRange(0, inp.value.length); } catch (e) {} }
  }
  ART.addEventListener("dblclick", function (e) {
    if (tool) return;
    var n = e.target.closest(".layer"); if (!n) return;
    var l = layerOf(n.dataset.id); if (l && l.type === "text" && !l.locked) startTextEdit(l);
  });
  $("textPh").addEventListener("click", function (e) {
    e.preventDefault(); e.stopPropagation();
    this.hidden = true;
    var l = { id: "t" + Date.now(), type: "text", text: "点击输入文字", x: 50, y: 50, w: 60, size: 8, r: 0, color: "#000000", font: "system", preset: "outline", hidden: false, locked: false, fx: ZERO_LAYER() };
    S.layers.push(l); sel = l.id; frameHidden = false; animChosen = false; render(); commit();
    startTextEdit(l);
  });

  /* 效果模式 */
  $("fxMode").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-v]"); if (!b) return;
    S.fx.mode = b.dataset.v;
    [].slice.call(this.children).forEach(function (x) { x.classList.toggle("on", x === b); });
    $("fxAll").hidden = S.fx.mode !== "all"; $("fxOne").hidden = S.fx.mode !== "one"; $("fxMos").hidden = S.fx.mode !== "mos"; $("fxAnim").hidden = S.fx.mode !== "anim";
    animChosen = false;
    if (S.fx.mode === "anim") { syncAnimUI(); }
    drawFrame();
    if (S.fx.mode === "one" && !sel && S.layers.length) { sel = S.layers[S.layers.length - 1].id; drawFrame(); }
    syncFxUI(); applyFx(); commit();
  });
  $("animType").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-a]"); if (!b) return;
    setAnim(function (a) { a.type = b.dataset.a; }); syncAnimUI();
  });
  $("animAmp").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-m]"); if (!b) return;
    setAnim(function (a) { a.amp = parseFloat(b.dataset.m); }); syncAnimUI();
  });
  $("animSpd").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-s]"); if (!b) return;
    setAnim(function (a) { a.speed = parseFloat(b.dataset.s); }); syncAnimUI();
  });
  $("animLoop").addEventListener("click", function () {
    setAnim(function (a) { a.loop = a.loop === false ? true : false; }); syncAnimUI();
  });

  function A() { return S.fx.all; }
  function L() {
    var l = sel && sel !== "__bg" ? layerOf(sel) : null;
    if (!l && S.layers.length) { sel = S.layers[S.layers.length - 1].id; l = layerOf(sel); drawFrame(); }
    return l ? fxOf(l) : null;
  }
  [["rOpA", "opacity", "oOpA", A], ["rBlur", "blur", "oBlur", A], ["rGrain", "grain", "oGrain", A], ["rVig", "vig", "oVig", A], ["rLeak", "leak", "oLeak", A], ["rScan", "scan", "oScan", A], ["rExp", "exp", "oExp", A],
   ["rOpB", "opacity", "oOpB", L], ["rBlur2", "blur", "oBlur2", L], ["rGrain2", "grain", "oGrain2", L], ["rExp2", "exp", "oExp2", L],
   ["rErSize", "erSize", "oErSize", L], ["rErHard", "erHard", "oErHard", L]].forEach(function (k) {
    $(k[0]).addEventListener("input", function () { var o = k[3](); if (!o) return; o[k[1]] = +this.value; $(k[2]).textContent = this.value; if (k[1] === "erHard") { var _l = sel && sel !== "__bg" ? layerOf(sel) : null; if (_l) redrawStickerOf(_l); } if (k[1] === "erSize") { syncCursor(); previewSize("erase"); } applyFx(); });
  });
  [["rMosSize", "size", "oMosSize"], ["rBrush", "brush", "oBrush"], ["rBrushHard", "hard", "oBrushHard"]].forEach(function (k) {
    $(k[0]).addEventListener("input", function () { S.fx.mos[k[1]] = +this.value; $(k[2]).textContent = this.value; if (k[1] === "brush") previewSize("brush"); applyFx(); });
  });
  function renderFilterThumbs(id, current, strength) {
    var st = STICKERS[0] || { src: "assets/stickers/mouse-regular-25.webp" };
    var sp = sheetOf(st.src);
    var t = (strength == null ? 100 : strength) / 100;
    $(id).innerHTML = FILTERS.map(function (f) {
      var css = f.f ? f.f(t) : "";
      if (sp) {
        var bx = sp[1] > 1 ? (sp[3] / (sp[1] - 1) * 100) : 0;
        var by = sp[2] > 1 ? (sp[4] / (sp[2] - 1) * 100) : 0;
        return '<button class="thumb' + (f.id === current ? " on" : "") + '" data-fl="' + f.id + '"><span class="sthumb" style="filter:' + (css || "none") + ';background-image:url(\'' + sp[0] + '\');background-size:' + (sp[1] * 100) + '% ' + (sp[2] * 100) + '%;background-position:' + bx.toFixed(2) + '% ' + by.toFixed(2) + '%"></span></button>';
      }
      return '<button class="thumb' + (f.id === current ? " on" : "") + '" data-fl="' + f.id + '"><img src="' + asset(st.src) + '" style="filter:' + (css || "none") + '"></button>';
    }).join("");
  }
  renderFilterThumbs("filters", A().filter, A().fStrength);
  $("filters").addEventListener("click", function (e) {
    var b = e.target.closest("[data-fl]"); if (!b) return;
    A().filter = b.dataset.fl; applyFx(); syncFxUI(); commit();
  });
  $("filtersOne").addEventListener("click", function (e) {
    var b = e.target.closest("[data-fl]"); if (!b) return;
    var l = L(); if (!l) return;
    l.filter = b.dataset.fl; applyFx(); syncFxUI(); commit();
  });
  $("rFsOne").addEventListener("input", function () {
    $("oFsOne").textContent = this.value;
    var l = L(); if (l) { l.fStrength = +this.value; applyFx(); syncFxUI(); }
  });
  /* 滤镜强度 */
  var fsRow = document.createElement("div");
  fsRow.className = "fxrow"; fsRow.style.cssText = "display:flex;align-items:center;gap:8px;margin:6px 0";
  fsRow.innerHTML = '<label style="font-size:12px;color:var(--color-muted)">滤镜强度</label><input type="range" id="rFs" min="0" max="100" step="1" style="flex:1"><output id="oFs" style="width:32px;text-align:right;font-size:12px">100</output>';
  $("filters").parentNode.insertBefore(fsRow, $("filters").nextSibling);
  $("rFs").value = 100;
  $("rFs").addEventListener("input", function () { $("oFs").textContent = this.value; A().fStrength = +this.value; applyFx(); });

  document.querySelectorAll(".rst").forEach(function (b) {
    b.addEventListener("click", function () {
      var k = b.dataset.rst;
      if (k === "opacity") { if (A()) A().opacity = 100; if (L()) L().opacity = 100; }
      else if (S.fx.mode === "one" && L()) { if (k in L()) L()[k] = 0; }
      else if (A() && k in A()) A()[k] = k === "opacity" ? 100 : 0;
      syncFxUI(); applyFx(); commit();
    });
  });
  $("fxResetAll").addEventListener("click", function () { S.fx.all = ZERO_ALL(); syncFxUI(); applyFx(); commit(); });
  $("fxResetOne").addEventListener("click", function () { if (L()) { var l = sel; S.layers.forEach(function (x) { if (x.id === l) x.fx = ZERO_LAYER(); }); var sl = sel && sel !== "__bg" ? layerOf(sel) : null; redrawStickerOf(sl); } syncFxUI(); syncCursor(); applyFx(); commit(); });
  $("erBtn").addEventListener("click", function () { setTool("erase"); });
  $("mosBtn").addEventListener("click", function () { setTool("brush"); });
  $("erUndo").addEventListener("click", function () {
    var l = L(); if (!l || !l.erase || !l.erase.length) return;
    var sid = l.erase[l.erase.length - 1].sid;
    l.erase.pop();
    while (l.erase.length && l.erase[l.erase.length - 1].sid === sid) l.erase.pop();
    var sl = sel && sel !== "__bg" ? layerOf(sel) : null;
    redrawStickerOf(sl); syncFxUI(); applyFx(); commit();
  });
  $("erRestore").addEventListener("click", function () { var l = L(); if (l) { l.erase = []; var sl = sel && sel !== "__bg" ? layerOf(sel) : null; redrawStickerOf(sl); syncFxUI(); applyFx(); commit(); } });
  $("mosUndo").addEventListener("click", function () { if (S.fx.mos.strokes.length) { S.fx.mos.strokes.pop(); applyFx(); commit(); } });
  $("mosClear").addEventListener("click", function () { S.fx.mos.strokes = []; applyFx(); commit(); });
  $("toolDone").addEventListener("click", function (e) { e.stopPropagation(); setTool(null); commit(); });

  /* 图层 */
  function buildLayers() {
    var h = "";
    S.layers.slice().reverse().forEach(function (l) {
      var lv = S.layers.indexOf(l) + 1;
      var isTop = lv === S.layers.length;
      h += '<div class="field" data-lid="' + l.id + '" style="cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none"><label style="width:auto;flex:1">' +
        '<span style="display:inline-block;min-width:22px;padding:1px 5px;margin-right:6px;border-radius:6px;background:var(--color-primary);color:var(--color-primary-ink);font-size:11px;text-align:center">' + lv + '</span>' +
        (l.type === "text" ? (l.text || "文字") : "贴纸") +
        '<span style="font-size:11px;color:var(--color-muted);margin-left:6px">第 ' + lv + ' 层' + (isTop ? " · 最顶" : "") + '</span></label>' +
        '<button data-eye="' + l.id + '">' + (l.hidden ? "🚫" : "👁") + "</button>" +
        '<button data-lock="' + l.id + '" class="' + (l.locked ? "on" : "") + '">' + (l.locked ? "🔒" : "🔓") + "</button>" +
        '<button data-up="' + l.id + '">↑</button><button data-down="' + l.id + '">↓</button></div>';
    });
    h += '<div class="field" draggable="false"><label style="width:auto;flex:1"><span style="display:inline-block;min-width:22px;padding:1px 5px;margin-right:6px;border-radius:6px;background:var(--color-primary);color:var(--color-primary-ink);font-size:11px;text-align:center">0</span>背景 <span style="font-size:11px;color:var(--color-muted);margin-left:6px">第 0 层 · 最底</span></label><button data-eye="__bg">' + (S.bg.kind === "color" ? "🚫" : "👁") + "</button></div>";
    $("layers").innerHTML = h;
  }
  var dragId = null;
  $("layers").addEventListener("dragstart", function (e) {
    var f = e.target.closest("[data-lid]"); if (!f) return;
    dragId = f.dataset.lid; e.dataTransfer.effectAllowed = "move";
  });
  $("layers").addEventListener("dragover", function (e) {
    var f = e.target.closest("[data-lid]"); if (!f || !dragId) return; e.preventDefault();
  });
  $("layers").addEventListener("drop", function (e) {
    var f = e.target.closest("[data-lid]"); if (!f || !dragId) return; e.preventDefault();
    var a = S.layers.findIndex(function (l) { return l.id === dragId; });
    var b = S.layers.findIndex(function (l) { return l.id === f.dataset.lid; });
    if (a >= 0 && b >= 0 && a !== b) {
      var x = S.layers.splice(a, 1)[0]; S.layers.splice(b, 0, x); render(); commit();
    }
    dragId = null;
  });
  $("layers").addEventListener("click", function (e) {
    var eye = e.target.closest("[data-eye]"), lk = e.target.closest("[data-lock]"), up = e.target.closest("[data-up]"), dn = e.target.closest("[data-down]");
    if (eye) { var id = eye.dataset.eye; if (id === "__bg") S.bg.kind = S.bg.kind === "color" ? "scene" : "color"; else { var l = layerOf(id); if (l) l.hidden = !l.hidden; } render(); commit(); return; }
    if (lk) { var x = layerOf(lk.dataset.lock); if (x) { x.locked = !x.locked; render(); commit(); } return; }
    if (up || dn) {
      var lid = (up || dn).dataset[up ? "up" : "down"];
      var i = S.layers.findIndex(function (l) { return l.id === lid; }), j = up ? i + 1 : i - 1;
      if (i >= 0 && j >= 0 && j < S.layers.length) { var s = S.layers[i]; S.layers[i] = S.layers[j]; S.layers[j] = s; render(); commit(); }
    }
  });

  /* 图层长按拖动排序 */
  var sortTimer = null, sortStart = null, sortState = null, sortGhost = null;
  function cancelSort() {
    if (sortTimer) { clearTimeout(sortTimer); sortTimer = null; }
    sortStart = null;
    if (sortState && sortState.row) sortState.row.classList.remove("dragging");
    sortState = null;
    if (sortGhost) sortGhost.style.display = "none";
  }
  $("layers").addEventListener("pointerdown", function (e) {
    if (e.target.closest("button")) return;
    var f = e.target.closest("[data-lid]"); if (!f) return;
    cancelSort();
    sortStart = { x: e.clientX, y: e.clientY, row: f, id: f.dataset.lid };
    sortTimer = setTimeout(function () {
      if (!sortStart) return;
      sortState = { row: sortStart.row };
      sortStart.row.classList.add("dragging");
      if (!sortGhost) { sortGhost = document.createElement("div"); sortGhost.id = "sortGhost"; sortGhost.className = "sortghost"; document.body.appendChild(sortGhost); }
      var l = layerOf(sortStart.id);
      sortGhost.textContent = l && l.type === "text" ? ("文字 · " + (l.text || "文字")) : "贴纸";
      sortGhost.style.display = "block";
      sortGhost.style.left = (sortStart.x + 12) + "px";
      sortGhost.style.top = (sortStart.y - 16) + "px";
      sortTimer = null;
    }, 320);
  });
  window.addEventListener("pointermove", function (e) {
    if (sortStart && !sortState) {
      if (Math.hypot(e.clientX - sortStart.x, e.clientY - sortStart.y) > 8) cancelSort();
      return;
    }
    if (!sortState) return;
    e.preventDefault();
    if (sortGhost) { sortGhost.style.left = (e.clientX + 12) + "px"; sortGhost.style.top = (e.clientY - 16) + "px"; }
    var el = document.elementFromPoint(e.clientX, e.clientY);
    var tr = el && el.closest ? el.closest("#layers .field[data-lid]") : null;
    if (tr && tr !== sortState.row) {
      var r = tr.getBoundingClientRect();
      if (e.clientY < r.top + r.height / 2) tr.parentNode.insertBefore(sortState.row, tr);
      else tr.parentNode.insertBefore(sortState.row, tr.nextSibling);
    }
  }, { passive: false });
  window.addEventListener("pointerup", function () {
    if (!sortState) { cancelSort(); return; }
    var rows = [].slice.call($("layers").querySelectorAll("[data-lid]")).map(function (el) { return layerOf(el.dataset.lid); }).filter(Boolean);
    var st = sortState; sortState = null;
    if (st && st.row) st.row.classList.remove("dragging");
    if (sortGhost) sortGhost.style.display = "none";
    if (sortTimer) { clearTimeout(sortTimer); sortTimer = null; }
    sortStart = null;
    if (rows.length === S.layers.length && rows.length) { S.layers = rows.reverse(); render(); commit(); }
  });
  window.addEventListener("pointercancel", function () { cancelSort(); });

  $("bgAdjust").addEventListener("click", function () { if (S.bg.locked) return; bgEdit = !bgEdit; this.classList.toggle("on", bgEdit); if (!bgEdit && sel === "__bg") sel = null; drawFrame(); });
  document.addEventListener("click", function (e) {
    if (!bgEdit) return;
    if (e.target.closest(".bwrap") || e.target.closest("#p-bg")) return;
    bgEdit = false; $("bgAdjust").classList.remove("on"); if (sel === "__bg") sel = null; drawFrame();
  });

  $("btnUndo").addEventListener("click", function () { if (hi > 0) { hi--; S = JSON.parse(hist[hi]); sel = null; syncAll(); render(); save(); } });
  $("btnRedo").addEventListener("click", function () { if (hi < hist.length - 1) { hi++; S = JSON.parse(hist[hi]); sel = null; syncAll(); render(); save(); } });
  function clearCanvas() {
    var keepRatio = S.lockRatio;
    S = clone(DEF);
    S.bg.kind = "none";
    S.bg.scene = DEF.bg.scene;
    S.layers = [];
    S.fx = { mode: "all", all: ZERO_ALL(), mos: { size: 10, brush: 14, hard: 80, strokes: [] } };
    S.lockRatio = keepRatio;
    sel = null; tool = null; bgEdit = false; frameHidden = false; textStyleTab = "text";
    $("bgAdjust").classList.remove("on");
    syncAll(); render(); commit(); showToast("已清空画布");
  }
  $("btnClear").addEventListener("click", function () {
    if (document.getElementById("clearDlg")) return;
    var dlg = document.createElement("div");
    dlg.id = "clearDlg";
    dlg.innerHTML = '<div><div class="dtitle">清空画布</div><p>确定要清空画布吗？贴纸、文字、效果和背景都会被清除（可用撤销恢复）。</p><div class="dbtns"><button id="clearCancel" class="chip">取消</button><button id="clearOk" class="chip on">清空</button></div></div>';
    document.body.appendChild(dlg);
    function close() { dlg.remove(); }
    dlg.querySelector("#clearCancel").addEventListener("click", close);
    dlg.addEventListener("click", function (ev) { if (ev.target === dlg) close(); });
    dlg.querySelector("#clearOk").addEventListener("click", function () { close(); clearCanvas(); });
  });

  /* 导出弹层 */
  var exp = document.createElement("div");
  exp.id = "exportDialog";
  exp.style.cssText = "position:fixed;inset:0;background:rgba(10,15,40,.45);z-index:200;display:none;align-items:center;justify-content:center;padding:20px";
  exp.innerHTML = '<div style="background:#fff;border-radius:18px;padding:16px;width:100%;max-width:340px;box-shadow:0 10px 40px rgba(0,0,0,.3)">' +
    '<div style="font-weight:800;font-size:16px;margin-bottom:10px">导出 / 保存</div>' +
    '<div id="expPrevBox" style="width:100%;aspect-ratio:1/1;background:#EDF2FA;border-radius:12px;display:grid;place-items:center;overflow:hidden;margin-bottom:10px"><img id="expPrev" style="max-width:100%;max-height:100%"></div>' +
    '<div class="chips" id="expMode" style="margin-bottom:8px"><button data-mode="export" class="on">导出文件</button><button data-mode="draft">存入草稿箱</button></div>' +
    '<div id="expOpts"><div class="chips" id="expFmt" style="margin-bottom:8px"><button data-fmt="png" class="on">PNG 图片</button><button data-fmt="gif">GIF 动图</button></div>' +
    '<div style="display:flex;gap:8px;margin-bottom:8px" id="expSize"><button data-sz="500" class="chip on">500</button><button data-sz="800" class="chip">800</button><button data-sz="1080" class="chip">1080</button></div>' +
    '<label style="display:flex;align-items:center;gap:8px;font-size:13px;margin:8px 0"><input type="checkbox" id="expTrans"> 透明背景（不导出背景，只留贴纸和文字）</label></div>' +
    '<div id="expInfo" style="font-size:12px;color:var(--color-muted);margin-bottom:12px"></div>' +
    '<div style="display:flex;gap:8px"><button id="expCancel" class="chip" style="flex:1">取消</button><button id="expGo" class="chip on" style="flex:1">保存 PNG</button></div></div>';
  document.body.appendChild(exp);
  var expSize = 1080, expTrans = false, expFmt = "png", expBusy = false, expMode = "export";
  var expReady = null, expGen = 0;
  function hasAnim() { return S.layers.some(function (l) { return !l.hidden && l.type === "sticker" && l.anim && l.anim.type !== "none"; }); }
  function setExpGo(text, disabled) {
    var b = $("expGo"); b.textContent = text; b.disabled = !!disabled; b.style.opacity = disabled ? ".6" : "1";
  }
  function expKey() { return expMode + "|" + expFmt + "|" + expSize + "|" + (expTrans ? 1 : 0); }
  function syncExpUI() {
    [].slice.call(exp.querySelectorAll("#expSize button")).forEach(function (b) { b.classList.toggle("on", +b.dataset.sz === expSize); });
    [].slice.call(exp.querySelectorAll("#expFmt button")).forEach(function (b) { b.classList.toggle("on", b.dataset.fmt === expFmt); });
    $("expTrans").checked = expTrans;
    [].slice.call(exp.querySelectorAll("#expMode button")).forEach(function (b) { b.classList.toggle("on", b.dataset.mode === expMode); });
    $("expOpts").style.display = expMode === "draft" ? "none" : "block";
  }
  function openExport() {
    exp.style.display = "flex";
    syncExpUI();
    expGen++;
    var gen = expGen;
    expReady = null;
    if (expMode === "draft") setExpGo("存入草稿箱", false);
    else setExpGo(expFmt === "gif" ? "GIF 生成中…" : "生成中…", true);
    $("expInfo").textContent = "正在生成预览…";
    snapshot(360, 0, expMode === "draft" ? false : expTrans).then(function (cv) {
      if (gen !== expGen) return;
      $("expPrev").src = cv.toDataURL();
      if (expMode === "draft") {
        $("expInfo").textContent = "把当前画布存为草稿，之后可以在「作品库 → 草稿箱」继续编辑。";
        return;
      }
      if (expFmt === "gif") {
        var acts = S.layers.filter(function (l) { return !l.hidden && l.type === "sticker" && l.anim && l.anim.type !== "none"; });
        if (!acts.length) { $("expInfo").textContent = "当前没有贴纸动画可导出。请先在「效果 → 贴纸动画」给贴纸选一个动作。"; setExpGo("导出 GIF", true); return; }
        var dur = 0; acts.forEach(function (l) { dur = Math.max(dur, animDuration(l.anim)); });
        $("expInfo").textContent = "正在生成 GIF（" + Math.ceil(dur * 12) + " 帧 · 约 " + dur.toFixed(1) + " 秒 · " + expSize + "px）…";
        exportGIF(expSize, expTrans, function (i, n) {
          if (gen !== expGen) return;
          setExpGo("GIF 生成中 " + Math.round(i / n * 100) + "%", true);
        }).then(function (blob) {
          if (gen !== expGen) return;
          if (!blob) { setExpGo("导出 GIF", true); return; }
          var fr = new FileReader();
          fr.onload = function () {
            if (gen !== expGen) return;
            expReady = { key: expKey(), url: fr.result };
            $("expInfo").textContent = "GIF 已生成（约 " + dur.toFixed(1) + " 秒），点击「导出 GIF」保存到相册";
            setExpGo("导出 GIF", false);
          };
          fr.readAsDataURL(blob);
        }).catch(function (err) {
          if (gen !== expGen) return;
          setExpGo("导出 GIF", true);
          $("expInfo").textContent = "GIF 生成失败：" + (err && (err.errMsg || err.message) || err);
        });
      } else {
        toCanvas(expSize, function (cv) {
          if (gen !== expGen) return;
          expReady = { key: expKey(), url: cv.toDataURL("image/png") };
          $("expInfo").textContent = "将导出 " + expSize + "×" + expSize + " PNG（建议 800 以上）· 已就绪，点击导出";
          setExpGo("导出 PNG", false);
        }, expTrans);
      }
    }).catch(function (err) {
      if (gen !== expGen) return;
      $("expInfo").textContent = "预览生成失败";
      if (expMode !== "draft") setExpGo(expFmt === "gif" ? "导出 GIF" : "导出 PNG", true);
    });
  }
  $("btnExport").addEventListener("click", openExport);
  exp.addEventListener("click", function (e) {
    if (expBusy) return;
    if (e.target === exp) { exp.style.display = "none"; return; }
    var md = e.target.closest("[data-mode]");
    if (md) { expMode = md.dataset.mode; openExport(); return; }
    var fmt = e.target.closest("[data-fmt]");
    if (fmt) {
      expFmt = fmt.dataset.fmt;
      if (expFmt === "gif") { if (!hasAnim()) showToast("先给贴纸选一个动画"); if (expSize > 500) expSize = 500; }
      openExport(); return;
    }
    var sz = e.target.closest("[data-sz]");
    if (sz) {
      expSize = +sz.dataset.sz;
      if (expFmt === "gif" && expSize > 800) expSize = 800;
      openExport(); return;
    }
  });
  $("expTrans").addEventListener("change", function () { expTrans = this.checked; openExport(); });
  $("expCancel").addEventListener("click", function () { if (!expBusy) { expGen++; expReady = null; exp.style.display = "none"; } });

  var lastSavedDataUrl = null;
  function showSaveDone(msg, dataUrl) {
    lastSavedDataUrl = dataUrl || null;
    var old = document.getElementById("saveDlg"); if (old) old.remove();
    var dlg = document.createElement("div"); dlg.id = "saveDlg";
    dlg.innerHTML = '<div><div class="dtitle">保存成功</div><p>' + msg.replace(/</g, "&lt;") + '</p><div class="dbtns"><button id="saveContinue" class="chip">继续编辑</button>' + (dataUrl ? '<button id="saveShare" class="chip on">去分享</button>' : '') + '</div></div>';
    document.body.appendChild(dlg);
    function close() { dlg.remove(); }
    dlg.querySelector("#saveContinue").addEventListener("click", close);
    dlg.addEventListener("click", function (ev) { if (ev.target === dlg) close(); });
    var sb = dlg.querySelector("#saveShare");
    if (sb) sb.addEventListener("click", function () {
      var mt = window.xhs && window.xhs.miniTool;
      if (!mt || typeof mt.postNote !== "function") { showToast("当前环境不支持直接分享，请到小红书手动发布"); return; }
      if (!lastSavedDataUrl) { showToast("请重新保存后再分享"); return; }
      Promise.resolve(mt.postNote({ mediaInfo: { image_resources: [{ url: lastSavedDataUrl }] } })).then(function () {
        close(); showToast("已打开小红书发布页");
      }).catch(function (err) { showToast("分享失败：" + (err && (err.errMsg || err.message) || err)); });
    });
  }
  $("expGo").addEventListener("click", function () {
    if (expBusy) return;
    if (expMode === "draft") {
      expBusy = true; setExpGo("保存中…", true);
      saveLib("draft").then(function () {
        expBusy = false; setExpGo("存入草稿箱", false); exp.style.display = "none";
        showSaveDone("已存入草稿箱，可在「作品库 → 草稿箱」继续编辑", null);
      }).catch(function () { expBusy = false; setExpGo("存入草稿箱", false); showToast("保存失败"); });
      return;
    }
    if (!expReady || expReady.key !== expKey()) { showToast("正在生成，请稍候…"); return; }
    var mt = window.xhs && window.xhs.miniTool;
    if (!mt || typeof mt.saveImageToPhotosAlbum !== "function") {
      showToast("当前环境不支持保存到相册，请在小红书小工具容器内使用"); return;
    }
    expBusy = true; setExpGo("保存中…", true);
    var url = expReady.url, fmt = expFmt, size = expSize;
    try {
      var saveTask = mt.saveImageToPhotosAlbum({ filePath: url });
      Promise.resolve(saveTask).then(function () {
        expBusy = false; exp.style.display = "none";
        saveLib("work", { fmt: fmt, size: size });
        showSaveDone(fmt === "gif" ? "已保存 GIF 到相册，并存入作品库" : ("已保存到相册（" + size + "×" + size + "），并存入作品库"), url);
      }).catch(function (err) {
        expBusy = false; setExpGo(fmt === "gif" ? "导出 GIF" : "导出 PNG", false);
        showToast("保存失败：" + (err && (err.errMsg || err.message) || err));
      });
    } catch (err) {
      expBusy = false; setExpGo(fmt === "gif" ? "导出 GIF" : "导出 PNG", false);
      showToast("保存失败：" + (err && (err.errMsg || err.message) || err));
    }
  });


  /* ---------- 图像裁剪（导入前） ---------- */
  function openCrop(src) {
    var dlg = document.createElement("div");
    dlg.style.cssText = "position:fixed;inset:0;background:rgba(10,15,40,.45);z-index:220;display:flex;align-items:center;justify-content:center;padding:20px";
    dlg.id = "cropDlg";
    dlg.innerHTML = '<div style="background:#fff;border-radius:18px;padding:16px;width:100%;max-width:360px;box-shadow:0 10px 40px rgba(0,0,0,.3)">' +
      '<div style="font-weight:800;font-size:16px;margin-bottom:10px">裁剪图片</div>' +
      '<div style="border-radius:12px;overflow:hidden;background:#111;display:grid;place-items:center"><canvas id="cropCv" style="max-width:100%;max-height:320px;display:block;touch-action:none;cursor:crosshair"></canvas></div>' +
      '<p style="font-size:12px;color:var(--color-muted);margin:8px 0">在图片上拖拽，选出要保留的区域；不拖就是整张。</p>' +
      '<div class="chips" style="margin-top:8px"><button id="cropCancel" class="chip" style="flex:1">取消</button><button id="cropAll" class="chip" style="flex:1">整张使用</button><button id="cropOk" class="chip on" style="flex:1">裁剪并添加</button></div></div>';
    document.body.appendChild(dlg);
    var cv = dlg.querySelector("#cropCv"), ctx = cv.getContext("2d");
    var img = null, natW = 0, natH = 0, dispW = 0, dispH = 0, rect = null, dragging = false, startX = 0, startY = 0;

    function fit() {
      var maxW = 320, maxH = 320;
      var s = Math.min(maxW / natW, maxH / natH, 1);
      dispW = Math.max(1, Math.round(natW * s)); dispH = Math.max(1, Math.round(natH * s));
      cv.width = dispW; cv.height = dispH;
      rect = { x: 0, y: 0, w: dispW, h: dispH };
      draw();
    }
    function draw() {
      ctx.clearRect(0, 0, dispW, dispH);
      ctx.drawImage(img, 0, 0, dispW, dispH);
      ctx.fillStyle = "rgba(0,0,0,.45)";
      ctx.fillRect(0, 0, dispW, rect.y);
      ctx.fillRect(0, rect.y + rect.h, dispW, dispH - rect.y - rect.h);
      ctx.fillRect(0, rect.y, rect.x, rect.h);
      ctx.fillRect(rect.x + rect.w, rect.y, dispW - rect.x - rect.w, rect.h);
      ctx.strokeStyle = "#fff"; ctx.lineWidth = 2;
      ctx.strokeRect(rect.x + 1, rect.y + 1, rect.w - 2, rect.h - 2);
    }
    function pt(e) {
      var r = cv.getBoundingClientRect();
      return { x: Math.max(0, Math.min(dispW, (e.clientX - r.left) / r.width * dispW)), y: Math.max(0, Math.min(dispH, (e.clientY - r.top) / r.height * dispH)) };
    }
    cv.addEventListener("pointerdown", function (e) { if (!img) return; dragging = true; var q = pt(e); startX = q.x; startY = q.y; });
    cv.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      var q = pt(e);
      rect = { x: Math.min(startX, q.x), y: Math.min(startY, q.y), w: Math.abs(q.x - startX), h: Math.abs(q.y - startY) };
      draw();
    });
    window.addEventListener("pointerup", function () { dragging = false; });
    loadImg(src).then(function (im) {
      img = im; if (!img) { showToast("图片加载失败"); dlg.remove(); return; }
      natW = img.naturalWidth || img.width; natH = img.naturalHeight || img.height; fit();
    });
    function finish(url) {
      var l = addSticker(url); dlg.remove(); showToast("导入成功：已添加贴纸"); openCutout(l.id);
    }
    dlg.querySelector("#cropCancel").addEventListener("click", function () { dlg.remove(); });
    dlg.querySelector("#cropAll").addEventListener("click", function () { finish(src); });
    dlg.querySelector("#cropOk").addEventListener("click", function () {
      if (!img) return;
      if (!rect || rect.w < 4 || rect.h < 4 || (rect.x < 1 && rect.y < 1 && rect.w > dispW - 2 && rect.h > dispH - 2)) { finish(src); return; }
      var sx = rect.x / dispW * natW, sy = rect.y / dispH * natH, sw = rect.w / dispW * natW, sh = rect.h / dispH * natH;
      var nw = Math.min(900, Math.round(sw)), nh = Math.min(900, Math.round(sh));
      var out = document.createElement("canvas"); out.width = nw; out.height = nh;
      out.getContext("2d").drawImage(img, sx, sy, sw, sh, 0, 0, nw, nh);
      finish(out.toDataURL("image/png"));
    });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.remove(); });
  }

  /* ---------- 抠图（选色 / 魔术棒 / 涂抹橡皮） ---------- */
  function openCutout(id) {
    var layer = layerOf(id); if (!layer) return;
    var cutInfo = layer.cut && layer.cut.orig ? layer.cut : null;
    var origSrc = cutInfo ? cutInfo.orig : layer.src;
    var dlg = document.createElement("div");
    dlg.id = "cutDlg";
    dlg.style.cssText = "position:fixed;inset:0;background:rgba(10,15,40,.45);z-index:220;display:flex;align-items:center;justify-content:center;padding:20px";
    dlg.innerHTML = '<div style="background:#fff;border-radius:18px;padding:16px;width:100%;max-width:340px;box-shadow:0 10px 40px rgba(0,0,0,.3)">' +
      '<div style="font-weight:800;font-size:16px;margin-bottom:10px">抠图</div>' +
      '<div style="border-radius:12px;overflow:hidden;background:repeating-conic-gradient(#e3e3e3 0 25%,#fbfbfb 0 50%) 0 0/16px 16px;display:grid;place-items:center"><canvas id="cutCv" style="width:100%;max-height:300px;object-fit:contain;display:block;touch-action:none"></canvas></div>' +
      '<div class="chips" id="cutMode" style="margin-top:8px"><button data-cm="color" class="on">选色</button><button data-cm="magic">魔术棒</button><button data-cm="erase">涂抹</button></div>' +
      '<p id="cutHint" style="font-size:12px;color:var(--color-muted);margin:6px 0"></p>' +
      '<div class="field"><label>容差</label><input type="range" id="cutTol" min="0" max="100" value="28"><output id="cutTolO">28</output></div>' +
      '<div class="field"><label>笔刷</label><input type="range" id="cutBrush" min="6" max="140" value="36"><output id="cutBrushO">36</output></div>' +
      '<div class="field"><label>羽化</label><input type="range" id="cutFea" min="0" max="20" value="2"><output id="cutFeaO">2</output></div>' +
      '<div class="chips" style="margin-top:8px"><button id="cutReset" class="chip">恢复原图</button><button id="cutCancel" class="chip" style="flex:1">取消</button><button id="cutApply" class="chip on" style="flex:1">应用抠图</button></div></div>';
    document.body.appendChild(dlg);
    var cv = dlg.querySelector("#cutCv"), ctx = cv.getContext("2d");
    var orig = null, W = 0, H = 0, tmp = document.createElement("canvas");
    var mode = cutInfo && cutInfo.mode ? cutInfo.mode : "color";
    var key = cutInfo && cutInfo.key ? cutInfo.key : null;
    var magic = cutInfo && cutInfo.magic ? cutInfo.magic.slice() : [];
    var strokes = cutInfo && cutInfo.strokes ? cutInfo.strokes.slice() : [];
    var tol = cutInfo ? cutInfo.tol : 28, fea = cutInfo ? cutInfo.fea : 2, brush = cutInfo ? (cutInfo.brush || 36) : 36;
    dlg.querySelector("#cutTol").value = tol; dlg.querySelector("#cutTolO").textContent = tol;
    dlg.querySelector("#cutFea").value = fea; dlg.querySelector("#cutFeaO").textContent = fea;
    dlg.querySelector("#cutBrush").value = brush; dlg.querySelector("#cutBrushO").textContent = brush;
    function syncModeUI() {
      [].slice.call(dlg.querySelectorAll("#cutMode button")).forEach(function (b) { b.classList.toggle("on", b.dataset.cm === mode); });
      dlg.querySelector("#cutHint").textContent = mode === "color" ? "点图片里的背景色，把这种颜色去掉；调容差控制范围。"
        : mode === "magic" ? "点一下，去掉和点击处相连的同色区域（类似 PS 魔术棒）；可多次点击。" : "在图片上涂想去掉的地方，像橡皮擦一样涂抹。";
      cv.style.cursor = mode === "erase" ? "crosshair" : "pointer";
    }
    function renderCut() {
      if (!orig) return;
      var out = ctx.createImageData(W, H), d = orig.data, o = out.data;
      for (var i = 0; i < d.length; i++) o[i] = d[i];
      if (key) {
        var thr = tol / 100 * 320, fr = fea / 100 * 320;
        for (var p = 0; p < d.length; p += 4) {
          var dr = d[p] - key.r, dg = d[p + 1] - key.g, db = d[p + 2] - key.b;
          var dist = Math.sqrt(dr * dr + dg * dg + db * db), m = 1;
          if (dist <= thr) m = 0; else if (fr > 0 && dist < thr + fr) m = (dist - thr) / fr;
          o[p + 3] = Math.round(d[p + 3] * m);
        }
      }
      if (magic.length) {
        var thrM = 14 + tol * 2.0; // 魔术棒阈值（0..100 -> 14..214）
        for (var mi = 0; mi < magic.length; mi++) {
          var mx = Math.max(0, Math.min(W - 1, Math.round(magic[mi].x * (W - 1))));
          var my = Math.max(0, Math.min(H - 1, Math.round(magic[mi].y * (H - 1))));
          var si = (my * W + mx) * 4, sr = d[si], sg = d[si + 1], sb = d[si + 2];
          var seen = new Uint8Array(W * H), stack = [(my * W + mx)]; seen[my * W + mx] = 1;
          while (stack.length) {
            var idx = stack.pop(), px = idx % W, py = (idx / W) | 0, q = idx * 4;
            var ddr = d[q] - sr, ddg = d[q + 1] - sg, ddb = d[q + 2] - sb;
            if (Math.sqrt(ddr * ddr + ddg * ddg + ddb * ddb) > thrM) continue;
            o[q + 3] = 0;
            if (px > 0 && !seen[idx - 1]) { seen[idx - 1] = 1; stack.push(idx - 1); }
            if (px < W - 1 && !seen[idx + 1]) { seen[idx + 1] = 1; stack.push(idx + 1); }
            if (py > 0 && !seen[idx - W]) { seen[idx - W] = 1; stack.push(idx - W); }
            if (py < H - 1 && !seen[idx + W]) { seen[idx + W] = 1; stack.push(idx + W); }
          }
        }
      }
      if (strokes.length) {
        tmp.width = W; tmp.height = H;
        var tc = tmp.getContext("2d");
        tc.putImageData(out, 0, 0);
        tc.globalCompositeOperation = "destination-out";
        for (var si2 = 0; si2 < strokes.length; si2++) {
          var st = strokes[si2], r = st.r * W, cx = st.x * W, cy = st.y * H;
          var g = tc.createRadialGradient(cx, cy, 0, cx, cy, r);
          var soft = Math.min(1, fea / 20);
          g.addColorStop(0, "rgba(0,0,0,1)");
          g.addColorStop(1 - soft * 0.6, "rgba(0,0,0,1)");
          g.addColorStop(1, "rgba(0,0,0,0)");
          tc.fillStyle = g; tc.beginPath(); tc.arc(cx, cy, r, 0, 7); tc.fill();
        }
        tc.globalCompositeOperation = "source-over";
        ctx.clearRect(0, 0, W, H); ctx.drawImage(tmp, 0, 0);
      } else {
        ctx.putImageData(out, 0, 0);
      }
    }
    syncModeUI();
    var cutSp = sheetOf(origSrc);
    loadImg(cutSp ? cutSp[0] : asset(origSrc)).then(function (img) {
      if (!img) { showToast("图片加载失败"); dlg.remove(); return; }
      var baseImg = img;
      if (cutSp) {
        var bc = document.createElement("canvas");
        bc.width = Math.max(1, Math.round(cutSp[9])); bc.height = Math.max(1, Math.round(cutSp[10]));
        bc.getContext("2d").drawImage(img, cutSp[7], cutSp[8], cutSp[9], cutSp[10], 0, 0, bc.width, bc.height);
        baseImg = bc;
      }
      var nw = baseImg.naturalWidth || baseImg.width, nh = baseImg.naturalHeight || baseImg.height;
      var s = Math.min(1, 480 / Math.max(nw, nh));
      W = Math.max(1, Math.round(nw * s)); H = Math.max(1, Math.round(nh * s));
      cv.width = W; cv.height = H;
      ctx.drawImage(baseImg, 0, 0, W, H);
      orig = ctx.getImageData(0, 0, W, H);
      renderCut();
    });
    function posOf(e) {
      var r = cv.getBoundingClientRect();
      return { x: Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)), y: Math.max(0, Math.min(1, (e.clientY - r.top) / r.height)) };
    }
    var painting = false;
    function addStroke(e) {
      if (!orig) return;
      var q = posOf(e), r = (brush / 2) / W;
      var last = strokes[strokes.length - 1];
      if (last && Math.hypot(q.x - last.x, q.y - last.y) < last.r * 0.45) return;
      strokes.push({ x: q.x, y: q.y, r: r });
      renderCut();
    }
    cv.addEventListener("pointerdown", function (e) {
      if (!orig) return;
      var q = posOf(e);
      if (mode === "color") {
        var x = Math.round(q.x * (W - 1)), y = Math.round(q.y * (H - 1)), i = (y * W + x) * 4;
        if (orig.data[i + 3] < 10) return;
        key = { r: orig.data[i], g: orig.data[i + 1], b: orig.data[i + 2] };
        renderCut();
      } else if (mode === "magic") {
        magic.push({ x: q.x, y: q.y }); renderCut();
      } else {
        painting = true; addStroke(e);
        try { cv.setPointerCapture(e.pointerId); } catch (err) {}
      }
    });
    cv.addEventListener("pointermove", function (e) { if (painting) addStroke(e); });
    window.addEventListener("pointerup", function () { painting = false; });
    dlg.querySelector("#cutMode").addEventListener("click", function (e) {
      var b = e.target.closest("[data-cm]"); if (!b) return;
      mode = b.dataset.cm; syncModeUI();
    });
    dlg.querySelector("#cutTol").addEventListener("input", function () { tol = +this.value; dlg.querySelector("#cutTolO").textContent = tol; renderCut(); });
    dlg.querySelector("#cutFea").addEventListener("input", function () { fea = +this.value; dlg.querySelector("#cutFeaO").textContent = fea; renderCut(); });
    dlg.querySelector("#cutBrush").addEventListener("input", function () { brush = +this.value; dlg.querySelector("#cutBrushO").textContent = brush; });
    dlg.querySelector("#cutReset").addEventListener("click", function () { key = null; magic = []; strokes = []; renderCut(); });
    dlg.querySelector("#cutCancel").addEventListener("click", function () { dlg.remove(); });
    dlg.querySelector("#cutApply").addEventListener("click", function () {
      if (!orig) return;
      if (!key && !magic.length && !strokes.length) {
        delete layer.cut; layer.src = origSrc; render(); commit(); dlg.remove(); showToast("已恢复原图"); return;
      }
      layer.cut = { orig: origSrc, mode: mode, key: key ? { r: key.r, g: key.g, b: key.b } : null, tol: tol, fea: fea, brush: brush, magic: magic.slice(), strokes: strokes.slice() };
      layer.src = cv.toDataURL("image/png");
      render(); commit(); dlg.remove(); showToast("已抠图");
    });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.remove(); });
  }
  $("btnCutout").addEventListener("click", function () {
    var l = layerOf(sel);
    if (!l || l.type !== "sticker") { showToast("先在画布上选中一个贴纸"); return; }
    openCutout(l.id);
  });

  /* ---------- 作品库 / 草稿箱（IndexedDB） ---------- */
  var libKind = "work", dbPromise = null, memItems = [];
  function openDB() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise(function (res, rej) {
      try {
        var r = indexedDB.open("stickerStudioLib", 1);
        r.onupgradeneeded = function () { var db = r.result; if (!db.objectStoreNames.contains("items")) db.createObjectStore("items", { keyPath: "id" }); };
        r.onsuccess = function () { res(r.result); };
        r.onerror = function () { rej(r.error); };
      } catch (e) { rej(e); }
    });
    return dbPromise;
  }
  function libPut(item) {
    return openDB().then(function (db) {
      return new Promise(function (res, rej) {
        var tx = db.transaction("items", "readwrite");
        tx.objectStore("items").put(item);
        tx.oncomplete = function () { res(item); };
        tx.onerror = function () { rej(tx.error); };
      });
    }).catch(function () { memItems.push(item); return item; });
  }
  function libAll() {
    return openDB().then(function (db) {
      return new Promise(function (res, rej) {
        var q = db.transaction("items", "readonly").objectStore("items").getAll();
        q.onsuccess = function () { res(q.result || []); };
        q.onerror = function () { rej(q.error); };
      });
    }).catch(function () { return memItems.slice(); });
  }
  function libDel(id) {
    return openDB().then(function (db) {
      return new Promise(function (res, rej) {
        var tx = db.transaction("items", "readwrite");
        tx.objectStore("items").delete(id);
        tx.oncomplete = function () { res(); };
        tx.onerror = function () { rej(tx.error); };
      });
    }).catch(function () { memItems = memItems.filter(function (x) { return x.id !== id; }); });
  }
  function saveLib(kind, extra) {
    return snapshot(320, 0, false).then(function (cv) {
      var d = new Date(), pad = function (n) { return n < 10 ? "0" + n : "" + n; };
      var item = {
        id: Date.now() + "_" + Math.floor(Math.random() * 1000), kind: kind,
        name: (kind === "draft" ? "草稿 " : "作品 ") + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) + " " + pad(d.getHours()) + ":" + pad(d.getMinutes()),
        date: Date.now(), thumb: cv.toDataURL("image/jpeg", 0.82), state: clone(S)
      };
      if (extra) { item.fmt = extra.fmt; item.size = extra.size; }
      return libPut(item);
    });
  }
  function renderLib() {
    libAll().then(function (items) {
      var arr = items.filter(function (i) { return i.kind === libKind; }).sort(function (a, b) { return b.date - a.date; });
      var grid = document.getElementById("libGrid");
      if (!arr.length) {
        grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;color:var(--color-muted);font-size:13px;padding:40px 0">' + (libKind === "work" ? "还没有作品，导出后会出现在这里" : "还没有草稿，在「导出 / 保存」里选择「存入草稿箱」") + '</div>';
        return;
      }
      grid.innerHTML = arr.map(function (it) {
        return '<div class="libcard" data-id="' + it.id + '" style="background:#fff;border-radius:14px;overflow:hidden;border:1px solid var(--line);position:relative;cursor:pointer">' +
          '<img src="' + it.thumb + '" style="width:100%;aspect-ratio:1/1;object-fit:cover;display:block">' +
          '<button class="libdel" data-del="' + it.id + '" style="position:absolute;right:6px;top:6px;background:rgba(0,0,0,.55);color:#fff;border:0;border-radius:50%;width:26px;height:26px;font-size:14px;line-height:26px;padding:0">×</button>' +
          '<div style="padding:8px 10px"><div style="font-weight:700;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + it.name + '</div>' +
          '<div style="font-size:11px;color:var(--color-muted);margin-top:2px">' + (it.kind === "draft" ? "草稿 · 可继续编辑" : ((it.fmt ? it.fmt.toUpperCase() : "PNG") + (it.size ? " · " + it.size + "px" : ""))) + '</div></div></div>';
      }).join("");
    });
  }
  function openLib() { document.getElementById("lib").style.display = "flex"; renderLib(); }
  document.getElementById("btnLib").addEventListener("click", openLib);
  document.getElementById("libBack").addEventListener("click", function () { document.getElementById("lib").style.display = "none"; });
  document.getElementById("libTabs").addEventListener("click", function (e) {
    var t = e.target.closest("[data-lk]"); if (!t) return;
    libKind = t.dataset.lk;
    [].slice.call(this.children).forEach(function (b) { b.classList.toggle("on", b === t); });
    renderLib();
  });
  document.getElementById("libGrid").addEventListener("click", function (e) {
    var del = e.target.closest("[data-del]");
    if (del) {
      var delId = del.dataset.del;
      libAll().then(function (items) {
        var it = items.filter(function (x) { return x.id === delId; })[0];
        var nm = it ? it.name : "这条内容";
        var dlg = document.createElement("div");
        dlg.id = "delDlg";
        dlg.innerHTML = '<div><div class="dtitle">确认删除</div><p>确定要删除「' + nm.replace(/</g, "&lt;") + '」吗？删除后无法恢复。</p><div class="dbtns"><button id="delCancel" class="chip">取消</button><button id="delOk" class="chip on">删除</button></div></div>';
        document.body.appendChild(dlg);
        function close() { dlg.remove(); }
        dlg.querySelector("#delCancel").addEventListener("click", close);
        dlg.addEventListener("click", function (ev) { if (ev.target === dlg) close(); });
        dlg.querySelector("#delOk").addEventListener("click", function () {
          libDel(delId).then(function () { close(); renderLib(); showToast("已删除"); });
        });
      });
      return;
    }
    var card = e.target.closest(".libcard");
    if (!card) return;
    libAll().then(function (items) {
      var it = items.filter(function (x) { return x.id === card.dataset.id; })[0];
      if (!it) return;
      S = clone(it.state); sel = null; hist = [clone(S)]; hi = 0;
      syncAll(); render(); save();
      document.getElementById("lib").style.display = "none";
      showToast("已打开「" + it.name + "」");
    });
  });

  /* toast 已改为底部状态栏文字 */

  function syncFxUI() {
    [["rOpA", "oOpA", A().opacity], ["rBlur", "oBlur", A().blur], ["rGrain", "oGrain", A().grain], ["rVig", "oVig", A().vig],
     ["rLeak", "oLeak", A().leak], ["rScan", "oScan", A().scan], ["rExp", "oExp", A().exp]].forEach(function (k) { $(k[0]).value = k[2]; $(k[1]).textContent = k[2]; });
    var l = L();
    if (l) { $("rOpB").value = l.opacity; $("oOpB").textContent = l.opacity; $("rBlur2").value = l.blur; $("oBlur2").textContent = l.blur; $("rGrain2").value = l.grain; $("oGrain2").textContent = l.grain; $("rExp2").value = l.exp; $("oExp2").textContent = l.exp; $("rErSize").value = l.erSize; $("oErSize").textContent = l.erSize; $("rErHard").value = l.erHard; $("oErHard").textContent = l.erHard; }
    $("rMosSize").value = S.fx.mos.size; $("oMosSize").textContent = S.fx.mos.size;
    $("rBrush").value = S.fx.mos.brush; $("oBrush").textContent = S.fx.mos.brush;
    $("rBrushHard").value = S.fx.mos.hard; $("oBrushHard").textContent = S.fx.mos.hard;
    $("rFs").value = A().fStrength == null ? 100 : A().fStrength; $("oFs").textContent = $("rFs").value;
    if ($("filtersOne")) {
      renderFilterThumbs("filtersOne", l ? l.filter : "none", l ? l.fStrength : 100);
      $("rFsOne").value = l && l.fStrength != null ? l.fStrength : 100;
      $("oFsOne").textContent = $("rFsOne").value;
    }
    [].slice.call($("fxMode").children).forEach(function (x) { x.classList.toggle("on", x.dataset.v === S.fx.mode); });
    [].slice.call($("filters").children).forEach(function (x) { x.classList.toggle("on", x.dataset.fl === A().filter); });
    $("fxAll").hidden = S.fx.mode !== "all"; $("fxOne").hidden = S.fx.mode !== "one"; $("fxMos").hidden = S.fx.mode !== "mos"; $("fxAnim").hidden = S.fx.mode !== "anim";
    animChosen = false;
    if (S.fx.mode === "anim") { syncAnimUI(); }
    drawFrame();
  }
  function syncAll() {
    syncBg(); syncRGB(cIds, S.bg.color); syncRGB(pbIds, S.bg.patBg); syncRGB(pfIds, S.bg.patFg);
    [].slice.call($("patType").children).forEach(function (x) { x.classList.toggle("on", x.dataset.v === S.bg.pat); });
    $("pSize").value = S.bg.patSize; $("poSize").textContent = S.bg.patSize;
    $("pGap").value = S.bg.patGap; $("poGap").textContent = S.bg.patGap;
    $("pAng").value = S.bg.patAng; $("poAng").textContent = S.bg.patAng;
    if ($("pAngRow")) $("pAngRow").hidden = S.bg.pat !== "stripes";
    if (typeof renderSwatches === "function") renderSwatches();
    syncTextUI();
    syncFxUI();
  }


  function wrapGroups() {
    var root = document.getElementById("panelScroll"); if (!root) return;
    var hs = [].slice.call(root.querySelectorAll("h2")).reverse();
    hs.forEach(function (h) {
      if (!h.parentNode) return;
      var fs = document.createElement("fieldset"); fs.className = "gb";
      var lg = document.createElement("legend"); lg.textContent = h.textContent;
      fs.appendChild(lg);
      h.parentNode.insertBefore(fs, h);
      var n = fs.nextSibling;
      while (n) {
        if (n.nodeType === 1 && (n.tagName === "H2" || (n.classList && n.classList.contains("gb")))) break;
        var nx = n.nextSibling; fs.appendChild(n); n = nx;
      }
      h.parentNode.removeChild(h);
    });
  }
  function fitBoard() {
    var st = document.querySelector(".stage"), bw = document.querySelector(".bwrap");
    if (!st || !bw) return;
    var cs = getComputedStyle(st);
    var aw = st.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0);
    var ah = st.clientHeight - (parseFloat(cs.paddingTop) || 0) - (parseFloat(cs.paddingBottom) || 0);
    var side = Math.max(80, Math.min(aw, ah, 320));
    bw.style.width = Math.floor(side) + "px";
    bw.style.height = Math.floor(side) + "px";
  }
  function initPanelToggle() {
    var btn = document.getElementById("panelToggle"), pn = document.getElementById("panel");
    if (!btn || !pn) return;
    btn.addEventListener("click", function () {
      var collapsed = pn.classList.toggle("collapsed");
      btn.setAttribute("aria-expanded", collapsed ? "false" : "true");
      var t = document.getElementById("panelToggleText"); if (t) t.textContent = collapsed ? "展开面板" : "收起面板";
      fitBoard();
    });
  }
  wrapGroups(); initPanelToggle(); fitBoard(); setTimeout(fitBoard, 60);
  window.addEventListener("resize", fitBoard);
  window.addEventListener("orientationchange", fitBoard);
  if (typeof ResizeObserver !== "undefined") { new ResizeObserver(fitBoard).observe(document.querySelector(".stage")); }

  syncAll(); render(); snap();
})();
