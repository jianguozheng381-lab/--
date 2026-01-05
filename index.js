const readline = require('readline');
const express = require('express');
const path = require('path');
const app = express();

// 设置静态文件目录
app.use(express.static(path.join(__dirname, 'public')));

// 解析JSON请求体
app.use(express.json());

// 东方命理相关数据
const ZODIAC_ANIMALS = ['鼠', '牛', '虎', '兔', '龙', '蛇', '马', '羊', '猴', '鸡', '狗', '猪'];
const FIVE_ELEMENTS = ['木', '火', '土', '金', '水'];
const ELEMENT_CYCLE = {
  '木': { '生': '火', '克': '土' },
  '火': { '生': '土', '克': '金' },
  '土': { '生': '金', '克': '水' },
  '金': { '生': '水', '克': '木' },
  '水': { '生': '木', '克': '火' }
};

const ANIMAL_ELEMENTS = {
  '鼠': '水', '牛': '土', '虎': '木', '兔': '木', '龙': '土', '蛇': '火',
  '马': '火', '羊': '土', '猴': '金', '鸡': '金', '狗': '土', '猪': '水'
};

const ANIMAL_PERSONALITY = {
  '鼠': '聪明机智，灵活多变，好奇心强，善于适应环境，但有时过于谨慎保守。',
  '牛': '勤奋踏实，责任感强，坚韧不拔，做事有耐心，但有时过于固执己见。',
  '虎': '勇敢自信，热情豪爽，富有领导力，喜欢冒险，但有时脾气急躁。',
  '兔': '温和善良，细心体贴，敏感细腻，善于协调，但有时过于优柔寡断。',
  '龙': '大气磅礴，自信满满，创造力强，追求卓越，但有时过于自我中心。',
  '蛇': '冷静理性，洞察力强，神秘优雅，深思熟虑，但有时过于多疑。',
  '马': '热情奔放，活力四射，自由不羁，乐观开朗，但有时缺乏耐心。',
  '羊': '温柔体贴，善解人意，富有同情心，创造力强，但有时过于敏感脆弱。',
  '猴': '聪明伶俐，机智过人，幽默风趣，善于变通，但有时过于浮躁。',
  '鸡': '勤奋努力，精益求精，组织能力强，注重细节，但有时过于挑剔。',
  '狗': '忠诚可靠，正直善良，责任感强，重情重义，但有时过于耿直。',
  '猪': '憨厚老实，豁达乐观，真诚待人，与世无争，但有时过于随性。'
};

const YEAR_2026_ELEMENT = '火';
const YEAR_2026_ANIMAL = '马';

// 西方星座相关数据
const CONSTELLATIONS = [
  { name: '白羊座', start: { month: 3, day: 21 }, end: { month: 4, day: 19 }, element: '火' },
  { name: '金牛座', start: { month: 4, day: 20 }, end: { month: 5, day: 20 }, element: '土' },
  { name: '双子座', start: { month: 5, day: 21 }, end: { month: 6, day: 21 }, element: '风' },
  { name: '巨蟹座', start: { month: 6, day: 22 }, end: { month: 7, day: 22 }, element: '水' },
  { name: '狮子座', start: { month: 7, day: 23 }, end: { month: 8, day: 22 }, element: '火' },
  { name: '处女座', start: { month: 8, day: 23 }, end: { month: 9, day: 22 }, element: '土' },
  { name: '天秤座', start: { month: 9, day: 23 }, end: { month: 10, day: 23 }, element: '风' },
  { name: '天蝎座', start: { month: 10, day: 24 }, end: { month: 11, day: 22 }, element: '水' },
  { name: '射手座', start: { month: 11, day: 23 }, end: { month: 12, day: 21 }, element: '火' },
  { name: '摩羯座', start: { month: 12, day: 22 }, end: { month: 1, day: 19 }, element: '土' },
  { name: '水瓶座', start: { month: 1, day: 20 }, end: { month: 2, day: 18 }, element: '风' },
  { name: '双鱼座', start: { month: 2, day: 19 }, end: { month: 3, day: 20 }, element: '水' }
];

const ELEMENT_TRAITS = {
  '火': '热情奔放，活力四射，充满自信，富有创造力和领导力，但有时过于冲动急躁。',
  '土': '踏实稳重，务实可靠，责任感强，做事有条理，但有时过于保守固执。',
  '风': '聪明伶俐，善于沟通，思维敏捷，适应能力强，但有时过于浮躁多变。',
  '水': '敏感细腻，情感丰富，直觉敏锐，善解人意，但有时过于情绪化。'
};

const CONSTELLATION_TRAITS = {
  '白羊座': '热情开朗，勇敢自信，充满活力，喜欢冒险和挑战，有强烈的竞争意识和领导力。',
  '金牛座': '踏实稳重，务实可靠，有耐心和毅力，注重物质享受，做事有条不紊。',
  '双子座': '聪明伶俐，善于沟通，思维敏捷，好奇心强，喜欢变化和新鲜感。',
  '巨蟹座': '温柔体贴，善解人意，情感丰富，家庭观念强，有强烈的保护欲。',
  '狮子座': '自信满满，热情大方，有领导力和创造力，喜欢成为焦点，追求卓越。',
  '处女座': '精益求精，注重细节，做事认真负责，有完美主义倾向，善于分析和解决问题。',
  '天秤座': '优雅和谐，善于协调，追求公平正义，注重人际关系，有艺术天赋。',
  '天蝎座': '神秘深邃，洞察力强，情感强烈，意志力坚定，有强烈的占有欲和控制欲。',
  '射手座': '乐观开朗，自由不羁，喜欢冒险和探索，有幽默感，追求真理和智慧。',
  '摩羯座': '勤奋努力，踏实稳重，有责任感和野心，做事有计划，追求事业成功。',
  '水瓶座': '独立思考，创新意识强，善于社交，注重个人自由，有人道主义精神。',
  '双鱼座': '温柔善良，富有同情心，直觉敏锐，想象力丰富，有艺术天赋，善于表达情感。'
};

// 工具函数
function getChineseZodiac(year) {
  return ZODIAC_ANIMALS[(year - 1900) % 12];
}

function getFiveElement(year) {
  const elementIndex = Math.floor((year - 1900) / 2) % 5;
  return FIVE_ELEMENTS[elementIndex];
}

function getConstellation(month, day) {
  for (const constellation of CONSTELLATIONS) {
    // 处理跨年份的星座（如摩羯座、水瓶座、双鱼座）
    if (constellation.start.month > constellation.end.month) {
      if ((month === constellation.start.month && day >= constellation.start.day) ||
          (month === constellation.end.month && day <= constellation.end.day) ||
          (month > constellation.start.month) ||
          (month < constellation.end.month)) {
        return constellation;
      }
    } else {
      // 处理普通星座
      if ((month === constellation.start.month && day >= constellation.start.day) &&
          (month === constellation.end.month && day <= constellation.end.day)) {
        return constellation;
      } else if (month > constellation.start.month && month < constellation.end.month) {
        return constellation;
      } else if (month === constellation.start.month && day >= constellation.start.day) {
        return constellation;
      } else if (month === constellation.end.month && day <= constellation.end.day) {
        return constellation;
      }
    }
  }
  return null;
}

// 命理分析函数
function analyzeDestiny(birthYear, birthMonth, birthDay) {
  // 东方命理分析
  const zodiac = getChineseZodiac(birthYear);
  const zodiacElement = ANIMAL_ELEMENTS[zodiac];
  const yearElement = getFiveElement(birthYear);
  
  let elementAnalysis = '';
  if (zodiacElement === yearElement) {
    elementAnalysis = `您的生肖${zodiac}属${zodiacElement}，出生年份也属${yearElement}，五行属性纯正，${yearElement}气旺盛。`;
  } else {
    elementAnalysis = `您的生肖${zodiac}属${zodiacElement}，出生年份属${yearElement}，${yearElement}生${zodiacElement}，五行相生，运势顺畅。`;
  }
  
  const personality = ANIMAL_PERSONALITY[zodiac];
  
  let 流年运势 = '';
  if (zodiac === YEAR_2026_ANIMAL) {
    流年运势 = `2026年是您的本命年，运势起伏较大，需要注意健康和人际关系，保持低调谨慎，可佩戴相关吉祥物化解。`;
  } else {
    let elementRelation = '';
    if (ELEMENT_CYCLE[zodiacElement].生 === YEAR_2026_ELEMENT) {
      elementRelation = `${zodiacElement}生${YEAR_2026_ELEMENT}`;
    } else if (ELEMENT_CYCLE[zodiacElement].克 === YEAR_2026_ELEMENT) {
      elementRelation = `${zodiacElement}克${YEAR_2026_ELEMENT}`;
    } else {
      // 检查是否被生或被克
      let isBornBy = false;
      let is克制By = false;
      for (const element in ELEMENT_CYCLE) {
        if (ELEMENT_CYCLE[element].生 === zodiacElement && element === YEAR_2026_ELEMENT) {
          elementRelation = `${YEAR_2026_ELEMENT}生${zodiacElement}`;
          isBornBy = true;
          break;
        } else if (ELEMENT_CYCLE[element].克 === zodiacElement && element === YEAR_2026_ELEMENT) {
          elementRelation = `${YEAR_2026_ELEMENT}克${zodiacElement}`;
          is克制By = true;
          break;
        }
      }
      if (!isBornBy && !is克制By) {
        elementRelation = `${zodiacElement}与${YEAR_2026_ELEMENT}相合`;
      }
    }
    流年运势 = `2026年为丙午马年，属火。您的生肖五行属${zodiacElement}，${elementRelation}，整体运势较为平稳，有机会在事业上取得突破。`;
  }
  
  // 西方星座分析
  const constellation = getConstellation(birthMonth, birthDay);
  const sunSign = constellation.name;
  const constellationElement = constellation.element;
  const constellationTrait = CONSTELLATION_TRAITS[sunSign];
  const elementTrait = ELEMENT_TRAITS[constellationElement];
  
  const recentHoroscope = `${sunSign}近期在事业上有新的机会出现，需要把握时机；情感方面，单身者可能遇到不错的缘分，已有伴侣者需要加强沟通；学业上，注意力集中，适合深度学习和进修。`;
  
  // 中西合璧综合总结
  let commonTraits = '';
  const traits = [
    { keyword: '聪明', description: '聪明机智' },
    { keyword: '热情', description: '热情开朗' },
    { keyword: '踏实', description: '踏实稳重' },
    { keyword: '敏感', description: '敏感细腻' },
    { keyword: '勇敢', description: '勇敢自信' },
    { keyword: '善良', description: '温柔善良' },
    { keyword: '勤奋', description: '勤奋努力' },
    { keyword: '自信', description: '自信满满' }
  ];
  
  for (const trait of traits) {
    if (ANIMAL_PERSONALITY[zodiac].includes(trait.keyword) && CONSTELLATION_TRAITS[sunSign].includes(trait.keyword)) {
      commonTraits += `${trait.description}，`;
    }
  }
  
  if (commonTraits) {
    commonTraits = commonTraits.slice(0, -1) + '。';
  } else {
    commonTraits = '中西理论均表明您具有独特的性格特质，既有东方传统的底蕴，又有西方星座的鲜明特征。';
  }
  
  let advice = '';
  if (ANIMAL_PERSONALITY[zodiac].includes('固执') || CONSTELLATION_TRAITS[sunSign].includes('固执')) {
    advice += '建议您在与人相处时多听取他人意见，保持开放的心态；';
  }
  if (ANIMAL_PERSONALITY[zodiac].includes('急躁') || CONSTELLATION_TRAITS[sunSign].includes('急躁')) {
    advice += '注意情绪管理，避免冲动行事；';
  }
  if (流年运势.includes('事业') || recentHoroscope.includes('事业')) {
    advice += '今年适合在事业上积极进取，把握机会；';
  }
  advice = advice.slice(0, -1) + '。';
  
  // 构建分析报告
  let report = `# 命理与占星分析报告\n\n`;
  
  report += `## 1. 东方视角：传统命理分析\n`;
  report += `- **生肖与五行**：${elementAnalysis}\n`;
  report += `- **性格特质**：${personality}\n`;
  report += `- **流年运势**：${流年运势}\n\n`;
  
  report += `## 2. 西方视角：星座性格解析\n`;
  report += `- **太阳星座**：${sunSign}，${constellationTrait}\n`;
  report += `- **特质与元素**：${sunSign}属于${constellationElement}象星座，${elementTrait}\n`;
  report += `- **近期运势**：${recentHoroscope}\n\n`;
  
  report += `## 3. 中西合璧：综合总结\n`;
  report += `- **性格共性**：${commonTraits}\n`;
  report += `- **建议方向**：${advice}\n\n`;
  
  report += `本分析仅供参考与娱乐，人生掌握在自己手中。`;
  
  return report;
}

// 主程序 - 只在直接运行时执行
if (require.main === module) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  console.log('欢迎使用命理与占星分析系统！请输入您的出生年月日（如：1995年5月20日）：');

  rl.on('line', (input) => {
    const birthDate = input.trim();
    const dateMatch = birthDate.match(/(\d{4})年(\d{1,2})月(\d{1,2})日/);
    
    if (dateMatch) {
      const year = parseInt(dateMatch[1]);
      const month = parseInt(dateMatch[2]);
      const day = parseInt(dateMatch[3]);
      
      // 简单的日期验证
      if (month >= 1 && month <= 12 && day >= 1 && day <= 31) {
        const analysis = analyzeDestiny(year, month, day);
        console.log('\n' + analysis + '\n');
        console.log('请输入新的出生年月日，或按Ctrl+C退出：');
      } else {
        console.log('请输入有效的日期格式（如：1995年5月20日）：');
      }
    } else {
      console.log('请输入有效的日期格式（如：1995年5月20日）：');
    }
  });

  rl.on('close', () => {
    console.log('\n感谢使用命理与占星分析系统！');
    process.exit(0);
  });
}

// 处理根路径请求
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// 添加Web API端点
app.post('/api/analyze', (req, res) => {
  try {
    const { year, month, day } = req.body;
    
    if (!year || !month || !day) {
      return res.status(400).json({ error: '请提供完整的出生年月日' });
    }
    
    const analysis = analyzeDestiny(year, month, day);
    res.json({ analysis });
  } catch (error) {
    console.error('分析出错:', error);
    res.status(500).json({ error: '分析过程中出现错误，请稍后重试' });
  }
});

// 启动Web服务器
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Web服务器已启动，访问地址: http://localhost:${PORT}`);
  console.log(`命理分析机器人已就绪，可以通过Web界面或API进行访问`);
});

// 导出函数供测试使用
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    getChineseZodiac,
    getFiveElement,
    getConstellation,
    analyzeDestiny,
    ANIMAL_ELEMENTS,
    ANIMAL_PERSONALITY,
    CONSTELLATION_TRAITS,
    ELEMENT_TRAITS,
    ELEMENT_CYCLE
  };
}