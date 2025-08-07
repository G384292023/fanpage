window.addEventListener("load", () => {
  const video = document.getElementById("dirty_work");
  video.addEventListener("ended", () => {
    // 再生が終わったらフェードアウト
    video.style.opacity = 0;

    // 2秒後に完全に消す
    setTimeout(() => {
      video.style.display = "none";
    }, 2000);
  });
});
window.addEventListener("load", () => {
  const images = document.querySelectorAll(".rogo .slider");
  let current = 0;

  setInterval(() => {
    // 現在の画像を非表示
    images[current].classList.remove("show");

    // 次の画像のインデックス（ループ）
    current = (current + 1) % images.length;

    // 次の画像を表示
    images[current].classList.add("show");
  }, 4000); // 4秒ごとに切り替え
});
const ab = document.getElementsByClassName("abc");
function abc(){
  ab[0].innerHTML = '<a href="https://aespa-official.jp/news/" target="_blank">æspa</a>';
}