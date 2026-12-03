import type { APIRoute } from 'astro';
import { legacyPortfolioData } from '../data';

// Built to /portfolio-data.js and loaded before shared.js on every legacy page
export const GET: APIRoute = () =>
  new Response(`window.PORTFOLIO_DATA = ${JSON.stringify(legacyPortfolioData())};\n`, {
    headers: { 'Content-Type': 'text/javascript; charset=utf-8' },
  });
