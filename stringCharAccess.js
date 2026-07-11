// 簡單練習：存取字串中的字元 / 子字串
// 目標：從 "I'm learning Linux" 取出 "Linux"

const text = "I'm learning Linux";

// 1) 用 indexOf 找到起點，再用 slice 取出子字串
const start = text.indexOf("Linux");
const result = text.slice(start, start + "Linux".length);

console.log(result); // 期望輸出：Linux

// 補充：也可以直接用字元索引（0-based）
// "I'm learning Linux"
//  I ' m   l e a r n i n g   L i n u x
//  0 1 2 3 4 ...                 ^ start
// console.log(text[start]); // 'L'
// console.log(text.slice(13)); // 若你確定位置，也可以寫死起點
