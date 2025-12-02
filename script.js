const board = document.getElementById('board');
const postBtn = document.getElementById('postBtn');

postBtn.addEventListener('click', () => {
  const nameInput = document.getElementById('name');
  const msgInput = document.getElementById('message');

  const name = nameInput.value.trim() || "名無し";
  const msg = msgInput.value.trim();

  if(msg === "") return; // 空メッセージは無視

  // 投稿を作る
  const div = document.createElement('div');
  div.className = "post";
  div.innerHTML = `<strong>${name}：</strong> ${msg}`;

  board.appendChild(div);

  // 入力欄クリア
  msgInput.value = "";
});