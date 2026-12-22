import { library } from "./reading";
import { readTime } from "./read-time";
import type { GuideId } from "./field-guides";

// Keep the text of the original quick reads in one place. The longer editions
// add a starting point and an exercise to carry into a real conversation.
const openings: Record<GuideId, [string, string][]> = {
  role: [
    [
      "Start with one job posting",
      "I was selling roofs and windows when I found out tech sales was a job. If you’re starting where I did, search for “sales development representative” or “business development representative.” Open a posting and find the part that tells you what you’ll actually do.",
    ],
    [
      "Make a case for the call",
      "Pick one company. Who pays for its product? What do they use it for? Find the person who manages the sales team and write a short note about one part of the job you’ve done before. Ask if you can walk them through it.",
    ],
  ],
  quota: [
    [
      "Look at the meetings that went somewhere",
      "I’d pull up the last five meetings I booked and sit down with the Account Executive who took them. Which buyers came back for a second call? What were they trying to fix? Those answers give me a much better idea of who to call tomorrow.",
    ],
    [
      "Give yourself a reason to call today",
      "A company opens a second location. That’s a fact. Maybe the team is missing calls while they hire. That’s a guess. I’d keep those two things separate, then ask how they’re handling calls across both locations.",
    ],
  ],
  ae: [
    [
      "Follow a meeting you booked",
      "If you’re trying to move into a closing role, start with one buyer you already know. Ask the AE to let you follow the deal. Before the next call, write down the one question you’d need answered before you’d spend money on the product yourself.",
    ],
  ],
  business: [
    [
      "Start with a conversation you can have this week",
      "I’d pick three people who do the same kind of work. Ask each of them to show you the last time an order, an appointment or a quote fell through. Let them walk you through it before you tell them what you’d build.",
    ],
    [
      "Put a price on a small piece",
      "Take a missed call at a restaurant. Could you follow up on missed reservation requests for one week? Agree on a fee, who will handle exceptions and how you’ll count the reservations that come in. You can learn a lot from doing that work yourself.",
    ],
  ],
  future: [
    [
      "Learn the job before automating it",
      "If I were looking at a business today, I’d ask the person doing the work to show me one ordinary day and one day when everything went wrong. The gap between those two days is where I’d spend my time.",
    ],
    [
      "Decide what needs a person",
      "An assistant can take a reservation request. What happens when a guest needs an exception the restaurant hasn’t approved? Write down what the system can promise, when a person should take over and how the customer will know someone is following up.",
    ],
  ],
};

export function guideText(id: GuideId) {
  const [, intro, ...parts] = library[id];
  const sections = [...openings[id], ...parts.slice(0, -1)];
  return { intro, sections, time: readTime([intro, ...sections.flat()].join(" ")) };
}
