// 直接测试命理分析函数
const { analyzeDestiny } = require('./index.js');

// 测试用例
console.log('测试1995年5月20日出生的命理分析：\n');
const analysis = analyzeDestiny(1995, 5, 20);
console.log(analysis);

console.log('\n\n测试2000年1月1日出生的命理分析：\n');
const analysis2 = analyzeDestiny(2000, 1, 1);
console.log(analysis2);