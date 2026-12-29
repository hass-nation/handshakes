import { answer, choices } from "./history.ts";
import type { Choice, Decision, Moment } from "./history.ts";

/** A label, what happens, a little more about it, any facts that it makes true, and the choice that it opens. */
type Option = readonly [label: string, title: string, text: string, ...rest: (string | Branch)[]];

/** A choice that exists only in the timeline that one changed answer opens. */
export interface Branch {
  readonly who: string;
  readonly question: string;
  readonly options: readonly [Option, Option, Option];
}

/** Branches by the answer that opens them, such as "door" or "door~2". */
export type Branches = Readonly<Record<string, Branch>>;

export const ask = (who: string, question: string, ...options: [Option, Option, Option]): Branch => ({ who, question, options });

const choice = ([label, title, text, ...rest]: Option): Choice => {
  const makes = rest.filter((x) => typeof x === "string");
  return { label, title, text, ...(makes.length ? { makes } : {}) };
};

const inside = (option: Option): Branch | undefined => option.find((x) => typeof x === "object");

/** The id of the choice that an answer opens: "door" opens "door-then-1". */
export const branchId = (id: string, index: number): string => `${id}-then-${index}`;

/**
 * Adds to a story the choices that its changed answers open. Each comes straight
 * after the decision it grew from, and only if that answer was given. A branch is an
 * ordinary decision, so its answers can change what follows, or open branches of their
 * own. The first answer to a decision never opens one, because it is where you start.
 */
export function grow(story: readonly Moment[], branches: Branches): Moment[] {
  const opened = (d: Decision, branchOf: (index: number) => Branch | undefined): Moment[] => {
    const below: Moment[] = [];
    const answers = choices(d).map((c, i) => {
      const branch = i ? branchOf(i) : undefined;
      if (!branch) return c;
      const id = branchId(d.id, i);
      const [real, other, more] = branch.options.map(choice) as [Choice, Choice, Choice];
      below.push(
        ...opened({
          kind: "decision", id, year: d.year, ...(d.when ? { when: d.when } : {}), who: branch.who, question: branch.question,
          needs: [id], from: { id: d.id, index: i }, real, other, more: [more],
        }, (index) => inside(branch.options[index]!)),
      );
      return { ...c, makes: [...(c.makes ?? []), id] };
    });
    return [{ ...d, real: answers[0]!, other: answers[1]!, more: answers.slice(2) }, ...below];
  };
  return story.flatMap((m) => (m.kind === "decision" ? opened(m, (index) => branches[answer(m.id, index)]) : [m]));
}
