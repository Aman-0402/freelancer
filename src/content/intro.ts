import { PACKAGES, STARTING_PRICE } from './packages'

/** The welcome screen. */
export const INTRO = {
  question: 'Want a professional website?',
  answer: 'You’re at the',
  /** The end of the answer, coloured and underlined. */
  highlight: 'right place.',
  points: [`Websites from ${STARTING_PRICE}`, `Ready from ${PACKAGES[0].days} days`, '2 months free support'],
  enter: 'Enter site',
}
