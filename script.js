const board = document.getElementById("board");

const photos = ["lip.png", "lip2.png", "lip3.png", "lip4.png", "lip5.png", "lip6.png"];

// 12칸의 화살표 방향 (왼쪽 위부터 오른쪽으로, 줄 순서대로)
const dirs = [
  "right", "down", "up", "left",
  "up", "right", "down", "right",
  "down", "up", "left", "up"
];

const pieces = [];
let n = 0;

for (let row = 0; row < 3; row++) {
  for (let col = 0; col < 4; col++) {
    const dir = dirs[n];
    n++;

    const isVertical = (dir === "up" || dir === "down");
    const isReverse = (dir === "right" || dir === "down");
    const list = isReverse ? photos.slice().reverse() : photos;

    const piece = document.createElement("div");
    piece.className = "piece swiper";
    const wrapper = document.createElement("div");
    wrapper.className = "swiper-wrapper";

    for (let i = 0; i < list.length; i++) {
      const slide = document.createElement("div");
      slide.className = "swiper-slide";
      slide.style.backgroundImage = 'url("images/' + list[i] + '")';
      slide.style.backgroundPosition = "-" + (col * 150) + "px -" + (row * 200) + "px";
      wrapper.appendChild(slide);
    }

    piece.appendChild(wrapper);
    board.appendChild(piece);

    const sw = new Swiper(piece, {
      direction: isVertical ? "vertical" : "horizontal",
      loop: true,
      initialSlide: isReverse ? photos.length - 1 : 0,
      allowTouchMove: false,
      speed: 600
    });

    pieces.push({ sw: sw, reverse: isReverse });
  }
}

$("#moveBtn").on("click", function () {
  for (let i = 0; i < pieces.length; i++) {
    if (pieces[i].reverse) {
      pieces[i].sw.slidePrev();
    } else {
      pieces[i].sw.slideNext();
    }
  }
});