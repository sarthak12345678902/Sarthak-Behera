
import { IntelType, Question } from './types';

export const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "Aapko ek aisa task diya jata hai jisme instructions adhoore hain.",
    options: [
      { id: 'A', text: "Main pehle samajhne ki koshish karta hoon ki missing parts ka logic kya ho sakta hai", type: IntelType.PR },
      { id: 'B', text: "Main kaam shuru kar deta hoon aur beech mein adjust karta rehta hoon", type: IntelType.EX },
      { id: 'C', text: "Main clarification milne tak wait karta hoon", type: IntelType.ST },
      { id: 'D', text: "Main kisi se baat karke samajhne ki koshish karta hoon ki wo kya expect kar rahe hain", type: IntelType.SI }
    ]
  },
  {
    id: 2,
    text: "Agar aapka plan achanak fail ho jaye, aapka first response?",
    options: [
      { id: 'A', text: "Main dekhunga ki kaun-sa assumption galat tha", type: IntelType.PR },
      { id: 'B', text: "Main turant naya tareeka try karta hoon", type: IntelType.EX },
      { id: 'C', text: "Main pichhle reliable method pe wapas aata hoon", type: IntelType.ST },
      { id: 'D', text: "Main team ka morale aur reaction pe focus karta hoon", type: IntelType.SI }
    ]
  },
  {
    id: 3,
    text: "Aapko ek nayi jagah ka charge milta hai jahan aap kisi ko nahi jaante.",
    options: [
      { id: 'A', text: "Main environment observe karke samajhne lagta hoon", type: IntelType.PR },
      { id: 'B', text: "Main explore karna shuru kar deta hoon", type: IntelType.EX },
      { id: 'C', text: "Main pehle apna routine set karta hoon", type: IntelType.ST },
      { id: 'D', text: "Main logon se interact karke jagah samajhta hoon", type: IntelType.SI }
    ]
  },
  {
    id: 4,
    text: "Agar aapko ek decision lena ho jiska impact long-term hai:",
    options: [
      { id: 'A', text: "Main patterns aur previous cases compare karta hoon", type: IntelType.PR },
      { id: 'B', text: "Main gut feeling pe chal deta hoon", type: IntelType.EX },
      { id: 'C', text: "Main safe option choose karta hoon", type: IntelType.ST },
      { id: 'D', text: "Main dekhta hoon ki logon pe iska kya asar padega", type: IntelType.SI }
    ]
  },
  {
    id: 5,
    text: "Aap ek meeting mein ho aur discussion off-track ja rahi hai.",
    options: [
      { id: 'A', text: "Main conversation ko core point pe le aata hoon", type: IntelType.PR },
      { id: 'B', text: "Main koi naya angle introduce karta hoon", type: IntelType.EX },
      { id: 'C', text: "Main structure follow karne ko bolta hoon", type: IntelType.ST },
      { id: 'D', text: "Main logon ke emotions aur dynamics manage karta hoon", type: IntelType.SI }
    ]
  },
  {
    id: 6,
    text: "Agar aapko kuch naya seekhna ho:",
    options: [
      { id: 'A', text: "Main concept ka base samajhne pe focus karta hoon", type: IntelType.PR },
      { id: 'B', text: "Main try-and-error se seekhta hoon", type: IntelType.EX },
      { id: 'C', text: "Main step-by-step method follow karta hoon", type: IntelType.ST },
      { id: 'D', text: "Main kisi se seekhta hoon jo already expert ho", type: IntelType.SI }
    ]
  },
  {
    id: 7,
    text: "Aap ek group mein kaam kar rahe ho aur conflict ho jata hai.",
    reverse: true,
    options: [
      { id: 'A', text: "Main root cause dhundhne ki koshish karta hoon", type: IntelType.PR },
      { id: 'B', text: "Main tension todne ke liye action leta hoon", type: IntelType.EX },
      { id: 'C', text: "Main rules ke hisaab se solution dhundhta hoon", type: IntelType.ST },
      { id: 'D', text: "Main dono sides ko samajhne ki koshish karta hoon", type: IntelType.SI }
    ]
  },
  {
    id: 8,
    text: "Agar aapko sudden free time mil jaye:",
    options: [
      { id: 'A', text: "Main kisi complex cheez pe sochna shuru kar deta hoon", type: IntelType.PR },
      { id: 'B', text: "Main kuch spontaneous plan bana leta hoon", type: IntelType.EX },
      { id: 'C', text: "Main routine ka koi kaam complete karta hoon", type: IntelType.ST },
      { id: 'D', text: "Main kisi se baat ya meet-up karta hoon", type: IntelType.SI }
    ]
  },
  {
    id: 9,
    text: "Aap ek system design kar rahe ho jo future mein grow kare.",
    options: [
      { id: 'A', text: "Main base structure pe zyada focus karta hoon", type: IntelType.PR },
      { id: 'B', text: "Main pehle chhota version bana ke test karta hoon", type: IntelType.EX },
      { id: 'C', text: "Main stability aur reliability ko priority deta hoon", type: IntelType.ST },
      { id: 'D', text: "Main users ke behaviour ko samajhne ki koshish karta hoon", type: IntelType.SI }
    ]
  },
  {
    id: 10,
    text: "Agar aapko koi unfamiliar problem mile:",
    options: [
      { id: 'A', text: "Main pehle uska pattern samajhta hoon", type: IntelType.PR },
      { id: 'B', text: "Main directly solution try karta hoon", type: IntelType.EX },
      { id: 'C', text: "Main known process follow karta hoon", type: IntelType.ST },
      { id: 'D', text: "Main kisi se discuss karta hoon", type: IntelType.SI }
    ]
  },
  {
    id: 11,
    text: "Aap pressure mein kaam kar rahe ho.",
    options: [
      { id: 'A', text: "Main clarity maintain karta hoon", type: IntelType.PR },
      { id: 'B', text: "Main aur energetic ho jata hoon", type: IntelType.EX },
      { id: 'C', text: "Main discipline pe tik jata hoon", type: IntelType.ST },
      { id: 'D', text: "Main logon ko sambhalta hoon", type: IntelType.SI }
    ]
  },
  {
    id: 12,
    text: "Agar aapko ek rule todna pade to?",
    reverse: true,
    options: [
      { id: 'A', text: "Main pehle consequences analyze karta hoon", type: IntelType.PR },
      { id: 'B', text: "Main risk le leta hoon", type: IntelType.EX },
      { id: 'C', text: "Main avoid karta hoon", type: IntelType.ST },
      { id: 'D', text: "Main situation aur logon ko dekhkar decide karta hoon", type: IntelType.SI }
    ]
  },
  {
    id: 13,
    text: "Aapka focus zyada kis cheez pe hota hai?",
    options: [
      { id: 'A', text: "Cheezon ke beech connection", type: IntelType.PR },
      { id: 'B', text: "New experiences", type: IntelType.EX },
      { id: 'C', text: "Stability", type: IntelType.ST },
      { id: 'D', text: "Human behaviour", type: IntelType.SI }
    ]
  },
  {
    id: 14,
    text: "Aap kisi naye insaan ko kaise samajhte ho?",
    options: [
      { id: 'A', text: "Observation se", type: IntelType.PR },
      { id: 'B', text: "Interaction se", type: IntelType.EX },
      { id: 'C', text: "Time ke saath", type: IntelType.ST },
      { id: 'D', text: "Conversation se", type: IntelType.SI }
    ]
  },
  {
    id: 15,
    text: "Aapko kaunsi cheez zyada stress deti hai?",
    reverse: true,
    options: [
      { id: 'A', text: "Illogical decisions", type: IntelType.PR },
      { id: 'B', text: "Boredom", type: IntelType.EX },
      { id: 'C', text: "Uncertainty", type: IntelType.ST },
      { id: 'D', text: "Conflict", type: IntelType.SI }
    ]
  },
  {
    id: 16,
    text: "Aap ek opportunity dekhte ho jo risky lagti hai.",
    reverse: true,
    options: [
      { id: 'A', text: "Main signals aur patterns check karta hoon", type: IntelType.PR },
      { id: 'B', text: "Main excitement pe act karta hoon", type: IntelType.EX },
      { id: 'C', text: "Main avoid karta hoon", type: IntelType.ST },
      { id: 'D', text: "Main logon ki reaction dekhta hoon", type: IntelType.SI }
    ]
  },
  {
    id: 17,
    text: "Aapka decision badalne ka main reason kya hota hai?",
    options: [
      { id: 'A', text: "Naya data", type: IntelType.PR },
      { id: 'B', text: "Naya experience", type: IntelType.EX },
      { id: 'C', text: "Risk badhna", type: IntelType.ST },
      { id: 'D', text: "Logon ka feedback", type: IntelType.SI }
    ]
  },
  {
    id: 18,
    text: "Aapko kaam tab best lagta hai jab:",
    reverse: true,
    options: [
      { id: 'A', text: "Cheezon mein clarity ho", type: IntelType.PR },
      { id: 'B', text: "Freedom ho", type: IntelType.EX },
      { id: 'C', text: "Structure ho", type: IntelType.ST },
      { id: 'D', text: "Interaction ho", type: IntelType.SI }
    ]
  },
  {
    id: 19,
    text: "Agar aap leader ho:",
    options: [
      { id: 'A', text: "Aap direction set karte ho", type: IntelType.PR },
      { id: 'B', text: "Aap momentum create karte ho", type: IntelType.EX },
      { id: 'C', text: "Aap order maintain karte ho", type: IntelType.ST },
      { id: 'D', text: "Aap logon ko align karte ho", type: IntelType.SI }
    ]
  },
  {
    id: 20,
    text: "Agar sab kuch uncertain ho:",
    reverse: true,
    options: [
      { id: 'A', text: "Main samajhne ki koshish karta hoon", type: IntelType.PR },
      { id: 'B', text: "Main move karta hoon", type: IntelType.EX },
      { id: 'C', text: "Main wait karta hoon", type: IntelType.ST },
      { id: 'D', text: "Main connect karta hoon", type: IntelType.SI }
    ]
  }
];

export const NARRATIVES: Record<IntelType, any> = {
  [IntelType.PR]: {
    headline: "Your Dominant Intelligence: Pattern Recognition",
    summary: "You possess a high ability to find logic in chaos. You naturally look for underlying structures and long-term implications before acting.",
    secondaryInsight: "Your mind operates like a strategist, connecting dots that others often overlook.",
    decisionStyle: "Logic & Data Driven",
    blindSpot: "Over-analysis may lead to 'analysis paralysis' in fast-moving situations.",
    roles: ["Strategist", "Architect", "Lead Engineer", "Analyst"]
  },
  [IntelType.EX]: {
    headline: "Your Dominant Intelligence: Explorer",
    summary: "You are driven by action and momentum. You learn fastest by doing, and you aren't afraid of the unknown.",
    secondaryInsight: "Innovation is your natural playground. You thrive where there are no clear rules yet.",
    decisionStyle: "Instinct & Action Driven",
    blindSpot: "You may neglect established structures, leading to friction in highly regulated environments.",
    roles: ["Founder", "Crisis Manager", "Innovation Lead", "Explorer"]
  },
  [IntelType.ST]: {
    headline: "Your Dominant Intelligence: Stabilizer",
    summary: "You are the bedrock of reliability. You prioritize order, consistency, and proven methods over risky experiments.",
    secondaryInsight: "Your strength lies in building systems that last and ensuring everything runs like clockwork.",
    decisionStyle: "Process & Safety Driven",
    blindSpot: "You might resist necessary change if it disrupts a functioning routine.",
    roles: ["Operations Chief", "Compliance Officer", "Systems Manager", "Quality Lead"]
  },
  [IntelType.SI]: {
    headline: "Your Dominant Intelligence: Social Intelligence",
    summary: "You decode the human element better than anyone. You understand dynamics, emotions, and unspoken expectations.",
    secondaryInsight: "You lead through alignment and empathy, ensuring collective success.",
    decisionStyle: "People & Impact Driven",
    blindSpot: "You might deprioritize objective logic if it risks causing significant human conflict.",
    roles: ["People Leader", "Negotiator", "Product Manager", "Human Specialist"]
  }
};
