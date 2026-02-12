// 텍스트 주입 모드 여부
// let injectMode = false;
///////////////////////////

let selectedElement = null;

document.addEventListener(
  "click",
  (e) => {

    // 텍스트 주입 모드 여부
    // if (!injectMode) return;
    ///////////////////////////

    e.preventDefault();
    e.stopPropagation();


    // 이전 선택 해제
    if (selectedElement) {
      selectedElement.style.outline = "";
    }
    /////////////////////////////////////

    selectedElement = e.target;
    selectedElement.style.outline = "2px solid red";
  },
  true
);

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
      // 0. 원래 방식 : 클릭 대상에 텍스트 주입
      // selectedElement.textContent = message.text;

      ///////////////////////////////////////////////////////
      // Nexacro 에 대응 : 찾을때까지 뒤지기
      // let inputElement = selectedElement.querySelector(".EditControl.celledit input.nexainput"); 
      // if (!inputElement) { 
      //   inputElement = selectedElement.querySelector("input.nexainput"); 
      //   if (!inputElement) { 
      //     inputElement = selectedElement.parentElement.querySelector(".EditControl.celledit input.nexainput"); 
      //     if (!inputElement) { 
      //       inputElement = selectedElement.parentElement.querySelector("input.nexainput"); 
      //     } 
      //   } 
      // }
      // typeLikeHuman(inputElement, message.text);
      ///////////////////////////////////////////////////////
      // 찾을때까지 뒤지기: 코드가 짧아지면서 성능이 나름 향상됨
      const inputElement = selectedElement.closest(".EditControl.celledit")?.querySelector("input.nexainput") || selectedElement.querySelector("input.nexainput") || selectedElement.closest("input.nexainput");
      typeLikeHuman(inputElement, message.text);
      ///////////////////////////////////////////////////////

  }
//////////////////////////////////////////////////////////////////////////////////////////

    // switch (message.type) {
    //     case "ENABLE_INJECT_MODE":
    //         injectMode = true;
    //         break;
    //     case "DISABLE_INJECT_MODE":
    //         injectMode = false;
    //         // 선택 흔적 정리
    //         if (selectedElement) {
    //             selectedElement.style.outline = "";
    //             selectedElement = null;
    //         }
    //         break;
    //     case "SET_TEXT":
    //         if (injectMode && selectedElement) {
                // 0. 원래 방식 : 클릭 대상에 텍스트 주입
                // selectedElement.textContent = message.text;

                ////////////////////////////////////////////////////////////////////////
                // 1. 임시 방편 : 근처에서 <input /> 찾기
                // const inputElement = selectedElement.querySelector('input');
                // if (inputElement) {
                //     inputElement.value = message.text
                // } else {
                //     const secondChild = selectedElement.children[1];
                //     if (secondChild) {
                //         const inputChildElement = secondChild.querySelector('input');
                //         if (inputChildElement) {
                //             inputChildElement.value = message.text
                //         }
                //     }
                // }

                ////////////////////////////////////////////////////////////////////////
                // 2. Nexacro 에 대응
                // (1) 상세내역
                // let inputElement = selectedElement.querySelector("input.nexainput");
                // if (!inputElement) {
                //     // (2) 검출성분
                //     inputElement = selectedElement.parentElement.querySelector(".EditControl.celledit input.nexainput");
                // }
                // typeLikeHuman(inputElement, message.text);
    //         }
    //         break;
    // }

});