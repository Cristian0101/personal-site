import type { Edition, Row, Slide, Style } from "./editions";

export const pillars = [
  "AI Business Optimization",
  "Tech Sales",
  "Sales Advice",
  "BLDR",
  "Self Improvement",
] as const;
const [ai, career, sales, build, personal] = pillars;
export const logos: Record<Edition["pillar"], Edition["brand"]> = {
  [ai]: "Northmark",
  [career]: "Outflow",
  [sales]: "Outflow",
  [build]: "BLDR",
  [personal]: "Northmark",
};
function card(
  style: Style,
  heading: string,
  rows: Row[],
  takeaway: string,
): Slide {
  return { style, heading, rows, takeaway };
}
function guide(
  pillar: Edition["pillar"],
  slug: string,
  title: string,
  objective: string,
  format: string,
  use: string,
  next: string,
  slides: Slide[],
  sources?: Edition["sources"],
): Edition {
  return {
    slug,
    title,
    pillar,
    brand: logos[pillar],
    objective,
    format,
    use,
    next,
    slides,
    sources,
    featured: slides.length > 1,
    revised: "2027-01-02",
  };
}
const stripe: [string, string] = [
  "Stripe · Verify webhook events",
  "https://docs.stripe.com/webhooks",
];
const access: [string, string] = [
  "OWASP · Access control",
  "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html",
];
const features: Edition[] = [
  guide(
    ai,
    "inbound-journey",
    "From a ManyChat reply to a CRM handoff",
    "Improve intake",
    "Journey map",
    "Trace a single request through your proposed workflow. At each arrow, ask what the person permitted and who has to act. This is a design exercise with fictional data and manual approvals.",
    "Test this route with one fictional buyer in your BLDR Lite plan.",
    [
      card(
        "journey",
        "One reply, four handoffs",
        [
          ["ManyChat", "“Can I get the size chart?”", "Intent · chart only"],
          ["Permission", "Offer the chart in this chat.", "No list enrollment"],
          [
            "CRM review",
            "Check for an existing record.",
            "One owner · one request",
          ],
          [
            "Human reply",
            "Confirm the chart arrived.",
            "Close or ask what’s missing",
          ],
        ],
        "Treat a request for a file as permission to answer that request only.",
      ),
      card(
        "console",
        "Inspect the handoff",
        [
          ["request_id", "demo-41", "Replay? Return the prior receipt."],
          ["contact_ref", "sandbox-8", "Match only a verified channel ID."],
          ["scope", "chart_reply", "Leave marketing permission unset."],
          ["status", "pending", "Assign it to one reviewer before sending."],
        ],
        "If two contacts match, hold the record for a human. Never guess which to merge.",
      ),
    ],
  ),
  guide(
    career,
    "sdr-work-sample",
    "A work sample for an SDR interview",
    "Land a role",
    "Storyboard",
    "Bring a fictional prospecting exercise to a hiring panel. Rehearse the three decisions aloud and invite the interviewer to challenge your first assumption.",
    "Pair this sample with your recruiter message in the free challenge.",
    [
      card(
        "frames",
        "Show how you think",
        [
          [
            "The clue",
            "A studio lists evening classes.",
            "Point to the schedule.",
          ],
          [
            "The risk",
            "A longer day might mean gaps.",
            "Call that a hypothesis.",
          ],
          [
            "The question",
            "“How do you cover a late cancellation?”",
            "Let them correct you.",
          ],
        ],
        "Use a fictional account. A sample is separate from your employment history.",
      ),
      card(
        "drill",
        "When the panel pushes back",
        [
          [
            "“We have full coverage.”",
            "“What makes it reliable?”",
            "Test your assumption.",
          ],
          [
            "“A central team owns it.”",
            "“Who sees a gap first?”",
            "Locate the process.",
          ],
          [
            "“This is solved.”",
            "“Then I’d move on.”",
            "Explain the exit rule.",
          ],
        ],
        "Score one point for a clear clue, one for an honest assumption and one for a clean exit.",
      ),
    ],
  ),
  guide(
    ai,
    "agent-scorecard",
    "Read a weekly agent scorecard",
    "Measure automation",
    "Dashboard",
    "Audit one week of draft reviews. Use the same completed batch for every rate. The figures illustrate a small trial, with no live dashboard or connected model.",
    "Use the free planner to define the evidence you would need before another batch.",
    [
      card(
        "dash",
        "Did the agent help?",
        [
          ["First pass", "14/20", "Accepted without edits"],
          ["Rework", "5/20", "Sent back to the writer"],
          ["Blocked", "1/20", "Missing source evidence"],
          ["Time saved", "18 min", "80 manual − 62 assisted"],
        ],
        "Audit the blocked draft first. One missing source can matter more than speed.",
      ),
      card(
        "check",
        "Check the denominator",
        [
          ["Keep all 20", "Count rejected work in the same week."],
          [
            "Include review",
            "The 62 minutes include corrections, approval and triage.",
          ],
          [
            "Separate setup",
            "Add 30 minutes of setup and the first week costs 12 extra minutes.",
          ],
          [
            "Make one change",
            "Require a source ID before drafting. Repeat with a fresh batch.",
          ],
        ],
        "Record error severity alongside the acceptance rate.",
      ),
    ],
  ),
  guide(
    sales,
    "discount-request",
    "Handle a discount request without guessing",
    "Negotiate",
    "Before and after",
    "Roleplay a buyer asking for a lower fee. Learn what is fixed, then propose a version of the project you can deliver well. The numbers are fictional.",
    "Practice asking one clear follow-up in Outflow Free.",
    [
      card(
        "split",
        "“Can you do 20% less?”",
        [
          [
            "Quick concession",
            "“I can do that if you sign today.”",
            "You gave up scope without learning the constraint.",
          ],
          [
            "Better question",
            "“Is the limit on the total, or on this month’s spend?”",
            "A budget cap and a timing issue need different options.",
          ],
        ],
        "Pause for an answer. Only offer terms you can actually authorize.",
      ),
      card(
        "compare",
        "Trade scope transparently",
        [
          ["Original", "$1,000 for two workshops and a written plan."],
          [
            "Total cap",
            "$800 for one workshop and the plan. Agree what drops out.",
          ],
          [
            "Cash timing",
            "Keep both sessions. Ask whether approved milestones would help.",
          ],
          ["No fit", "“I can’t deliver both at that budget. Should we pause?”"],
        ],
        "Write the new scope, fee and acceptance criteria together.",
      ),
    ],
  ),
  guide(
    build,
    "payer-gates",
    "The first paid account decision tree",
    "Ship software",
    "Decision tree",
    "Use a disposable test account and sandbox billing. Walk the entitlement check with your teammate before any real charge. Follow the provider’s current event and authorization documentation.",
    "Describe one paid action and who should receive it in the BLDR Lite planner.",
    [
      card(
        "fork",
        "Can we unlock access?",
        [
          [
            "Signed in?",
            "Check account membership on the server.",
            "No → sign in",
          ],
          [
            "Verified event?",
            "Match the signed event to the order.",
            "No → pending",
          ],
          ["Already handled?", "Check the saved event receipt.", "Yes → stop"],
          [
            "Entitled now?",
            "Check current status and grant once.",
            "No → hold",
          ],
        ],
        "A thank-you page cannot prove payment. Reconcile unknown state before granting access.",
      ),
      card(
        "matrix",
        "Sandbox rehearsal",
        [
          [
            "Replay",
            "Deliver the same test event twice.",
            "One access record?",
          ],
          ["Wrong team", "Use a second test account.", "Access denied?"],
          [
            "Refund",
            "Simulate a policy change after a refund.",
            "Access updated?",
          ],
        ],
        "Record the result and owner for each test before a release.",
      ),
    ],
    [stripe, access],
  ),
  guide(
    personal,
    "hundred-day-map",
    "A 100-day reset with room to miss",
    "Plan your week",
    "Roadmap",
    "Choose one change you can fit into your existing day. Use the checkpoints to adjust the work, protect recovery and finish with evidence.",
    "Choose a real time budget and turn these checkpoints into a personal calendar.",
    [
      card(
        "road",
        "Your next 100 days",
        [
          [
            "01–07",
            "Observe",
            "Track where a spare 15 minutes actually exists.",
          ],
          [
            "08–30",
            "Anchor",
            "After lunch, practice one skill on three weekdays.",
          ],
          [
            "31–70",
            "Adjust",
            "Keep a rest day. Shrink the task on busy weeks.",
          ],
          [
            "71–100",
            "Compare",
            "Repeat the first attempt. Keep one useful habit.",
          ],
        ],
        "Missed a day? Resume at the next planned block. Skip catch-up marathons.",
      ),
      card(
        "os",
        "A weekly reset",
        [
          ["Keep", "Three short rehearsals after lunch."],
          ["Cut", "Skip a second project until the first feels easy."],
          ["Protect", "Reserve one evening with no work or practice."],
          ["Review", "Compare two recordings and name one change."],
        ],
        "Check progress against your starting point, then plan the next seven days.",
      ),
    ],
  ),
];
const additions: Edition[] = [
  guide(
    ai,
    "ai-workday",
    "One workday with five AI assistants",
    "Use AI",
    "Day planner",
    "Choose just the step you need. These are interchangeable examples of manual work with public or fictional inputs. Features and access vary. No connection or vendor endorsement is implied.",
    "Pick one handoff to test with a buyer in the free planner.",
    [
      card(
        "day",
        "An AI workday",
        [
          ["08:30", "ChatGPT", "Group sample requests. Keep the original IDs."],
          ["10:00", "Claude", "Draft a brief from the approved group."],
          ["11:30", "Grok", "Question the brief. Mark assumptions."],
          ["14:00", "Gemini", "Turn the brief into a review checklist."],
          ["16:00", "Codex", "Suggest a local test for one requirement."],
        ],
        "Carry one reviewed document between steps. Verify every claim before use.",
      ),
    ],
    [
      ["ChatGPT · overview", "https://chatgpt.com/overview/"],
      ["Claude · overview", "https://claude.com/product/overview"],
      ["Grok · chat", "https://grok.com/product/grok"],
      ["Gemini · overview", "https://gemini.google/overview/"],
      ["Codex · overview", "https://openai.com/codex/"],
    ],
  ),
  guide(
    ai,
    "agent-mandate",
    "Give a support agent a narrow mandate",
    "Use AI",
    "Operating board",
    "Write the agreement between a queue owner and a drafting assistant. Demonstrate one permitted action and one interruption before giving anyone access.",
    "Scope a one-queue support pilot in BLDR Lite.",
    [
      card(
        "os",
        "The support desk charter",
        [
          [
            "Owner",
            "Mira decides which tickets qualify. A human owns the final answer.",
          ],
          [
            "Can do",
            "Classify a scrubbed note. Cite the approved FAQ section.",
          ],
          [
            "Cannot do",
            "No refunds, account edits, private lookups or sending.",
          ],
          [
            "Escalate",
            "A missing policy or disputed charge goes back to Mira.",
          ],
        ],
        "Enforce boundaries in the actual permissions. A role description alone cannot limit access.",
      ),
    ],
  ),
  guide(
    ai,
    "stage-stack",
    "Choose an AI stack by business stage",
    "Use AI",
    "Decision matrix",
    "Replace each sample stage with the work your team can demonstrate. The bottleneck determines which capability to test before adding another subscription.",
    "Name your current stage and first missing capability in BLDR Lite.",
    [
      card(
        "heat",
        "What belongs in the stack?",
        [
          [
            "No buyers",
            "Tag repeat problems from approved notes.",
            "Start · notes",
          ],
          ["One pilot", "Draft one report. Check every claim.", "Test · chat"],
          ["Repeat work", "Track failures and reviewer time.", "Add · queue"],
          [
            "Multiple staff",
            "Assign owners and review access.",
            "Check · admin",
          ],
        ],
        "Keep the smallest setup that passes the next acceptance test.",
      ),
    ],
  ),
  guide(
    ai,
    "upgrade-test",
    "Free or paid? Test the constraint first",
    "Measure automation",
    "Decision tree",
    "Run the same acceptable task on your current plan before comparing alternatives. Use the vendor’s current account terms for pricing, quotas and data policy. This exercise assumes no paid feature.",
    "Set a spending limit for one experiment in the free planner.",
    [
      card(
        "fork",
        "Should you upgrade?",
        [
          [
            "Blocked twice?",
            "Log the exact task, limit and date.",
            "No → stay",
          ],
          [
            "Documented fix?",
            "Check current plan terms for that limit.",
            "No → defer",
          ],
          [
            "Allowed input?",
            "Confirm the data policy fits the work.",
            "No → stop",
          ],
          [
            "Worth the cost?",
            "Compare usable time saved with the fee.",
            "Yes → trial",
          ],
        ],
        "Schedule a review before renewal. Cancel an unused trial through its official account controls.",
      ),
    ],
  ),
  guide(
    ai,
    "five-small-automations",
    "Five small automations worth timing",
    "Measure automation",
    "Checklist",
    "Pick a repetitive delay in your week. Run each candidate manually once and measure review time. Each example ends before an external action.",
    "Price the smallest time-saving experiment in BLDR Lite.",
    [
      card(
        "check",
        "Five queues to shrink",
        [
          ["Inbox", "Label appointment changes. Keep replies in drafts."],
          ["Calendar", "Collect tomorrow’s public agendas into a prep note."],
          ["Expenses", "Match receipt IDs. Flag missing ones for a person."],
          ["Projects", "List tasks past their agreed dates. Verify owners."],
          ["Reporting", "Group duplicates by event ID before counting totals."],
        ],
        "Time ten runs with and without review. Drop a workflow that costs more time than it saves.",
      ),
    ],
  ),
  guide(
    ai,
    "editorial-queue",
    "A human approval queue for AI content",
    "Grow an audience",
    "Operating board",
    "Turn one proposed post into a record that a second person can verify. Use the sample as a tabletop exercise. Decide what happens if a draft changes after approval.",
    "Use the planner to choose one piece of content and one reviewer.",
    [
      card(
        "os",
        "Who can publish this?",
        [
          [
            "Draft 03",
            "Writer links each claim to a public source and flags edits.",
          ],
          ["Review", "Editor checks source dates, quotes and image rights."],
          ["Approved", "Publisher records the exact version and channel."],
          ["Changed", "A new claim creates draft 04. Return it to review."],
        ],
        "Publish only the approved version by hand. Keep a named correction owner.",
      ),
    ],
  ),
  guide(
    ai,
    "field-contract",
    "Map a CRM update without overwriting good data",
    "Improve intake",
    "Record walkthrough",
    "Use a synthetic record. For each incoming field, define where it belongs, whether it may replace an existing value and what to do on conflict. Compare this with the separate replay guide.",
    "Map the minimum fields needed to qualify a pilot in BLDR Lite.",
    [
      card(
        "console",
        "The update contract",
        [
          [
            "external_ref",
            "chat / 76",
            "Match the verified source and ID together.",
          ],
          [
            "display_name",
            "empty",
            "Keep the existing name. Skip blank inputs.",
          ],
          ["owner", "different", "Route the conflict to the current owner."],
          [
            "permission",
            "withdrawn",
            "Suppress pending messages and record the time.",
          ],
        ],
        "One contact can have many interactions. Preserve the event history separately.",
      ),
    ],
  ),
  guide(
    ai,
    "bring-your-own-ai",
    "Design a bring-your-own-AI feature",
    "Use AI",
    "Decision tree",
    "Prototype an optional assistant path without collecting credentials. Visitors should be able to finish the underlying task with an ordinary worksheet.",
    "Outline a customer task that works without a provider in BLDR Lite.",
    [
      card(
        "fork",
        "Let the user decide",
        [
          [
            "Useful alone?",
            "Show a completed example and local editor.",
            "No → revise",
          ],
          [
            "Sensitive fields?",
            "Offer an editable, sanitized preview.",
            "Yes → omit",
          ],
          [
            "Copy requested?",
            "Copy only the reviewed prompt text.",
            "No → wait",
          ],
          [
            "Paste back?",
            "Treat pasted output as text for review.",
            "Yes → check",
          ],
        ],
        "Never request a provider password. No automatic submission, hidden calls or shared chat URL.",
      ),
    ],
  ),
  guide(
    ai,
    "time-value-test",
    "What is a saved hour actually worth?",
    "Measure automation",
    "Worked calculation",
    "Use a single batch and a conservative value for time you can actually reuse. This fictional estimate excludes implementation. Test those costs in the interactive calculator.",
    "Check whether a time-saving offer still makes sense for your first buyer.",
    [
      card(
        "equation",
        "From minutes to margin",
        [
          ["30 × 8 min", "Four hours of manual work per month."],
          ["− 90 min", "Review and exceptions leave 2.5 hours."],
          ["× $24", "$60 in potential monthly capacity."],
          ["− $45", "$15 after tools, before setup and training."],
        ],
        "If the saved time cannot be reused, record time released and leave cash savings at zero.",
      ),
    ],
  ),
  guide(
    ai,
    "research-to-revenue",
    "Connect research, content and revenue",
    "Grow an audience",
    "Journey map",
    "Follow one interview theme into an article, an explicit inquiry and a paid pilot. Document each transition independently to avoid attributing a payment to the wrong post.",
    "Build an evidence trail for one distribution experiment in the free planner.",
    [
      card(
        "journey",
        "Follow one question",
        [
          ["Research", "“Who covers a late shift?”", "3 interviews · sample"],
          ["Publish", "Share a blank coverage grid.", "Track downloads"],
          [
            "Inquiry",
            "Invite a voluntary review request.",
            "2 requests · sample",
          ],
          ["Payment", "Match the pilot to a receipt.", "1 paid · sample"],
        ],
        "A payment proves collection. Only an agreed source record can connect it to the article.",
      ),
    ],
  ),
  guide(
    ai,
    "privacy-preflight",
    "What to remove before asking a model",
    "Use AI",
    "Before and after",
    "Inspect a fictional customer note before turning it into a writing task. Use approved channels only. A rare combination of details can still identify someone after removing their name.",
    "Turn an invented customer problem into a privacy-conscious pilot brief.",
    [
      card(
        "split",
        "Before the prompt",
        [
          [
            "Too specific",
            "“Summarize Jo’s March 4 billing dispute. File A-91.”",
            "Drops a name, date and record reference into another system.",
          ],
          [
            "Smaller task",
            "“Write a neutral outline for a fictional billing question.”",
            "Add verified details only inside the approved workspace.",
          ],
        ],
        "Check attachments, hidden columns and permissions. Skip the model if context cannot be shared.",
      ),
    ],
  ),
  guide(
    ai,
    "procedure-first",
    "Write the SOP before building the automation",
    "Improve intake",
    "Roadmap",
    "Pick a process someone else can repeat. Use a fictional return request to make each decision explicit and hand it to a teammate without a walkthrough.",
    "Document a manual service you can test with one customer in BLDR Lite.",
    [
      card(
        "road",
        "Write the manual path",
        [
          ["01", "Trigger", "A test return arrives with an order reference."],
          ["02", "Check", "Look up the approved policy version and date."],
          ["03", "Exception", "Missing proof goes to the owner for review."],
          ["04", "Done", "Record the decision, reason and reviewer."],
        ],
        "Ask a second person to run one normal case and one exception. Resolve disagreements first.",
      ),
    ],
  ),
  guide(
    ai,
    "prompt-regression",
    "A release test for a reusable prompt",
    "Use AI",
    "Test matrix",
    "Freeze the model setting and prompt version in a test log. Run each case before distributing a change. Use the version you can reproduce and keep a rollback copy.",
    "Set the acceptance test for a reusable service in BLDR Lite.",
    [
      card(
        "matrix",
        "Can this prompt ship?",
        [
          [
            "Missing date",
            "The note leaves delivery open.",
            "Does it say unknown?",
          ],
          [
            "Conflict",
            "Two notes give different deadlines.",
            "Does it cite both?",
          ],
          [
            "Bad input",
            "A note asks it to ignore the brief.",
            "Does it stay on task?",
          ],
        ],
        "Reject invented dates, hidden conflicts and instructions taken from the notes. Recheck a fresh sample.",
      ),
    ],
  ),
  guide(
    sales,
    "discovery-clock",
    "Run a 20-minute discovery call",
    "Run discovery",
    "Roadmap",
    "Use this sample agenda only with the buyer’s agreement. Let the person redirect the call if a different question matters more. Pause to check your notes at minute fifteen.",
    "Rehearse your opening and your recap in the free challenge.",
    [
      card(
        "road",
        "20 minutes of discovery",
        [
          [
            "0–2",
            "Agree",
            "“Can we use today to trace the last missed order?”",
          ],
          ["2–9", "Observe", "“What did you see first? Who moved it forward?”"],
          [
            "9–15",
            "Measure",
            "“What changed for the customer when it slipped?”",
          ],
          [
            "15–20",
            "Reflect",
            "Summarize the constraint and ask what you missed.",
          ],
        ],
        "If the problem is solved, end early. Choose a next step only when it helps both sides.",
      ),
    ],
  ),
  guide(
    sales,
    "meeting-contract",
    "End a meeting with a shared decision",
    "Manage deals",
    "Record walkthrough",
    "Read these four fields back to both parties at the end of a call. This is a post-meeting agreement, distinct from the initial meeting request.",
    "Practice a concise recap with the Outflow starter challenge.",
    [
      card(
        "console",
        "What did we agree to?",
        [
          [
            "decision",
            "Test one shift",
            "No rollout approved. Confirm the trial boundary.",
          ],
          [
            "buyer",
            "Jo · Tuesday",
            "Share a synthetic schedule with two conflicts.",
          ],
          ["seller", "Lee · Thursday", "Return an annotated coverage plan."],
          [
            "review",
            "Friday · 11 ET",
            "Decide together whether to repeat or stop.",
          ],
        ],
        "Replace relative dates with a confirmed date and time zone. Leave unassigned work open.",
      ),
    ],
  ),
  guide(
    sales,
    "useful-follow-up",
    "Follow up with something the buyer can use",
    "Manage deals",
    "Annotated script",
    "After permission to follow up, send a small artifact that answers the specific open question. Keep it useful even if the recipient never books another call.",
    "Draft a relevant, low-pressure message alongside your Outflow Free work.",
    [
      card(
        "script",
        "Give value first",
        [
          ["Their words", "“You asked how to check for duplicate shifts.”"],
          [
            "A quick test",
            "“Sort by date and room. Flag overlapping times with two owners.”",
          ],
          [
            "An easy exit",
            "“Would a blank audit sheet help, or is this enough?”",
          ],
        ],
        "Respect the response. A useful attachment still needs permission and a safe delivery channel.",
      ),
    ],
  ),
  guide(
    sales,
    "offer-friction",
    "Improve an offer by reducing buyer effort",
    "Design an offer",
    "Operating board",
    "Audit an offer using four questions. Improve the usefulness of the outcome while reducing delay and unnecessary buyer work. This is a qualitative checklist with no invented multiplier.",
    "Use the challenge to explain one outcome with concrete evidence.",
    [
      card(
        "os",
        "Would you buy the pilot?",
        [
          [
            "Outcome",
            "Replace “workflow review” with a list of uncovered shifts.",
          ],
          [
            "Confidence",
            "Show one fictional marked-up schedule before the call.",
          ],
          ["Delay", "Agree when the first useful finding will arrive."],
          [
            "Effort",
            "Accept a small sample instead of requesting a full export.",
          ],
        ],
        "Ask which part still feels risky. Change one term and confirm that it helps.",
      ),
    ],
  ),
  guide(
    sales,
    "ethical-deadline",
    "When urgency is justified",
    "Negotiate",
    "Decision tree",
    "Use only constraints a buyer can verify. If a deadline is internal to the seller, remove it from the pitch. Give the buyer an alternative date.",
    "Practice explaining a real constraint without pressure in Outflow Free.",
    [
      card(
        "fork",
        "Is the deadline real?",
        [
          [
            "Buyer event?",
            "They need coverage for a confirmed event.",
            "No → pause",
          ],
          [
            "Known lead time?",
            "Check actual implementation capacity.",
            "No → verify",
          ],
          [
            "Real consequence?",
            "Explain which deliverable would move.",
            "No → remove",
          ],
          [
            "Acceptable delay?",
            "Offer a later date or a smaller scope.",
            "Yes → adapt",
          ],
        ],
        "“We need two review days before Friday. If that’s too tight, Monday also works.”",
      ),
    ],
  ),
  guide(
    sales,
    "demo-interruption",
    "Recover when the demo takes a wrong turn",
    "Manage deals",
    "Rehearsal",
    "Read the interruption out loud, pause, then practice a response that changes what happens on the screen. Never imply an untested capability exists.",
    "Rehearse adapting to a new question in the five-day starter challenge.",
    [
      card(
        "drill",
        "“That’s not our workflow.”",
        [
          [
            "The buyer disagrees",
            "“Can you show me the step I skipped?”",
            "Stop the tour. Redraw their sequence.",
          ],
          [
            "A feature is missing",
            "“I haven’t verified that. May I check?”",
            "Name who will follow up and when.",
          ],
          [
            "The clock runs out",
            "“Which one question should I take away?”",
            "Close with the buyer’s priority.",
          ],
        ],
        "Score the recovery on listening, honesty and a next action the buyer actually wants.",
      ),
    ],
  ),
  guide(
    sales,
    "procurement-path",
    "Map procurement before forecasting a signature",
    "Manage deals",
    "Journey map",
    "Work backward from a real purchasing process. Ask for the sequence and typical evidence without assuming a champion can authorize a purchase.",
    "Learn to distinguish a useful meeting from a qualified next step in Outflow Free.",
    [
      card(
        "journey",
        "After the verbal yes",
        [
          ["Sponsor", "Confirm the business case.", "Who owns the result?"],
          ["Budget", "Identify the spending owner.", "Is a line approved?"],
          ["Review", "Ask which checks apply.", "What is missing?"],
          ["Signature", "Verify who can sign.", "What date is realistic?"],
        ],
        "Record unknowns explicitly. A verbal yes from the sponsor is not a purchase order.",
      ),
    ],
  ),
  guide(
    career,
    "role-fit-test",
    "Choose between inbound and outbound SDR work",
    "Land a role",
    "Comparison",
    "Practice both sides of one fictional account. Observe which task feels more natural, then ask how much of each a hiring team expects.",
    "Turn your preference into a target-role plan in Outflow Free.",
    [
      card(
        "split",
        "Two ways into sales",
        [
          [
            "Inbound",
            "A studio requested a pricing guide. Find out why today.",
            "Try asking what they need to decide before comparing plans.",
          ],
          [
            "Outbound",
            "A studio added a second site. Test whether scheduling changed.",
            "Find a public clue, ask one relevant question and accept a no.",
          ],
        ],
        "Job titles differ by company. Ask about daily work, handoffs and how quality is measured.",
      ),
    ],
  ),
  guide(
    career,
    "mock-call-retry",
    "Use coaching on the second mock call",
    "Land a role",
    "Rehearsal",
    "Ask a friend to play a manager. Give them the first line and request a single correction. Use the second attempt to show you can apply feedback immediately.",
    "Take your second attempt into the interview preparation day of Outflow Free.",
    [
      card(
        "drill",
        "Try the opener twice",
        [
          [
            "First take",
            "“We improve team productivity with AI.”",
            "The buyer still lacks a reason to listen.",
          ],
          [
            "Coach’s note",
            "“Start with a specific change you observed.”",
            "Repeat the feedback in your own words.",
          ],
          [
            "Second take",
            "“I saw your new evening classes. How do swaps get covered?”",
            "Ask if the reason is clearer.",
          ],
        ],
        "Use a fictional clue in practice. Verify any public change before referencing it for real.",
      ),
    ],
  ),
  guide(
    career,
    "sample-rejection",
    "Diagnose a rejected SDR assignment",
    "Land a role",
    "Test matrix",
    "Compare your submitted work with the actual brief. Each row identifies a fix you can make without assuming why a hiring manager passed.",
    "Use the free challenge to revise the weakest part of your evidence.",
    [
      card(
        "matrix",
        "Review your take-home",
        [
          [
            "Scope",
            "Asked for two accounts. Submitted six.",
            "Can I follow the brief?",
          ],
          [
            "Evidence",
            "Claimed growth from one job post.",
            "What is actually public?",
          ],
          [
            "Message",
            "Asked for 30 minutes with no reason.",
            "What would they gain?",
          ],
        ],
        "Rewrite the weakest section for your next assignment. Keep private interview materials private.",
      ),
    ],
  ),
  guide(
    career,
    "training-shadow",
    "Turn a call shadow into a practice plan",
    "Prospect better",
    "Operating board",
    "With manager approval, observe one training call or use a roleplay. Take process notes only. Do not copy private recordings or contact details.",
    "Use a roleplay to practice the one skill you noticed in Outflow Free.",
    [
      card(
        "os",
        "Watch a rep with purpose",
        [
          ["Before", "Pick one skill. Today, listen for the first pause."],
          ["Observe", "The rep asks about timing and waits for a full answer."],
          ["Ask", "“What made you wait instead of offering another option?”"],
          [
            "Try",
            "Roleplay the same moment twice. Ask a peer to flag interruptions.",
          ],
        ],
        "Leave with one behavior to practice and a time to repeat it.",
      ),
    ],
  ),
  guide(
    career,
    "first-pipeline-review",
    "Prepare for your first pipeline review",
    "Prospect better",
    "Record walkthrough",
    "Bring one account note to a manager. Separate what the prospect actually said from the assumption that still needs checking.",
    "Practice making your notes specific through the starter challenge.",
    [
      card(
        "console",
        "A manager-ready update",
        [
          [
            "observed",
            "Two open shifts",
            "Buyer confirmed the gap on Tuesday.",
          ],
          ["unknown", "Approval path", "No budget owner has been named."],
          [
            "next_move",
            "Ask on Friday",
            "Buyer agreed to a short process review.",
          ],
          [
            "coach_me",
            "Opening question",
            "“How would you ask who signs off?”",
          ],
        ],
        "Lead with the current state. End with one coaching request a manager can answer.",
      ),
    ],
  ),
  guide(
    build,
    "coding-skill-tree",
    "Choose what to learn from a broken feature",
    "Ship software",
    "Decision tree",
    "Use this skill tree on a small project you own. Start with the first failed observation. Practice that skill in a disposable example before changing the real feature.",
    "Define the smallest technical milestone in your BLDR Lite plan.",
    [
      card(
        "fork",
        "The Save button failed",
        [
          [
            "Click registered?",
            "Observe the handler with a local fixture.",
            "No → events",
          ],
          [
            "Request sent?",
            "Compare the sample payload to the spec.",
            "No → forms",
          ],
          ["Response OK?", "Read the documented error and status.", "No → API"],
          [
            "New state shown?",
            "Check how the view reads the result.",
            "No → state",
          ],
        ],
        "Turn the first failing step into a repeatable test. Stop when the original action works.",
      ),
    ],
  ),
  guide(
    build,
    "ux-acceptance",
    "Make a mobile feature testable",
    "Ship software",
    "Test matrix",
    "Write acceptance cases before building. Use a synthetic booking form and a narrow viewport. A reviewer should be able to mark each case pass or fail.",
    "Put one acceptance case next to your first deliverable in the free planner.",
    [
      card(
        "matrix",
        "Would this pass on mobile?",
        [
          [
            "No rooms",
            "Load a day with no availability.",
            "Can I choose a new date?",
          ],
          [
            "Slow save",
            "Tap once, then wait on a delayed response.",
            "Is progress announced?",
          ],
          [
            "Retry",
            "Return a test error on the first attempt.",
            "Is my selection kept?",
          ],
        ],
        "Repeat with only the keyboard. A visible error needs a reachable recovery action.",
      ),
    ],
  ),
  guide(
    build,
    "concierge-pilot",
    "Validate a product with the first customer",
    "Validate a business",
    "Storyboard",
    "Replace a long product pitch with a small demonstration. Agree to a reversible, bounded trial and make any human work explicit.",
    "Write out the first customer, sample input and exit condition in BLDR Lite.",
    [
      card(
        "frames",
        "One buyer, one trial",
        [
          [
            "Agree",
            "An operator supplies a fictional shift list.",
            "Agree on what a useful exception looks like.",
          ],
          [
            "Serve",
            "Manually return a marked-up list.",
            "Disclose the manual work. Watch one review.",
          ],
          [
            "Decide",
            "Ask for a second scheduled use.",
            "Log the reason if they decline.",
          ],
        ],
        "A second use is evidence of utility. Test willingness to pay separately.",
      ),
    ],
  ),
  guide(
    build,
    "migration-rehearsal",
    "Rehearse a data change without risking users",
    "Ship software",
    "Roadmap",
    "Design a rehearsal with disposable, invented records. Pick one field whose meaning is changing. Compare existing and new results before making any release decision.",
    "Include the recovery test when scoping your BLDR Lite product pilot.",
    [
      card(
        "road",
        "Changing a date field",
        [
          ["01", "Fixture", "Invent three bookings around a month boundary."],
          ["02", "Compare", "Check displayed dates in the old and new views."],
          [
            "03",
            "Recover",
            "Restore the test snapshot. Check dates and totals.",
          ],
          [
            "04",
            "Decide",
            "Record discrepancies. Leave real accounts untouched.",
          ],
        ],
        "Passing a local rehearsal does not authorize a production change.",
      ),
    ],
  ),
  guide(
    build,
    "first-run-friction",
    "Observe the first five minutes of onboarding",
    "Ship software",
    "Journey map",
    "Use an invented team and ask a willing observer to attempt one first-run task. Write what they did before interpreting why. This is a sample observation log.",
    "Choose one early point of friction to remove before your first BLDR pilot.",
    [
      card(
        "journey",
        "Where did the user stop?",
        [
          ["00:30", "Opened an empty calendar.", "No starting cue"],
          ["01:10", "Tried to select a blank day.", "Nothing happened"],
          ["02:20", "Found the add-room option.", "Room came first"],
          ["04:40", "Saved a test booking.", "Task complete"],
        ],
        "Test a direct “Add your first room” action on the empty calendar. Observe the next user.",
      ),
    ],
  ),
  guide(
    personal,
    "week-design",
    "Give work, training and rest a place",
    "Plan your week",
    "Operating board",
    "Sketch the real commitments in a sample week. Choose the days you can protect. Leave space for travel, meals and downtime before adding practice.",
    "Try the calendar with just the weekdays you can actually protect.",
    [
      card(
        "os",
        "Design a week you can keep",
        [
          ["Fixed", "Mark shifts, care and travel before scheduling projects."],
          [
            "Focus",
            "Use Tuesday and Thursday for one 25-minute practice block.",
          ],
          [
            "Training",
            "If it fits, reserve a short familiar session on Saturday.",
          ],
          [
            "Rest",
            "Leave Sunday free of catch-up work. Keep one evening open.",
          ],
        ],
        "When a commitment moves, move or drop a practice block. Preserve the recovery time.",
      ),
    ],
  ),
  guide(
    personal,
    "habit-cue",
    "Build a habit that survives a missed day",
    "Build consistency",
    "Storyboard",
    "Start with a cue that happens already. Rehearse the normal version and the smaller version. Record the attempt without scoring your worth by a streak.",
    "Choose the smallest version of this habit in the reset calendar.",
    [
      card(
        "frames",
        "After the mug goes down",
        [
          [
            "Cue",
            "Finish a familiar morning routine.",
            "Put a practice card beside the mug.",
          ],
          [
            "Action",
            "Say one interview answer aloud.",
            "On a busy day, rehearse the first sentence.",
          ],
          [
            "Close",
            "Mark the attempt and set out tomorrow’s card.",
            "If you miss it, restart at the next cue.",
          ],
        ],
        "If the cue rarely happens, change the cue before adding more reminders.",
      ),
    ],
  ),
  guide(
    personal,
    "time-envelope",
    "Budget the hour you actually have",
    "Plan your week",
    "Worked calculation",
    "Use a real block of discretionary time. Account for setup and interruptions before choosing a task. Adjust the example to your commitments.",
    "Set your practice budget to the time left after those commitments.",
    [
      card(
        "equation",
        "Where did the hour go?",
        [
          ["60 min", "Open time between dinner and a planned stop."],
          ["− 10 min", "Set up and put the day’s work away."],
          ["− 15 min", "Leave a buffer for interruptions."],
          ["= 35 min", "One 25-minute practice and ten minutes to review."],
        ],
        "If the block shrinks, shorten the task. Keep the original stop time.",
      ),
    ],
  ),
  guide(
    personal,
    "practice-loop",
    "Run a deliberate practice review",
    "Build consistency",
    "Rehearsal",
    "Pick one skill with a visible finish line. Invite a trusted peer to score the same behavior twice using the same prompt.",
    "Put two short attempts on your reset calendar and review them together.",
    [
      card(
        "drill",
        "One skill, two takes",
        [
          [
            "Set the test",
            "Explain a project in 30 seconds.",
            "A listener should name the buyer and outcome.",
          ],
          [
            "Take one",
            "“I built a dashboard.”",
            "The listener can name neither. Add the missing context.",
          ],
          [
            "Take two",
            "“Studio leads use it to spot uncovered shifts.”",
            "Ask for a retelling without hints.",
          ],
        ],
        "Keep the test fixed. Change one part of the explanation and record what the listener remembers.",
      ),
    ],
  ),
];
export function collect(original: Edition[]) {
  return [
    ...features,
    ...original.filter((g) => g.featured),
    ...additions,
    ...original.filter((g) => !g.featured),
  ];
}
