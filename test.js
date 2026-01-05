// 测试星座判断函数
const { getConstellation } = require('./index.js');

// 测试用例
const testCases = [
  { month: 1, day: 1, expected: '摩羯座' },
  { month: 1, day: 20, expected: '水瓶座' },
  { month: 2, day: 18, expected: '水瓶座' },
  { month: 2, day: 19, expected: '双鱼座' },
  { month: 3, day: 20, expected: '双鱼座' },
  { month: 3, day: 21, expected: '白羊座' },
  { month: 4, day: 19, expected: '白羊座' },
  { month: 4, day: 20, expected: '金牛座' },
  { month: 5, day: 20, expected: '金牛座' },
  { month: 5, day: 21, expected: '双子座' },
  { month: 6, day: 21, expected: '双子座' },
  { month: 6, day: 22, expected: '巨蟹座' },
  { month: 7, day: 22, expected: '巨蟹座' },
  { month: 7, day: 23, expected: '狮子座' },
  { month: 8, day: 22, expected: '狮子座' },
  { month: 8, day: 23, expected: '处女座' },
  { month: 9, day: 22, expected: '处女座' },
  { month: 9, day: 23, expected: '天秤座' },
  { month: 10, day: 23, expected: '天秤座' },
  { month: 10, day: 24, expected: '天蝎座' },
  { month: 11, day: 22, expected: '天蝎座' },
  { month: 11, day: 23, expected: '射手座' },
  { month: 12, day: 21, expected: '射手座' },
  { month: 12, day: 22, expected: '摩羯座' },
  { month: 12, day: 31, expected: '摩羯座' }
];

console.log('开始测试星座判断函数...');
let passed = 0;
let failed = 0;

for (const testCase of testCases) {
  const result = getConstellation(testCase.month, testCase.day);
  const resultName = result ? result.name : 'null';
  if (resultName === testCase.expected) {
    console.log(`✓ ${testCase.month}月${testCase.day}日 -> ${resultName}`);
    passed++;
  } else {
    console.log(`✗ ${testCase.month}月${testCase.day}日 -> ${resultName} (预期: ${testCase.expected})`);
    failed++;
  }
}

console.log(`\n测试结果: 共 ${testCases.length} 个测试用例，通过 ${passed} 个，失败 ${failed} 个。`);

// 测试东方命理函数
const { getChineseZodiac, getFiveElement } = require('./index.js');
console.log('\n开始测试东方命理函数...');
console.log(`1995年 -> 生肖: ${getChineseZodiac(1995)}, 五行: ${getFiveElement(1995)}`);
console.log(`2000年 -> 生肖: ${getChineseZodiac(2000)}, 五行: ${getFiveElement(2000)}`);
console.log(`2026年 -> 生肖: ${getChineseZodiac(2026)}, 五行: ${getFiveElement(2026)}`);