const label = document.getElementById("label");
const img = document.getElementsByTagName("img")[0];
const saveBtn = document.getElementById("saveBtn");

label.addEventListener("click", async () => {
  const dataURL = await window.myApi.selectFileOrApp();

  img.style.display = "inline";
  img.src = dataURL;
});

saveBtn.addEventListener("click", async () => {
  const result = await window.myApi.saveIconInDesktop(img.src);
});
