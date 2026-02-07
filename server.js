const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();
const port = 8080;

app.use(express.static("public"));
app.use(express.json());

const dbPath = path.join(__dirname, "database", "memos.json");

// DB 파일 없으면 빈 배열로 생성
if (!fs.existsSync(path.dirname(dbPath))) {
  fs.mkdirSync(path.dirname(dbPath));
}
if (!fs.existsSync(dbPath)) {
  fs.writeFileSync(dbPath, "[]");
}

// 1. 메모 읽기 (GET)
// 손님(브라우저)이 '/api/memos' 주소로 '데이터 주세요(GET)'라고 요청하면 실행됩니다.
app.get("/api/memos", (req, res) => {
  // 1. 금고(파일)에서 내용을 꺼냅니다. (글자 형태)
  const data = fs.readFileSync(dbPath, "utf8");
  // 2. 글자를 자바스크립트가 이해하는 데이터(JSON)로 바꿔서 손님에게 보냅니다.
  res.json(JSON.parse(data));
});

// 2. 메모 저장 (POST)
// 손님이 '/api/memos' 주소로 '저장해줘(POST)'라고 요청하면 실행됩니다.
app.post("/api/memos", (req, res) => {
  // 1. 손님이 보낸 새 메모 내용을 꺼냅니다.
  const newMemo = req.body.text;

  // 2. 금고를 열어서 기존 메모들을 가져옵니다.
  const data = JSON.parse(fs.readFileSync(dbPath, "utf8"));

  // 3. 기존 메모 목록에 새 메모를 추가합니다.
  data.push(newMemo);

  // 4. 다시 글자로 바꿔서 금고에 저장합니다. (덮어쓰기)
  fs.writeFileSync(dbPath, JSON.stringify(data));

  // 5. 손님에게 "성공했어요!"라고 답장을 보냅니다.
  res.json({ success: true });
});

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
