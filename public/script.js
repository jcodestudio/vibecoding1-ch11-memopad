// 필요한 HTML 요소들을 미리 찾아옵니다.
const input = document.getElementById('memo-input');
const container = document.getElementById('memo-container');
const addBtn = document.getElementById('add-btn');

// 1. 메모 1개를 화면에 그려주는 함수
function createCard(text) {
    const card = document.createElement('div');
    card.className = 'memo-card';
    card.innerText = text;
    container.appendChild(card);
}

// 2. 서버에서 메모 목록을 가져와서 화면에 그리는 함수 (Load)
// async function: 이 함수는 '기다려야 하는' 작업(await)이 포함되어 있음을 알립니다.
async function loadMemos() {
    // fetch: 서버에게 '/api/memos' 주소로 데이터를 달라고 '요청(Request)'합니다. (기본은 GET)
    // await: 서버가 '응답(Response)'을 줄 때까지 여기서 코드가 '기다립니다'.
    const response = await fetch('/api/memos');
    // 응답받은 데이터를 자바스크립트가 이해할 수 있는 JSON 형태로 변환합니다. 이것도 기다려야 합니다.
    const memos = await response.json();

    // 가져온 메모 목록(memos)의 각 메모(text)에 대해 createCard 함수를 실행합니다.
    memos.forEach(text => {
        createCard(text);
    });
}

// 3. 새 메모를 서버에 저장하고 화면에도 추가하는 함수 (Save)
async function addMemo() {
    const text = input.value;
    if (text === '') return;

    // fetch를 이용해 서버로 데이터를 전송합니다. (POST 요청)
    await fetch('/api/memos', {
        method: 'POST', // "저장해줘(POST)"라고 요청의 종류를 정합니다.
        headers: { 'Content-Type': 'application/json' }, // "지금 보내는 데이터는 JSON 형태야"라고 알려줍니다.
        body: JSON.stringify({ text: text }) // 실제 보낼 데이터(객체)를 서버가 이해할 수 있는 문자열로 바꿔서 보냅니다.
    });

    // 서버에 성공적으로 저장한 후, 화면에도 똑같이 새 메모를 그려줍니다.
    createCard(text);
    input.value = '';
}

// '기록하기' 버튼을 누르면 addMemo 함수가 실행됩니다.
addBtn.onclick = addMemo;

// 페이지가 처음 열릴 때, 서버에서 기존 메모들을 가져오기 위해 loadMemos 함수를 실행합니다.
loadMemos();