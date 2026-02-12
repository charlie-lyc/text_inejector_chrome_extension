// let injectMode = false;
// const toggleBtn = document.getElementById("toggle");

// toggleBtn.onclick = () => {
//   injectMode = !injectMode;

//   chrome.runtime.sendMessage({
//     type: injectMode ? "ENABLE_INJECT_MODE" : "DISABLE_INJECT_MODE"
//   });

//   toggleBtn.textContent = injectMode
//     ? "주입 모드"
//     : "해제 모드";
// };
//////////////////////////////////////////////////////////////////

const DATA = {
  품목: ["감귤", "황금향", "레드향", "카라향", "한라봉", "만감", "하우스감귤"],
  상세내역: ["잔류농약 463성분", "중금속 2성분"],
  분석기관: ["한라"],
  살충제: [
    "노발루론(살충제)",
    "디노테퓨란(살충제)",
    "디플루벤주론(살충제)",
    "메톡시페노자이드(살충제)",
    "비펜트린(살충제)",
    "뷰프로페진(살충제)",
    "사이안트라닐리프롤(살충제)",
    "설폭사플로르(살충제)",
    "아세타미프리드(살충제)",
    "아세페이트(살충제)",
    "에토펜프록스(살충제)",
    "이미다클로프리드(살충제)",
    "인독사카브(살충제)",
    "클로티아니딘(살충제)",
    "클로르페나피르(살충제)",
    "티아메톡삼(살충제)",
    "티아클로프리드(살충제)",
    "펜토에이트(살충제)",
    "펜프로파트린(살충제)",
    "피메트로진(살충제)",
    "플로니카미드(살충제)",
    "플룩사메타마이드(살충제)",
  ],
  살균제: [
    "보스칼리드(살균제)",
    "사이아조파미드(살균제)",
    "아미설브롬(살균제)",
    "아세타미프리드(살균제)",
    "이미벤코나졸(살균제)",
    "카벤다짐(살균제)",
    "크레속심메틸(살균제)",
    "펜티오피라드(살균제)",
    "피라클로스트로빈(살균제)",
    "피리벤카브(살균제)",
    "프로클로라즈(살균제)",
  ],
  살비제: [
    "루페뉴론(살충제, 살비제)",
    "비페나제이트(살비제)",
    "사이에노피라펜(살비제)",
    "스피로디클로펜(살비제)",
    "에톡사졸(살비제)",
    "피리다벤(살충제, 살비제)",
  ],
  살선충제: [
    "카보퓨란(살선충제, 살충제)",
  ],
  중금속: ["납", "카드뮴", "불검출"]
};

const wrapper = document.getElementById("wrapper");

Object.entries(DATA).forEach(([section, items]) => {
  const sectionEl = document.createElement("div");
  sectionEl.className = "section";

  const title = document.createElement("div");
  title.className = "section-title";
  title.textContent = section;

  const itemsEl = document.createElement("div");
  itemsEl.className = "items";

  items.forEach(text => {
    const btn = document.createElement("button");
    btn.className = "item-btn";
    btn.textContent = text;

    function sendText(text) {
        chrome.runtime.sendMessage({
            type: "SET_TEXT",
            text
        });
    }

    btn.onclick = () => {
        sendText(text);
    };

    itemsEl.appendChild(btn);

  });

  sectionEl.appendChild(title);
  sectionEl.appendChild(itemsEl);
  wrapper.appendChild(sectionEl);
});


