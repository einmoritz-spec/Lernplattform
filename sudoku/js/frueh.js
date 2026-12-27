/* Hell oder dunkel vor dem ersten Bild setzen, damit nichts aufblitzt */
try {
  const w = JSON.parse(localStorage.getItem("sudoku.v1") || "{}").einst?.aussehen;
  const d = w === "dunkel" || w !== "hell" && matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.classList.toggle("dunkel", d); if (d) document.querySelector('meta[name="theme-color"]').content = "#11151f";
} catch { }
