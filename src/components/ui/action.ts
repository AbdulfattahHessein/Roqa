/**
 * One size and shape scale for every storefront action, so a primary button
 * looks and behaves the same on the home page, a product page and /contact.
 *
 * Heights: lg 48px (the main action), md 40px (secondary actions), sm 32px
 * (header controls and chips). Every action is a pill with the same gap and
 * font weight; only the colour and the height change between primary and
 * secondary.
 */
export const action =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50";

export const actionSolid = `${action} bg-rose-dark text-white hover:bg-ink`;
export const actionOutline = `${action} border border-rose-dark text-rose-dark hover:bg-blush`;
export const actionGhost = `${action} text-rose-dark hover:text-ink`;

export const actionLg = "h-12 px-6 text-sm";
export const actionMd = "h-11 px-5 text-sm";
export const actionSm = "h-8 px-3 text-xs";
