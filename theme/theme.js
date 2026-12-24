// 由 tools/group-theme/build-theme.py 產生，不要手改
window.GROUP_THEME_CSS = ['theme/theme.css?v=6cf4decb'];

// ==== tools/group-theme/pack43/icons.js ====
// 由 convert.py 從 original/group_icons_all.json 產生，不要手改
(function(){
  const P = {
 "supernova": "<path d=\"M12 1l2.4 7.6L22 11l-7.6 2.4L12 21l-2.4-7.6L2 11l7.6-2.4z\" fill=\"{{c1}}\"/><circle cx=\"12\" cy=\"11\" r=\"2.6\" fill=\"{{c2}}\"/>",
 "snake": "<path d=\"M5 17c0-3 4-3 4-6s-4-3-4-6c0-2 2-3 5-3 4 0 6 2.5 6 5.5S11 12 11 15s4 3 4 6\" fill=\"none\" stroke=\"{{c1}}\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><circle cx=\"15.5\" cy=\"20\" r=\"1.8\" fill=\"{{c2}}\"/>",
 "bunny": "<ellipse cx=\"9\" cy=\"6.5\" rx=\"2.1\" ry=\"4.8\" fill=\"{{c1}}\"/><ellipse cx=\"15\" cy=\"6.5\" rx=\"2.1\" ry=\"4.8\" fill=\"{{c1}}\"/><circle cx=\"12\" cy=\"14.5\" r=\"5.5\" fill=\"{{c1}}\"/><circle cx=\"10.2\" cy=\"14\" r=\"0.9\" fill=\"{{c2}}\"/><circle cx=\"13.8\" cy=\"14\" r=\"0.9\" fill=\"{{c2}}\"/>",
 "camcorder": "<rect x=\"3\" y=\"7\" width=\"13\" height=\"10\" rx=\"2\" fill=\"{{c1}}\"/><path d=\"M16 10l5-2.5v9L16 14z\" fill=\"{{c2}}\"/><circle cx=\"8\" cy=\"12\" r=\"2.2\" fill=\"#fff\"/>",
 "ive-arrow": "<path d=\"M4 20L19 5M14 5h5v5\" fill=\"none\" stroke=\"{{c1}}\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 10.5c-1.2-1.6-3.8-1.2-4.2.8-.3 1.7 1.8 3.3 4.2 4.9 2.4-1.6 4.5-3.2 4.2-4.9-.4-2-3-2.4-4.2-.8z\" fill=\"{{c2}}\"/>",
 "discoball": "<circle cx=\"12\" cy=\"13\" r=\"7.5\" fill=\"{{c1}}\"/><path d=\"M12 2v3.5M6 13h12M12 5.5v15\" stroke=\"{{c2}}\" stroke-width=\"1.5\"/><circle cx=\"9.5\" cy=\"10.5\" r=\"1.1\" fill=\"#fff\"/><circle cx=\"14.5\" cy=\"15.5\" r=\"1.1\" fill=\"#fff\"/>",
 "radish": "<path d=\"M12 3c-1.5 2-1.5 4 0 5 1.5-1 1.5-3 0-5zm-3.5 1.5c.2 1.8 1.4 3 3 3.3-.6-1.6-1.6-2.8-3-3.3zm7 0c-1.4.5-2.4 1.7-3 3.3 1.6-.3 2.8-1.5 3-3.3z\" fill=\"{{c1}}\"/><path d=\"M7.5 11.5c0-2.5 2-4 4.5-4s4.5 1.5 4.5 4c0 4.5-3.2 8.5-4.5 10-1.3-1.5-4.5-5.5-4.5-10z\" fill=\"{{c2}}\" stroke=\"#1C1C1C\" stroke-width=\"1.3\"/>",
 "piano": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\" fill=\"#fff\" stroke=\"{{c1}}\" stroke-width=\"1.8\"/><path d=\"M8 5v8M12 5v8M16 5v8\" stroke=\"{{c1}}\" stroke-width=\"2.6\"/><path d=\"M9 13v6M15 13v6\" stroke=\"{{c2}}\" stroke-width=\"1.2\"/>",
 "hammer": "<rect x=\"11\" y=\"10\" width=\"2.4\" height=\"11\" rx=\"1\" fill=\"{{c2}}\"/><path d=\"M5 7c0-2 2-3.5 3.5-2l3.5 3 3.5-3C17 3.5 19 5 19 7c0 2.5-3.5 4.5-7 6-3.5-1.5-7-3.5-7-6z\" fill=\"{{c1}}\"/>",
 "crown": "<path d=\"M3 18L5 7l4.5 5L12 5l2.5 7L19 7l2 11z\" fill=\"{{c1}}\"/><rect x=\"4\" y=\"18.5\" width=\"16\" height=\"2.2\" rx=\"1\" fill=\"{{c2}}\"/>",
 "gem": "<polygon points=\"7,4 17,4 21,10 12,21 3,10\" fill=\"{{c1}}\"/><polygon points=\"7,4 17,4 12,10\" fill=\"{{c2}}\"/>",
 "hat": "<path d=\"M7 14l1.5-7 3.5 1.5L15.5 7 17 14z\" fill=\"{{c1}}\"/><ellipse cx=\"12\" cy=\"15\" rx=\"9.5\" ry=\"2.6\" fill=\"{{c2}}\"/>",
 "qcard": "<rect x=\"5\" y=\"3\" width=\"14\" height=\"18\" rx=\"2\" fill=\"{{c1}}\"/><path d=\"M12 8l3 4-3 4-3-4z\" fill=\"{{c2}}\"/>",
 "lion": "<circle cx=\"12\" cy=\"12\" r=\"8\" fill=\"{{c1}}\"/><circle cx=\"12\" cy=\"12.5\" r=\"4.8\" fill=\"{{c2}}\"/>",
 "candy": "<circle cx=\"12\" cy=\"12\" r=\"5\" fill=\"{{c1}}\"/><path d=\"M4 8l4 4-4 4zM20 8l-4 4 4 4z\" fill=\"{{c2}}\"/>",
 "lollipop": "<rect x=\"11\" y=\"13\" width=\"2\" height=\"9\" rx=\"1\" fill=\"{{c2}}\"/><circle cx=\"12\" cy=\"9\" r=\"5.5\" fill=\"{{c1}}\"/><path d=\"M12 6a3 3 0 0 1 3 3\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>",
 "whale": "<path d=\"M3 13c0-3.5 3.5-6 8-6 4 0 7 2 8 5 1.5-1 2.5-2.5 3-4-0.5 3-2 5-3.5 6 0 2.5-2.5 4.5-7 4.5C6.5 18.5 3 16.5 3 13z\" fill=\"{{c1}}\"/><circle cx=\"7.5\" cy=\"12\" r=\"1\" fill=\"{{c2}}\"/>",
 "wave": "<path d=\"M2 14c3-3 5-3 8 0s5 3 8 0 3-3 4-2\" fill=\"none\" stroke=\"{{c1}}\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M2 18c3-3 5-3 8 0s5 3 8 0\" fill=\"none\" stroke=\"{{c2}}\" stroke-width=\"2\" stroke-linecap=\"round\"/>",
 "horns": "<path d=\"M5 17C4 11 6 5 9 3c-1 4 0 8 3 9 3-1 4-5 3-9 3 2 5 8 4 14-2 2-12 2-14 0z\" fill=\"{{c1}}\"/><circle cx=\"12\" cy=\"15\" r=\"2.2\" fill=\"{{c2}}\"/>",
 "chain": "<rect x=\"3\" y=\"8\" width=\"9\" height=\"6\" rx=\"3\" fill=\"none\" stroke=\"{{c1}}\" stroke-width=\"2.2\"/><rect x=\"12\" y=\"10\" width=\"9\" height=\"6\" rx=\"3\" fill=\"none\" stroke=\"{{c2}}\" stroke-width=\"2.2\"/>",
 "magnet": "<path d=\"M6 5v7a6 6 0 0 0 12 0V5h-3.5v7a2.5 2.5 0 0 1-5 0V5z\" fill=\"{{c1}}\"/><rect x=\"6\" y=\"4\" width=\"3.5\" height=\"3\" fill=\"{{c2}}\"/><rect x=\"14.5\" y=\"4\" width=\"3.5\" height=\"3\" fill=\"{{c2}}\"/>",
 "cat": "<path d=\"M5 10L6 4l4 3h4l4-3 1 6c0 4.5-3 8-7 8s-7-3.5-7-8z\" fill=\"{{c1}}\"/><circle cx=\"9.5\" cy=\"12\" r=\"1.1\" fill=\"{{c2}}\"/><circle cx=\"14.5\" cy=\"12\" r=\"1.1\" fill=\"{{c2}}\"/>",
 "icecream": "<circle cx=\"12\" cy=\"8.5\" r=\"4.8\" fill=\"{{c1}}\"/><path d=\"M8 12l4 9 4-9z\" fill=\"{{c2}}\"/>",
 "cherry": "<path d=\"M12 4c-2 4-4 7-4 10M12 4c2 4 4 7 4 10\" fill=\"none\" stroke=\"{{c2}}\" stroke-width=\"1.8\"/><circle cx=\"7.5\" cy=\"16.5\" r=\"3.5\" fill=\"{{c1}}\"/><circle cx=\"16.5\" cy=\"16.5\" r=\"3.5\" fill=\"{{c1}}\"/>",
 "ring": "<circle cx=\"12\" cy=\"11\" r=\"6.5\" fill=\"none\" stroke=\"{{c1}}\" stroke-width=\"2.6\"/><circle cx=\"12\" cy=\"11\" r=\"2.2\" fill=\"{{c2}}\"/><rect x=\"11\" y=\"17.5\" width=\"2\" height=\"4.5\" rx=\"1\" fill=\"{{c2}}\"/>",
 "sneaker": "<path d=\"M3 16h18v2.5H3z\" fill=\"{{c2}}\"/><path d=\"M4 15l2-6 4 2 4-3 6 4v3z\" fill=\"{{c1}}\"/>",
 "claw": "<path d=\"M5 4l3 16M11 3l2 18M17 5l1 15\" fill=\"none\" stroke=\"{{c1}}\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>",
 "blossom": "<circle cx=\"12\" cy=\"7\" r=\"3\" fill=\"{{c1}}\"/><circle cx=\"17\" cy=\"11\" r=\"3\" fill=\"{{c1}}\"/><circle cx=\"15\" cy=\"17\" r=\"3\" fill=\"{{c1}}\"/><circle cx=\"9\" cy=\"17\" r=\"3\" fill=\"{{c1}}\"/><circle cx=\"7\" cy=\"11\" r=\"3\" fill=\"{{c1}}\"/><circle cx=\"12\" cy=\"12\" r=\"2.2\" fill=\"{{c2}}\"/>",
 "note": "<path d=\"M9 17V6l10-2v11\" fill=\"none\" stroke=\"{{c1}}\" stroke-width=\"2.2\"/><circle cx=\"7\" cy=\"17\" r=\"2.8\" fill=\"{{c2}}\"/><circle cx=\"17\" cy=\"15\" r=\"2.8\" fill=\"{{c2}}\"/>",
 "rose": "<circle cx=\"12\" cy=\"10\" r=\"5.5\" fill=\"{{c1}}\"/><path d=\"M9 9a3 3 0 0 1 6 0c0 2-3 3-3 3s-3-1-3-3z\" fill=\"{{c2}}\"/><path d=\"M12 15.5V21\" stroke=\"{{c2}}\" stroke-width=\"2\" stroke-linecap=\"round\"/>",
 "sparkle": "<path d=\"M12 2l2 7 7 2-7 2-2 7-2-7-7-2 7-2z\" fill=\"{{c1}}\"/><circle cx=\"18\" cy=\"6\" r=\"1.4\" fill=\"{{c2}}\"/>",
 "butterfly": "<path d=\"M12 12C9 6 4 5 4 9s4 5 8 3c4 2 8 1 8-3s-5-3-8 3zM12 13c-3 1-6 4-4 7s4-3 4-7c0 4 2 10 4 7s-1-6-4-7z\" fill=\"{{c1}}\"/><rect x=\"11.2\" y=\"7\" width=\"1.6\" height=\"10\" rx=\"0.8\" fill=\"{{c2}}\"/>",
 "moon": "<path d=\"M15.5 4.5A8 8 0 1 0 19.5 16.5 6.5 6.5 0 0 1 15.5 4.5z\" fill=\"{{c1}}\"/><circle cx=\"17\" cy=\"7\" r=\"1.2\" fill=\"{{c2}}\"/>",
 "heart": "<path d=\"M12 20s-7-4.5-8.5-9A4.8 4.8 0 0 1 12 7.2 4.8 4.8 0 0 1 20.5 11C19 15.5 12 20 12 20z\" fill=\"{{c1}}\"/><circle cx=\"9.2\" cy=\"9.5\" r=\"1.1\" fill=\"{{c2}}\"/>",
 "lips": "<path d=\"M3 12c3-4 6-4 9-1.5 3-2.5 6-2.5 9 1.5-2.5 4.5-6 6-9 6s-6.5-1.5-9-6z\" fill=\"{{c1}}\"/><path d=\"M5 12c3 1.2 11 1.2 14 0\" fill=\"none\" stroke=\"{{c2}}\" stroke-width=\"1.5\" stroke-linecap=\"round\"/>",
 "card": "<rect x=\"5\" y=\"3\" width=\"14\" height=\"18\" rx=\"2\" fill=\"{{c1}}\"/><rect x=\"7.5\" y=\"6\" width=\"9\" height=\"8\" rx=\"1\" fill=\"{{c2}}\"/>",
 "bubble": "<circle cx=\"10\" cy=\"13\" r=\"6\" fill=\"none\" stroke=\"{{c1}}\" stroke-width=\"2\"/><circle cx=\"17.5\" cy=\"7.5\" r=\"3\" fill=\"none\" stroke=\"{{c2}}\" stroke-width=\"1.8\"/><circle cx=\"8\" cy=\"11\" r=\"1.2\" fill=\"{{c1}}\"/>",
 "cupid": "<path d=\"M12 18s-5.5-3.5-6.5-7a3.8 3.8 0 0 1 6.5-2.8A3.8 3.8 0 0 1 18.5 11c-1 3.5-6.5 7-6.5 7z\" fill=\"{{c1}}\"/><path d=\"M3 19L21 5M17 5h4v4\" fill=\"none\" stroke=\"{{c2}}\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>",
 "star": "<path d=\"M12 2.5l2.8 6 6.5.8-4.8 4.5 1.3 6.4L12 17l-5.8 3.2 1.3-6.4-4.8-4.5 6.5-.8z\" fill=\"{{c1}}\"/><circle cx=\"12\" cy=\"12\" r=\"2\" fill=\"{{c2}}\"/>",
 "teddy": "<circle cx=\"7\" cy=\"7.5\" r=\"2.8\" fill=\"{{c1}}\"/><circle cx=\"17\" cy=\"7.5\" r=\"2.8\" fill=\"{{c1}}\"/><circle cx=\"12\" cy=\"13\" r=\"6.2\" fill=\"{{c1}}\"/><circle cx=\"12\" cy=\"14.5\" r=\"2.5\" fill=\"{{c2}}\"/>",
 "panda": "<circle cx=\"7\" cy=\"7\" r=\"2.5\" fill=\"{{c2}}\"/><circle cx=\"17\" cy=\"7\" r=\"2.5\" fill=\"{{c2}}\"/><circle cx=\"12\" cy=\"13\" r=\"6.5\" fill=\"{{c1}}\" stroke=\"{{c2}}\" stroke-width=\"1.5\"/><circle cx=\"9.5\" cy=\"12\" r=\"1.4\" fill=\"{{c2}}\"/><circle cx=\"14.5\" cy=\"12\" r=\"1.4\" fill=\"{{c2}}\"/>",
 "wings": "<path d=\"M12 13C8 7 3 6 2 10c2 2 5 4 10 3zM12 13c4-6 9-7 10-3-2 2-5 4-10 3z\" fill=\"{{c1}}\"/><circle cx=\"12\" cy=\"7\" r=\"2.2\" fill=\"none\" stroke=\"{{c2}}\" stroke-width=\"1.6\"/>",
 "halo": "<ellipse cx=\"12\" cy=\"9\" rx=\"7.5\" ry=\"3\" fill=\"none\" stroke=\"{{c1}}\" stroke-width=\"2.2\"/><circle cx=\"12\" cy=\"15\" r=\"2\" fill=\"{{c2}}\"/>",
 "stopwatch": "<rect x=\"10\" y=\"2.5\" width=\"4\" height=\"2\" rx=\"1\" fill=\"{{c2}}\"/><circle cx=\"12\" cy=\"13\" r=\"7.5\" fill=\"none\" stroke=\"{{c1}}\" stroke-width=\"2.2\"/><path d=\"M12 9v4.5l3 2\" fill=\"none\" stroke=\"{{c2}}\" stroke-width=\"2\" stroke-linecap=\"round\"/>",
 "volume": "<rect x=\"4\" y=\"13\" width=\"3\" height=\"7\" fill=\"{{c1}}\"/><rect x=\"10.5\" y=\"8\" width=\"3\" height=\"12\" fill=\"{{c2}}\"/><rect x=\"17\" y=\"4\" width=\"3\" height=\"16\" fill=\"{{c1}}\"/>",
 "drum": "<ellipse cx=\"12\" cy=\"9\" rx=\"8\" ry=\"3.5\" fill=\"{{c2}}\"/><path d=\"M4 9v7c0 2 3.6 3.5 8 3.5s8-1.5 8-3.5V9\" fill=\"{{c1}}\"/><path d=\"M6 12l4 5M18 12l-4 5\" stroke=\"{{c2}}\" stroke-width=\"1.4\"/>",
 "gradcap": "<polygon points=\"12,5 22,10 12,15 2,10\" fill=\"{{c1}}\"/><path d=\"M6 12v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5\" fill=\"{{c2}}\"/>",
 "umbrella": "<path d=\"M3 13a9 9 0 0 1 18 0z\" fill=\"{{c1}}\"/><path d=\"M12 13v6a2 2 0 0 1-4 0\" fill=\"none\" stroke=\"{{c2}}\" stroke-width=\"2\" stroke-linecap=\"round\"/>",
 "bolt": "<polygon points=\"13,2 5,13 11,13 10,22 19,10 13,10\" fill=\"{{c1}}\"/>",
 "cassette": "<rect x=\"3\" y=\"6\" width=\"18\" height=\"12\" rx=\"2\" fill=\"{{c1}}\"/><circle cx=\"8.5\" cy=\"12\" r=\"2\" fill=\"{{c2}}\"/><circle cx=\"15.5\" cy=\"12\" r=\"2\" fill=\"{{c2}}\"/>",
 "sun": "<circle cx=\"12\" cy=\"12\" r=\"5\" fill=\"{{c1}}\"/><path d=\"M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1\" stroke=\"{{c2}}\" stroke-width=\"2\" stroke-linecap=\"round\"/>",
 "clover": "<circle cx=\"9\" cy=\"9\" r=\"3.4\" fill=\"{{c1}}\"/><circle cx=\"15\" cy=\"9\" r=\"3.4\" fill=\"{{c2}}\"/><circle cx=\"9\" cy=\"15\" r=\"3.4\" fill=\"{{c2}}\"/><circle cx=\"15\" cy=\"15\" r=\"3.4\" fill=\"{{c1}}\"/><path d=\"M12 15v6\" stroke=\"{{c2}}\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>",
 "key": "<circle cx=\"7.5\" cy=\"12\" r=\"4.2\" fill=\"none\" stroke=\"{{c1}}\" stroke-width=\"2.2\"/><path d=\"M11.5 12H21v3M17 12v2.5\" fill=\"none\" stroke=\"{{c2}}\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>",
 "pixel": "<rect x=\"4\" y=\"4\" width=\"6\" height=\"6\" fill=\"{{c1}}\"/><rect x=\"14\" y=\"4\" width=\"6\" height=\"6\" fill=\"{{c2}}\"/><rect x=\"9\" y=\"9\" width=\"6\" height=\"6\" fill=\"{{c1}}\"/><rect x=\"4\" y=\"14\" width=\"6\" height=\"6\" fill=\"{{c2}}\"/><rect x=\"14\" y=\"14\" width=\"6\" height=\"6\" fill=\"{{c1}}\"/>",
 "planet": "<circle cx=\"12\" cy=\"12\" r=\"5.5\" fill=\"{{c1}}\"/><ellipse cx=\"12\" cy=\"12\" rx=\"10\" ry=\"3.2\" transform=\"rotate(-22 12 12)\" fill=\"none\" stroke=\"{{c2}}\" stroke-width=\"1.8\"/>",
 "letter": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2.5\" fill=\"{{c1}}\"/><path d=\"M4 6l8 7 8-7\" fill=\"none\" stroke=\"{{c2}}\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
 "ive-discoball": "<circle cx=\"12\" cy=\"12\" r=\"8\" fill=\"{{c1}}\"/><path d=\"M5 9h14M4.5 12h15M5 15h14M9 4.5v15M12 4v16M15 4.5v15\" stroke=\"{{c2}}\" stroke-width=\"1.2\" fill=\"none\"/><polygon points=\"12,1 13,3 15,3.5 13,4 12,6 11,4 9,3.5 11,3\" fill=\"{{c2}}\"/>",
 "bp-crown": "<path d=\"M3 18L5 7l4.5 4.5L12 5l2.5 6.5L19 7l2 11z\" fill=\"{{c1}}\" stroke=\"{{c2}}\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><circle cx=\"12\" cy=\"14\" r=\"1.6\" fill=\"{{c2}}\"/><rect x=\"4\" y=\"19\" width=\"16\" height=\"2\" rx=\"1\" fill=\"{{c2}}\"/>",
 "lsf-wing": "<path d=\"M3 16C5 9 11 5 20 4c-2 3-4 5-7 6 3 0 6 1 8 2-3 2-6 3-9 3 2 1 4 2 6 3-5 1-10 0-15-2z\" fill=\"{{c1}}\"/><path d=\"M4 17l14-9\" stroke=\"{{c2}}\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>",
 "lsf-arch": "<polygon points=\"12,3 21,20 3,20\" fill=\"none\" stroke=\"{{c1}}\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><polygon points=\"12,9 16.5,18 7.5,18\" fill=\"{{c2}}\"/>",
 "illit-wand": "<path d=\"M4 20l10-10\" stroke=\"{{c2}}\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><polygon points=\"16,3 17.8,6.5 21.5,7 18.8,9.6 19.5,13.5 16,11.6 12.5,13.5 13.2,9.6 10.5,7 14.2,6.5\" fill=\"{{c1}}\"/>",
 "meovv-eye": "<path d=\"M2 12c3-5 7-7 10-7s7 2 10 7c-3 5-7 7-10 7s-7-2-10-7z\" fill=\"{{c2}}\" stroke=\"{{c1}}\" stroke-width=\"1.6\"/><ellipse cx=\"12\" cy=\"12\" rx=\"1.6\" ry=\"5\" fill=\"{{c1}}\"/>",
 "qwer-keycap": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"4\" fill=\"{{c1}}\" stroke=\"{{c2}}\" stroke-width=\"1.8\"/><circle cx=\"12\" cy=\"11.5\" r=\"3.6\" fill=\"none\" stroke=\"{{c2}}\" stroke-width=\"2\"/><path d=\"M13.5 13.5l2.5 2.5\" stroke=\"{{c2}}\" stroke-width=\"2\" stroke-linecap=\"round\"/>",
 "qwer-pick": "<path d=\"M12 21C7 16 4 11 5 6.5 5.8 3.5 18.2 3.5 19 6.5c1 4.5-2 9.5-7 14.5z\" fill=\"{{c1}}\"/><path d=\"M8 9h8M9 12h6\" stroke=\"{{c2}}\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>",
 "izone-wand": "<circle cx=\"12\" cy=\"8.5\" r=\"5.5\" fill=\"none\" stroke=\"{{c1}}\" stroke-width=\"2\"/><polygon points=\"12,5 14,8.5 12,12 10,8.5\" fill=\"{{c2}}\"/><path d=\"M12 14v7M9.5 18h5\" stroke=\"{{c1}}\" stroke-width=\"2\" stroke-linecap=\"round\"/>",
 "izone-star8": "<path d=\"M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1\" stroke=\"{{c1}}\" stroke-width=\"2\" stroke-linecap=\"round\"/><circle cx=\"12\" cy=\"12\" r=\"3\" fill=\"{{c2}}\"/>",
 "gfriend-yugu": "<circle cx=\"12\" cy=\"8.5\" r=\"5.5\" fill=\"{{c2}}\" stroke=\"{{c1}}\" stroke-width=\"1.8\"/><path d=\"M12 10.8s-2.5-1.6-2.5-3.2c0-.9.7-1.5 1.5-1.5.5 0 .9.3 1 .7.1-.4.5-.7 1-.7.8 0 1.5.6 1.5 1.5 0 1.6-2.5 3.2-2.5 3.2z\" fill=\"{{c1}}\"/><rect x=\"10.2\" y=\"14\" width=\"3.6\" height=\"7\" rx=\"1.5\" fill=\"{{c1}}\"/>",
 "gfriend-hourglass": "<path d=\"M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9h10c0-5-5-6-5-9s5-4 5-9z\" fill=\"none\" stroke=\"{{c1}}\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><polygon points=\"9,19 15,19 12,15\" fill=\"{{c2}}\"/>",
 "gg-heartcrown": "<path d=\"M12 19s-6.5-4.2-6.5-8.5C5.5 8 7.5 6.5 9.6 6.5c1.2 0 2 .6 2.4 1.3.4-.7 1.2-1.3 2.4-1.3 2.1 0 4.1 1.5 4.1 4 0 4.3-6.5 8.5-6.5 8.5z\" fill=\"{{c1}}\"/><path d=\"M8.5 5.5L9.5 3l2.5 1.5L14.5 3l1 2.5z\" fill=\"{{c2}}\"/>",
 "gg-ribbon": "<path d=\"M12 12c-4-4-8-3-8 0s4 4 8 0zm0 0c4-4 8-3 8 0s-4 4-8 0z\" fill=\"{{c1}}\"/><path d=\"M12 12l-4 7M12 12l4 7\" stroke=\"{{c2}}\" stroke-width=\"2\" stroke-linecap=\"round\"/>",
 "exid-updown": "<path d=\"M8 19V5M8 5l-3.5 3.5M8 5l3.5 3.5\" fill=\"none\" stroke=\"{{c1}}\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M16 5v14M16 19l-3.5-3.5M16 19l3.5-3.5\" fill=\"none\" stroke=\"{{c2}}\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
 "exid-eclipse": "<circle cx=\"12\" cy=\"12\" r=\"7.5\" fill=\"none\" stroke=\"{{c1}}\" stroke-width=\"2.4\"/><circle cx=\"13.5\" cy=\"11.5\" r=\"5\" fill=\"{{c2}}\"/>",
 "triples-objekt": "<rect x=\"5\" y=\"2.5\" width=\"14\" height=\"19\" rx=\"2\" fill=\"none\" stroke=\"{{c1}}\" stroke-width=\"2\"/><path d=\"M8 7h8M8 10h5M13.5 15c0-1.4-3-1.4-3 0s3 1.2 3 2.6-3 1.4-3 0\" stroke=\"{{c2}}\" stroke-width=\"1.8\" stroke-linecap=\"round\" fill=\"none\"/>",
 "triples-orbit": "<ellipse cx=\"12\" cy=\"12\" rx=\"9\" ry=\"4\" transform=\"rotate(-30 12 12)\" fill=\"none\" stroke=\"{{c1}}\" stroke-width=\"1.8\"/><ellipse cx=\"12\" cy=\"12\" rx=\"9\" ry=\"4\" transform=\"rotate(30 12 12)\" fill=\"none\" stroke=\"{{c2}}\" stroke-width=\"1.8\"/><circle cx=\"12\" cy=\"12\" r=\"2.2\" fill=\"{{c1}}\"/>",
 "fromis-soda": "<circle cx=\"9\" cy=\"14\" r=\"4.5\" fill=\"{{c1}}\"/><circle cx=\"16\" cy=\"9\" r=\"3\" fill=\"{{c2}}\"/><circle cx=\"15\" cy=\"17\" r=\"2\" fill=\"{{c2}}\"/><circle cx=\"8\" cy=\"6.5\" r=\"1.8\" fill=\"{{c1}}\"/>",
 "fromis-ticket": "<path d=\"M3 8h18v2.5a1.5 1.5 0 0 0 0 3V16H3v-2.5a1.5 1.5 0 0 0 0-3z\" fill=\"{{c1}}\"/><circle cx=\"12\" cy=\"12\" r=\"2\" fill=\"{{c2}}\"/>",
 "ff-cupid": "<path d=\"M12 18s-5.5-3.5-6.5-7a3.8 3.8 0 0 1 6.5-2.8A3.8 3.8 0 0 1 18.5 11c-1 3.5-6.5 7-6.5 7z\" fill=\"{{c1}}\"/><path d=\"M3 19L21 5M17 5h4v4\" fill=\"none\" stroke=\"{{c2}}\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>",
 "ff-twinorbit": "<circle cx=\"9.5\" cy=\"12\" r=\"5\" fill=\"none\" stroke=\"{{c1}}\" stroke-width=\"2\"/><circle cx=\"14.5\" cy=\"12\" r=\"5\" fill=\"none\" stroke=\"{{c2}}\" stroke-width=\"2\"/>",
 "kiof-lipstick": "<rect x=\"8.5\" y=\"12\" width=\"7\" height=\"9\" rx=\"1.2\" fill=\"{{c2}}\"/><path d=\"M9.5 12V6l5-2.5V12z\" fill=\"{{c1}}\"/><rect x=\"8\" y=\"14.5\" width=\"8\" height=\"1.6\" fill=\"{{c1}}\"/>",
 "kiof-kissmark": "<path d=\"M3 12c3-3 6-3 9-1 3-2 6-2 9 1-3 3-6 4-9 4s-6-1-9-4z\" fill=\"{{c1}}\"/><path d=\"M5 13c2.5 2 4.5 2.5 7 2.5s4.5-.5 7-2.5\" stroke=\"{{c2}}\" stroke-width=\"1.4\" fill=\"none\"/>",
 "stayc-balloon": "<ellipse cx=\"12\" cy=\"9.5\" rx=\"6\" ry=\"7.2\" fill=\"{{c1}}\"/><path d=\"M12 16.8l-1.5 2h3z\" fill=\"{{c2}}\"/><path d=\"M12 18.8c-1.5 1.5 1.5 2.5 0 4\" fill=\"none\" stroke=\"{{c2}}\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>",
 "stayc-teddy": "<circle cx=\"7\" cy=\"7.5\" r=\"2.8\" fill=\"{{c1}}\"/><circle cx=\"17\" cy=\"7.5\" r=\"2.8\" fill=\"{{c1}}\"/><circle cx=\"12\" cy=\"13\" r=\"6.2\" fill=\"{{c1}}\"/><circle cx=\"12\" cy=\"14.5\" r=\"2.5\" fill=\"{{c2}}\"/>",
 "apink-strawberry": "<path d=\"M12 20c-4.5-1.8-6.5-6-5.5-9.5.6-2 3-3 5.5-3s4.9 1 5.5 3c1 3.5-1 7.7-5.5 9.5z\" fill=\"{{c1}}\"/><path d=\"M8.5 7.5L12 4l3.5 3.5\" fill=\"none\" stroke=\"{{c2}}\" stroke-width=\"2\" stroke-linecap=\"round\"/><circle cx=\"10\" cy=\"12\" r=\"0.9\" fill=\"{{c2}}\"/><circle cx=\"14\" cy=\"12\" r=\"0.9\" fill=\"{{c2}}\"/><circle cx=\"12\" cy=\"15.5\" r=\"0.9\" fill=\"{{c2}}\"/>",
 "clc-tarot": "<rect x=\"5\" y=\"2.5\" width=\"14\" height=\"19\" rx=\"2\" fill=\"none\" stroke=\"{{c1}}\" stroke-width=\"1.8\"/><path d=\"M13.5 7.5a4.5 4.5 0 1 0 0 9 3.5 3.5 0 1 1 0-9z\" fill=\"{{c2}}\"/>",
 "clc-crystal": "<polygon points=\"12,2 18,9 15,21 9,21 6,9\" fill=\"{{c1}}\" stroke=\"{{c2}}\" stroke-width=\"1.4\"/><path d=\"M6 9h12M12 2v19\" stroke=\"{{c2}}\" stroke-width=\"1.2\"/>",
 "aoa-wings": "<path d=\"M12 13C8 7 3 6 2 10c2 2 5 4 10 3zM12 13c4-6 9-7 10-3-2 2-5 4-10 3z\" fill=\"{{c1}}\"/><circle cx=\"12\" cy=\"7\" r=\"2.2\" fill=\"none\" stroke=\"{{c2}}\" stroke-width=\"1.6\"/>",
 "aoa-halo": "<ellipse cx=\"12\" cy=\"9\" rx=\"7.5\" ry=\"3\" fill=\"none\" stroke=\"{{c1}}\" stroke-width=\"2.2\"/><circle cx=\"12\" cy=\"15\" r=\"2\" fill=\"{{c2}}\"/>",
 "2ne1-spade": "<path d=\"M12 3C8 7.5 4.5 10 4.5 13.5c0 2.3 1.8 4 4 4 1.3 0 2.5-.6 3.5-1.6 1 1 2.2 1.6 3.5 1.6 2.2 0 4-1.7 4-4C19.5 10 16 7.5 12 3z\" fill=\"{{c1}}\"/><path d=\"M12 16v5M9 21h6\" stroke=\"{{c2}}\" stroke-width=\"2\" stroke-linecap=\"round\"/>",
 "2ne1-megaphone": "<path d=\"M4 10v4l13 4V6L4 10z\" fill=\"{{c1}}\"/><path d=\"M7 15l2 5h2.5l-1.5-4.5\" fill=\"{{c2}}\"/><path d=\"M19 9l2-1.5M19 12h3M19 15l2 1.5\" stroke=\"{{c2}}\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>",
 "ioi-crystal": "<polygon points=\"12,3 20,10 12,21 4,10\" fill=\"{{c1}}\"/><polygon points=\"12,3 16,10 12,21 8,10\" fill=\"{{c2}}\" opacity=\"0.7\"/>",
 "ioi-umbrella": "<path d=\"M3 13a9 9 0 0 1 18 0z\" fill=\"{{c1}}\"/><path d=\"M12 13v6a2 2 0 0 1-4 0\" fill=\"none\" stroke=\"{{c2}}\" stroke-width=\"2\" stroke-linecap=\"round\"/>",
 "fx-doublebolt": "<polygon points=\"10,2 4,12 9,12 8,21 15,10 10,10\" fill=\"{{c1}}\"/><polygon points=\"16,4 11,13 15,13 14,22 20,12 16,12\" fill=\"{{c2}}\"/>",
 "kara-mic": "<rect x=\"9\" y=\"3\" width=\"6\" height=\"10\" rx=\"3\" fill=\"{{c1}}\"/><path d=\"M6.5 11a5.5 5.5 0 0 0 11 0M12 16.5V21M9 21h6\" fill=\"none\" stroke=\"{{c2}}\" stroke-width=\"2\" stroke-linecap=\"round\"/>",
 "kara-heel": "<path d=\"M4 17l5-6 6 5h5c1 0 1.5.8 1.5 1.5V19H4z\" fill=\"{{c1}}\"/><path d=\"M4 17v2.5M6 17v2.5\" stroke=\"{{c2}}\" stroke-width=\"2\" stroke-linecap=\"round\"/>",
 "missa-heel": "<path d=\"M4 7l5 10h11c1.2 0 1.5 1.2 1.5 2H8.5L3.5 9z\" fill=\"{{c1}}\"/><path d=\"M4.5 13v6\" stroke=\"{{c2}}\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>",
 "missa-spotlight": "<polygon points=\"10,4 14,4 20,20 4,20\" fill=\"{{c1}}\" opacity=\"0.75\"/><rect x=\"8.5\" y=\"2.5\" width=\"7\" height=\"3\" rx=\"1\" fill=\"{{c2}}\"/>",
 "sistar-surfboard": "<path d=\"M12 2c3.5 3.5 4.5 8 4 13-.3 3-2 5.5-4 6.5-2-1-3.7-3.5-4-6.5-.5-5 .5-9.5 4-13z\" fill=\"{{c1}}\"/><path d=\"M12 3.5v16.5\" stroke=\"{{c2}}\" stroke-width=\"2\" stroke-linecap=\"round\"/>",
 "sistar-hibiscus": "<circle cx=\"12\" cy=\"6.5\" r=\"3.5\" fill=\"{{c1}}\"/><circle cx=\"17.2\" cy=\"10.3\" r=\"3.5\" fill=\"{{c1}}\"/><circle cx=\"15.2\" cy=\"16.5\" r=\"3.5\" fill=\"{{c1}}\"/><circle cx=\"8.8\" cy=\"16.5\" r=\"3.5\" fill=\"{{c1}}\"/><circle cx=\"6.8\" cy=\"10.3\" r=\"3.5\" fill=\"{{c1}}\"/><circle cx=\"12\" cy=\"12\" r=\"2.6\" fill=\"{{c2}}\"/>",
 "tara-glasses": "<rect x=\"2.5\" y=\"9\" width=\"8\" height=\"6\" rx=\"2.5\" fill=\"{{c1}}\" stroke=\"{{c2}}\" stroke-width=\"1.6\"/><rect x=\"13.5\" y=\"9\" width=\"8\" height=\"6\" rx=\"2.5\" fill=\"{{c1}}\" stroke=\"{{c2}}\" stroke-width=\"1.6\"/><path d=\"M10.5 11.5h3\" stroke=\"{{c2}}\" stroke-width=\"2\"/>",
 "tara-vinyl": "<circle cx=\"12\" cy=\"12\" r=\"8.5\" fill=\"{{c1}}\"/><circle cx=\"12\" cy=\"12\" r=\"5\" fill=\"none\" stroke=\"{{c2}}\" stroke-width=\"1.2\"/><circle cx=\"12\" cy=\"12\" r=\"2.4\" fill=\"{{c2}}\"/>",
 "rescene-perfume": "<rect x=\"9.5\" y=\"3\" width=\"5\" height=\"3.2\" rx=\"0.8\" fill=\"{{c2}}\"/><rect x=\"6\" y=\"7.5\" width=\"12\" height=\"13\" rx=\"4\" fill=\"{{c1}}\"/><rect x=\"8.5\" y=\"11\" width=\"7\" height=\"5\" rx=\"1\" fill=\"{{c2}}\"/>",
 "rescene-ribbon": "<path d=\"M12 4c4 0 6 3 4 6-2 3-8 4-8 8 0 2 2 3 4 3\" fill=\"none\" stroke=\"{{c1}}\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><polygon points=\"12,9 13.5,11.5 16,12 13.5,12.5 12,15 10.5,12.5 8,12 10.5,11.5\" fill=\"{{c2}}\"/>",
 "h1key-rose": "<circle cx=\"12\" cy=\"8.5\" r=\"4.8\" fill=\"{{c1}}\"/><path d=\"M10 8.5c1-1.5 3-1.5 4 0M12 13.3V21M12 16l3-1.8M12 18.5l-3-1.5\" fill=\"none\" stroke=\"{{c2}}\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>",
 "h1key-keyhole": "<rect x=\"5\" y=\"3\" width=\"14\" height=\"18\" rx=\"3\" fill=\"none\" stroke=\"{{c1}}\" stroke-width=\"2\"/><circle cx=\"12\" cy=\"10\" r=\"2.6\" fill=\"{{c2}}\"/><path d=\"M11 12l-1 5h4l-1-5z\" fill=\"{{c2}}\"/>",
 "h2h-cloverheart": "<circle cx=\"9\" cy=\"8.5\" r=\"3.4\" fill=\"{{c1}}\"/><circle cx=\"15\" cy=\"8.5\" r=\"3.4\" fill=\"{{c2}}\"/><circle cx=\"9\" cy=\"14.5\" r=\"3.4\" fill=\"{{c2}}\"/><circle cx=\"15\" cy=\"14.5\" r=\"3.4\" fill=\"{{c1}}\"/><path d=\"M12 16v5\" stroke=\"{{c1}}\" stroke-width=\"2\" stroke-linecap=\"round\"/>",
 "h2h-lock": "<path d=\"M8 10V7a4 4 0 0 1 8 0v3\" fill=\"none\" stroke=\"{{c2}}\" stroke-width=\"2\"/><rect x=\"5.5\" y=\"10\" width=\"13\" height=\"10\" rx=\"3\" fill=\"{{c1}}\"/><circle cx=\"12\" cy=\"15\" r=\"1.5\" fill=\"{{c2}}\"/>",
 "kiiikiii-gem": "<rect x=\"9\" y=\"3\" width=\"6\" height=\"3\" fill=\"{{c1}}\"/><rect x=\"6\" y=\"6\" width=\"12\" height=\"3\" fill=\"{{c2}}\"/><rect x=\"3\" y=\"9\" width=\"18\" height=\"3\" fill=\"{{c1}}\"/><rect x=\"6\" y=\"12\" width=\"12\" height=\"3\" fill=\"{{c2}}\"/><rect x=\"9\" y=\"15\" width=\"6\" height=\"3\" fill=\"{{c1}}\"/><rect x=\"11\" y=\"18\" width=\"2\" height=\"3\" fill=\"{{c2}}\"/>",
 "kiiikiii-flip": "<rect x=\"6.5\" y=\"2.5\" width=\"11\" height=\"9\" rx=\"1.5\" fill=\"{{c1}}\"/><rect x=\"8.2\" y=\"4.2\" width=\"7.6\" height=\"5.5\" fill=\"{{c2}}\"/><rect x=\"6.5\" y=\"12.5\" width=\"11\" height=\"9\" rx=\"1.5\" fill=\"{{c2}}\"/><rect x=\"9\" y=\"14.5\" width=\"6\" height=\"4\" fill=\"{{c1}}\"/>",
 "a2o-radar": "<circle cx=\"12\" cy=\"12\" r=\"8.5\" fill=\"none\" stroke=\"{{c1}}\" stroke-width=\"1.8\"/><circle cx=\"12\" cy=\"12\" r=\"4.5\" fill=\"none\" stroke=\"{{c2}}\" stroke-width=\"1.6\"/><path d=\"M12 12l6-6\" stroke=\"{{c2}}\" stroke-width=\"2\" stroke-linecap=\"round\"/><circle cx=\"12\" cy=\"12\" r=\"1.8\" fill=\"{{c1}}\"/>",
 "a2o-pulse": "<path d=\"M2 12h4l2.5-6 3 12 3-8 2 2h5.5\" fill=\"none\" stroke=\"{{c1}}\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"18\" cy=\"12\" r=\"1.8\" fill=\"{{c2}}\"/>",
 "bestie-seal": "<rect x=\"3\" y=\"5.5\" width=\"18\" height=\"13\" rx=\"2.5\" fill=\"{{c1}}\"/><path d=\"M4 6.5l8 6.5 8-6.5\" fill=\"none\" stroke=\"{{c2}}\" stroke-width=\"2\"/><circle cx=\"12\" cy=\"13\" r=\"2.5\" fill=\"{{c2}}\"/>",
 "bestie-bow": "<path d=\"M12 12c-4.5-4.5-8.5-2.5-8.5 1s4 4.5 8.5-1zm0 0c4.5-4.5 8.5-2.5 8.5 1s-4 4.5-8.5-1z\" fill=\"{{c1}}\"/><circle cx=\"12\" cy=\"12\" r=\"2.2\" fill=\"{{c2}}\"/>",
 "izna-nalpha": "<path d=\"M3 17V7l5.5 10V7\" fill=\"none\" stroke=\"{{c1}}\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M10.5 18L13.5 6\" stroke=\"{{c2}}\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><path d=\"M21 10c-1.5 4-3.5 6.5-5.2 6.5-1.5 0-2.3-1.4-2.3-3.2 0-2 1.2-3.3 2.7-3.3 1.8 0 3.2 2.5 4.8 6.5\" fill=\"none\" stroke=\"{{c1}}\" stroke-width=\"2\" stroke-linecap=\"round\"/>",
 "izna-metronome": "<polygon points=\"12,3 19,20 5,20\" fill=\"none\" stroke=\"{{c1}}\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M12 17l5-9\" stroke=\"{{c2}}\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"12\" cy=\"17\" r=\"1.8\" fill=\"{{c2}}\"/>"
};
  const fill = (s, a, b) => s.replace(/\{\{c1\}\}/g, a).replace(/\{\{c2\}\}/g, b);
  const fx = (name, t) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${fill(P[name], t.fxA || t.c1, t.fxB || t.c2)}</svg>`;
  const tile = (name, t) => { const a = t.moA || t.c1, b = t.moB || t.c2, op = t.moOp || .14, s = fill(P[name], a, b);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96" opacity="${op}"><g transform="translate(10 10) rotate(-12 12 12)">${s}</g><g transform="translate(58 54) scale(.8) rotate(14 12 12)">${s}</g></svg>`; };
  window.ICON_NAMES = Object.keys(P);
  window.ICONS = new Proxy({}, { get: (_, name) => (t, asMotif) => asMotif ? tile(name, t) : fx(name, t) });
})();

// ==== tools/group-theme/pack43/themes-data.js ====
// 由 convert.py 從 original/themes_43_groups.json 產生，不要手改
window.GROUP_THEMES = {
 "aespa": {
  "group": "aespa",
  "base": "pack",
  "c1": "#7B42F6",
  "c2": "#5CE1E6",
  "hl": "#5CE1E6",
  "font": "Audiowide",
  "display": "æspa",
  "fan": "MY",
  "tagline": "極光閃耀 Supernova",
  "fx": "supernova",
  "fxAnim": "twinkle",
  "fxN": 14,
  "fxSize": [
   14,
   26
  ],
  "fxA": "#9F7AEA",
  "fxB": "#5CE1E6",
  "motif": "snake",
  "moA": "#5CE1E6",
  "moOp": 0.1,
  "why": "官方極光紫藍配色、Supernova 爆炸星、Black Mamba 蛇與可換徽章透明應援棒",
  "style": "cyber",
  "logoFont": "Cormorant Garamond",
  "bg": "#080A14",
  "light": false,
  "c1ink": "#ffffff",
  "c2ink": "#090B14"
 },
 "NewJeans": {
  "group": "NewJeans",
  "base": "pack",
  "c1": "#3554A6",
  "c2": "#F6B8C8",
  "font": "Bagel Fat One",
  "display": "",
  "fan": "Bunnies",
  "tagline": "兔子們的 Ditto",
  "fx": "bunny",
  "fxAnim": "drift",
  "fxN": 12,
  "fxSize": [
   18,
   28
  ],
  "fxA": "#7FA4E8",
  "fxB": "#F6B8C8",
  "motif": "camcorder",
  "moA": "#3554A6",
  "moOp": 0.12,
  "why": "Binky Bong 兔子應援棒、Ditto 復古攝影機、經典牛仔丹寧藍與 Y2K 粉嫩色",
  "style": "y2k",
  "logoFont": "Exo 2",
  "bg": "#F4F7FF",
  "hl": "#3554A6",
  "light": true,
  "c1ink": "#ffffff",
  "c2ink": "#1B2848"
 },
 "IVE": {
  "group": "IVE",
  "base": "pack",
  "c1": "#C2185B",
  "c2": "#D8B4F8",
  "font": "Playfair Display",
  "display": "",
  "fan": "DIVE",
  "tagline": "耀眼墜入 LOVE DIVE",
  "fx": "ive-arrow",
  "fxAnim": "rise",
  "fxN": 12,
  "fxSize": [
   16,
   28
  ],
  "fxA": "#E11D48",
  "fxB": "#C084FC",
  "motif": "ive-discoball",
  "moA": "#C2185B",
  "moOp": 0.09,
  "why": "LOVE DIVE 愛神之箭與鏡面自戀美學、After LIKE 迪斯可球、官方手燈愛心設計",
  "style": "dreamy",
  "bg": "#FFF5F8",
  "hl": "#C2185B",
  "light": true,
  "c1ink": "#ffffff",
  "c2ink": "#2B1222"
 },
 "MAMAMOO": {
  "group": "MAMAMOO",
  "base": "pack",
  "c1": "#58B947",
  "c2": "#E8B23A",
  "hl": "#39782E",
  "font": "Righteous",
  "display": "",
  "fan": "MOOMOO",
  "tagline": "蘿蔔燈亮起，全場開麥！",
  "fx": "radish",
  "fxAnim": "fall",
  "fxN": 12,
  "fxSize": [
   18,
   28
  ],
  "fxA": "#58B947",
  "fxB": "#E8B23A",
  "motif": "piano",
  "moA": "#58B947",
  "moOp": 0.11,
  "why": "MooBong 蘿蔔應援棒與應援綠、Piano Man 復古鋼琴與金黃爵士舞台感",
  "style": "sticker",
  "logoFont": "Fredoka",
  "bg": "#FFFDF3",
  "light": true,
  "c1ink": "#1C1C1C",
  "c2ink": "#1C1C1C"
 },
 "BLACKPINK": {
  "group": "BLACKPINK",
  "base": "pack",
  "c1": "#F7A7C0",
  "c2": "#141218",
  "font": "Montserrat",
  "display": "",
  "fan": "BLINK",
  "tagline": "粉黑王座 Born Pink",
  "fx": "hammer",
  "fxAnim": "twinkle",
  "fxN": 12,
  "fxSize": [
   16,
   28
  ],
  "fxA": "#F7A7C0",
  "fxB": "#FF3B8B",
  "motif": "bp-crown",
  "moA": "#F7A7C0",
  "moOp": 0.1,
  "why": "官方粉框 BLΛƆK PIИK 標誌、愛心槌 PyongBong 應援棒與粉黑龐克斜切美學",
  "style": "album",
  "bg": "#0D0B10",
  "hl": "#F7A7C0",
  "light": false,
  "c1ink": "#141218",
  "c2ink": "#F7A7C0"
 },
 "LE SSERAFIM": {
  "group": "LE SSERAFIM",
  "base": "pack",
  "c1": "#7BA4DB",
  "c2": "#E2E8F0",
  "hl": "#E2E8F0",
  "font": "Montserrat",
  "display": "",
  "fan": "FEARNOT",
  "tagline": "無畏前行 ANTIFRAGILE",
  "fx": "lsf-wing",
  "fxAnim": "rise",
  "fxN": 12,
  "fxSize": [
   15,
   25
  ],
  "fxA": "#7BA4DB",
  "fxB": "#E2E8F0",
  "motif": "lsf-arch",
  "moA": "#7BA4DB",
  "moOp": 0.1,
  "why": "官方 Fearless Blue、鋸齒交錯標誌與寬字距極簡建築鋼印卡框",
  "style": "album",
  "bg": "#0F141E",
  "light": false,
  "c1ink": "#0B1220",
  "c2ink": "#0B1220"
 },
 "(G)I-DLE": {
  "group": "(G)I-DLE",
  "base": "pack",
  "c1": "#FF1F4B",
  "c2": "#9B5FDF",
  "c1s": "#D91A40",
  "font": "Poppins",
  "display": "i-dle*",
  "fan": "Neverland",
  "tagline": "我就是女王 Queencard",
  "fx": "qcard",
  "fxAnim": "drift",
  "fxN": 12,
  "fxSize": [
   16,
   26
  ],
  "fxA": "#FF1F4B",
  "fxB": "#9B5FDF",
  "motif": "lion",
  "moA": "#9B5FDF",
  "moOp": 0.12,
  "why": "官方雙線幾何 i-dle 標誌、霓虹紅紫配色與 Queencard 皇后撲克牌卡框",
  "style": "street",
  "bg": "#150919",
  "hl": "#FF1F4B",
  "light": false,
  "c1ink": "#FFFFFF",
  "c2ink": "#FFFFFF"
 },
 "TWICE": {
  "group": "TWICE",
  "base": "pack",
  "c1": "#FF5FA2",
  "c2": "#FCC89B",
  "hl": "#B24271",
  "font": "Fredoka",
  "display": "",
  "fan": "ONCE",
  "tagline": "糖果棒點亮 Candy Pop",
  "fx": "candy",
  "fxAnim": "fall",
  "fxN": 14,
  "fxSize": [
   16,
   26
  ],
  "fxA": "#FF5FA2",
  "fxB": "#FCC89B",
  "motif": "lollipop",
  "moA": "#FF5FA2",
  "moOp": 0.11,
  "why": "官方杏桃＋霓虹洋紅、Tw 緞帶標誌與 Candy Bong 糖果盒圓潤卡框",
  "style": "candy",
  "bg": "#FFF7FA",
  "light": true,
  "c1ink": "#1F0814",
  "c2ink": "#4A192C"
 },
 "NMIXX": {
  "group": "NMIXX",
  "base": "pack",
  "c1": "#4AA8F0",
  "c2": "#0A2A5E",
  "hl": "#0A2A5E",
  "font": "Oswald",
  "display": "",
  "fan": "NSWER",
  "tagline": "破浪前行 AD MARE",
  "fx": "whale",
  "fxAnim": "drift",
  "fxN": 12,
  "fxSize": [
   18,
   28
  ],
  "fxA": "#4AA8F0",
  "fxB": "#0A2A5E",
  "motif": "wave",
  "moA": "#4AA8F0",
  "moOp": 0.13,
  "why": "官方高窄切分 NMIXX 標誌、鯨魚應援棒與 AD MARE 航海羅盤卡框",
  "style": "sticker",
  "bg": "#EFF7FF",
  "light": true,
  "c1ink": "#0A2A5E",
  "c2ink": "#FFFFFF"
 },
 "BabyMonster": {
  "group": "BabyMonster",
  "base": "pack",
  "c1": "#E10600",
  "c2": "#39FF88",
  "hl": "#39FF88",
  "font": "Archivo Black",
  "display": "BABYMONSTER",
  "fan": "MONSTIEZ",
  "tagline": "怪物覺醒 SHEESH",
  "fx": "horns",
  "fxAnim": "rise",
  "fxN": 12,
  "fxSize": [
   16,
   26
  ],
  "fxA": "#E10600",
  "fxB": "#39FF88",
  "motif": "chain",
  "moA": "#39FF88",
  "moOp": 0.1,
  "why": "官方裂圓 O 字 BABYMONSTER 標誌、惡魔角應援棒與紅綠螢光鎖鏈塗鴉",
  "style": "street",
  "bg": "#0C0C0F",
  "light": false,
  "c1ink": "#FFFFFF",
  "c2ink": "#0B0D0C"
 },
 "ILLIT": {
  "group": "ILLIT",
  "base": "pack",
  "c1": "#F27BB0",
  "c2": "#B79CFF",
  "hl": "#9D5072",
  "font": "Rokkitt",
  "display": "",
  "fan": "GLLIT",
  "tagline": "磁力吸引 Magnetic",
  "fx": "magnet",
  "fxAnim": "drift",
  "fxN": 12,
  "fxSize": [
   16,
   26
  ],
  "fxA": "#F27BB0",
  "fxB": "#B79CFF",
  "motif": "illit-wand",
  "moA": "#B79CFF",
  "moOp": 0.11,
  "why": "官方粗襯線 ILLIT 標誌、Magnetic 磁鐵與魔法少女粉紫蕾絲手帳",
  "style": "dreamy",
  "bg": "#FFF5FA",
  "light": true,
  "c1ink": "#3B1230",
  "c2ink": "#2B124C"
 },
 "Red Velvet": {
  "group": "Red Velvet",
  "base": "pack",
  "c1": "#B91C1C",
  "c2": "#F9A8D4",
  "font": "Playfair Display",
  "display": "",
  "fan": "ReVeluv",
  "tagline": "紅絲絨甜點 Feel My Rhythm",
  "fx": "icecream",
  "fxAnim": "fall",
  "fxN": 12,
  "fxSize": [
   16,
   28
  ],
  "fxA": "#F472B6",
  "fxB": "#FDE68A",
  "motif": "cherry",
  "moA": "#B91C1C",
  "moOp": 0.1,
  "why": "官方草寫緞帶 Red Velvet 標誌、Ice Cream Cake 甜點與奶油蕾絲卡框",
  "style": "candy",
  "bg": "#FFF8FA",
  "hl": "#B91C1C",
  "light": true,
  "c1ink": "#FFFFFF",
  "c2ink": "#450A0A"
 },
 "ITZY": {
  "group": "ITZY",
  "base": "pack",
  "c1": "#FF2D95",
  "c2": "#FFE600",
  "hl": "#FFE600",
  "font": "Oswald",
  "display": "itzy",
  "fan": "MIDZY",
  "tagline": "天生不同 DALLA DALLA",
  "fx": "ring",
  "fxAnim": "twinkle",
  "fxN": 12,
  "fxSize": [
   16,
   26
  ],
  "fxA": "#FF2D95",
  "fxB": "#FFE600",
  "motif": "sneaker",
  "moA": "#FFE600",
  "moOp": 0.1,
  "why": "官方桃紅斜點 itzy 標誌、光環應援棒、SNEAKERS 球鞋與霓虹粉黃滑板塗鴉",
  "style": "street",
  "bg": "#121216",
  "light": false,
  "c1ink": "#14050D",
  "c2ink": "#121216"
 },
 "MEOVV": {
  "group": "MEOVV",
  "base": "pack",
  "c1": "#0A0A0C",
  "c2": "#E10600",
  "hl": "#EA514C",
  "font": "Cinzel",
  "display": "",
  "fan": "PAWMPAWM",
  "tagline": "黑貓睜眼 MEOW",
  "fx": "claw",
  "fxAnim": "drift",
  "fxN": 10,
  "fxSize": [
   16,
   26
  ],
  "fxA": "#FFFFFF",
  "fxB": "#E10600",
  "motif": "meovv-eye",
  "moA": "#E10600",
  "moOp": 0.12,
  "why": "官方楔形襯線 MEOVV 標誌、黑白高冷雜誌排版與亮紅貓爪痕跡",
  "style": "album",
  "bg": "#0D0D10",
  "light": false,
  "c1ink": "#FFFFFF",
  "c2ink": "#FFFFFF"
 },
 "QWER": {
  "group": "QWER",
  "base": "pack",
  "c1": "#FF8FB1",
  "c2": "#6EC6FF",
  "hl": "#99566A",
  "font": "Fredoka",
  "display": "",
  "fan": "BAWIGE",
  "tagline": "櫻花綻放 T.B.H",
  "fx": "qwer-keycap",
  "fxAnim": "fall",
  "fxN": 14,
  "fxSize": [
   15,
   24
  ],
  "fxA": "#FF8FB1",
  "fxB": "#FDE047",
  "motif": "qwer-pick",
  "moA": "#6EC6FF",
  "moOp": 0.12,
  "why": "官方手繪四色 QWER 標誌、機械鍵帽立體卡框與樂團音符櫻花",
  "style": "sticker",
  "bg": "#F8FAFC",
  "light": true,
  "c1ink": "#1E293B",
  "c2ink": "#0F172A"
 },
 "IZ*ONE": {
  "group": "IZ*ONE",
  "base": "pack",
  "c1": "#E0457B",
  "c2": "#A99BD8",
  "hl": "#B33762",
  "c1s": "#CA3E6F",
  "font": "Montserrat",
  "display": "",
  "fan": "WIZ*ONE",
  "tagline": "玫瑰人生 La Vie en Rose",
  "fx": "izone-wand",
  "fxAnim": "rise",
  "fxN": 12,
  "fxSize": [
   16,
   26
  ],
  "fxA": "#E0457B",
  "fxB": "#A99BD8",
  "motif": "izone-star8",
  "moA": "#E0457B",
  "moOp": 0.1,
  "why": "官方細線鑽石心 IZ*ONE 標誌、玫瑰紫粉漸層與花窗雙框卡片",
  "style": "dreamy",
  "bg": "#FFF5F9",
  "light": true,
  "c1ink": "#FFFFFF",
  "c2ink": "#2E1065"
 },
 "Gfriend": {
  "group": "Gfriend",
  "base": "pack",
  "c1": "#00ABC0",
  "c2": "#5F4B8B",
  "hl": "#5F4B8B",
  "font": "Quicksand",
  "display": "",
  "fan": "Buddy",
  "tagline": "夜空蝴蝶 Navillera",
  "fx": "gfriend-yugu",
  "fxAnim": "drift",
  "fxN": 12,
  "fxSize": [
   16,
   26
  ],
  "fxA": "#00ABC0",
  "fxB": "#5F4B8B",
  "motif": "gfriend-hourglass",
  "moA": "#5F4B8B",
  "moOp": 0.11,
  "why": "官方愛心徽章 G 字標誌、Scuba Blue＋Ultra Violet 配色與玻璃珠光暈卡",
  "style": "retro",
  "bg": "#ECFEFF",
  "light": true,
  "c1ink": "#04252B",
  "c2ink": "#FFFFFF"
 },
 "Girls' Generation": {
  "group": "Girls' Generation",
  "base": "pack",
  "c1": "#E88AA3",
  "c2": "#D4AF37",
  "hl": "#975A6A",
  "font": "DM Serif Display",
  "display": "",
  "fan": "SONE",
  "tagline": "永遠的少女時代",
  "fx": "gg-heartcrown",
  "fxAnim": "rise",
  "fxN": 12,
  "fxSize": [
   16,
   26
  ],
  "fxA": "#E88AA3",
  "fxB": "#D4AF37",
  "motif": "gg-ribbon",
  "moA": "#D4AF37",
  "moOp": 0.1,
  "why": "官方珍珠粉草寫 Girls Generation 標誌、雙金線皇室紀念冊與愛心應援棒",
  "style": "retro",
  "bg": "#FFF9FA",
  "light": true,
  "c1ink": "#4A1525",
  "c2ink": "#3B2F08"
 },
 "EXID": {
  "group": "EXID",
  "base": "pack",
  "c1": "#C94C82",
  "c2": "#7474C1",
  "hl": "#8282C7",
  "c1s": "#BF487C",
  "font": "Bebas Neue",
  "display": "",
  "fan": "LEGGO",
  "tagline": "日蝕時刻 UP & DOWN",
  "fx": "exid-updown",
  "fxAnim": "drift",
  "fxN": 12,
  "fxSize": [
   16,
   26
  ],
  "fxA": "#C94C82",
  "fxB": "#7474C1",
  "motif": "exid-eclipse",
  "moA": "#C94C82",
  "moOp": 0.12,
  "why": "官方雙圓日蝕重疊 EXID 標誌、Eclipse 紫粉配色與俱樂部霓虹卡",
  "style": "retro",
  "bg": "#120E1D",
  "light": false,
  "c1ink": "#FFFFFF",
  "c2ink": "#FFFFFF"
 },
 "tripleS": {
  "group": "tripleS",
  "base": "pack",
  "c1": "#1E90FF",
  "c2": "#FF5BAC",
  "hl": "#FF5BAC",
  "font": "Space Grotesk",
  "display": "",
  "fan": "WAV",
  "tagline": "收集 Objekt 盲盒",
  "fx": "triples-objekt",
  "fxAnim": "twinkle",
  "fxN": 12,
  "fxSize": [
   15,
   24
  ],
  "fxA": "#1E90FF",
  "fxB": "#FF5BAC",
  "motif": "triples-orbit",
  "moA": "#1E90FF",
  "moOp": 0.1,
  "why": "官方幾何無襯線 tripleS 標誌、Objekt 數位小卡右側色條與應援棒",
  "style": "cyber",
  "bg": "#090D16",
  "light": false,
  "c1ink": "#071A33",
  "c2ink": "#240716"
 },
 "fromis_9": {
  "group": "fromis_9",
  "base": "pack",
  "c1": "#4FC39A",
  "c2": "#F7C6C7",
  "hl": "#2F755C",
  "font": "Nunito",
  "display": "",
  "fan": "flover",
  "tagline": "薄荷氣泡 LIKE YOU BETTER",
  "fx": "fromis-soda",
  "fxAnim": "rise",
  "fxN": 14,
  "fxSize": [
   15,
   25
  ],
  "fxA": "#4FC39A",
  "fxB": "#F472B6",
  "motif": "fromis-ticket",
  "moA": "#4FC39A",
  "moOp": 0.11,
  "why": "官方雙線連筆＋雙菱點 fromis_9 標誌、薄荷粉郵票齒孔卡與汽水泡泡",
  "style": "candy",
  "bg": "#F2FBF8",
  "light": true,
  "c1ink": "#042F21",
  "c2ink": "#831843"
 },
 "FIFTY FIFTY": {
  "group": "FIFTY FIFTY",
  "base": "pack",
  "c1": "#EE7FAA",
  "c2": "#A88FD6",
  "hl": "#6D5D8B",
  "font": "Fredoka",
  "display": "",
  "fan": "TWENY",
  "tagline": "愛神箭射中 Cupid",
  "fx": "ff-cupid",
  "fxAnim": "drift",
  "fxN": 12,
  "fxSize": [
   16,
   26
  ],
  "fxA": "#EE7FAA",
  "fxB": "#A88FD6",
  "motif": "ff-twinorbit",
  "moA": "#A88FD6",
  "moOp": 0.11,
  "why": "官方雙層緞帶 FIFTY FIFTY 標誌、Cupid 愛神箭與星夜情書信封卡",
  "style": "dreamy",
  "bg": "#FBF7FF",
  "light": true,
  "c1ink": "#2B0818",
  "c2ink": "#1C1033"
 },
 "KISS OF LIFE": {
  "group": "KISS OF LIFE",
  "base": "pack",
  "c1": "#E0115F",
  "c2": "#D4AF37",
  "hl": "#D4AF37",
  "font": "Playfair Display",
  "display": "",
  "fan": "KISSY",
  "tagline": "金色觸碰 Midas Touch",
  "fx": "kiof-lipstick",
  "fxAnim": "fall",
  "fxN": 12,
  "fxSize": [
   16,
   26
  ],
  "fxA": "#E0115F",
  "fxB": "#D4AF37",
  "motif": "kiof-kissmark",
  "moA": "#D4AF37",
  "moOp": 0.1,
  "why": "官方唇印弧線 O 字 KISS OF LIFE 標誌、黑金爵士口紅盒卡框",
  "style": "album",
  "bg": "#12060B",
  "light": false,
  "c1ink": "#FFFFFF",
  "c2ink": "#1A0810"
 },
 "STAYC": {
  "group": "STAYC",
  "base": "pack",
  "c1": "#FF5CA8",
  "c2": "#A98BFF",
  "hl": "#B24076",
  "font": "Fredoka",
  "display": "",
  "fan": "SWITH",
  "tagline": "泡泡派對 Bubble",
  "fx": "stayc-balloon",
  "fxAnim": "rise",
  "fxN": 12,
  "fxSize": [
   16,
   26
  ],
  "fxA": "#FF5CA8",
  "fxB": "#A98BFF",
  "motif": "stayc-teddy",
  "moA": "#A98BFF",
  "moOp": 0.11,
  "why": "官方半粗細幾何 STAYC 標誌、泡泡糖澎澎圓角卡與泰迪熊星星",
  "style": "candy",
  "bg": "#FFF5FB",
  "light": true,
  "c1ink": "#2B0818",
  "c2ink": "#1A0F3B"
 },
 "APINK": {
  "group": "APINK",
  "base": "pack",
  "c1": "#FF4F8B",
  "c2": "#FFFFFF",
  "hl": "#B23761",
  "font": "Quicksand",
  "display": "Apink",
  "fan": "Pink Panda",
  "tagline": "粉紅熊貓 LUV",
  "fx": "panda",
  "fxAnim": "drift",
  "fxN": 12,
  "fxSize": [
   16,
   26
  ],
  "fxA": "#FFFFFF",
  "fxB": "#FF4F8B",
  "motif": "apink-strawberry",
  "moA": "#FF4F8B",
  "moOp": 0.1,
  "why": "官方單線手寫 Apink 標誌、粉紅熊貓應援棒與草莓奶霜虛線筆記本",
  "style": "sticker",
  "bg": "#FFF5F8",
  "light": true,
  "c1ink": "#2B0614",
  "c2ink": "#831843"
 },
 "CLC": {
  "group": "CLC",
  "base": "pack",
  "c1": "#800B47",
  "c2": "#FFC901",
  "hl": "#FFC901",
  "font": "Cinzel",
  "display": "",
  "fan": "Cheshire",
  "tagline": "柴郡貓的魅惑 Black Dress",
  "fx": "clc-tarot",
  "fxAnim": "twinkle",
  "fxN": 12,
  "fxSize": [
   16,
   26
  ],
  "fxA": "#FFC901",
  "fxB": "#800B47",
  "motif": "clc-crystal",
  "moA": "#FFC901",
  "moOp": 0.1,
  "why": "官方斜切 C/C 標誌、柴郡貓與神秘紫金塔羅卡片",
  "style": "album",
  "bg": "#160711",
  "light": false,
  "c1ink": "#FFFFFF",
  "c2ink": "#1C0512"
 },
 "AOA": {
  "group": "AOA",
  "base": "pack",
  "c1": "#C9A25A",
  "c2": "#EE9AAE",
  "hl": "#83693A",
  "font": "Cinzel",
  "display": "",
  "fan": "Elvis",
  "tagline": "天使降臨 Heart Attack",
  "fx": "aoa-wings",
  "fxAnim": "rise",
  "fxN": 12,
  "fxSize": [
   16,
   28
  ],
  "fxA": "#C9A25A",
  "fxB": "#EE9AAE",
  "motif": "aoa-halo",
  "moA": "#C9A25A",
  "moOp": 0.11,
  "why": "官方哥德翼紋 AOA 標誌、Ace of Angels 羽翼光環與香檳金",
  "style": "dreamy",
  "bg": "#FFFDF8",
  "light": true,
  "c1ink": "#3B2606",
  "c2ink": "#4A1525"
 },
 "2NE1": {
  "group": "2NE1",
  "base": "pack",
  "c1": "#FF1A8C",
  "c2": "#F5C400",
  "hl": "#F5C400",
  "font": "Archivo Black",
  "display": "",
  "fan": "Blackjack",
  "tagline": "我最紅 I AM THE BEST",
  "fx": "2ne1-spade",
  "fxAnim": "twinkle",
  "fxN": 12,
  "fxSize": [
   16,
   26
  ],
  "fxA": "#FF1A8C",
  "fxB": "#F5C400",
  "motif": "2ne1-megaphone",
  "moA": "#F5C400",
  "moOp": 0.1,
  "why": "官方未來圓角 2NE1 標誌、Blackjack 撲克王牌與桃紅警戒黃街頭風",
  "style": "street",
  "bg": "#111115",
  "light": false,
  "c1ink": "#1C0310",
  "c2ink": "#111115"
 },
 "4minute": {
  "group": "4minute",
  "base": "pack",
  "c1": "#9B6FC8",
  "c2": "#E0E0EA",
  "hl": "#E0E0EA",
  "font": "Oswald",
  "display": "",
  "fan": "4NIA",
  "tagline": "倒數四分鐘 Volume Up",
  "fx": "stopwatch",
  "fxAnim": "twinkle",
  "fxN": 12,
  "fxSize": [
   16,
   26
  ],
  "fxA": "#C084FC",
  "fxB": "#E0E0EA",
  "motif": "volume",
  "moA": "#9B6FC8",
  "moOp": 0.11,
  "why": "官方幾何分割 4minute 標誌、珍珠紫碼錶與音量柱卡片",
  "style": "cyber",
  "bg": "#141020",
  "light": false,
  "c1ink": "#190B29",
  "c2ink": "#141020"
 },
 "After School": {
  "group": "After School",
  "base": "pack",
  "c1": "#1F2A5A",
  "c2": "#C9A44C",
  "hl": "#C9A44C",
  "font": "Oswald",
  "display": "",
  "fan": "Play Girlz",
  "tagline": "軍鼓節奏 Bang!",
  "fx": "drum",
  "fxAnim": "drift",
  "fxN": 12,
  "fxSize": [
   16,
   26
  ],
  "fxA": "#C9A44C",
  "fxB": "#1F2A5A",
  "motif": "gradcap",
  "moA": "#C9A44C",
  "moOp": 0.11,
  "why": "官方學院盾徽 AS 標誌、Bang! 鼓號儀隊藍金與畢業學士帽",
  "style": "retro",
  "bg": "#0F172A",
  "light": false,
  "c1ink": "#FFFFFF",
  "c2ink": "#1F2A5A"
 },
 "I.O.I": {
  "group": "I.O.I",
  "base": "pack",
  "c1": "#FF7DB0",
  "c2": "#7FD6E8",
  "hl": "#994B6A",
  "font": "Nunito",
  "display": "",
  "fan": "ANGDUNGI",
  "tagline": "陣雨過後 Very Very Very",
  "fx": "ioi-crystal",
  "fxAnim": "rise",
  "fxN": 12,
  "fxSize": [
   16,
   26
  ],
  "fxA": "#FF7DB0",
  "fxB": "#7FD6E8",
  "motif": "ioi-umbrella",
  "moA": "#7FD6E8",
  "moOp": 0.12,
  "why": "官方韓文圓弧連續 I.O.I 標誌、101 粉藍漸層與陣雨雨傘水晶球",
  "style": "y2k",
  "bg": "#FFF5FA",
  "light": true,
  "c1ink": "#2E0819",
  "c2ink": "#0F172A"
 },
 "f(x)": {
  "group": "f(x)",
  "base": "pack",
  "c1": "#6E7FBF",
  "c2": "#F7A8C4",
  "hl": "#586699",
  "c1s": "#6372AC",
  "font": "Space Grotesk",
  "display": "",
  "fan": "MeU",
  "tagline": "粉紅錄音帶 Electric Shock",
  "fx": "fx-doublebolt",
  "fxAnim": "twinkle",
  "fxN": 12,
  "fxSize": [
   15,
   25
  ],
  "fxA": "#6E7FBF",
  "fxB": "#F7A8C4",
  "motif": "cassette",
  "moA": "#6E7FBF",
  "moOp": 0.12,
  "why": "官方花朵裝飾 f(x) 標誌、Pink Tape 粉紅卡帶盒與長春花藍",
  "style": "y2k",
  "bg": "#F3F4FA",
  "light": true,
  "c1ink": "#FFFFFF",
  "c2ink": "#1E293B"
 },
 "KARA": {
  "group": "KARA",
  "base": "pack",
  "c1": "#E9846F",
  "c2": "#F7C6A3",
  "hl": "#975648",
  "font": "Cinzel",
  "display": "",
  "fan": "Kamilia",
  "tagline": "閃耀步伐 STEP IT UP",
  "fx": "kara-mic",
  "fxAnim": "rise",
  "fxN": 12,
  "fxSize": [
   16,
   26
  ],
  "fxA": "#E9846F",
  "fxB": "#F7C6A3",
  "motif": "kara-heel",
  "moA": "#E9846F",
  "moOp": 0.11,
  "why": "官方展翼襯線 KΛRΛ 標誌、珍珠蜜桃配色與 STEP 復古雜誌拼貼",
  "style": "y2k",
  "bg": "#FFF9F5",
  "light": true,
  "c1ink": "#2D0E04",
  "c2ink": "#431407"
 },
 "Miss A": {
  "group": "Miss A",
  "base": "pack",
  "c1": "#D7263D",
  "c2": "#C9A227",
  "hl": "#C9A227",
  "font": "Bebas Neue",
  "display": "MISS A",
  "fan": "Say A",
  "tagline": "聚光燈下的完美舞台",
  "fx": "missa-heel",
  "fxAnim": "fall",
  "fxN": 10,
  "fxSize": [
   16,
   24
  ],
  "fxA": "#D7263D",
  "fxB": "#C9A227",
  "motif": "missa-spotlight",
  "moA": "#C9A227",
  "moOp": 0.1,
  "why": "官方金色 MISS 搭配高跟鞋 A 字標誌，結合百老匯黑紅金幕布舞台框架",
  "style": "kitsch",
  "bg": "#141013",
  "light": false,
  "c1ink": "#FFFFFF",
  "c2ink": "#141013"
 },
 "SISTAR": {
  "group": "SISTAR",
  "base": "pack",
  "c1": "#E0218A",
  "c2": "#2EC4E6",
  "hl": "#CA1E7C",
  "c1s": "#D51F83",
  "font": "Pacifico",
  "display": "",
  "fan": "STAR1",
  "tagline": "熱帶夏日衝浪節拍",
  "fx": "sistar-surfboard",
  "fxAnim": "rise",
  "fxN": 12,
  "fxSize": [
   16,
   26
  ],
  "fxA": "#E0218A",
  "fxB": "#2EC4E6",
  "motif": "sistar-hibiscus",
  "moA": "#2EC4E6",
  "moOp": 0.12,
  "why": "官方手寫刷筆 SISTAR 標誌、桃紅海藍衝浪板長圓框與夏日浪花節奏",
  "style": "y2k",
  "bg": "#FFF8FC",
  "light": true,
  "c1ink": "#FFFFFF",
  "c2ink": "#083344"
 },
 "T-ara": {
  "group": "T-ara",
  "base": "pack",
  "c1": "#B8922E",
  "c2": "#F6D32D",
  "hl": "#816620",
  "font": "Cinzel",
  "display": "T-ARA",
  "fan": "Queen's",
  "tagline": "迪斯可皇冠舞廳",
  "fx": "tara-glasses",
  "fxAnim": "twinkle",
  "fxN": 10,
  "fxSize": [
   16,
   24
  ],
  "fxA": "#B8922E",
  "fxB": "#F6D32D",
  "motif": "tara-vinyl",
  "moA": "#B8922E",
  "moOp": 0.1,
  "why": "官方皇冠徽章與厚襯線 T-ARA，搭配雙層金框與鏡球折射卡片",
  "style": "luxury",
  "bg": "#FFFDF5",
  "light": true,
  "c1ink": "#1C1402",
  "c2ink": "#2B2005"
 },
 "RESCENE": {
  "group": "RESCENE",
  "base": "pack",
  "c1": "#D98BA6",
  "c2": "#B9A6D9",
  "hl": "#8D5A6C",
  "font": "Italiana",
  "display": "",
  "fan": "REMINE",
  "tagline": "調香室的玫瑰記憶",
  "fx": "rescene-perfume",
  "fxAnim": "drift",
  "fxN": 12,
  "fxSize": [
   16,
   24
  ],
  "fxA": "#D98BA6",
  "fxB": "#B9A6D9",
  "motif": "rescene-ribbon",
  "moA": "#D98BA6",
  "moOp": 0.1,
  "why": "官方對稱絲帶 SR 徽章與展翼襯線字樣，搭配香水瓶肩線外框",
  "style": "dreamy",
  "bg": "#FDF8FA",
  "light": true,
  "c1ink": "#2B0F1A",
  "c2ink": "#2C1D28"
 },
 "H1-KEY": {
  "group": "H1-KEY",
  "base": "pack",
  "c1": "#E8304A",
  "c2": "#F7A8C4",
  "hl": "#F7A8C4",
  "c1s": "#DC2E46",
  "font": "Oswald",
  "display": "",
  "fan": "M1-KEY",
  "tagline": "水泥縫中綻放的玫瑰",
  "fx": "h1key-rose",
  "fxAnim": "rise",
  "fxN": 10,
  "fxSize": [
   16,
   24
  ],
  "fxA": "#E8304A",
  "fxB": "#F7A8C4",
  "motif": "h1key-keyhole",
  "moA": "#E8304A",
  "moOp": 0.1,
  "why": "官方工業模板字體 H1-KEY，結合水泥灰底色與鮮紅玫瑰邊角運動報卡面",
  "style": "street",
  "bg": "#1C1F24",
  "light": false,
  "c1ink": "#FFFFFF",
  "c2ink": "#1C1F24"
 },
 "Hearts2Hearts": {
  "group": "Hearts2Hearts",
  "base": "pack",
  "c1": "#4FAEDD",
  "c2": "#FFE45C",
  "hl": "#337190",
  "font": "Quicksand",
  "display": "",
  "fan": "S2U",
  "tagline": "晴空下的四葉草日記",
  "fx": "h2h-cloverheart",
  "fxAnim": "drift",
  "fxN": 12,
  "fxSize": [
   16,
   24
  ],
  "fxA": "#4FAEDD",
  "fxB": "#FFE45C",
  "motif": "h2h-lock",
  "moA": "#4FAEDD",
  "moOp": 0.1,
  "why": "官方 S2 愛心幸運草交織徽章，搭配晴空藍與奶油黃雙色日記窗格",
  "style": "dreamy",
  "bg": "#F2FAFF",
  "light": true,
  "c1ink": "#072238",
  "c2ink": "#0F2942"
 },
 "KiiiKiii": {
  "group": "KiiiKiii",
  "base": "pack",
  "c1": "#FF8FC7",
  "c2": "#2BC4C4",
  "hl": "#1A7676",
  "font": "Silkscreen",
  "display": "",
  "fan": "TiiiKiii",
  "tagline": "8-bit 原石像素大冒險",
  "fx": "kiiikiii-gem",
  "fxAnim": "twinkle",
  "fxN": 12,
  "fxSize": [
   14,
   22
  ],
  "fxA": "#FF8FC7",
  "fxB": "#2BC4C4",
  "motif": "kiiikiii-flip",
  "moA": "#2BC4C4",
  "moOp": 0.11,
  "why": "三連點像素幾何 KiiiKiii 標誌、無圓角硬邊框與桃粉青綠 Y2K 撞色",
  "style": "pixel",
  "bg": "#FFF7FB",
  "light": true,
  "c1ink": "#1F2937",
  "c2ink": "#042F2E"
 },
 "A2O LITE": {
  "group": "A2O LITE",
  "base": "pack",
  "c1": "#2F6BFF",
  "c2": "#00F0FF",
  "hl": "#00F0FF",
  "c1s": "#2D66F2",
  "font": "Orbitron",
  "display": "",
  "fan": "粉絲",
  "tagline": "SOULITE 太空衛星雷達",
  "fx": "a2o-radar",
  "fxAnim": "rise",
  "fxN": 10,
  "fxSize": [
   16,
   24
  ],
  "fxA": "#2F6BFF",
  "fxB": "#00F0FF",
  "motif": "a2o-pulse",
  "moA": "#00F0FF",
  "moOp": 0.09,
  "why": "官方圓角矩形幾何線條 A2O LITE 標誌，搭配深空藍黑衛星雷達 HUD",
  "style": "cyber",
  "bg": "#070B19",
  "light": false,
  "c1ink": "#FFFFFF",
  "c2ink": "#070B19"
 },
 "BESTie": {
  "group": "BESTie",
  "base": "pack",
  "c1": "#FF5A9E",
  "c2": "#7FE3C4",
  "hl": "#B23F6F",
  "font": "Fredoka",
  "display": "",
  "fan": "BESTiny",
  "tagline": "粉紅信封的告白情書",
  "fx": "bestie-seal",
  "fxAnim": "drift",
  "fxN": 12,
  "fxSize": [
   16,
   24
  ],
  "fxA": "#FF5A9E",
  "fxB": "#7FE3C4",
  "motif": "bestie-bow",
  "moA": "#FF5A9E",
  "moOp": 0.1,
  "why": "甜美手寫 BESTie 愛心圓點字樣，結合虛線粉紅情書信封與薄荷綠封蠟",
  "style": "cute",
  "bg": "#FFF6FA",
  "light": true,
  "c1ink": "#2E0819",
  "c2ink": "#064E3B"
 },
 "izna": {
  "group": "izna",
  "base": "pack",
  "c1": "#8B7CFF",
  "c2": "#5EEAD4",
  "hl": "#5EEAD4",
  "font": "Oswald",
  "display": "",
  "fan": "naya",
  "tagline": "無限可能 N/α 訊號",
  "fx": "izna-nalpha",
  "fxAnim": "twinkle",
  "fxN": 10,
  "fxSize": [
   16,
   24
  ],
  "fxA": "#8B7CFF",
  "fxB": "#5EEAD4",
  "motif": "izna-metronome",
  "moA": "#8B7CFF",
  "moOp": 0.1,
  "why": "官方修長幾何小寫 izna 標誌、N/α 無限可能符號與深曜石電光紫青配色",
  "style": "cyber",
  "bg": "#121118",
  "light": false,
  "c1ink": "#120E29",
  "c2ink": "#0B1320"
 }
};

// ==== tools/group-theme/pack43/logos.js ====
// 由 convert.py 從 original/group_logos_43.json 產生，不要手改
window.GROUP_LOGOS = {
 "aespa": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 72\" aria-label=\"æspa\">\n      <defs>\n        <linearGradient id=\"ae-grad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"0%\">\n          <stop offset=\"0%\" stop-color=\"#FFFFFF\"/>\n          <stop offset=\"55%\" stop-color=\"#E2E8F0\"/>\n          <stop offset=\"100%\" stop-color=\"#5CE1E6\"/>\n        </linearGradient>\n      </defs>\n      <path d=\"M22 25 C25 17 44 15 54 20 C62 15 84 16 90 28 C82 32 68 35 58 37 C58 43 66 49 78 48 C85 47 91 43 95 39 L97 41 C91 49 79 53 67 51 C60 50 56 46 54 42 C48 49 34 53 23 49 C15 46 14 37 21 32 C29 27 42 29 52 32 L52 24 C44 19 30 20 24 27 Z M52 35 C41 32 28 32 23 37 C19 41 21 46 29 47 C38 49 48 44 52 38 Z M58 24 L58 34 C67 32 77 29 83 26 C78 19 65 19 58 24 Z\" fill=\"url(#ae-grad)\" fill-rule=\"evenodd\"/>\n      <path d=\"M137 22 C131 17 118 16 110 21 C104 25 106 30 115 33 L127 37 C137 40 140 46 132 50 C123 54 106 52 99 45 L102 42 C108 48 121 50 128 46 C133 43 131 39 122 36 L111 32 C101 29 99 23 106 18 C115 13 130 14 139 20 Z\" fill=\"url(#ae-grad)\"/>\n      <path d=\"M148 19 C150 18 153 19 154 22 C161 15 177 15 186 22 C194 28 193 41 182 47 C173 52 161 50 154 44 L154 64 L148 68 L148 25 Z M154 27 L154 39 C160 46 171 48 179 44 C187 39 188 29 181 24 C174 19 161 20 154 27 Z\" fill=\"url(#ae-grad)\" fill-rule=\"evenodd\"/>\n      <path d=\"M200 25 C206 17 222 15 232 20 C238 23 240 28 240 35 L240 46 C240 48 243 49 246 47 L247 49 C242 52 235 51 234 45 C227 51 214 53 205 49 C197 46 196 37 204 33 C212 29 224 30 234 33 L234 27 C234 21 224 19 214 21 C208 22 204 25 202 27 Z M234 36 C224 33 212 33 207 37 C203 40 205 45 211 47 C219 49 229 46 234 41 Z\" fill=\"url(#ae-grad)\" fill-rule=\"evenodd\"/>\n    </svg>",
 "NewJeans": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 64\" aria-label=\"NewJeans\">\n      <!-- Sweeping N + J overarching loops & 4-point star (official Y2K wordmark style) -->\n      <path d=\"M12 52 C28 32 42 16 54 12 C48 26 42 40 38 50 M54 12 C88 6 116 14 110 26 C105 34 92 26 100 18\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.6\" stroke-linecap=\"round\"/>\n      <path d=\"M58 34 H76 L73 40 H62 L60 44 H71 L69 49 H57 L54 53 H72\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.3\" stroke-linejoin=\"round\"/>\n      <path d=\"M80 34 L84 52 L92 40 L98 52 L106 34\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n      <path d=\"M148 14 C136 28 126 44 114 54 C106 58 104 48 114 40 C134 24 188 12 246 18 C258 20 256 32 244 30\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.6\" stroke-linecap=\"round\"/>\n      <path d=\"M148 34 H166 L163 40 H152 L150 44 H161 L159 49 H147 L144 53 H162\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.3\" stroke-linejoin=\"round\"/>\n      <path d=\"M168 53 L182 34 L188 53 M174 46 H185\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n      <path d=\"M196 53 L204 34 L214 53 L222 34\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n      <path d=\"M248 35 H234 L230 42 H245 L242 52 H226\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n      <!-- 4-point sparkle star on top-right of S -->\n      <path d=\"M266 12 L269 20 L277 22 L269 24 L266 32 L263 24 L255 22 L263 20 Z\" fill=\"#F6B8C8\" stroke=\"#FFFFFF\" stroke-width=\"1.2\"/>\n    </svg>",
 "IVE": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 220 68\" aria-label=\"IVE\">\n      <!-- Official stacked 'ive' editorial monogram + crisp IVE accent -->\n      <g transform=\"translate(22, 2)\">\n        <circle cx=\"18\" cy=\"11\" r=\"4.2\" fill=\"#C2185B\"/>\n        <path d=\"M10 18 H23 V42 H27 V44 H10 V42 H15 V20 H10 Z\" fill=\"#C2185B\"/>\n        <path d=\"M23 18 H38 V20 H33 L42 36 L52 20 C56 15 64 16 66 22 C68 27 64 33 58 38 L44 52 C36 60 22 60 16 50 C12 42 18 33 28 33 C34 33 38 35 41 39 L38 41 C35 37 31 35 27 36 C21 37 19 43 22 49 C26 55 36 55 42 49 L53 38 C59 32 62 27 60 23 C58 19 54 19 51 23 L41 39 L28 20 H23 Z\" fill=\"#C2185B\"/>\n      </g>\n      <path d=\"M112 20 H116 V48 H112 Z M128 20 L140 48 L152 20 H148 L140 41 L132 20 Z M164 20 H186 V23 H168 V32 H183 V35 H168 V45 H187 V48 H164 Z\" fill=\"#881337\"/>\n    </svg>",
 "MAMAMOO": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 56\" aria-label=\"MAMAMOO\">\n      <!-- Official continuous zigzag waveform MAMAM + OO -->\n      <path d=\"M18 42 L32 14 L46 42 L60 14 L74 42 L88 14 L102 42 L116 14 L130 42 L144 14 L158 42\" fill=\"none\" stroke=\"#1C1C1C\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n      <circle cx=\"182\" cy=\"28\" r=\"14\" fill=\"none\" stroke=\"#1C1C1C\" stroke-width=\"8\"/>\n      <circle cx=\"218\" cy=\"28\" r=\"14\" fill=\"none\" stroke=\"#1C1C1C\" stroke-width=\"8\"/>\n      <path d=\"M18 42 L32 14 L46 42 L60 14 L74 42 L88 14 L102 42 L116 14 L130 42 L144 14 L158 42\" fill=\"none\" stroke=\"#FFFDF3\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n      <circle cx=\"182\" cy=\"28\" r=\"14\" fill=\"none\" stroke=\"#FFFDF3\" stroke-width=\"3.6\"/>\n      <circle cx=\"218\" cy=\"28\" r=\"14\" fill=\"none\" stroke=\"#FFFDF3\" stroke-width=\"3.6\"/>\n    </svg>",
 "BLACKPINK": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 56\" aria-label=\"BLACKPINK\">\n        <rect x=\"10\" y=\"6\" width=\"280\" height=\"44\" fill=\"none\" stroke=\"#F7A7C0\" stroke-width=\"3\"/>\n        <g fill=\"#F7A7C0\" transform=\"translate(28, 0)\">\n          <!-- B -->\n          <path d=\"M26 17h10c3.6 0 5.6 1.8 5.6 4.7 0 2-1.1 3.4-2.8 4 2.1.6 3.4 2.2 3.4 4.5 0 3.2-2.3 5.2-6 5.2H26zm4.2 7.2h5.2c1.5 0 2.3-.7 2.3-1.9s-.8-1.8-2.3-1.8h-5.2zm0 7.7h5.6c1.6 0 2.6-.8 2.6-2.1s-1-2.1-2.6-2.1h-5.6z\"/>\n          <!-- L -->\n          <path d=\"M48 17h4.3v14.8h8.8v3.6H48z\"/>\n          <!-- Λ -->\n          <path d=\"M64 35.4L71.5 17h4.2l7.5 18.4h-4.5l-5.1-13-5.1 13z\"/>\n          <!-- Ɔ (reversed C) -->\n          <path d=\"M85.5 20.5c1.5-2.3 4.1-3.8 7.3-3.8 5.2 0 8.8 3.9 8.8 9.5s-3.6 9.5-8.8 9.5c-3.2 0-5.8-1.5-7.3-3.8l3.4-2.1c.9 1.4 2.2 2.2 3.8 2.2 2.7 0 4.5-2.3 4.5-5.8s-1.8-5.8-4.5-5.8c-1.6 0-2.9.8-3.8 2.2z\"/>\n          <!-- K -->\n          <path d=\"M107 17h4.3v7.8l7.2-7.8h5.2l-7.5 8.1 7.9 10.3h-5.3l-5.5-7.4-2 2.1v5.3H107z\"/>\n          <!-- P -->\n          <path d=\"M142 17h8.4c4.3 0 7 2.5 7 6.2s-2.7 6.2-7 6.2h-4.1v6H142zm4.3 8.8h3.8c1.9 0 3-.9 3-2.6s-1.1-2.6-3-2.6h-3.8z\"/>\n          <!-- I -->\n          <path d=\"M164 17h4.3v18.4H164z\"/>\n          <!-- И (reversed N) -->\n          <path d=\"M176 17h4.3v18.4H176zm12.2 0h4.3v18.4h-4.3zm-7.9 12.2L188.2 17v5.8l-7.9 12.6z\"/>\n          <!-- K -->\n          <path d=\"M200 17h4.3v7.8l7.2-7.8h5.2l-7.5 8.1 7.9 10.3h-5.3l-5.5-7.4-2 2.1v5.3H200z\"/>\n        </g>\n      </svg>",
 "LE SSERAFIM": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 68\" aria-label=\"LE SSERAFIM\">\n        <!-- Official jagged crossed-bar emblem -->\n        <path d=\"M40 8 L145 20 L260 8 L262 15 L176 24 L262 32 L260 39 L145 27 L40 39 L38 32 L124 24 L38 15 Z\" fill=\"#E2E8F0\"/>\n        <path d=\"M98 11 L110 28 L124 9 L136 29 L150 8 L164 29 L178 9 L192 28 L204 11\" fill=\"none\" stroke=\"#7BA4DB\" stroke-width=\"5\" stroke-linejoin=\"miter\"/>\n        <!-- LE SSERAFIM bold wide wordmark -->\n        <g fill=\"#FFFFFF\" transform=\"translate(38,46) scale(1.224,1)\">\n          <path d=\"M0 0h4v12h7v3H0zM17 0h11v3h-7v3h6v3h-6v3h7v3H17zM42 3c0-2 2-3.2 5-3.2 2.4 0 4.3.8 5.4 2l-2 2.4c-.8-.8-2-1.2-3.4-1.2-1 0-1.6.4-1.6 1 0 2 8 1.2 8 6.2 0 2.5-2.2 4-5.4 4-2.8 0-5-.9-6.2-2.4l2-2.4c1 1 2.4 1.6 4.1 1.6 1.2 0 1.9-.4 1.9-1.1 0-2-7.8-1.1-7.8-6zM60 3c0-2 2-3.2 5-3.2 2.4 0 4.3.8 5.4 2l-2 2.4c-.8-.8-2-1.2-3.4-1.2-1 0-1.6.4-1.6 1 0 2 8 1.2 8 6.2 0 2.5-2.2 4-5.4 4-2.8 0-5-.9-6.2-2.4l2-2.4c1 1 2.4 1.6 4.1 1.6 1.2 0 1.9-.4 1.9-1.1 0-2-7.8-1.1-7.8-6zM78 0h11v3h-7v3h6v3h-6v3h7v3H78zM96 0h7c3.2 0 5.2 1.7 5.2 4.6 0 2-1 3.4-2.6 4.1l3 6.3h-4.2l-2.6-5.6H100V15h-4zm4 6.6h2.6c1.4 0 2.2-.7 2.2-1.9s-.8-1.8-2.2-1.8H100zM120 0h4.2l5.6 15h-4l-1-3h-5.4l-1 3h-4zm3.8 9l-1.7-5-1.7 5zM136 0h11v3h-7v3.4h6v3h-6V15h-4zM154 0h4v15h-4zM166 0h4.2l4.3 8.2L178.8 0h4.2v15h-3.8V6.2l-4.7 8.4h-.2l-4.7-8.4V15H166z\"/>\n        </g>\n      </svg>",
 "(G)I-DLE": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 60\" aria-label=\"i-dle\">\n        <!-- Official 2025/2026 i-dle* geometric lowercase wordmark + 5-point star asterisk -->\n        <g fill=\"#FFFFFF\" transform=\"translate(26, 6)\">\n          <!-- i -->\n          <circle cx=\"8\" cy=\"7\" r=\"4.8\"/>\n          <rect x=\"3.5\" y=\"17\" width=\"9\" height=\"31\" rx=\"2\"/>\n          <!-- hyphen -->\n          <rect x=\"20\" y=\"29\" width=\"16\" height=\"7\" rx=\"1.5\"/>\n          <!-- d -->\n          <path d=\"M74 2h9v46h-8.5v-4.2c-2.6 3.2-6.5 5-11.2 5-9.5 0-16.5-7.2-16.5-16.8s7-16.8 16.5-16.8c4.7 0 8.6 1.8 11.2 5V2zm-9.5 38.6c5.4 0 9.5-3.8 9.5-8.6s-4.1-8.6-9.5-8.6-9.4 3.8-9.4 8.6 4 8.6 9.4 8.6z\" fill-rule=\"evenodd\"/>\n          <!-- l -->\n          <rect x=\"92\" y=\"2\" width=\"9\" height=\"46\" rx=\"2\"/>\n          <!-- e -->\n          <path d=\"M109 32c0-9.6 7-16.8 16.6-16.8 9.6 0 16.2 7 16.2 16.8v2.6h-24c.8 4.4 4.2 6.8 8.8 6.8 3.6 0 6.4-1.4 8-3.8l6.6 3.8c-3 4.8-8.2 7.4-14.8 7.4-10.2 0-17.4-7-17.4-16.8zm9-3.4h15.2c-.6-4.2-3.6-6.8-7.6-6.8-4.2 0-7 2.6-7.6 6.8z\" fill-rule=\"evenodd\"/>\n          <!-- 5-point star asterisk (5 members) -->\n          <g transform=\"translate(164, 15)\" stroke=\"#FF1F4B\" stroke-width=\"5.2\" stroke-linecap=\"round\">\n            <line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"-13\"/>\n            <line x1=\"0\" y1=\"0\" x2=\"12.4\" y2=\"-4\"/>\n            <line x1=\"0\" y1=\"0\" x2=\"7.6\" y2=\"10.5\"/>\n            <line x1=\"0\" y1=\"0\" x2=\"-7.6\" y2=\"10.5\"/>\n            <line x1=\"0\" y1=\"0\" x2=\"-12.4\" y2=\"-4\"/>\n          </g>\n        </g>\n      </svg>",
 "TWICE": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 68\" aria-label=\"TWICE\">\n        <!-- Official swirling Tw ribbon monogram + TWICE -->\n        <path d=\"M64 20 C76 14 96 14 114 10 C106 24 98 38 96 48 C94 54 102 54 108 46 C114 38 120 30 126 36 C130 40 126 48 118 50 C110 52 104 46 108 38 C112 30 124 28 134 32 C142 35 144 44 136 48\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"6.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M64 20 C76 14 96 14 114 10 C106 24 98 38 96 48\" fill=\"none\" stroke=\"#FF5FA2\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n        <!-- TWICE pure path --><path d=\"M84 55h10v2.4h-3.6V65h-2.8v-7.6H84zm14 0h2.8l1.7 6.2 1.8-6.2h2.6l1.8 6.2 1.7-6.2h2.8l-3 10h-2.8l-1.8-5.8-1.8 5.8h-2.8zm19 0h2.8v10H117zm7 5c0-3 2.2-5.2 5.4-5.2 2 0 3.6.9 4.4 2.4l-2.3 1.3c-.4-.8-1.2-1.3-2.1-1.3-1.6 0-2.6 1.2-2.6 2.8s1 2.8 2.6 2.8c1 0 1.7-.5 2.1-1.3l2.3 1.3c-.8 1.5-2.4 2.4-4.4 2.4-3.2 0-5.4-2.2-5.4-5.2zm14-5h8v2.4h-5.2v1.5h4.5v2.2h-4.5v1.5h5.3V65H138z\" fill=\"#FFFFFF\"/>\n      </svg>",
 "NMIXX": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 60\" aria-label=\"NMIXX\">\n        <!-- Official tall condensed N M I X X with split X notches, centered x=40..200 -->\n        <g fill=\"#FFFFFF\" transform=\"translate(40, 8)\">\n          <!-- N -->\n          <path d=\"M0 0h7v44H0zM15 0h7v44h-7zM7 0l8 16v8L7 8z\"/>\n          <!-- M -->\n          <path d=\"M32 0h7v44h-7zM46 0h7v44h-7zM60 0h7v44h-7zM39 0l7 14 7-14v8l-7 14-7-14z\"/>\n          <!-- I -->\n          <path d=\"M77 0h7v44h-7z\"/>\n          <!-- X1 (split vertical pillars) -->\n          <path d=\"M94 0h7v17l-7 5zM110 0h7v17l-7 5zM94 27l7-5v22h-7zM110 27l7-5v22h-7zM101 18h9v8h-9z\"/>\n          <!-- X2 -->\n          <path d=\"M128 0h7v17l-7 5zM144 0h7v17l-7 5zM128 27l7-5v22h-7zM144 27l7-5v22h-7zM135 18h9v8h-9z\"/>\n        </g>\n      </svg>",
 "BabyMonster": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 54\" aria-label=\"BABYMONSTER\">\n        <!-- Official bold BABYMONSTER with split-circle O, centered -->\n        <g fill=\"#FFFFFF\" transform=\"translate(16, 12)\">\n          <!-- B -->\n          <path d=\"M0 0h12c4 0 6.5 2 6.5 5.2 0 2.3-1.2 3.8-3 4.5 2.4.7 3.8 2.5 3.8 5 0 3.7-2.7 5.8-7 5.8H0zm5 8.2h6c1.8 0 2.7-.8 2.7-2.2s-.9-2.2-2.7-2.2H5zm0 8.5h6.4c1.9 0 2.9-.9 2.9-2.4s-1-2.4-2.9-2.4H5z\"/>\n          <!-- A -->\n          <path d=\"M22 20.5L29 0h5.5l7 20.5h-5.3l-1.3-4.2h-6.4l-1.3 4.2zm7.6-8h4.2l-2.1-7z\"/>\n          <!-- B -->\n          <path d=\"M45 0h12c4 0 6.5 2 6.5 5.2 0 2.3-1.2 3.8-3 4.5 2.4.7 3.8 2.5 3.8 5 0 3.7-2.7 5.8-7 5.8H45zm5 8.2h6c1.8 0 2.7-.8 2.7-2.2s-.9-2.2-2.7-2.2H50zm0 8.5h6.4c1.9 0 2.9-.9 2.9-2.4s-1-2.4-2.9-2.4H50z\"/>\n          <!-- Y -->\n          <path d=\"M67 0h5.6l4.6 8.2L81.8 0h5.6l-7.5 12.6v7.9h-5.4v-7.9z\"/>\n          <!-- M -->\n          <path d=\"M91 0h5.5l5.5 11.2L107.5 0h5.5v20.5h-5V8.8l-5.2 10.2h-1.6L96 8.8v11.7h-5z\"/>\n          <!-- O (split circle!) -->\n          <path d=\"M126.5 0v5.2c-2.6.6-4.4 2.6-4.4 5.1s1.8 4.5 4.4 5.1v5.2c-5.6-.7-9.6-4.9-9.6-10.3s4-9.6 9.6-10.3zm3 0c5.6.7 9.6 4.9 9.6 10.3s-4 9.6-9.6 10.3v-5.2c2.6-.6 4.4-2.6 4.4-5.1s-1.8-4.5-4.4-5.1z\" fill=\"#E10600\"/>\n          <!-- N -->\n          <path d=\"M144 0h5l8.5 12.2V0h5v20.5h-4.8L149 8v12.5h-5z\"/>\n          <!-- S -->\n          <path d=\"M167 16.5l3.5-3.4c1.6 1.7 3.7 2.6 6 2.6 2 0 3.2-.7 3.2-1.8 0-1.2-1.2-1.7-4.2-2.4-4.2-1-7-2.3-7-6 0-3.5 3-5.8 7.6-5.8 3.3 0 6.1 1 8.1 3l-3.2 3.5c-1.5-1.3-3.2-2-5-2-1.8 0-2.8.7-2.8 1.6 0 1.2 1.2 1.6 4.3 2.4 4.3 1 6.9 2.5 6.9 5.9 0 3.8-3.1 6.2-8.1 6.2-3.7 0-7-1.3-9.3-3.8z\"/>\n          <!-- T -->\n          <path d=\"M188 0h17v4.5h-5.8v16h-5.4v-16H188z\"/>\n          <!-- E -->\n          <path d=\"M209 0h15v4.3h-9.8v3.8h8.6v4.1h-8.6v4h10v4.3H209z\"/>\n          <!-- R -->\n          <path d=\"M229 0h10.5c4.5 0 7.2 2.4 7.2 6.3 0 2.7-1.4 4.7-3.8 5.6l4.4 8.6h-5.7l-3.8-7.7H234v7.7h-5zm5 8.8h4.8c1.9 0 3-.9 3-2.5s-1.1-2.4-3-2.4H234z\"/>\n        </g>\n      </svg>",
 "ILLIT": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 220 60\" aria-label=\"ILLIT\">\n        <!-- Official bold slab-serif ILLIT, centered -->\n        <g fill=\"#3B1230\" transform=\"translate(30, 10)\">\n          <!-- I -->\n          <path d=\"M0 0h22v7h-6v26h6v7H0v-7h6V7H0z\"/>\n          <!-- L -->\n          <path d=\"M30 0h20v7h-5v26h13v-6h6v13H30v-7h5V7h-5z\"/>\n          <!-- L -->\n          <path d=\"M68 0h20v7h-5v26h13v-6h6v13H68v-7h5V7h-5z\"/>\n          <!-- I -->\n          <path d=\"M106 0h22v7h-6v26h6v7h-22v-7h6V7h-6z\"/>\n          <!-- T -->\n          <path d=\"M134 0h34v12h-6V7h-8v26h6v7h-18v-7h6V7h-8v5h-6z\"/>\n        </g>\n      </svg>",
 "Red Velvet": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 64\" aria-label=\"Red Velvet\">\n        <!-- Official-inspired cursive ribbon Red Velvet, centered -->\n        <g fill=\"none\" stroke=\"#FFFFFF\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"translate(22, 8)\">\n          <!-- R + ed -->\n          <path d=\"M12 42 C14 24 18 10 26 8 C34 6 36 16 26 22 C20 25 18 25 22 28 L34 40\" stroke-width=\"3.4\"/>\n          <path d=\"M36 33 C42 33 46 28 42 25 C38 22 33 27 34 34 C35 40 42 42 49 36\" stroke-width=\"2.8\"/>\n          <path d=\"M62 12 L58 38 C52 42 47 38 49 31 C51 25 57 24 60 28\" stroke-width=\"2.8\"/>\n          <!-- V + elvet -->\n          <path d=\"M84 12 C88 26 92 38 96 42 C102 32 112 16 122 8\" stroke-width=\"3.6\"/>\n          <path d=\"M112 33 C118 33 122 28 118 25 C114 22 109 27 110 34 C111 40 118 42 126 36\" stroke-width=\"2.8\"/>\n          <path d=\"M132 10 L130 38 C130 41 135 41 139 36\" stroke-width=\"2.8\"/>\n          <path d=\"M142 26 L147 40 L156 26\" stroke-width=\"2.8\"/>\n          <path d=\"M160 33 C166 33 170 28 166 25 C162 22 157 27 158 34 C159 40 166 42 174 36\" stroke-width=\"2.8\"/>\n          <path d=\"M184 14 L180 38 C180 41 186 41 192 35 M176 24 H192\" stroke-width=\"2.8\"/>\n          <!-- Cherry/heart flourish -->\n          <circle cx=\"204\" cy=\"34\" r=\"3.5\" fill=\"#FDE68A\" stroke=\"none\"/>\n        </g>\n      </svg>",
 "ITZY": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 60\" aria-label=\"ITZY\">\n        <!-- Official condensed lowercase itzy with pink slanted dot, centered -->\n        <g transform=\"translate(52, 6)\">\n          <polygon points=\"4,4 12,1 12,11 4,14\" fill=\"#FF2D95\"/>\n          <rect x=\"4\" y=\"17\" width=\"8\" height=\"27\" fill=\"#FFFFFF\"/>\n          <path d=\"M22 6h8v11h9v6h-9v13c0 3 2 4 6 4h3v6h-4c-8 0-13-4-13-11V23h-5v-6h5z\" fill=\"#FFFFFF\"/>\n          <path d=\"M44 17h24v5L52 40h17v6H43v-5l16-18H44z\" fill=\"#FFFFFF\"/>\n          <path d=\"M74 17h8l7 19 7-19h8L89 54h-8l4-10z\" fill=\"#FFFFFF\"/>\n        </g>\n      </svg>",
 "MEOVV": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 56\" aria-label=\"MEOVV\">\n        <!-- Official flared-serif MEOVV (VV as W), centered -->\n        <g fill=\"#FFFFFF\" transform=\"translate(20, 12)\">\n          <!-- M -->\n          <path d=\"M0 32L7 0h5l8 20L28 0h5l7 32h-5l-4.5-22L21 30h-2L9.5 10 5 32z\"/>\n          <!-- E -->\n          <path d=\"M48 0h22v4H53v10h14v4H53v10h18v4H48z\"/>\n          <!-- O -->\n          <path d=\"M94 0c10 0 17 7 17 16s-7 16-17 16-17-7-17-16S84 0 94 0zm0 4c-7 0-12 5.2-12 12s5 12 12 12 12-5.2 12-12S101 4 94 4z\"/>\n          <!-- V1 -->\n          <path d=\"M118 0h6l11 26L146 0h5.5L137 32h-4.5z\"/>\n          <!-- V2 -->\n          <path d=\"M156 0h6l11 26L184 0h5.5L175 32h-4.5z\"/>\n        </g>\n      </svg>",
 "QWER": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 220 58\" aria-label=\"QWER\">\n        <!-- Official playful rounded multi-color Q W E R, centered -->\n        <g fill=\"none\" stroke-width=\"5.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"translate(30, 9)\">\n          <circle cx=\"20\" cy=\"20\" r=\"14\" stroke=\"#FF8FB1\"/>\n          <path d=\"M24 24l10 10\" stroke=\"#FF8FB1\"/>\n          <path d=\"M48 8l7 24 8-16 8 16 7-24\" stroke=\"#F472B6\"/>\n          <path d=\"M92 8h18M92 20h15M92 32h18M92 8v24\" stroke=\"#6EC6FF\"/>\n          <path d=\"M124 8v24M124 8h12c5 0 8 3 8 7s-3 7-8 7h-12M134 22l10 10\" stroke=\"#A3E635\"/>\n        </g>\n      </svg>",
 "IZ*ONE": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 60\" aria-label=\"IZ*ONE\">\n        <!-- Official thin-line IZ*ONE with center gem inside O & 8-ray asterisk, centered -->\n        <g fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"translate(28, 8)\">\n          <path d=\"M6 6v32M22 6h22L22 38h22\"/>\n          <circle cx=\"88\" cy=\"22\" r=\"19\"/>\n          <!-- Center diamond -->\n          <polygon points=\"88,16 94,22 88,28 82,22\" fill=\"#FFFFFF\" stroke=\"none\"/>\n          <!-- 8-ray asterisk at top-left of O -->\n          <path d=\"M68 4v10M63 9h10M64.5 5.5l7 7M71.5 5.5l-7 7\" stroke=\"#FDE047\" stroke-width=\"2.2\"/>\n          <path d=\"M120 38V14c0-5 4-8 9-8s9 3 9 8v24M150 6h22M150 22h18M150 38h22M150 6v32\"/>\n        </g>\n      </svg>",
 "Gfriend": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 60\" aria-label=\"Gfriend\">\n        <!-- Official heart-crest G emblem + GFRIEND, centered -->\n        <g transform=\"translate(24, 6)\">\n          <path d=\"M26 44C12 36 6 24 12 14c5-8 14-4 14 2 0-6 9-10 14-2 6 10 0 22-14 30z\" fill=\"none\" stroke=\"#A5F3FC\" stroke-width=\"2.4\"/>\n          <path d=\"M31 20c-4-3-10-1-10 5s5 9 10 6v-4h-5\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.6\" stroke-linecap=\"round\"/>\n          <!-- GFRIEND crisp paths -->\n          <g fill=\"#FFFFFF\" transform=\"translate(58, 16)\">\n            <path d=\"M10 0c5 0 8 3 9 7h-4c-.7-2-2.3-3.2-5-3.2-4 0-6.5 3-6.5 7.2s2.5 7.2 6.5 7.2c3 0 5-1.5 5.6-4.2H10v-3.5h9.5v2.2c0 5.5-3.8 9.2-9.5 9.2C3.8 21.7 0 17.2 0 11S3.8 0 10 0zM26 0h13v3.8h-9v5.4h7.5v3.6H30V21h-4zM45 0h8c4 0 6.5 2.2 6.5 5.8 0 2.5-1.3 4.4-3.4 5.2l4 10h-4.4l-3.6-9.2H49V21h-4zm4 8.5h3.6c1.8 0 2.8-.9 2.8-2.4s-1-2.3-2.8-2.3H49zM66 0h4v21h-4zM78 0h13v3.6h-9v4.8h8v3.5h-8v5.5h9.2V21H78zM98 0h4l9.5 13.6V0h4v21h-3.8L102 7.2V21h-4zM123 0h6.5c6.4 0 10.5 4.2 10.5 10.5S135.9 21 129.5 21H123zm4 3.8v13.4h2.5c4 0 6.4-2.6 6.4-6.7s-2.4-6.7-6.4-6.7z\"/>\n          </g>\n        </g>\n      </svg>",
 "Girls' Generation": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 60\" aria-label=\"Girls' Generation\">\n        <!-- Official pastel rose-pink cursive ribbon Girls' Generation + crown accent, centered -->\n        <g fill=\"none\" stroke=\"#E88AA3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"translate(22, 6)\">\n          <path d=\"M26 10 C12 10 4 22 8 34 C12 44 26 42 30 30 H20\" stroke-width=\"3.6\"/>\n          <path d=\"M36 22l-2 16M42 22c2-6 8-6 10 0l-2 16M58 12l-2 26M66 26c4-4 10-2 8 4-2 5-8 5-10 2M80 10l2 6\" stroke-width=\"2.6\"/>\n          <path d=\"M114 14 C100 14 92 26 96 36 C100 44 114 42 118 32 H108\" stroke-width=\"3.4\"/>\n          <path d=\"M124 30c6 0 10-4 6-8s-10 2-8 9c2 6 9 6 14 1M142 22l-2 16c2-8 10-10 12-2l-2 18M160 30c6 0 10-4 6-8s-10 2-8 9c2 6 9 6 14 1M180 20l-2 18M190 22c4-4 10-2 10 4s-6 10-10 6M208 14l-2 24M202 22h12\" stroke-width=\"2.6\"/>\n          <path d=\"M100 6l4-4 4 4 4-4 2 6h-16z\" fill=\"#D4AF37\" stroke=\"none\"/>\n        </g>\n      </svg>",
 "EXID": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 220 60\" aria-label=\"EXID\">\n        <!-- Official interlocking circular-arc EXID, centered -->\n        <g fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"5\" stroke-linecap=\"round\" transform=\"translate(30, 8)\">\n          <path d=\"M36 4 A20 20 0 1 0 36 40 M16 22 H30\"/>\n          <path d=\"M46 4 A20 20 0 0 1 46 40 M76 4 A20 20 0 0 0 76 40\"/>\n          <path d=\"M90 14 V40\"/>\n          <rect x=\"87\" y=\"4\" width=\"6\" height=\"5\" fill=\"#F9A8D4\" stroke=\"none\"/>\n          <path d=\"M104 4 V40 M104 4 A20 18 0 0 1 104 40\"/>\n        </g>\n      </svg>",
 "tripleS": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 56\" aria-label=\"tripleS\">\n        <!-- Official bold geometric tripleS, centered -->\n        <g fill=\"#FFFFFF\" transform=\"translate(36, 12)\">\n          <!-- t -->\n          <path d=\"M6 0h5v7h5v4h-5v14c0 2 1 3 3 3h2v4h-3c-5 0-7-2.5-7-7V11H2V7h4z\"/>\n          <!-- r -->\n          <path d=\"M22 7h5v3c1.5-2.2 3.5-3.3 6.5-3.3v4.8c-3.8 0-6.5 2-6.5 6.2V32h-5z\"/>\n          <!-- i -->\n          <path d=\"M39 0h5v4.5h-5zm0 7h5v25h-5z\"/>\n          <!-- p -->\n          <path d=\"M52 7h5v2.8c1.6-2 4-3.1 6.8-3.1 5.5 0 9.4 4.5 9.4 11.2s-3.9 11.2-9.4 11.2c-2.8 0-5.2-1.1-6.8-3V38h-5zm10.5 17.6c3.4 0 5.6-2.7 5.6-6.7s-2.2-6.7-5.6-6.7-5.6 2.7-5.6 6.7 2.2 6.7 5.6 6.7z\" fill-rule=\"evenodd\"/>\n          <!-- l -->\n          <path d=\"M80 0h5v32h-5z\"/>\n          <!-- e -->\n          <path d=\"M92 18c0-6.7 4.4-11.3 10.6-11.3 6.2 0 10.4 4.6 10.4 11.5v1.6H97.2c.4 3.4 2.6 5.4 5.8 5.4 2.4 0 4.2-1 5.1-2.6l4 2.2c-1.7 2.8-4.8 4.4-9.1 4.4-6.4 0-11-4.5-11-11.2zm5.3-2h10.5c-.4-3.1-2.4-5.2-5.2-5.2-2.9 0-4.9 2.1-5.3 5.2z\" fill-rule=\"evenodd\"/>\n          <!-- S -->\n          <path d=\"M120 26l4.2-3.4c1.8 2.1 4.3 3.3 7.2 3.3 3 0 4.8-1.2 4.8-3.1 0-1.9-1.5-2.8-5.7-3.8-5.4-1.3-9-3.2-9-8.2 0-5 4.1-8.5 10-8.5 4.4 0 8.1 1.4 10.6 4.2l-4 3.6c-1.8-1.8-4.1-2.8-6.7-2.8-2.7 0-4.4 1.2-4.4 2.8 0 1.8 1.4 2.6 5.8 3.7 5.6 1.4 8.9 3.4 8.9 8.3 0 5.3-4.3 8.9-10.7 8.9-5 0-9.1-1.8-11-5z\" fill=\"#38BDF8\"/>\n        </g>\n      </svg>",
 "fromis_9": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 56\" aria-label=\"fromis_9\">\n        <!-- Official double-line ribbon fromis_9 with 2 diamond dots, centered -->\n        <g fill=\"none\" stroke=\"#064E3B\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"translate(22, 10)\">\n          <path d=\"M14 34V10c0-4 3-6 8-6h4M6 18h18\"/>\n          <path d=\"M32 34V18c0-4 3-6 8-6h4\"/>\n          <circle cx=\"58\" cy=\"23\" r=\"10\"/>\n          <path d=\"M76 34V18c0-4 3-6 7-6s7 2 7 6v16M90 18c0-4 3-6 7-6s7 2 7 6v16\"/>\n          <path d=\"M114 18v16\"/>\n          <polygon points=\"114,4 119,9 114,14 109,9\" fill=\"#EC4899\" stroke=\"none\"/>\n          <path d=\"M142 16c-2-2-6-3-10-1-4 2-3 6 2 8l6 2c5 2 5 7 0 9-4 2-9 1-12-2\"/>\n          <path d=\"M150 34h16\"/>\n          <circle cx=\"182\" cy=\"15\" r=\"9\"/>\n          <path d=\"M191 15v13c0 5-4 8-10 8-4 0-7-1.5-9-4\"/>\n        </g>\n      </svg>",
 "FIFTY FIFTY": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 60\" aria-label=\"FIFTY FIFTY\">\n        <!-- Official stacked ribbon FIFTY / FIFTY, centered -->\n        <g fill=\"#FFFFFF\" transform=\"translate(56, 6)\">\n          <path d=\"M10 18c-5 0-8-3-8-7s3-7 8-7c4 0 7 2 9 5V2h6v16h-6v-3c-2 2-5 3-9 3zm0-4c2.5 0 4-1.2 4-3s-1.5-3-4-3-4 1.2-4 3 1.5 3 4 3z\" fill-rule=\"evenodd\"/>\n          <path d=\"M32 2h6v16h-6zM44 2h16v4H50v3h8v4h-8v5h-6zM64 2h18v4h-6v12h-6V6h-6zM86 2h6l5 7 5-7h6l-8 11v5h-6v-5z\"/>\n          <g transform=\"translate(0, 24)\">\n            <path d=\"M10 18c-5 0-8-3-8-7s3-7 8-7c4 0 7 2 9 5V2h6v16h-6v-3c-2 2-5 3-9 3zm0-4c2.5 0 4-1.2 4-3s-1.5-3-4-3-4 1.2-4 3 1.5 3 4 3z\" fill-rule=\"evenodd\"/>\n            <path d=\"M32 2h6v16h-6zM44 2h16v4H50v3h8v4h-8v5h-6zM64 2h18v4h-6v12h-6V6h-6zM86 2h6l5 7 5-7h6l-8 11v5h-6v-5z\"/>\n          </g>\n        </g>\n      </svg>",
 "KISS OF LIFE": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 280 56\" aria-label=\"KISS OF LIFE\">\n        <!-- Official KISS OF LIFE with kissing-lip crescent O, centered -->\n        <g fill=\"#FFFFFF\" transform=\"translate(20, 14)\">\n          <!-- KISS -->\n          <path d=\"M0 0h5v11L14 0h6l-9 11 10 13h-6.5l-7-9.5L5 17v7H0zM24 0h5v24h-5zM34 19l3.6-3.4c1.6 1.7 3.7 2.6 6 2.6 2 0 3.2-.7 3.2-1.8 0-1.2-1.2-1.7-4.2-2.4-4-1-7-2.3-7-6 0-3.5 3-5.8 7.5-5.8 3.2 0 6 1 8 3l-3.2 3.5c-1.5-1.3-3.2-2-5-2-1.8 0-2.8.7-2.8 1.6 0 1.2 1.2 1.6 4.2 2.4 4.2 1 6.8 2.5 6.8 5.9 0 3.8-3 6.2-8 6.2-3.6 0-6.8-1.3-9.1-3.8zM55 19l3.6-3.4c1.6 1.7 3.7 2.6 6 2.6 2 0 3.2-.7 3.2-1.8 0-1.2-1.2-1.7-4.2-2.4-4-1-7-2.3-7-6 0-3.5 3-5.8 7.5-5.8 3.2 0 6 1 8 3l-3.2 3.5c-1.5-1.3-3.2-2-5-2-1.8 0-2.8.7-2.8 1.6 0 1.2 1.2 1.6 4.2 2.4 4.2 1 6.8 2.5 6.8 5.9 0 3.8-3 6.2-8 6.2-3.6 0-6.8-1.3-9.1-3.8z\"/>\n          <!-- Lip-crescent O + F -->\n          <circle cx=\"90\" cy=\"12\" r=\"8\" fill=\"#E0115F\"/>\n          <path d=\"M112 -4 C98 2 98 22 112 28 C104 20 104 4 112 -4 Z\" fill=\"#D4AF37\"/>\n          <path d=\"M116 0h16v4.5h-11v5h9.5v4.3H121V24h-5z\"/>\n          <!-- LIFE -->\n          <path d=\"M148 0h5v19.5h10V24h-15zM168 0h5v24h-5zM180 0h16v4.5h-11v5h9.5v4.3H185V24h-5zM202 0h17v4.3h-12v5.3h10.5v4.2H207v5.7h12.2V24H202z\"/>\n        </g>\n      </svg>",
 "STAYC": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 56\" aria-label=\"STAYC\">\n        <!-- Official half-weighted geometric S T A Y C, centered -->\n        <g fill=\"none\" stroke=\"#FFFFFF\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"translate(28, 10)\">\n          <path d=\"M22 6c-6 0-12 3-12 8s6 6 12 8c6 2 8 8 0 12-5 2.5-12 2-16-2\" stroke-width=\"2.2\"/>\n          <path d=\"M22 22c6 2 8 8 0 12-5 2.5-12 2-16-2\" stroke-width=\"5\"/>\n          <path d=\"M40 6h28\" stroke-width=\"2.2\"/>\n          <path d=\"M54 6v28\" stroke-width=\"5\"/>\n          <path d=\"M80 34L94 6l14 28\" stroke-width=\"2.2\"/>\n          <path d=\"M80 34L94 6\" stroke-width=\"5\"/>\n          <path d=\"M120 6l12 15 12-15M132 21v13\" stroke-width=\"2.2\"/>\n          <path d=\"M120 6l12 15v13\" stroke-width=\"5\"/>\n          <path d=\"M178 8c-10-4-22 2-22 13s12 17 22 13\" stroke-width=\"2.2\"/>\n          <path d=\"M156 21c0 11 12 17 22 13\" stroke-width=\"5\"/>\n        </g>\n      </svg>",
 "APINK": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 220 60\" aria-label=\"APINK\">\n        <!-- Official rounded monoline cursive Apink -->\n        <g fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"translate(22, 8)\">\n          <path d=\"M12 40 C18 22 26 8 34 8 C40 8 40 24 34 40 M10 26 C20 24 32 22 42 24\"/>\n          <path d=\"M52 22 v22 M52 24 c4-6 14-6 14 2 s-10 8-14 4\"/>\n          <path d=\"M78 22 v16\"/>\n          <circle cx=\"78\" cy=\"12\" r=\"2.2\" fill=\"#FFFFFF\" stroke=\"none\"/>\n          <path d=\"M90 38 V24 c0-6 14-6 14 0 v14\"/>\n          <path d=\"M118 14 v24 M136 16 L120 28 L138 38\"/>\n        </g>\n      </svg>",
 "CLC": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 180 60\" aria-label=\"CLC\">\n        <!-- Official interlocking C / C with diagonal L slash -->\n        <g fill=\"none\" stroke=\"#FFC901\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"translate(30, 8)\">\n          <path d=\"M46 12 A18 18 0 1 0 46 38\"/>\n          <path d=\"M42 40 L64 6\"/>\n          <path d=\"M42 40 H96\"/>\n          <path d=\"M104 12 A18 18 0 1 0 104 38\"/>\n        </g>\n      </svg>",
 "AOA": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 60\" aria-label=\"AOA\">\n        <!-- Official ornate gothic-wing A O A -->\n        <g fill=\"none\" stroke=\"#C9A25A\" stroke-width=\"3.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"translate(22, 8)\">\n          <path d=\"M12 40 L28 8 L44 40 M18 28 H38 M12 22 C6 12 18 4 30 10\"/>\n          <ellipse cx=\"78\" cy=\"24\" rx=\"16\" ry=\"18\"/>\n          <path d=\"M112 40 L128 8 L144 40 M118 28 H138 M144 22 C150 12 138 4 126 10\"/>\n        </g>\n      </svg>",
 "2NE1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 220 56\" aria-label=\"2NE1\">\n        <!-- Official futuristic rounded 2 N E 1 -->\n        <g fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"5.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"translate(20, 10)\">\n          <path d=\"M6 6 H28 C34 6 34 20 26 20 H10 C4 20 4 34 10 34 H32\"/>\n          <path d=\"M48 34 V10 C48 4 62 4 62 10 V28 C62 34 76 34 76 28 V4\"/>\n          <path d=\"M96 6 H124 M96 20 H122 M96 34 H124\" stroke=\"#F5C400\"/>\n          <path d=\"M142 8 L150 6 V34\"/>\n        </g>\n      </svg>",
 "4minute": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 220 60\" aria-label=\"4minute\">\n        <!-- Official segmented geometric 4 + MINUTE -->\n        <g transform=\"translate(38, 6)\">\n          <polygon points=\"36,4 36,24 12,24\" fill=\"#E0E0EA\"/>\n          <rect x=\"44\" y=\"4\" width=\"14\" height=\"20\" fill=\"#9B6FC8\"/>\n          <rect x=\"44\" y=\"34\" width=\"14\" height=\"14\" fill=\"#9B6FC8\"/>\n          <path d=\"M8 26h112v6H8z\" fill=\"#FFFFFF\"/>\n          <path d=\"M14 27h3l2 4 2-4h3v5h-2v-3l-2 3-2-3v3h-2zM30 27h3v5h-3zM40 27h3l3 3v-3h2v5h-3l-3-3v3h-2zM54 27h3v3.5c0 .5.4.8 1 .8s1-.3 1-.8V27h3v3.5c0 1.3-1.4 2-4 2s-4-.7-4-2zM68 27h8v1.2h-2.5v3.8h-3v-3.8H68zM82 27h8v1h-5v1h4v1h-4v1h5v1h-8z\" fill=\"#141020\"/>\n        </g>\n      </svg>",
 "After School": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 220 60\" aria-label=\"After School\">\n        <!-- Official varsity crest shield + AS monogram -->\n        <g transform=\"translate(36, 4)\">\n          <path d=\"M18 8 H130 V28 C130 42 74 52 74 52 C74 52 18 42 18 28 Z\" fill=\"#1F2A5A\" stroke=\"#C9A44C\" stroke-width=\"2.5\"/>\n          <path d=\"M52 38 L66 16 L80 38 M57 31 H75\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.2\" stroke-linecap=\"round\"/>\n          <path d=\"M98 18 C90 16 86 22 92 26 L100 30 C106 34 100 40 90 37\" fill=\"none\" stroke=\"#C9A44C\" stroke-width=\"3.2\" stroke-linecap=\"round\"/>\n          <polygon points=\"74,4 76,9 81,9 77,12 78,17 74,14 70,17 71,12 67,9 72,9\" fill=\"#C9A44C\"/>\n        </g>\n      </svg>",
 "I.O.I": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 220 56\" aria-label=\"I.O.I\">\n        <!-- Official English geometric I.O.I wordmark with crystal dots -->\n        <g fill=\"#FFFFFF\" transform=\"translate(36, 8)\">\n          <!-- I -->\n          <rect x=\"0\" y=\"2\" width=\"16\" height=\"4.5\" rx=\"2\"/>\n          <rect x=\"5.5\" y=\"4\" width=\"5\" height=\"32\"/>\n          <rect x=\"0\" y=\"33.5\" width=\"16\" height=\"4.5\" rx=\"2\"/>\n          <!-- dot 1 -->\n          <polygon points=\"32,29 36.5,33.5 32,38 27.5,33.5\" fill=\"#7FD6E8\"/>\n          <!-- O -->\n          <path d=\"M68 2c10.5 0 18.5 7.8 18.5 18S78.5 38 68 38 49.5 30.2 49.5 20 57.5 2 68 2zm0 5.2c-7.4 0-13 5.4-13 12.8s5.6 12.8 13 12.8 13-5.4 13-12.8S75.4 7.2 68 7.2z\" fill-rule=\"evenodd\"/>\n          <!-- dot 2 -->\n          <polygon points=\"104,29 108.5,33.5 104,38 99.5,33.5\" fill=\"#7FD6E8\"/>\n          <!-- I -->\n          <rect x=\"120\" y=\"2\" width=\"16\" height=\"4.5\" rx=\"2\"/>\n          <rect x=\"125.5\" y=\"4\" width=\"5\" height=\"32\"/>\n          <rect x=\"120\" y=\"33.5\" width=\"16\" height=\"4.5\" rx=\"2\"/>\n        </g>\n      </svg>",
 "f(x)": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 180 60\" aria-label=\"f(x)\">\n        <!-- Official f(x) with floral top flourish -->\n        <g fill=\"#FFFFFF\" transform=\"translate(36, 6)\">\n          <path d=\"M24 44 V18 C24 8 34 4 42 8 C36 12 32 14 32 20 V44 Z\"/>\n          <circle cx=\"44\" cy=\"10\" r=\"5\" fill=\"#F7A8C4\"/>\n          <circle cx=\"51\" cy=\"15\" r=\"4\" fill=\"#C7D2FE\"/>\n          <path d=\"M46 22 C40 28 40 38 46 44 M88 22 C94 28 94 38 88 44\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.2\"/>\n          <path d=\"M54 22 L80 44 M80 22 L54 44\" stroke=\"#FFFFFF\" stroke-width=\"4.5\" stroke-linecap=\"round\"/>\n        </g>\n      </svg>",
 "KARA": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 56\" aria-label=\"KARA\">\n        <!-- Official flared-serif K Λ R Λ -->\n        <g fill=\"#FFFFFF\" transform=\"translate(26, 10)\">\n          <path d=\"M0 0h5v16L20 0h7L11 17 28 36h-7L6 19v17H0z\"/>\n          <path d=\"M56 0h5l14 36h-5.5L58.5 7 47.5 36H42z\"/>\n          <path d=\"M90 0h12c6 0 10 3.4 10 9 0 4.2-2.4 7.4-6.4 8.5L114 36h-5.8l-7.5-17.5H95V36h-5zm5 4.2v10.5h6.5c3.5 0 5.5-2 5.5-5.3s-2-5.2-5.5-5.2z\"/>\n          <path d=\"M144 0h5l14 36h-5.5L146.5 7 135.5 36H130z\"/>\n        </g>\n      </svg>",
 "Miss A": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 56\" aria-label=\"Miss A\">\n        <!-- Official serif MISS + stiletto-legs A -->\n        <g fill=\"#FFFFFF\" transform=\"translate(18, 10)\">\n          <path d=\"M0 34V2h6l9 19L24 2h6v32h-5V11l-8 17h-4L5 11v23z\"/>\n          <path d=\"M38 2h5v32h-5z\"/>\n          <path d=\"M52 26c2 3 5 4 9 4 4 0 6-2 6-5 0-3-2-4-7-6-6-2-9-5-9-10 0-5 4-8 10-8 4 0 8 1 10 4l-3 4c-2-2-4-3-7-3-3 0-5 1-5 4 0 3 2 4 7 6 6 2 9 5 9 10 0 6-5 9-11 9-5 0-9-2-12-5z\"/>\n          <path d=\"M80 26c2 3 5 4 9 4 4 0 6-2 6-5 0-3-2-4-7-6-6-2-9-5-9-10 0-5 4-8 10-8 4 0 8 1 10 4l-3 4c-2-2-4-3-7-3-3 0-5 1-5 4 0 3 2 4 7 6 6 2 9 5 9 10 0 6-5 9-11 9-5 0-9-2-12-5z\"/>\n          <!-- Stiletto A -->\n          <path d=\"M128 2h7l14 32h-6l-4-9h-15l-4 9h-6z\" fill=\"#D7263D\"/>\n          <path d=\"M126 20h11l-5.5-12z\" fill=\"#141013\"/>\n          <path d=\"M114 34h8M141 34h8\" stroke=\"#C9A227\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n        </g>\n      </svg>",
 "SISTAR": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 56\" aria-label=\"SISTAR\">\n        <!-- Brush-script energetic SISTAR -->\n        <g fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"translate(20, 8)\">\n          <path d=\"M24 10c-8-4-18 0-16 8 2 7 18 4 16 14-1 6-11 8-18 4\"/>\n          <path d=\"M38 8L34 36\"/>\n          <path d=\"M68 10c-8-4-18 0-16 8 2 7 18 4 16 14-1 6-11 8-18 4\"/>\n          <path d=\"M80 8h22M91 8L87 36\"/>\n          <path d=\"M104 36l13-28 9 28M108 26h14\"/>\n          <path d=\"M136 36l4-28h12c6 0 8 4 7 9-1 4-5 6-11 6h-10M148 23l8 13\"/>\n        </g>\n      </svg>",
 "T-ara": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 220 64\" aria-label=\"T-ara\">\n        <!-- Royal crown emblem above serif T-ARA -->\n        <g transform=\"translate(24, 4)\">\n          <path d=\"M62 18L56 6l12 6 8-10 8 10 12-6-6 12z\" fill=\"#F6D32D\" stroke=\"#FFFDF5\" stroke-width=\"1.2\"/>\n          <g fill=\"#FFFDF5\" transform=\"translate(0, 24)\">\n            <path d=\"M0 0h28v5H17v25h-6V5H0z\"/>\n            <rect x=\"33\" y=\"14\" width=\"12\" height=\"4\" fill=\"#F6D32D\"/>\n            <path d=\"M52 30L64 0h6l12 30h-6l-3-7H61l-3 7zm11-12h8l-4-10z\"/>\n            <path d=\"M90 0h14c6 0 10 3 10 9 0 4-2 7-6 8l8 13h-6l-7-12h-7v12h-6zm6 4.5v9.5h7c3.5 0 5.5-1.8 5.5-4.8s-2-4.7-5.5-4.7z\"/>\n            <path d=\"M124 30L136 0h6l12 30h-6l-3-7h-12l-3 7zm11-12h8l-4-10z\"/>\n          </g>\n        </g>\n      </svg>",
 "RESCENE": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 64\" aria-label=\"RESCENE\">\n        <!-- Interlocking SR ribbon emblem + flared serif RESCENE -->\n        <g fill=\"#FFFFFF\" transform=\"translate(18, 4)\">\n          <path d=\"M112 2c6 0 10 4 8 9-2 4-8 6-14 8-5 2-6 5-3 7 3 2 9 0 13-3\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n          <polygon points=\"112,8 114,13 119,15 114,17 112,22 110,17 105,15 110,13\" fill=\"#FFF5F8\"/>\n          <g transform=\"translate(0, 26)\">\n            <path d=\"M0 0h12c5 0 8 3 8 7.5 0 3.5-2 6-5.5 7L21 26h-4.5l-6-10.5H4V26H0zm4 3.5v8.5h7c3 0 4.8-1.6 4.8-4.2S14 3.5 11 3.5z\"/>\n            <path d=\"M30 0h18v3.5H34v7.5h12v3.5H34v8h14V26H30z\"/>\n            <path d=\"M58 20c2 2 5 3 8 3 3.5 0 5.5-1.6 5.5-4s-2-3.5-6-5c-5-1.8-7.5-4-7.5-8 0-4.2 3.5-7 8.5-7 3.5 0 6.5 1 8.5 3l-2.5 3c-1.8-1.5-4-2.2-6-2.2-3 0-4.5 1.4-4.5 3.2 0 2.2 1.8 3.2 6 4.8 5 1.8 7.5 4 7.5 8.4 0 4.6-3.8 7.6-9.5 7.6-4 0-7.8-1.4-10.5-3.8z\"/>\n            <path d=\"M95 0c5 0 9 2 11.5 5.5l-3.2 2.4C101.2 5 98.5 3.6 95 3.6c-5.5 0-9.2 4-9.2 9.4s3.7 9.4 9.2 9.4c3.5 0 6.2-1.4 8.3-4.2l3.2 2.4C104 24 100 26.4 95 26.4c-7.8 0-13.5-5.6-13.5-13.4S87.2 0 95 0z\"/>\n            <path d=\"M115 0h18v3.5h-14v7.5h12v3.5h-12v8h14V26h-18z\"/>\n            <path d=\"M142 0h4l13 18.5V0h4v26h-4l-13-18.5V26h-4z\"/>\n            <path d=\"M172 0h18v3.5h-14v7.5h12v3.5h-12v8h14V26h-18z\"/>\n          </g>\n        </g>\n      </svg>",
 "H1-KEY": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 220 56\" aria-label=\"H1-KEY\">\n        <!-- Condensed industrial stencil H1-KEY -->\n        <g fill=\"#FFFFFF\" transform=\"translate(20, 8)\">\n          <path d=\"M0 0h7v16h12V0h7v38h-7V22H7v16H0z\"/>\n          <path d=\"M36 8l8-8h6v38h-7V9l-5 4z\" fill=\"#E8304A\"/>\n          <rect x=\"58\" y=\"17\" width=\"12\" height=\"5\" fill=\"#F7A8C4\"/>\n          <path d=\"M78 0h7v16L99 0h8L92 18l16 20h-8L85 20v18h-7z\"/>\n          <path d=\"M114 0h22v6h-15v9h13v6h-13v11h15v6h-22z\"/>\n          <path d=\"M142 0h8l8 16 8-16h8l-12 22v16h-8V22z\"/>\n        </g>\n      </svg>",
 "Hearts2Hearts": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 310 52\" aria-label=\"Hearts2Hearts\">\n        <!-- Complete HEARTS + Clover Heart 2 + HEARTS -->\n        <g fill=\"#FFFFFF\" transform=\"translate(6, 8)\">\n          <!-- Left HEARTS -->\n          <path d=\"M0 4h4v12h10V4h4v28h-4V20H4v12H0z\"/>\n          <path d=\"M22 4h14v4H26v8h9v4h-9v8h10v4H22z\"/>\n          <path d=\"M39 32l8-28h5l8 28h-4.4l-1.8-6.8h-8.6L43.4 32zm7.2-10.8h6.4L49.4 10z\"/>\n          <path d=\"M63 4h10c4.6 0 7.6 2.6 7.6 6.8 0 3.2-1.8 5.6-4.8 6.5L81 32h-4.6l-4.8-13.5H67V32h-4zm4 3.6v7.4h5.6c2.6 0 4-1.4 4-3.7s-1.4-3.7-4-3.7z\"/>\n          <path d=\"M83 4h17v4h-6.5v24h-4V8H83z\"/>\n          <path d=\"M103 26.2l3-2.6c1.4 1.8 3.6 2.8 6 2.8 2.6 0 4.2-1.1 4.2-2.7 0-1.6-1.2-2.4-4.8-3.4-4.4-1.2-7.2-3-7.2-7.2 0-4.4 3.5-7.4 8.5-7.4 3.6 0 6.6 1.2 8.6 3.5l-2.8 2.8c-1.5-1.5-3.4-2.4-5.7-2.4-2.4 0-3.9 1-3.9 2.5 0 1.6 1.2 2.3 4.8 3.3 4.6 1.3 7.3 3.1 7.3 7.4 0 4.6-3.7 7.7-9 7.7-4.2 0-7.5-1.5-9-4.3z\"/>\n          <!-- Center Clover Heart 2 -->\n          <path d=\"M130 16c0-6 4.8-10.5 10.5-10.5 3.4 0 6.2 1.7 7.5 4.3 1.3-2.6 4.1-4.3 7.5-4.3 5.7 0 10.5 4.5 10.5 10.5 0 8-18 17-18 17s-18-9-18-17z\" fill=\"#FFE45C\"/>\n          <path d=\"M142 13c2.8-2.2 7-.4 6 3.6-1 3.2-6 4.4-5 7.4h7.5\" fill=\"none\" stroke=\"#0F2942\" stroke-width=\"2.6\" stroke-linecap=\"round\"/>\n          <!-- Right HEARTS -->\n          <g transform=\"translate(174, 0)\">\n            <path d=\"M0 4h4v12h10V4h4v28h-4V20H4v12H0z\"/>\n            <path d=\"M22 4h14v4H26v8h9v4h-9v8h10v4H22z\"/>\n            <path d=\"M39 32l8-28h5l8 28h-4.4l-1.8-6.8h-8.6L43.4 32zm7.2-10.8h6.4L49.4 10z\"/>\n            <path d=\"M63 4h10c4.6 0 7.6 2.6 7.6 6.8 0 3.2-1.8 5.6-4.8 6.5L81 32h-4.6l-4.8-13.5H67V32h-4zm4 3.6v7.4h5.6c2.6 0 4-1.4 4-3.7s-1.4-3.7-4-3.7z\"/>\n            <path d=\"M83 4h17v4h-6.5v24h-4V8H83z\"/>\n            <path d=\"M103 26.2l3-2.6c1.4 1.8 3.6 2.8 6 2.8 2.6 0 4.2-1.1 4.2-2.7 0-1.6-1.2-2.4-4.8-3.4-4.4-1.2-7.2-3-7.2-7.2 0-4.4 3.5-7.4 8.5-7.4 3.6 0 6.6 1.2 8.6 3.5l-2.8 2.8c-1.5-1.5-3.4-2.4-5.7-2.4-2.4 0-3.9 1-3.9 2.5 0 1.6 1.2 2.3 4.8 3.3 4.6 1.3 7.3 3.1 7.3 7.4 0 4.6-3.7 7.7-9 7.7-4.2 0-7.5-1.5-9-4.3z\"/>\n          </g>\n        </g>\n      </svg>",
 "KiiiKiii": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 56\" aria-label=\"KiiiKiii\">\n        <!-- Pixel geometric KiiiKiii with 3-dot iii clusters -->\n        <g fill=\"#1F2937\" transform=\"translate(18, 10)\">\n          <path d=\"M0 0h7v14L20 0h9L15 16l15 18h-9L7 19v15H0z\"/>\n          <!-- iii -->\n          <rect x=\"35\" y=\"4\" width=\"6\" height=\"6\" fill=\"#2BC4C4\"/><rect x=\"35\" y=\"14\" width=\"6\" height=\"20\"/>\n          <rect x=\"46\" y=\"0\" width=\"6\" height=\"6\" fill=\"#FFFFFF\"/><rect x=\"46\" y=\"10\" width=\"6\" height=\"24\"/>\n          <rect x=\"57\" y=\"4\" width=\"6\" height=\"6\" fill=\"#2BC4C4\"/><rect x=\"57\" y=\"14\" width=\"6\" height=\"20\"/>\n          <!-- K -->\n          <path d=\"M72 0h7v14L92 0h9L87 16l15 18h-9L79 19v15h-7z\"/>\n          <!-- iii -->\n          <rect x=\"107\" y=\"4\" width=\"6\" height=\"6\" fill=\"#2BC4C4\"/><rect x=\"107\" y=\"14\" width=\"6\" height=\"20\"/>\n          <rect x=\"118\" y=\"0\" width=\"6\" height=\"6\" fill=\"#FFFFFF\"/><rect x=\"118\" y=\"10\" width=\"6\" height=\"24\"/>\n          <rect x=\"129\" y=\"4\" width=\"6\" height=\"6\" fill=\"#2BC4C4\"/><rect x=\"129\" y=\"14\" width=\"6\" height=\"20\"/>\n        </g>\n      </svg>",
 "A2O LITE": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 220 60\" aria-label=\"A2O LITE\">\n        <!-- Futuristic rounded-rect line-art A2O + wide LITE -->\n        <g fill=\"none\" stroke=\"#00F0FF\" stroke-width=\"3.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"translate(26, 4)\">\n          <path d=\"M10 26V10a8 8 0 0 1 8-8h16a8 8 0 0 1 8 8v16M10 16h32\"/>\n          <path d=\"M56 6a8 8 0 0 1 8-4h16a6 6 0 0 1 6 6c0 4-3 6-8 7l-14 2a6 6 0 0 0-6 6v3h30\"/>\n          <rect x=\"102\" y=\"2\" width=\"38\" height=\"24\" rx=\"10\"/>\n          <g stroke=\"#FFFFFF\" stroke-width=\"2.4\" transform=\"translate(26, 36)\">\n            <path d=\"M0 0v14h14\"/>\n            <path d=\"M28 0v14\"/>\n            <path d=\"M42 0h18M51 0v14\"/>\n            <path d=\"M72 0h16M72 7h12M72 14h16\"/>\n          </g>\n        </g>\n      </svg>",
 "BESTie": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 220 56\" aria-label=\"BESTie\">\n        <!-- Sweet rounded BESTie with heart dot on i -->\n        <g fill=\"#FFFFFF\" transform=\"translate(20, 10)\">\n          <path d=\"M0 2h12c5 0 8 2.5 8 6.5 0 2.8-1.5 4.8-4 5.8 3.2 1 5 3.4 5 6.8 0 4.6-3.5 7.9-9 7.9H0zm5 4.2v6.3h6c2.4 0 3.8-1.2 3.8-3.2S13.4 6.2 11 6.2zm0 10.5v7.8h6.5c2.6 0 4.2-1.4 4.2-3.9s-1.6-3.9-4.2-3.9z\"/>\n          <path d=\"M28 2h16v4.5H33.5v6.2h9v4.4h-9v7.4H44V29H28z\"/>\n          <path d=\"M52 22c2 2.2 4.8 3.2 7.8 3.2 3.2 0 5-1.4 5-3.4 0-2.2-1.8-3.2-6-4.4-5-1.5-7.8-3.8-7.8-8 0-4.4 3.6-7.6 9.2-7.6 3.8 0 7 1.2 9.4 3.4l-2.8 3.8c-2-1.8-4.2-2.6-6.6-2.6-2.8 0-4.4 1.2-4.4 3 0 2 1.8 3 6 4.2 5.2 1.5 7.8 3.8 7.8 8.2 0 4.8-3.8 8-9.8 8-4.4 0-8.2-1.4-10.8-4z\"/>\n          <path d=\"M74 2h20v4.6h-7.2V29h-5.6V6.6H74z\"/>\n          <!-- Heart dot i -->\n          <path d=\"M104 6c-1.5-2-4.5-1.5-5 1-.4 2.2 2.5 4.2 5 6 2.5-1.8 5.4-3.8 5-6-.5-2.5-3.5-3-5-1z\" fill=\"#7FE3C4\"/>\n          <rect x=\"101.5\" y=\"15\" width=\"5\" height=\"14\" rx=\"2.5\"/>\n          <path d=\"M122 14c5.5 0 9.5 3.6 9.5 8.6v1.4h-14c.6 2.2 2.4 3.4 5 3.4 2 0 3.6-.7 5-1.8l2.5 3.2c-2 1.8-4.6 2.8-7.8 2.8-6 0-10-3.8-10-9s4-8.6 9.8-8.6zm-4.5 6.8h9c-.4-2-2-3.2-4.5-3.2s-4 1.2-4.5 3.2z\"/>\n        </g>\n      </svg>",
 "izna": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 180 60\" aria-label=\"izna\">\n        <!-- Official tall condensed lowercase izna wordmark -->\n        <g fill=\"#FFFFFF\" transform=\"translate(26, 6)\">\n          <!-- i -->\n          <circle cx=\"8\" cy=\"6\" r=\"4.5\" fill=\"#5EEAD4\"/>\n          <rect x=\"4\" y=\"14\" width=\"8\" height=\"32\" rx=\"4\"/>\n          <!-- z -->\n          <path d=\"M22 14h22v6L30 40h14v6H22v-6l14-20H22z\"/>\n          <!-- n -->\n          <path d=\"M52 14h8v4c2-3 5-4.5 8.5-4.5 6 0 10.5 4.2 10.5 11.5V46h-8V25.5c0-3.8-2.2-6-5.5-6s-5.5 2.2-5.5 6V46h-8z\"/>\n          <!-- a -->\n          <path d=\"M98 13.5c7.5 0 13 5 13 13V46h-7.5v-3.5c-2 2.6-5 4-8.5 4-6 0-10.5-4-10.5-10 0-6.2 4.8-10 12.2-10h6.8v-1c0-3.8-2.5-6-6.2-6-3 0-5.4 1.2-7 3.4l-4.8-4.2c2.8-3.4 7-5.2 12.5-5.2zm5.5 18.5h-6c-3.5 0-5.5 1.6-5.5 4.2 0 2.5 2 4.2 5 4.2 3.8 0 6.5-2.6 6.5-6.4z\" fill-rule=\"evenodd\"/>\n        </g>\n      </svg>"
};

// ==== tools/group-theme/ui-icons.js ====
// 介面圖示：把表情符號換成自己畫的圖示（剪影，顏色、效果由各版型的 CSS 決定）
// UIIcons.on() 開始換（換上風格時），UIIcons.off() 換回表情符號（換回預設風格時）
window.UIIcons = (function(){
  const S = {
    mic: '<rect x="8" y="1.5" width="8" height="13" rx="4"/><path d="M4.5 10.5h2a5.5 5.5 0 0011 0h2a7.5 7.5 0 01-6.5 7.4V21h3.5v2h-9v-2H11v-3.1a7.5 7.5 0 01-6.5-7.4z"/>',
    book: '<path d="M3 3.5C6 2.5 9 2.7 11.2 4.4V21c-2.3-1.5-5.2-1.7-8.2-.8zM12.8 4.4C15 2.7 18 2.5 21 3.5v16.7c-3-.9-5.9-.7-8.2.8z"/>',
    cloud: '<path d="M6.5 20a5.5 5.5 0 01-.8-10.9A7 7 0 0119.2 8.6 5.7 5.7 0 0118 20z"/>',
    cards: '<rect x="2.5" y="5" width="12" height="16" rx="2" transform="rotate(-12 8.5 13)"/><rect x="9.5" y="3" width="12" height="16" rx="2" transform="rotate(8 15.5 11)"/>',
    recycle: '<path d="M12 2.5l4 4-4 4V8a5 5 0 00-4.6 3L5.2 9.8A7.5 7.5 0 0112 5.5zM21 12.5a9 9 0 01-9 9v2.5l-4-4 4-4V18.5a6 6 0 006-6zM3 12.5h3a6 6 0 003 5.2l-1.5 2.6A9 9 0 013 12.5z"/>',
    chart: '<rect x="3" y="13" width="4.5" height="8" rx="1"/><rect x="9.75" y="8" width="4.5" height="13" rx="1"/><rect x="16.5" y="3" width="4.5" height="18" rx="1"/>',
    crown: '<path d="M2 7l5 4.5L12 3l5 8.5L22 7l-2 12H4zM4 20.5h16V22H4z"/>',
    dice: '<path fill-rule="evenodd" d="M6 2.5h12A3.5 3.5 0 0121.5 6v12a3.5 3.5 0 01-3.5 3.5H6A3.5 3.5 0 012.5 18V6A3.5 3.5 0 016 2.5zM8 6.3a1.7 1.7 0 100 3.4 1.7 1.7 0 000-3.4zm8 0a1.7 1.7 0 100 3.4 1.7 1.7 0 000-3.4zm-4 4a1.7 1.7 0 100 3.4 1.7 1.7 0 000-3.4zm-4 4a1.7 1.7 0 100 3.4 1.7 1.7 0 000-3.4zm8 0a1.7 1.7 0 100 3.4 1.7 1.7 0 000-3.4z"/>',
    sparkle: '<path d="M10 1c.8 5 3.5 7.7 8.5 8.5-5 .8-7.7 3.5-8.5 8.5-.8-5-3.5-7.7-8.5-8.5C6.5 8.7 9.2 6 10 1zM19 14c.4 2.4 1.6 3.6 4 4-2.4.4-3.6 1.6-4 4-.4-2.4-1.6-3.6-4-4 2.4-.4 3.6-1.6 4-4z"/>',
  };
  const EMO = { '🎤':'mic', '📕':'book', '☁️':'cloud', '☁':'cloud', '🃏':'cards', '♻️':'recycle', '♻':'recycle', '📊':'chart', '👑':'crown', '🎲':'dice', '✨':'sparkle' };
  const css = Object.entries(S).map(([k, p]) => {
    const u = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${p}</svg>`)}")`;
    return `.ti-${k}::before{-webkit-mask-image:${u};mask-image:${u}}`; }).join('\n');
  let st = null, obs = null;
  const re = /(☁️|☁|♻️|♻|🎤|📕|🃏|📊|👑|🎲|✨)/u;
  const swap = node => {
    // 同一批變動裡先被移出畫面（或已經換過）的文字節點沒有 parentNode，跳過
    if (node.nodeType !== 3 || !node.parentNode || !re.test(node.nodeValue) || node.parentNode?.closest?.('script,style,textarea,input')) return;
    const frag = document.createDocumentFragment();
    node.nodeValue.split(re).forEach(part => {
      if (EMO[part]) { const s = document.createElement('span'); s.className = 'ti ti-' + EMO[part]; s.setAttribute('aria-hidden', 'true'); s.dataset.e = part; frag.appendChild(s); }
      else if (part) frag.appendChild(document.createTextNode(part.replace(/^\s+/, ' ')));
    });
    node.parentNode.replaceChild(frag, node);
  };
  const walk = root => { const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); const list = []; while (w.nextNode()) list.push(w.currentNode); list.forEach(swap); };
  function on() {
    if (obs) return;
    if (!st) { st = document.createElement('style'); st.textContent = css; document.head.appendChild(st); }
    walk(document.body);
    obs = new MutationObserver(ms => ms.forEach(m => { if (m.type === 'characterData') swap(m.target); else m.addedNodes.forEach(n => n.nodeType === 3 ? swap(n) : n.nodeType === 1 && walk(n)); }));
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  function off() {
    if (!obs) return;
    obs.disconnect(); obs = null;
    // 圖示換回原本的表情符號（後面接的空白是換的時候加的，照舊）
    document.querySelectorAll('span.ti[data-e]').forEach(s => s.replaceWith(document.createTextNode(s.dataset.e)));
  }
  return { on, off };
})();

// ==== tools/group-theme/theme-engine.js ====
// 團體專屬風格引擎：GroupTheme.apply(團名) 換上、GroupTheme.clear() 換回預設風格
// 每團設定在 themes-data.js 的 GROUP_THEMES：{ base, c1, c2, font, fan, tagline, motif, fx, fxAnim, fxN, fxSize, hl, c1s, bg, light… }
// 樣式表清單在 window.GROUP_THEME_CSS（第一次換上時才載入），團名字樣在 window.GROUP_LOGOS
window.GroupTheme = (function(){
  const hex = h => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
  const lum = h => { const [r, g, b] = hex(h); return 0.299 * r + 0.587 * g + 0.114 * b; };
  const ink = h => lum(h) > 160 ? '#2b2b2b' : '#ffffff';
  const deep = h => { const [r, g, b] = hex(h), k = lum(h) > 160 ? 0.55 : 0.75; return `rgb(${r*k|0},${g*k|0},${b*k|0})`; };
  const svgUrl = s => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
  const PROPS = ['--c1', '--c2', '--c1-ink', '--c2-ink', '--c1-deep', '--c2-deep', '--nf', '--hl', '--c1s', '--bgc', '--motif'];
  const CLASS_RE = /^(th|b-.+|fx-.+|g-.+|bg-light|bg-dark|after-mode)$/;
  let current = null, cssLoaded = false, timers = [];
  // 風格加進頁面的東西都標 data-gt，換掉時一起移除
  const mark = el => { el.setAttribute('data-gt', ''); return el; };

  function loadCss() {
    if (cssLoaded) return; cssLoaded = true;
    (window.GROUP_THEME_CSS || ['themes.css']).forEach(f => {
      const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = f; document.head.appendChild(l); });
  }

  function clear() {
    const b = document.body;
    [...b.classList].filter(c => CLASS_RE.test(c)).forEach(c => b.classList.remove(c));
    PROPS.forEach(p => b.style.removeProperty(p));
    document.querySelectorAll('[data-gt]').forEach(el => el.remove());
    document.querySelectorAll('.fan-badge').forEach(el => el.remove());
    timers.forEach(clearInterval); timers = [];
    if (window.UIIcons) UIIcons.off();
    current = null;
  }

  // opt.logo：橫幅用團名字樣（預設開；沒有字樣的團照舊顯示文字）
  function apply(name, opt) {
    const t = window.GROUP_THEMES && GROUP_THEMES[name];
    clear();
    if (!t || typeof GIRL_GROUPS === 'undefined' || !GIRL_GROUPS[name]) return false;  // GIRL_GROUPS 是遊戲的 const，不在 window 上
    opt = opt || {};
    loadCss();
    const b = document.body, st = b.style;
    // g-<代號>：每團專屬 CSS 用（團名轉小寫、英數以外換成 -）
    const gid = 'g-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    b.classList.add('th', 'b-' + t.base, 'fx-' + (t.fxAnim || 'drift'), gid);
    st.setProperty('--c1', t.c1); st.setProperty('--c2', t.c2);
    st.setProperty('--c1-ink', t.c1ink || ink(t.c1)); st.setProperty('--c2-ink', t.c2ink || ink(t.c2));
    st.setProperty('--c1-deep', deep(t.c1)); st.setProperty('--c2-deep', deep(t.c2));
    st.setProperty('--nf', `'${t.font}'`);
    if (t.hl) st.setProperty('--hl', t.hl);    // 跟底色對比夠的強調色
    if (t.c1s) st.setProperty('--c1s', t.c1s); // 放字用的主色（對比不夠時調過）
    if (t.bg) { st.setProperty('--bgc', t.bg); b.classList.add(t.light ? 'bg-light' : 'bg-dark'); }
    if (t.motif && window.ICONS) st.setProperty('--motif', svgUrl(ICONS[t.motif](t, true)));
    const logo = opt.logo !== false && window.GROUP_LOGOS && GROUP_LOGOS[name];
    // 字型：團名用的 Google Font（加上版型需要的中文字型）
    const fams = [t.font.replace(/ /g, '+') + (t.fw ? ':wght@' + t.fw : ''), 'Noto+Sans+TC:wght@400;700;900'];
    if (t.logoFont && logo) fams.push(t.logoFont.replace(/ /g, '+') + ':ital,wght@0,400;0,700;1,700');
    if (t.base === 'sticker') fams.push('LXGW+WenKai+TC:wght@400;700');
    if (t.base === 'retro') fams.push('Noto+Serif+TC:wght@400;700');
    const lf = mark(document.createElement('link')); lf.rel = 'stylesheet';
    lf.href = 'https://fonts.googleapis.com/css2?' + fams.map(f => 'family=' + f).join('&') + '&display=swap';
    document.head.appendChild(lf);
    // 飄動的小圖案（固定亂數）
    if (t.fx && window.ICONS) {
      let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      const layer = mark(document.createElement('div')); layer.className = 'fx-layer';
      const [s0, s1] = t.fxSize || [16, 30];
      for (let i = 0; i < (t.fxN || 12); i++) {
        const d = document.createElement('div'); d.className = 'fx'; const sz = s0 + rnd() * (s1 - s0);
        Object.assign(d.style, { width: sz + 'px', height: sz + 'px', left: (rnd() * 96) + '%', top: (rnd() * 96) + '%',
          backgroundImage: svgUrl(ICONS[t.fx](t, false)), animationDelay: (-rnd() * 12) + 's' });
        layer.appendChild(d);
      }
      b.prepend(layer);
    }
    // 主畫面上方的專屬橫幅
    const home = document.getElementById('page-home');
    const ban = mark(document.createElement('div')); ban.className = 'sb';
    ban.innerHTML = '<div class="sb-label"></div><div class="sb-name"></div><div class="sb-faces"></div>';
    const label = window.groupLabel ? groupLabel(name) : name, nm = t.display || label;
    ban.querySelector('.sb-label').textContent = t.tagline || '';
    const nameEl = ban.querySelector('.sb-name');
    nameEl.textContent = nm;
    const wide = /Syncopate|Orbitron|Rubik Mono|Unbounded|Bungee|Major Mono|Audiowide|Dela|Russo/.test(t.font);
    const len = nm.length * (wide ? 1.4 : 1);
    nameEl.style.fontSize = (len > 16 ? 26 : len > 11 ? 32 : len > 7 ? 38 : 46) + 'px';
    if (t.fw) nameEl.style.fontWeight = t.fw;
    if (logo) { b.classList.add('after-mode'); nameEl.innerHTML = logo.replace(/\{\{c1\}\}/g, t.c1).replace(/\{\{c2\}\}/g, t.c2); }
    GIRL_GROUPS[name].slice(0, 12).forEach(m => { const i = document.createElement('img'); i.src = getCardThumb(name, m); i.alt = ''; ban.querySelector('.sb-faces').appendChild(i); });
    if (home) home.insertBefore(ban, home.firstChild);
    // 字樣 SVG 依實際畫出來的範圍重設 viewBox，置中、不留大片空白（橫幅要看得到才量得出來）
    const fitLogo = () => ban.querySelectorAll('.sb-name svg').forEach(svg => { try { const bb = svg.getBBox(); if (bb.width > 0) {
      const px = Math.max(4, bb.width * .04), py = Math.max(4, bb.height * .1);
      svg.setAttribute('viewBox', `${bb.x - px} ${bb.y - py} ${bb.width + px * 2} ${bb.height + py * 2}`); svg.setAttribute('preserveAspectRatio', 'xMidYMid meet'); svg.dataset.fit = 1; } } catch (e) {} });
    // 團名一行放不下就縮小（字型載入後再量一次）
    const fit = () => { if (logo) return; let fs = parseFloat(nameEl.style.fontSize);
      while (nameEl.scrollWidth > nameEl.clientWidth && fs > 16) nameEl.style.fontSize = (fs -= 2) + 'px'; };
    if (document.fonts) document.fonts.ready.then(fit);
    // 粉絲稱號接在暱稱後面；暱稱、橫幅會被遊戲重畫，所以定時補上
    timers.push(setInterval(() => {
      const n = document.getElementById('display-name');
      if (t.fan && n && n.textContent && !n.querySelector('.fan-badge')) { const s = document.createElement('span'); s.className = 'fan-badge'; s.textContent = t.fan; n.appendChild(s); }
      if (logo && ban.offsetParent && !ban.querySelector('svg[data-fit]')) fitLogo();
      if (!logo && ban.offsetParent && nameEl.scrollWidth > nameEl.clientWidth) fit();
    }, 300));
    if (window.UIIcons) UIIcons.on();
    current = name;
    return true;
  }

  return { apply, clear, get current() { return current; } };
})();
