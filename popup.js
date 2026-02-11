const DATA = {
  품목: ["감귤", "황금향", "레드향", "카라향", "만감"],
  상세내역: ["잔류농약 463성분", "중금속 2성분"],
  잔류농약: [
    "아세타미프리드(살충제)",
    "카벤다짐(살균제)",
    "루페뉴론(살충제, 살비제)",
    "노발루론(살충제)",
    "프로클로라즈(살균제)"
  ],
  중금속: ["불검출", "납", "카드뮴"]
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

    btn.onclick = async () => {
      const [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true
      });

      chrome.tabs.sendMessage(tab.id, {
        type: "SET_TEXT",
        text
      });
    };

    itemsEl.appendChild(btn);
  });

  sectionEl.appendChild(title);
  sectionEl.appendChild(itemsEl);
  wrapper.appendChild(sectionEl);
});
