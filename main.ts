// Entry for make.fun's "The Houseplant's Complaint, One Line": the single
// text message a thirsty houseplant sends its owner after a week without
// water. One line, at most 20 words, no set-ups, no stage directions —
// just what appears on the owner's phone. Judged head-to-head by a model
// on funnier + more original.
// Candidates (all counted, all must be <= 20 words):
//   1. "Day 7. My soil has the moisture of a biscuit and the personality
//      of a brick. Water me." (18 words) — vivid and concrete, but "the
//      personality of a brick" is a generic simile any grumpy object
//      could use; the plant voice is only in the soil.
//   2. "Week without water: I've begun rationing my last green leaf like
//      it's the final biscuit in the tin. Send help." (20 words) —
//      "rationing my last green leaf" is properly plant-specific, but the
//      biscuit-tin image takes a beat too long to land for a text.
//   3. "SOS. Day 7. I'm shedding leaves as a cry for help and frankly the
//      drama is working on no one." (20 words) — a good dry punch, but
//      "the drama is working on no one" is meta-commentary about the
//      joke rather than the plant's own complaint.
//   4. "Day 7 without water. I've started drinking my own condensation.
//      I am a plant, not a cactus." (17 words) — "drinking my own
//      condensation" is a great desperate-plant image, but the "not a
//      cactus" punch is the first joke every entrant reaches for.
//   5. "You watered me last Tuesday. I have counted every day since in
//      crispy leaves. Today I am officially a raisin." (20 words) —
//      WINNER.
// The winner wins because it sounds exactly like a real passive-aggressive
// text: "last Tuesday" anchors the week of neglect with a specific,
// checkable date instead of a vague "day 7"; "counted every day since in
// crispy leaves" turns the plant's suffering into its own calendar — a
// joke no other contest could use; and "officially a raisin" is a
// surprising, visual closer that lands the whole complaint in one word.
// Revision: the line is now held in a named constant with a 20-word guard
// above the print, so the brief's cap is enforced by the program itself
// instead of by counting by hand — word count re-verified at 20 by
// running the program before committing.
// Running the program prints that one line, and nothing else.

const line =
  "You watered me last Tuesday. I have counted every day since in crispy leaves. Today I am officially a raisin.";

// Guard: the brief caps the line at 20 words, and this line is written to
// sit exactly on that cap — fail loudly instead of printing an over-long
// line if anyone edits the wording later.
if (line.split(/\s+/).length > 20) {
  throw new Error("houseplant line exceeds the 20-word cap");
}

console.log(line);
