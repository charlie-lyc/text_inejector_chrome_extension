let selectedElement = null;

/* 클릭시 입력 태그 미리 감지: 불완전하게 작동 */
// document.addEventListener("click", (e) => {
//     if (selectedElement) {
//       selectedElement.style.outline = "";
//     }
//     selectedElement = e.target.closest("input.nexainput");
//     if (!selectedElement) return;
//     e.preventDefault();
//     e.stopPropagation();
//     selectedElement.style.outline = "2px solid red";
//   },
//   true
// );
////////////////////////////////////////////////////////////////////////

/* 더불클릭시 입력 태그가 렌더링되는 Nexacro 특성에 대응: 잘 작동되지 않음 */
// document.addEventListener("dblclick", (e) => {
//     if (selectedElement) {
//       selectedElement.style.outline = "";
//     }
//     const cell = e.target.closest(".GridCell, .BodyCell");
//     if (!cell) return;
//     // 렌더링 시간 부여
//     setTimeout(() => {
//       selectedElement = cell.qerySelector("input.nexainput");
//       selectedElement.style.outline = "2px solid red";
//     }, 50);
//   }, 
//   true
// );
////////////////////////////////////////////////////////////////////////

/* 'focusin' 감지: 가장 강력하게 작동 */
document.addEventListener("focusin", (e) => {
    if (selectedElement) {
      selectedElement.parentElement.style.outline = "";
    }
    if (!e.target.matches("input.nexainput")) return;
    e.preventDefault();
    e.stopPropagation();
    selectedElement = e.target;
    selectedElement.parentElement.style.outline = "2px solid red";
  },
  true
);
////////////////////////////////////////////////////////////////////////


// ================================
// 유틸 - 시작
// ================================
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function fireKey(el, type, key) {
  el.dispatchEvent(
    new KeyboardEvent(type, {
      key,
      code: key === "Enter" ? "Enter" : `Key${key.toUpperCase()}`,
      bubbles: true,
      cancelable: true
    })
  );
}

async function typeLikeHuman(input, text) {
  input.focus();

  for (const ch of text) {
    fireKey(input, "keydown", ch);
    fireKey(input, "keypress", ch);

    input.value += ch;
    input.dispatchEvent(new Event("input", { bubbles: true }));

    fireKey(input, "keyup", ch);
    await sleep(25);
  }

  fireKey(input, "keydown", "Enter");
  fireKey(input, "keyup", "Enter");
}
// ================================
// 유틸 - 끝
// ================================


chrome.runtime.onMessage.addListener((message) => {

  if (message.type === "SET_TEXT" && selectedElement) {

      typeLikeHuman(selectedElement, message.text);

  }

});