// ===== 제품 정보 데이터 =====
let products = [];
let current = 0;

// ===== 12칸 설정: [방향, 거꾸로 쓰는 칸인지] =====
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

// ===== 제품 정보 불러오기 =====
async function loadProducts() {
  $("#status").text("불러오는중");
  try {
    const response = await fetch("products.json");
    if (!response.ok) throw new Error("불러오기 실패");
    products = await response.json();

    if (products.length === 0) {
      $("#status").text("제품 정보가 없습니다.");
      return;
    }
    $("#status").text("");
    showProduct();
  } catch (error) {
    $("#status").text("통신오류");
    console.log("통신 실패", error);
  }
}

function showProduct() {
  const p = products[current];
  $("#info").hide();
  $("#pname").text(p.name);
  $("#pprice").text(p.price);
  $("#pdesc").text(p.desc);
  $("#info").fadeIn(400);
}

loadProducts();

$("#moveBtn").on("click", function () {
  for (let i = 0; i < 12; i++) {
    if (cells[i][1]) {
      swipers[i].slidePrev();
    } else {
      swipers[i].slideNext();
    }
  }
  if (products.length > 0) {
    current = (current + 1) % products.length;
    showProduct();
  }
});