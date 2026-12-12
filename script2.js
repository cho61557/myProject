// 12칸 설정: [방향, 거꾸로 쓰는 칸인지]
const cells = [
  ["horizontal", true],  ["vertical", true],   ["vertical", false],   ["horizontal", false],
  ["vertical", false],   ["horizontal", true], ["vertical", true],    ["horizontal", true],
  ["vertical", true],    ["vertical", false],  ["horizontal", false], ["vertical", false]
];

const swipers = [];

// 12칸을 Swiper로 켜기
for (let i = 0; i < 12; i++) {
  swipers.push(new Swiper(".c" + (i + 1), {
    direction: cells[i][0],
    loop: true,
    initialSlide: cells[i][1] ? 5 : 0,
    allowTouchMove: false,
    speed: 600
  }));
}

// 버튼을 누르면 12칸을 한꺼번에 넘기기
document.getElementById("moveBtn").addEventListener("click", function () {
  for (let i = 0; i < 12; i++) {
    if (cells[i][1]) {
      swipers[i].slidePrev();
    } else {
      swipers[i].slideNext();
    }
  }
});