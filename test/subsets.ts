/** Every way to flip some of these decisions, with the bits that say which. */
export function* subsets(ids: readonly string[]): Generator<[Set<string>, number]> {
  for (let bits = 0; bits < 2 ** ids.length; bits++) yield [new Set(ids.filter((_, i) => bits & (1 << i))), bits];
}
