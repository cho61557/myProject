const board = document.getElementById("board");

for (let row = 0; row < 3; row++) {
  for (let col = 0; col < 4; col++) {
    const piece = document.createElement("div");
    piece.className = "piece";
    piece.style.backgroundPosition = "-" + (col * 150) + "px -" + (row * 200) + "px";
    board.appendChild(piece);
  }
}

// 조각 12개가 각자 움직일 방향 (가로px, 세로px). 위쪽 줄 왼쪽 조각부터 순서대로
const moves = [
  [50, 0], [0, 50], [0, -50], [-50, 0],
  [0, -50], [50, 0], [0, 50], [50, 0],
  [0, 50], [0, -50], [-50, 0], [0, -50]
];
let scattered = false;   // 지금 흩어진 상태인지 기억하는 변수

$("#moveBtn").on("click", function () {
  $(".piece").each(function (i) {     // 조각을 하나씩 돌면서 i는 몇 번째 조각인지
    if (scattered) {
      $(this).css("transform", "none");   // 원래 자리로
    } else {
      $(this).css("transform", "translate(" + moves[i][0] + "px, " + moves[i][1] + "px)");
    }
  });
  scattered = !scattered;   // true ↔ false 뒤집기
});