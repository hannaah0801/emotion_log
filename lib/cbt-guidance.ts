export type EmotionPayload = {
  event: string;
  body: string;
  thought: string;
};

/** 极简三段：共情一句 · 事实与故事 · 2–3 条视角（禁学术标题与禁词） */
export type CbtGuidance = {
  p1: string;
  p2: string;
  bullets: string[];
};

function clip(s: string, max = 52): string {
  const t = s.trim().replace(/\s+/g, " ");
  if (!t) return "";
  return t.length > max ? `${t.slice(0, max)}…` : t;
}

type Scene =
  | "interview"
  | "message"
  | "work"
  | "peer"
  | "family"
  | "default";

function detectScene(e: string, t: string): Scene {
  const blob = `${e}\n${t}`;
  if (/面试|Offer|offer|薪资|年包|package|HC|hc|Gap|gap|二面|一面|业务面|面试官|谈薪|编制/i.test(blob)) {
    return "interview";
  }
  if (/不回|没回|已读|消息|微信|短信|电话/i.test(blob)) return "message";
  if (/领导|老板|同事|批评|方案|项目|绩效|会议|交付/i.test(blob)) return "work";
  if (/朋友|闺蜜|室友|伴侣|对象|分手|喜欢|爱|冷落|忽略|疏远/i.test(blob)) {
    return "peer";
  }
  if (/父母|家人|妈|爸|亲戚/i.test(blob)) return "family";
  return "default";
}

function buildP1(payload: EmotionPayload, scene: Scene): string {
  const { event, body, thought } = payload;
  const b = clip(body, 40);
  const hasBody = !!body.trim();

  if (scene === "interview") {
    const head =
      "连着在面试里扛到最后一关却被卡住，那种窒息和沮丧很真实，不是你在「矫情」。";
    if (hasBody) {
      return `${head}${b ? `你说到${b}，身体往往比嘴更诚实，它在替你顶住这些压力。` : ""}`;
    }
    return head;
  }

  if (scene === "message") {
    const head = "等一条消息却把心悬在半空，这种难受很常见。";
    if (hasBody) return `${head}${b ? `${b}，也值得你先照顾一下。` : ""}`;
    return head;
  }

  if (scene === "work") {
    const head = "职场里被点名、被对比，很容易一下子把人拽进自我怀疑里。";
    if (hasBody) return `${head}${b ? `你觉察到${b}，这本身就是在保护自己。` : ""}`;
    return head;
  }

  if (scene === "peer") {
    const head = "关系里一冷一热，最容易让人往最坏的方向想。";
    if (hasBody) return `${head}${b ? `${b}，先别急着怪自己。` : ""}`;
    return head;
  }

  if (scene === "family") {
    const head = "和家人撞在一起，委屈和火气常常一起来。";
    if (hasBody) return `${head}${b ? `${b}，先喘口气也不丢人。` : ""}`;
    return head;
  }

  if (hasBody) {
    return `此刻不好受是真的；${b}，身体往往比道理更早知道你在经历什么。`;
  }
  if (thought.trim()) {
    return "心里那团乱很真实，你不是在「想太多」，你只是真的在意。";
  }
  if (event.trim()) {
    return "能把事情先写下来，本身就需要一点力气；你已经在试着把自己捞回来一点。";
  }
  return "此刻不好受，也很正常。";
}

function buildP2(payload: EmotionPayload, scene: Scene): string {
  const { event, thought } = payload;
  const t = thought.trim();
  const ev = event.trim();

  const story = t ? `你脑子里的故事，可能包括：${clip(t, 56)}` : "你脑子里的故事，此刻也许把结局写得很死。";
  const storyClose = "——这更像极伤心时会写下的最坏版本，不是全部真相。";

  if (ev) {
    const fact = `事实是：${clip(ev, 72)}`;
    return `${story}${storyClose}\n${fact}`;
  }

  if (t) {
    return `${story}${storyClose}\n你现在还缺一段能拿去核对的事实描述；等心静一点，补一句「谁、做了什么」就好。`;
  }

  return "先把故事和事实分开写，你已经走在对的路上了；事实越具体，心里的故事就越难一口咬死。";
}

function buildBullets(payload: EmotionPayload, scene: Scene): string[] {
  const { event, thought } = payload;
  const blob = `${event}\n${thought}`;

  if (scene === "interview") {
    const base = [
      "年包/编制在不少团队里确实卡得很死，这常常是流程与预算问题，不等于对你个人的终审。",
      "业务负责人愿意把你推进到后面几轮，本身就是对你能力的背书。",
      "今晚先睡好一点，比再骂自己一遍，更能保住你下一场的力气。",
    ];
    if (/伴侣|对象|喜欢|爱/i.test(blob)) {
      base[1] =
        "如果一张 Offer 或一次卡点就要重写你们的关系，那这段关系本身也值得你用更清醒的标尺再看一眼。";
    }
    return base;
  }

  if (/伴侣|对象|喜欢|爱|分手/i.test(blob)) {
    return [
      "如果一张 Offer 或一次挫折就要重写你们的关系，那这段关系本身也值得你用更清醒的标尺再看一眼。",
      "对方此刻的反应，未必和你写下的那个最坏版本一样糟。",
      "先把自己安顿好（吃饭、睡觉、走动），比急着下结论更保护你。",
    ].slice(0, 3);
  }

  if (scene === "message") {
    return [
      "没回消息的原因很多：忙、累、没看到、在组织语言——不一定等于你「被讨厌」。",
      "就算关系里真有摩擦，也很少只靠一条消息就定生死。",
      "先喝口水、走两步，再决定要不要用一句很短的话表达你的需要。",
    ];
  }

  if (scene === "work") {
    return [
      "被指出问题，多半是标准与协作在起作用，不等于你整个人被否定。",
      "把「哪里不符合预期」拆成可核对的一句事实，往往比自我定罪更省力。",
      "找一位你信任的人用第三人称复述一遍，常会发现自己讲得太狠了。",
    ];
  }

  if (scene === "peer") {
    return [
      "距离感有时来自对方的生活压力或沟通习惯，不一定等于你突然变得不重要。",
      "除了这段互动，还有没有别的线索？把线索摊开，故事就不只剩一个版本。",
      "你此刻的失落可以成立，同时也允许自己留一点核对的余地。",
    ];
  }

  if (scene === "family") {
    return [
      "冲突发生了，不等于爱必须立刻清零，也不等于你必须立刻原谅或立刻决裂。",
      "有些反应来自家人的焦虑与习惯，而不是对你整个人的审判。",
      "先稳住呼吸与睡眠，再决定此刻要休息、倾诉，还是有边界的沟通。",
    ];
  }

  if (/不够好|我不配|永远|总是|一定|完蛋|活该/i.test(thought)) {
    return [
      "「总是/一定/永远」常常是累极了时的口癖，不等于现实已经盖章。",
      "一次情境再痛，也很少能定义你整个人、整个人生。",
      "把「我这次很难受」和「我一辈子就这样」轻轻分开，你会少一点窒息。",
    ];
  }

  return [
    "除了你最先想到的那个解释，现实里常常还有别的可能：信息不全、时机不巧、对方状态未知。",
    "先把吃喝睡顾住，情绪强度往往会自己落一点。",
    "你不必喜欢这份感受，但可以允许它待一会儿，同时少把推断当成判决书。",
  ].slice(0, 3);
}

export function buildCbtGuidance(payload: EmotionPayload): CbtGuidance {
  const scene = detectScene(payload.event, payload.thought);
  return {
    p1: buildP1(payload, scene),
    p2: buildP2(payload, scene),
    bullets: buildBullets(payload, scene),
  };
}
