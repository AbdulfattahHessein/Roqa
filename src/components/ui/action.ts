/**
 * One size and shape scale for every storefront action, so a primary button
 * looks and behaves the same on the home page, a product page and /contact.
 *
 * Heights, smallest to largest, and nothing in between:
 *   xs 32px  header controls and chips
 *   sm 40px  the compact secondary under a primary on phones
 *   md 44px  secondary actions and form submits, matched to the 44px inputs
 *   lg 48px  the main action on a page
 *
 * Every action is a pill with the same gap and font weight; only the colour
 * and the height change between primary and secondary. If a screen needs a
 * height that is not on this scale, add a step here rather than hand-setting
 * one at the call site.
 */
export const action =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50";

export const actionSolid = `${action} bg-rose-dark text-white hover:bg-ink`;
export const actionOutline = `${action} border border-rose-dark text-rose-dark hover:bg-blush`;
export const actionGhost = `${action} text-rose-dark hover:text-ink`;

/** 48px: the main action on a page. */
export const actionLg = "h-12 px-6 text-sm";
/** 44px: secondary actions and form submits, matched to the 44px inputs. */
export const actionMd = "h-11 px-5 text-sm";
/** 40px: the compact secondary that sits under a primary on phones. */
export const actionSm = "h-10 px-5 text-xs";
/** 32px: header controls and chips. */
export const actionXs = "h-8 px-3 text-xs";
