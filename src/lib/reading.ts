import { consulting, outflow, syntri, bldr } from "./platforms";
import { readTime } from "./read-time";
export const stories = [
  [
    "16",
    "My first sale was $45.",
    "I was visiting Mexico when my first client paid me to write scripts for TikTok.",
  ],
  [
    "18",
    "I worked nights at Home Depot.",
    "I left college after one semester. I unloaded freight at night and sold roofs and windows by day.",
  ],
  [
    "19",
    "One door changed my plans.",
    "I knocked on 120 doors a day. One guy told me I could get into tech sales without a degree.",
  ],
  [
    "19",
    "I got my first offer in tech.",
    "I was still knocking doors when the interview email came. By fall, I could help my parents with rent.",
  ],
  [
    "21",
    "I became an Account Executive.",
    "At Swap, I learned who to call. Now I ask business owners what a problem costs them.",
  ],
  [
    "24",
    "Northmark at seven figures.",
    "I want someone who came to Northmark looking for a job to come back and offer one.",
  ],
] as const;
export const lessons = [
  [
    "Turn experience into evidence.",
    "Search for “sales development representative” or “business development representative.” Pick one opening. Practice a 30-second story about a time you earned someone’s trust.",
    "Try the interview exercise",
    "#guide-role",
  ],
  [
    "Work back from your target.",
    "Start with your monthly quota. How many conversations did it take to book your last five qualified meetings? Use that number to plan your week.",
    "Plan your next week",
    "#guide-quota",
  ],
  [
    "Learn to close.",
    "Sit in on a discovery call. Write down what the buyer wants to change, why it matters and who makes the decision.",
    "Read the SDR to AE guide",
    "#guide-ae",
  ],
  [
    "Find your first customer.",
    "Ask three owners about a problem they paid to fix recently. Find out what still goes wrong before you offer to help.",
    "Test a business idea",
    "#guide-business",
  ],
  [
    "Follow the last inquiry.",
    "Pick a quote that went quiet. Who spoke to the customer, what did you promise and who was supposed to call back?",
    "Explore Northmark Consulting",
    consulting,
  ],
] as const;
export const library = {
  role: [
    "Your first interview story",
    "When an interviewer asks why you’d be good at sales, give them a moment they can picture.",
    [
      "How I’d answer today",
      "I unloaded freight at Home Depot at night and sold roofs and windows during the day. Some days I knocked on as many as 120 doors. When someone said no, I still had to walk up to the next house and start a conversation. That’s the part of being an SDR I’d already practiced.",
    ],
    [
      "Choose a real situation",
      "Think of the last time you had to win someone’s trust at work. A customer needed a replacement before closing. A delivery went to the wrong store. What was at stake?",
    ],
    [
      "Tell it in three sentences",
      "“The customer needed __ by __. I asked __ and learned __. I did __, and the result was __.” Use details you could explain if someone asked a follow-up question.",
    ],
    [
      "Connect it to the role",
      "A sales development representative starts conversations and decides when a meeting makes sense. Which part of your story shows curiosity, follow-through or judgment? Record your answer, listen once and cut anything that sounds rehearsed.",
    ],
    ["Start Outflow free", outflow.href],
  ],
  quota: [
    "A week built around your quota",
    "Start with the number your team actually counts. A booked meeting and a qualified meeting that took place can have very different values.",
    [
      "Run the numbers",
      "Say your target is six qualified meetings this month. Last month one in five real conversations led to a qualified meeting. That gives you a starting estimate of 30 conversations, about eight a week. Use your own conversion rate and adjust as you learn.",
    ],
    [
      "Find the part that’s slowing you down",
      "Few replies? Check the relevance of the companies and the first line of your message. Plenty of replies but few meetings? Listen for a business problem and suggest one concrete next step.",
    ],
    [
      "Review on Friday",
      "Pick two conversations that moved forward and two that stalled. Write down what changed. Keep the audience consistent next week and test one adjustment to the opening.",
    ],
    ["Explore Syntri", syntri.href],
  ],
  ae: [
    "What changes when you become an AE",
    "As a sales development representative (SDR), you learn to start conversations. As an Account Executive (AE), you help a buyer decide whether a change is worth the time, money and risk.",
    [
      "Listen for a decision",
      "Ask to sit in on a discovery call. Take notes under three headings. What is happening today? What does it cost the buyer? Who has to agree to a change? Compare your notes with the rep who ran the call.",
    ],
    [
      "Practice the follow-up",
      "Write a five-line recap using the buyer’s words. Include the problem, its impact, what you still need to learn, who owns the next step and when you’ll reconnect. Ask the AE to review it.",
    ],
    [
      "Learn to handle a trade-off",
      "When a buyer says the price is too high, ask what they’re comparing it with. Practice working through a budget question, a timing concern and a competing priority with your manager.",
    ],
    [
      "Show you’re ready",
      "Bring a call review, your follow-up and one opportunity you helped move forward to your next coaching session. Ask your manager what they’d need to see before you run a meeting yourself.",
    ],
    [
      "What changed for me",
      "At Swap I had to figure out who to call. At DataSnipper I had a monthly target. At 21, I became an Account Executive. Now I have to understand what a problem costs and what would make a buyer comfortable saying yes.",
    ],
    [
      "Understand the pay",
      "A closing role can raise your earning potential. Compare base salary, commission rules, ramp time and how many people reach quota. On-target earnings describe pay at target. Actual commission depends on results.",
    ],
    ["Explore free resources", "/resources#free-tools"],
  ],
  business: [
    "Before you build, find a buyer",
    "Start with someone whose work you understand. Ask them to walk you through the last time a specific problem happened.",
    [
      "My first lesson in finding a buyer",
      "At 16, I planned to write website copy for fitness coaches. My first paying client wanted TikTok scripts. I made $45 writing something I hadn’t planned to sell.",
    ],
    [
      "Listen for the workaround",
      "What did they try? How long did it take? What did it cost? A buyer who already spends time or money on the problem can tell you exactly what a better solution would need to do.",
    ],
    [
      "Offer one small result",
      "Write one sentence that names the customer, the result and the time frame. Propose a short paid trial with a clear way to measure success. Keep the first version small enough to deliver by hand.",
    ],
    [
      "Decide what to repeat",
      "Track your hours, costs and the outcome for the customer. Ask what they would pay to keep. Use that answer before spending a month on software.",
    ],
    ["Explore BLDR", bldr.href],
  ],
  future: [
    "What I’m betting on for 2030",
    "At 20, I sold a restaurant a voice agent to help answer its phones. The owner agreed to pay $400 a month. The question I keep coming back to is what the restaurant actually bought.",
    [
      "Start with the missed call",
      "Picture a Friday dinner rush. The host is seating a family. The phone rings. The person calling wants to know whether there’s room for eight. By the time someone calls back, that group may already have a table somewhere else.",
    ],
    [
      "What happens after the demo?",
      "I’d ask the owner how often that happens, which requests a system should handle, and when a person needs to take over. Then I’d count the reservations that actually came through, the mistakes staff had to fix and the cost of keeping it running.",
    ],
    [
      "A skill I can carry forward",
      "By 2030, the software behind an offer like that could be cheap enough for anyone to use. I still want to be good at noticing the missed call, asking the owner a better question and earning the chance to fix the problem.",
    ],
    [
      "Where sales fits",
      "That’s why I’m building Outflow. A sales job can give you a way to earn while you learn how other businesses work. If you decide to start your own, you already know how to begin the first conversation.",
    ],
    ["Explore BLDR", bldr.href],
  ],
} as const;

export function guideTime(id: keyof typeof library) {
  return readTime(library[id].slice(0, -1).flat().join(" "));
}
