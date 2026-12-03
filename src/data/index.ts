import { playlist, playlistTotal } from './formations';
import { profile } from './profile';
import { searchIndex } from './search-index';
import { stacks } from './stacks';

/**
 * Data read by the legacy script (public/shared.js) through window.PORTFOLIO_DATA.
 * Shapes match what shared.js expects; they go away as pages are ported in Phase 3.
 */
export function legacyPortfolioData() {
  return {
    config: {
      careerStartDate: profile.careerStartDate,
      email: profile.email,
      web3formsKey: profile.web3formsKey,
    },
    searchIndex,
    stacks: stacks.map(({ experiences, ...stack }) => ({
      ...stack,
      experiences: experiences.map(({ label, metric }) => ({ company: label, metric })),
    })),
    playlist,
    playlistTotal: playlistTotal(),
  };
}
