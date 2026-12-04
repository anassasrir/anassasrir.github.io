/**
 * Cloudflare Turnstile, the check that the chat is used by a person. The script is loaded only when
 * the chat opens; the widget stays invisible unless Cloudflare asks the visitor to click.
 * Each token serves one question: the widget is reset before the next one.
 */

interface TurnstileOptions {
  sitekey: string;
  language: string;
  appearance: 'interaction-only';
  execution: 'execute';
  size: 'flexible';
  callback: (token: string) => void;
  'error-callback': (code: string) => boolean;
  'expired-callback': () => void;
}

interface TurnstileApi {
  render(container: HTMLElement, options: TurnstileOptions): string;
  execute(widget: string): void;
  reset(widget: string): void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const SCRIPT_URL = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
/** A check that takes longer has failed */
const TIMEOUT = 20_000;

let loading: Promise<TurnstileApi> | undefined;

function loadApi() {
  loading ??= new Promise<TurnstileApi>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = SCRIPT_URL;
    script.async = true;
    script.addEventListener('load', () =>
      window.turnstile ? resolve(window.turnstile) : reject(new Error('Turnstile missing')),
    );
    script.addEventListener('error', () => {
      // A later question tries again
      loading = undefined;
      script.remove();
      reject(new Error('Turnstile not loaded'));
    });
    document.head.append(script);
  });
  return loading;
}

export function createTurnstile(container: HTMLElement, sitekey: string, language: string) {
  let widget: string | undefined;
  let pending: { resolve: (token: string) => void; reject: (error: Error) => void } | undefined;

  const settle = (token?: string) => {
    const current = pending;
    pending = undefined;
    if (token) current?.resolve(token);
    else current?.reject(new Error('Turnstile failed'));
  };

  return {
    /** Starts loading the script before the first question */
    preload: () => {
      loadApi().catch(() => undefined);
    },
    /** A fresh token for one question */
    async token() {
      const api = await loadApi();
      return new Promise<string>((resolve, reject) => {
        const timer = setTimeout(() => settle(), TIMEOUT);
        pending = {
          resolve: (token) => {
            clearTimeout(timer);
            resolve(token);
          },
          reject: (error) => {
            clearTimeout(timer);
            reject(error);
          },
        };
        if (widget === undefined) {
          widget = api.render(container, {
            sitekey,
            language,
            appearance: 'interaction-only',
            execution: 'execute',
            size: 'flexible',
            callback: (token) => settle(token),
            'error-callback': (code) => {
              // Code of the failure, listed in the Turnstile documentation (110200: domain not allowed)
              console.warn(`Turnstile error ${code}`);
              settle();
              return true;
            },
            'expired-callback': () => undefined,
          });
        } else {
          api.reset(widget);
        }
        api.execute(widget);
      });
    },
  };
}
