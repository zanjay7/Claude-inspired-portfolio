/* 8x8 pixel sprites. Each character maps to a colour in PALETTE; "." is transparent. */
export const PALETTE = {
  o: "#D97757", u: "#E5A03C", d: "#171311", w: "#F5F1EA",
  y: "#E5B957", g: "#77AD70", b: "#6FA3D8", p: "#E58FB0", r: "#E56B61",
};

export const AVATARS = {
  crab:    ["..oooo..", ".oooooo.", "oodoodoo", "oooooooo", ".oooooo.", "..oooo..", "..o..o..", "..o..o.."],
  cat:     ["o......o", "oo....oo", "oooooooo", "odoooodo", "oooppooo", "oooooooo", ".oowwoo.", "..oooo.."],
  ghost:   ["..wwww..", ".wwwwww.", "wwdwwdww", "wwdwwdww", "wwwwwwww", "wwwddwww", "wwwwwwww", "w.ww.ww."],
  robot:   ["...yy...", "...bb...", ".bbbbbb.", "bwbbbbwb", "bbbbbbbb", "bbddddbb", ".bbbbbb.", ".b....b."],
  alien:   [".gggggg.", "gggggggg", "gddggddg", "gddggddg", "gggggggg", ".gggggg.", "..gddg..", "...gg..."],
  heart:   [".rr..rr.", "rrrrrrrr", "rrwrrrrr", "rrrrrrrr", ".rrrrrr.", "..rrrr..", "...rr...", "........"],
  star:    ["...yy...", "...yy...", "yyyyyyyy", ".yyyyyy.", "..yyyy..", ".yyyyyy.", ".yy..yy.", "yy....yy"],
  pumpkin: ["...gg...", ".uuuuuu.", "uudduduu", "uuuuuuuu", "uduuuudu", "uudddduu", ".uuuuuu.", "..uuuu.."],
};

export const AVATAR_IDS = Object.keys(AVATARS);
