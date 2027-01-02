type Choice = [
  line: string,
  points: 0 | 1 | 2,
  reaction: string,
  feedback: string,
];
type Round = { skill: string; question: string; choices: Choice[] };
type Scenario = {
  context: string;
  role: string;
  rounds: Round[];
  model: string;
};
export const cases: Record<"objections" | "interview" | "discovery", Scenario> =
  {
    objections: {
      role: "Morgan · Operations lead",
      context:
        "You sell shift scheduling software. Morgan already uses a scheduling tool and has a minute. Your goal is to learn whether a conversation would help.",
      rounds: [
        {
          skill: "Acknowledge",
          question: "We already use a scheduling app. Why change?",
          choices: [
            [
              "Most of our clients switch once they see the calendar. Can I show you?",
              0,
              "You haven’t asked what works for us.",
              "This assumes a switch and offers unsupported proof. Ask where the current app works.",
            ],
            [
              "Makes sense. What part of it would you definitely keep?",
              2,
              "The rota works. Late swaps still happen in chat.",
              "You respected the existing setup. The buyer volunteered a specific gap.",
            ],
            [
              "Would an email comparison be easier?",
              1,
              "Possibly. I don’t want a general comparison.",
              "Low pressure, but you still need to learn what to compare.",
            ],
          ],
        },
        {
          skill: "Clarify",
          question: "I’m only interested in how swaps get approved.",
          choices: [
            [
              "Could you walk me through the last swap, from request to approval?",
              2,
              "Two people confirmed the same slot. I had to call both.",
              "A concrete event reveals the cost of an unclear owner.",
            ],
            [
              "Would a reminder feature help?",
              1,
              "Maybe, but who gets the reminder?",
              "You tested a solution before learning what broke.",
            ],
            [
              "We can fix approvals. Let’s set a demo.",
              0,
              "You can’t know that yet.",
              "The claim outruns the evidence. Slow down and ask how approval works.",
            ],
          ],
        },
        {
          skill: "Respect the boundary",
          question:
            "I don’t want a meeting. I could look at one example by email.",
          choices: [
            [
              "Let’s hold ten minutes just in case.",
              0,
              "Please don’t book anything.",
              "A limited yes to email does not authorize a calendar invitation.",
            ],
            [
              "I’ll send the full product overview and follow up next week.",
              1,
              "That’s more than I asked for.",
              "You kept the channel but exceeded the scope.",
            ],
            [
              "One example of an approval handoff, then I’ll leave it with you. Is that right?",
              2,
              "Yes. Just that example.",
              "You confirmed scope and left the next move to Morgan.",
            ],
          ],
        },
      ],
      model:
        "“It sounds like the rota works. I’ll send one example showing who can confirm a swap. No meeting invite.”",
    },
    discovery: {
      role: "Jo · Warehouse manager",
      context:
        "A warehouse lead asks for a demo of your reporting tool. You have three turns to learn what decision the report should support.",
      rounds: [
        {
          skill: "Observe",
          question: "Can you show me the dashboard?",
          choices: [
            [
              "Sure. Which charts do you prefer?",
              1,
              "A weekly bar chart might help.",
              "You learned a preference, but no decision yet.",
            ],
            [
              "Tell me your annual budget first.",
              0,
              "I don’t have a budget yet.",
              "Starting with a number skips the work the buyer needs to do.",
            ],
            [
              "Happy to. What did you need to decide the last time you opened the report?",
              2,
              "Which delayed orders to move before dispatch closed.",
              "You found a real decision and a deadline.",
            ],
          ],
        },
        {
          skill: "Locate the constraint",
          question:
            "The shift lead builds a report every afternoon. It’s often too late.",
          choices: [
            [
              "Would a live dashboard solve it?",
              1,
              "Only if the source updates earlier.",
              "A useful hypothesis. Ask when the information becomes available.",
            ],
            [
              "When do the numbers arrive, and when must someone act?",
              2,
              "The export lands at four. Dispatch locks at three.",
              "The bottleneck is upstream. A prettier chart alone cannot move the cutoff.",
            ],
            [
              "How many charts should I build?",
              0,
              "We have enough charts.",
              "A new format leaves the timing problem untouched.",
            ],
          ],
        },
        {
          skill: "Agree on a test",
          question: "The data owner can change the export, but isn’t here.",
          choices: [
            [
              "Could we ask the owner to test an earlier export on one shift before a demo?",
              2,
              "Yes. I’ll check whether Tuesday works.",
              "The next step tests the limiting condition with the right person.",
            ],
            [
              "I’ll send pricing today.",
              0,
              "We haven’t confirmed the export yet.",
              "The buyer has no evidence this will work.",
            ],
            [
              "I’ll show the dashboard to the shift lead first.",
              1,
              "They can review it but can’t change the feed.",
              "Useful stakeholder, wrong dependency. Involve the source owner.",
            ],
          ],
        },
      ],
      model:
        "“Dispatch closes at three and the file arrives at four. Can the data owner test an earlier export on one shift? If it lands in time, we can review the report together.”",
    },
    interview: {
      role: "Avery · SDR hiring manager",
      context:
        "A fictional shift. Two customers had the same pickup window. You noticed the conflict, called dispatch and offered alternatives. Both confirmed new times. No revenue data exists.",
      rounds: [
        {
          skill: "Situation and task",
          question:
            "Tell me about a time you took responsibility for a mistake.",
          choices: [
            [
              "Two customers had the same slot. I needed to confirm a workable time with each before dispatch closed.",
              2,
              "What did you do yourself?",
              "You named the conflict, your responsibility and the time constraint.",
            ],
            [
              "I’m a proactive team player. I never miss details.",
              0,
              "Can you give me an example?",
              "A trait is hard to verify. Open with the double booking.",
            ],
            [
              "Two orders overlapped during a shift.",
              1,
              "What was your part?",
              "The situation is concrete. State the task you owned.",
            ],
          ],
        },
        {
          skill: "Action",
          question: "Which decision was yours?",
          choices: [
            [
              "We handled it as a team.",
              1,
              "What did you personally contribute?",
              "Give colleagues credit while specifying your own decision.",
            ],
            [
              "I rebuilt the entire dispatch system.",
              0,
              "How did you do that in one shift?",
              "That exceeds the evidence in this example.",
            ],
            [
              "I called dispatch to check capacity before offering either customer a new time.",
              2,
              "Why check first?",
              "You showed the order of your actions and avoided a second unsupported promise.",
            ],
          ],
        },
        {
          skill: "Result and reflection",
          question: "How do you know it worked?",
          choices: [
            [
              "We saved thousands in lost business.",
              0,
              "Where did that figure come from?",
              "No financial data exists. Use the confirmations you actually observed.",
            ],
            [
              "Both customers confirmed new times. I’d add a conflict check before booking the next slot.",
              2,
              "That’s a result I can follow.",
              "You separated what happened from what you would improve.",
            ],
            [
              "Both customers confirmed new times.",
              1,
              "What would you change?",
              "The result is defensible. Add a repeatable lesson.",
            ],
          ],
        },
      ],
      model:
        "“Two orders had the same slot. I needed a reliable alternative before dispatch closed. I checked capacity, then offered each customer a new time. Both confirmed. Next time I’d check for conflicts before booking.”",
    },
  };
export function coach(s: Scenario, path: number[]) {
  const attempts = path.map((answer, i) => roundAt(s, path, i).choices[answer]);
  const weak = attempts.findIndex((row) => row[1] !== 2);
  return {
    score: attempts.reduce((sum, row) => sum + row[1], 0),
    next:
      weak < 0
        ? "Repeat the scenario in your own words without reading the options."
        : roundAt(s, path, weak).skill + " — " + attempts[weak][3],
    attempts,
  };
}

const repair: Round = {
  skill: "Repair trust",
  question: "You’re moving fast. I can give you one question about approvals.",
  choices: [
    [
      "Could I send a generic overview instead?",
      1,
      "One example would be better.",
      "You gave them a choice but missed the invitation to learn what they need.",
    ],
    [
      "Can I tell you about all our integrations?",
      0,
      "That’s still a pitch.",
      "They offered one question about their situation. Respect that scope.",
    ],
    [
      "Fair point. What happened the last time two people wanted the same shift?",
      2,
      "I had to call both people to unwind the approval.",
      "You repaired the conversation by asking about one relevant event.",
    ],
  ],
};
const discoveryRepair: Round = {
  skill: "Recover context",
  question:
    "I need to move delayed orders before dispatch closes. We already have reports.",
  choices: [
    [
      "What information was unavailable at the cutoff last time?",
      2,
      "The delay file came in at four. Dispatch locked at three.",
      "You uncovered a dependency a dashboard alone cannot fix.",
    ],
    [
      "Should we use a different chart?",
      0,
      "We already have a chart.",
      "Focus on the missing information at the decision point.",
    ],
    [
      "Who opens the report?",
      1,
      "The shift lead. They can’t change when it arrives.",
      "Useful role context. Ask about availability relative to the cutoff.",
    ],
  ],
};
export function roundAt(s: Scenario, path: number[], i: number): Round {
  if (i === 1 && s.rounds[0].choices[path[0]]?.[1] === 0) {
    if (s === cases.objections) return repair;
    if (s === cases.discovery) return discoveryRepair;
  }
  return s.rounds[i];
}
