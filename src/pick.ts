/**
 * Picks random items from a list, without picking the same one twice.
 *
 * @param items - The list to pick from. It isn't changed.
 * @param count - How many items to pick.
 * @returns The picked items in random order: all of them when `count` is higher than the
 * length of the list, none when it is zero or lower.
 */
export function pick<T>(items: readonly T[], count: number): T[] {
    const copy = [...items];
    const amount = Math.max(0, Math.min(Math.floor(count) || 0, copy.length));
    // Swap a random remaining item to the front, once for every item we need.
    for (let i = 0; i < amount; i++) {
        const j = i + Math.floor(Math.random() * (copy.length - i));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy.slice(0, amount);
}
