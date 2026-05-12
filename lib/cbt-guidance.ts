export type EmotionPayload = {
  event: string;
  body: string;
  thought: string;
};

export type CbtGuidance = {
  empathy: string;
  externalTitle: string;
  externalBody: string;
  middleTitle: string;
  middleBody: string;
  middleTags: string[];
  bodyBridgeTitle: string;
  bodyBridgeBody: string;
  alternativesTitle: string;
  alternatives: string[];
  coexistTitle: string;
  coexistBody: string;
  closing: string;
};

function bookend(text: string): string {
  const t = text.trim();
  if (!t) return "";
  return t.length > 220 ? `「${t.slice(0, 220)}……」` : `「${t}」`;
}

/** 从念头里轻量识别常见的「中界」加工方式（非诊断） */
function detectMiddlePatterns(thought: string): string[] {
  const t = thought.trim();
  if (!t) return [];
  const tags: string[] = [];
  if (/他觉得|她认为|一定讨厌|烦我|不想理|针对我|看不惯我/i.test(t)) {
    tags.push("读心式推断（把猜测当成已发生的事实）");
  }
  if (/完了|完蛋|彻底|再也|永远不会|注定/i.test(t)) {
    tags.push("灾难化 / 算命式预言（把可能性说成定局）");
  }
  if (/总是|一定|永远|百分百|谁都|每次|一无是处|最糟/i.test(t)) {
    tags.push("绝对化 / 过度概括（用「总是/一定」盖棺定论）");
  }
  if (/丢死人了|没脸|我不配|我不行|我很烂/i.test(t)) {
    tags.push("自我攻击式标签（用一件事定义整个人）");
  }
  if (/应该|必须|不能不|凭什么/i.test(t)) {
    tags.push("「应该」思维（用僵硬规则压自己或他人）");
  }
  if (tags.length === 0) {
    tags.push("念头里的「解释」往往比事实跑得更快——值得单独拎出来看");
  }
  return tags;
}

function eventLooksInterpretive(event: string): boolean {
  return /肯定|觉得|一定|讨厌我|针对我|故意|不想理|不爱我|不在乎/i.test(event);
}

function pickAlternatives(event: string, thought: string): string[] {
  const blob = `${event}\n${thought}`;

  if (/不回|没回|已读|消息|微信|短信|电话/i.test(blob)) {
    return [
      "对方暂时没有回应，可能原因很多：在忙、情绪不佳、习惯晚回、没看到信息，或正在组织语言——**未必**与你「是否被讨厌」直接挂钩。",
      "就算关系里真有摩擦，也通常是一连串互动与误会的结果，很少单靠「不回消息」这一件事就下定论。",
      "此刻的不安是真实的，你可以先照顾身体节奏（呼吸、喝水、走动），再决定要不要、以及何时用清晰、简短的方式表达你的需要。",
    ];
  }

  if (/领导|老板|同事|批评|方案|项目|绩效|会议/i.test(blob)) {
    return [
      "职场反馈往往同时涉及任务标准、团队压力与对方表达方式——**被指出问题**，不等于**你整个人被否定**。",
      "可以试着把「这次交付哪里不符合预期」拆成可核对的事实，再单独看「我是否永远做不好」——后者常常是疲惫时的过度概括。",
      "如果你愿意，之后可以选一位你信任的人，用第三人称复述情境，听听另一种描述方式，常会松动「只有我最糟」的念头。",
    ];
  }

  if (/朋友|闺蜜|室友|冷落|忽略|疏远/i.test(blob)) {
    return [
      "关系里的距离感，有时来自对方的生活变化、压力或沟通风格，**不一定**代表你在 ta 心里「突然变得不重要」。",
      "你也可以问问自己：除了这段互动，最近是否还有别的线索（例如对方曾表达过的困难）？把线索摊开，有助于从「单一灾难解释」里走出来。",
      "无论结果如何，你此刻的失落都值得被认真对待——允许情绪在，同时给自己留一点观察与核对的余地。",
    ];
  }

  if (/父母|家人|妈|爸|亲戚/i.test(blob)) {
    return [
      "家庭互动里，代际观念、表达方式、边界感常常纠缠在一起——**冲突发生了**，不等于**爱完全消失**，也不等于**你必须立刻原谅或立刻决裂**。",
      "有时家人的反应来自他们自身的焦虑或习惯，而不是对你「整个人」的审判；分清这一点，能减轻一点自责。",
      "你可以先稳住自己的呼吸与节奏，再决定：此刻需要休息、需要倾诉，还是需要一段有边界的沟通——三种都是合理选择。",
    ];
  }

  if (/不够好|失败|丢人|永远|总是|一定/.test(thought)) {
    return [
      "「总是 / 永远 / 一定」这类词，常常是痛苦时的**思维捷径**；现实世界更常见的是：有时顺利、有时磕绊，而你仍在学习与调整。",
      "一次情境里的感受，哪怕很强烈，也通常**不足以定义**你的全部价值或未来。",
      "试着把「我这个人」与「我这次的表现 / 这次被触发的感受」轻轻分开——后者可以复盘与改进，前者值得被温柔地托住。",
    ];
  }

  return [
    "除了你此刻最先想到的解释，现实里往往还存在其它可能：对方的状态、信息不完整、时机巧合、或你们尚未说清的需求。",
    "情绪会推动大脑讲「最糟版本的故事」来保护你；这很人性，但故事**不等于**已发生的全部事实。",
    "与情绪共存，可以从小处开始：命名它（例如「这是焦虑 / 委屈」）、把呼吸放慢一点，再决定下一步要不要行动、何时行动。",
  ];
}

function buildEmpathy({ event, body, thought }: EmotionPayload): string {
  const parts: string[] = [];

  parts.push(
    "谢谢你愿意把这些写下来。能停下来整理自己，本身就需要勇气；你已经在用更温柔的方式对待自己了。"
  );

  if (body) {
    parts.push(
      `你说到身体层面的感受：${bookend(body)}躯体往往比语言更早接收到压力——这些讯号不是「矫情」，而是值得被认真听见的真实反应。`
    );
  }

  if (thought) {
    parts.push(
      `你心里闪过的念头：${bookend(thought)}先不评判它对不对，我们把它当作「中界」里冒出来的声音：它很真实，但它不等同于外界已经盖章的事实。`
    );
  }

  if (!body && !thought && event) {
    parts.push(
      `你先把事情本身记了下来：${bookend(event)}当情绪还在翻涌时，能先锚定在「发生了什么」，已经是很稳的一步。`
    );
  }

  if (!body && !thought && !event) {
    parts.push("你愿意打开这个空间，本身就是在照顾自己的情绪需求。");
  }

  return parts.join("");
}

function buildExternalBody({ event }: EmotionPayload): string {
  if (event.trim()) {
    let text = `下面这一段，尽量用「摄像机能拍到的、第三者也能复述」的标准来写——它偏向**外界客观线索**：${bookend(event)}`;
    if (eventLooksInterpretive(event)) {
      text +=
        "\n\n我注意到这里也夹杂了一些「解读/读心」式的词——这很常见。若你愿意，可以把纯事实再拆一句（例如把「他针对我」改成「他当众指出了我方案里的两处问题」），会更容易和后面的「中界加戏」分开。";
    }
    text +=
      "\n\n外界事实通常更「小」、更具体；它不负责解释对方动机，也不负责预测未来。";
    return text;
  }
  return "这一栏暂时空白也没关系。若你愿意，可以之后再补上一两句「谁、在何时、做了什么、说了什么」——越具体，越容易把**外界**与**中界**分开。";
}

function buildMiddleBody({ thought }: EmotionPayload): string {
  if (thought.trim()) {
    return `「中界」可以理解成：情绪上来后，大脑为了「保护你、解释你」而自动补上的剧情。你写下的念头，更像这一层：${bookend(thought)}它往往包含推断、评价、预言——它们可以很强，但**仍然不是外界已发生的全部真相**。把它写出来，本身就是削弱它掌控力的一步：你开始有位置去观察它，而不是被它一口吞掉。`;
  }
  return "你还没有写下脑海里具体的句子——这很常见。中界常常表现为：读心（「他肯定…」）、算命（「以后一定…」）、灾难化（「完了全完了」）、绝对化（「我总是…」）。下次若愿意，把它们原样记下来，会更容易分辨「加戏」从哪里开始。";
}

function buildBodyBridge({ body }: EmotionPayload): string {
  if (body.trim()) {
    return `身体感受：${bookend(body)}它们往往对应着真实的压力与需求。把它们与「中界的剧情」放在一起看：并不是要你否定身体，而是帮助你理解——**情绪有来源**，你可以同时照顾身体，又不必把每一个念头都当成判决书。`;
  }
  return "你也可以在情绪强烈时，先问身体：哪里紧、哪里闷、想不想休息——这常常是回到当下、与情绪共处的最短路径。";
}

export function buildCbtGuidance(payload: EmotionPayload): CbtGuidance {
  const alternatives = pickAlternatives(payload.event, payload.thought);
  const middleTags = detectMiddlePatterns(payload.thought);

  return {
    empathy: buildEmpathy(payload),
    externalTitle: "外界：尽量可核对的客观事实",
    externalBody: buildExternalBody(payload),
    middleTitle: "中界：加戏、灾难化与自动化推断",
    middleBody: buildMiddleBody(payload),
    middleTags,
    bodyBridgeTitle: "身体与情绪：它们在哪里相遇",
    bodyBridgeBody: buildBodyBridge(payload),
    alternativesTitle: "认知重构：其它可能的视角（松动「唯一解释」）",
    alternatives,
    coexistTitle: "与情绪共处：理解它，而不是赶走它",
    coexistBody:
      "当你能把「外界发生了什么」和「中界补了什么剧情」分开，情绪往往不会立刻消失——这很正常。它的强度，很多时候来自「把推断当成了事实」。你愿意多看一眼区分，本身就是在降低威胁感：你可以不喜欢这份感受，但仍然允许它存在一会儿，同时用更温和的方式对待自己。",
    closing:
      "我不会替你做决定，也不会要求你「立刻好起来」。若长期困扰或影响生活，建议寻求持证心理咨询师或精神科医生的面对面支持。",
  };
}
