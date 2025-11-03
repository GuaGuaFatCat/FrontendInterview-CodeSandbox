// 簡單互動：輸入名字 -> 顯示問候
const input = document.getElementById('name');
const btn = document.getElementById('greetBtn');
const output = document.getElementById('output');

btn.addEventListener('click', () => {
  const name = (input.value || '匿名').trim();
  output.textContent = `Hello, ${name}! 現在時間：${new Date().toLocaleString()}`;
});

// 範例：O(n log n) 排序 + DOM render
function renderSorted(arr) {
  const sorted = [...arr].sort((a, b) => a - b);
  const lines = ['原始：' + JSON.stringify(arr), '排序：' + JSON.stringify(sorted)];
  output.textContent = lines.join('\n');
}
console.log('你可以在 console 呼叫 renderSorted([3,2,5,1])');
