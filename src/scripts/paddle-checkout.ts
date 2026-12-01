type BillingCycle = { interval: string; frequency: number };
type Totals = { subtotal?: number; tax?: number; total?: number; balance?: number; discount?: number; credit?: number };
type CheckoutData = {
  transaction_id?: string;
  currency_code?: string;
  items?: { product?: { name?: string }; billing_cycle?: BillingCycle | null }[];
  totals?: Totals;
  recurring_totals?: Totals;
};

type PaddleCheckout = {
  Environment: { set(environment: 'sandbox'): void };
  Initialize(settings: {
    token: string;
    checkout: { settings: {
      displayMode: 'inline'; variant: 'one-page'; theme: 'dark' | 'light';
      frameTarget: string; frameInitialHeight: string; frameStyle: string;
      successUrl: string;
    } };
    eventCallback(event: { name?: string; data?: CheckoutData }): void;
  }): void;
};

function elem(id: string) {
  return document.getElementById(id)!;
}

function showOrder(data: CheckoutData) {
  const item = data.items?.[0];
  if (item?.product?.name) elem('product-name').textContent = item.product.name;

  const cycle = item?.billing_cycle;
  const period = cycle?.interval === 'month' ? 'Monthly'
    : cycle?.interval === 'year' ? 'Yearly' : '';
  elem('billing-period').textContent = cycle?.frequency === 1 ? period : '';
  elem('renewal-copy').hidden = !cycle;

  const currency = data.currency_code;
  const { subtotal, tax, total, balance, discount, credit } = data.totals ?? {};
  const due = balance ?? total;
  if (!currency || !/^[A-Z]{3}$/.test(currency) ||
    typeof subtotal !== 'number' || typeof tax !== 'number' || typeof due !== 'number' ||
    ![subtotal, tax, due].every(Number.isFinite)) return;

  const format = new Intl.NumberFormat(document.documentElement.lang, { style: 'currency', currency });
  elem('subtotal').textContent = format.format(subtotal);
  elem('tax').textContent = format.format(tax);
  elem('due').textContent = format.format(due);
  for (const [id, amount] of [['discount', discount], ['credit', credit]] as const) {
    const show = typeof amount === 'number' && Number.isFinite(amount) && amount > 0;
    elem(id + '-total').hidden = !show;
    if (show) elem(id).textContent = format.format(-amount);
  }
  const renewal = data.recurring_totals?.total;
  const showRenewal = typeof renewal === 'number' && Number.isFinite(renewal);
  elem('renewal-total').hidden = !showRenewal;
  if (showRenewal) elem('renewal').textContent = format.format(renewal);
  elem('totals').hidden = false;
}

function showPreview(plan: 'month' | 'year', returnUrl?: string) {
  const price = plan === 'month' ? 6 : 60;
  const tax = plan === 'month' ? 1.04 : 10.41;
  showOrder({
    items: [{ billing_cycle: { interval: plan, frequency: 1 } }],
    currency_code: 'EUR',
    totals: { subtotal: price - tax, tax, total: price },
    recurring_totals: { total: price },
  });
  elem('checkout-status').hidden = true;
  elem('checkout-preview').hidden = false;
  if (!returnUrl) return;

  const url = new URL(returnUrl);
  url.searchParams.set('plan', plan);
  url.searchParams.set('result', 'cancelled');
  (elem('checkout-back') as HTMLAnchorElement).href = url.href;

  const button = elem('preview-submit') as HTMLButtonElement;
  button.disabled = false;
  button.textContent = 'Simulate successful payment';
  button.addEventListener('click', () => {
    url.searchParams.set('result', 'paid');
    window.location.assign(url.href);
  }, { once: true });
}

function openCheckout(root: HTMLElement, transaction: string, token: string, returnUrl: string, mode: 'sandbox' | 'live') {
  const status = elem('checkout-status');
  const frame = elem('dilum-paddle-checkout-target');
  const script = document.createElement('script');
  script.src = 'https://cdn.paddle.com/paddle/v2/paddle.js';
  script.async = true;
  status.textContent = 'Opening Paddle checkout…';
  frame.hidden = false;
  const themeSwitch = root.querySelector<HTMLButtonElement>('[data-theme-cycle]');
  if (themeSwitch) themeSwitch.hidden = true;

  function fail() {
    clearTimeout(timeout);
    script.onload = script.onerror = null;
    frame.hidden = true;
    status.hidden = false;
    status.textContent = 'Paddle checkout could not open. Return to 2000nl and try again.';
  }

  const timeout = window.setTimeout(fail, 20000);
  script.onerror = fail;
  script.onload = () => {
    try {
      const paddle = (window as Window & { Paddle?: PaddleCheckout }).Paddle;
      if (!paddle) {
        fail();
        return;
      }

      if (mode === 'sandbox') paddle.Environment.set('sandbox');
      paddle.Initialize({
        token,
        checkout: {
          settings: {
            displayMode: 'inline',
            variant: 'one-page',
            theme: document.documentElement.dataset.scheme === 'dark' ? 'dark' : 'light',
            // Paddle.js reserves the 'paddle-frame' class for its own iframe.
            frameTarget: 'dilum-paddle-checkout-target',
            frameInitialHeight: '450',
            frameStyle: 'width: 100%; min-width: 312px; background-color: transparent; border: 0;',
            successUrl: returnUrl,
          },
        },
        eventCallback({ name, data }) {
          if (data?.transaction_id !== transaction) return;
          if (name === 'checkout.error' || name === 'checkout.closed') {
            fail();
            return;
          }
          if (name === 'checkout.loaded' || name === 'checkout.updated') {
            clearTimeout(timeout);
            frame.hidden = false;
            status.hidden = true;
            showOrder(data);
          }
        },
      });
    } catch {
      fail();
    }
  };

  // Paddle.js opens the transaction from the validated _ptxn parameter.
  document.head.append(script);
}

function initialize() {
  const root = document.getElementById('dilum-checkout');
  if (!root) return;

  const params = new URLSearchParams(window.location.search);
  const preview = params.get('preview');
  if (root.dataset.mode === 'sandbox' && (preview === 'month' || preview === 'year')) {
    showPreview(preview, params.get('journey') === '1' ? root.dataset.previewReturnUrl : undefined);
    return;
  }

  const transactions = params.getAll('_ptxn');
  if (transactions.length === 0) return;
  const { paddleToken, returnUrl, mode } = root.dataset;
  const tokenPattern = mode === 'live' ? /^live_[a-zA-Z0-9]+$/ : /^test_[a-zA-Z0-9]+$/;
  if (transactions.length !== 1 || !/^txn_[a-z0-9]{26}$/.test(transactions[0]) ||
    !paddleToken || !tokenPattern.test(paddleToken) || !returnUrl || (mode !== 'live' && mode !== 'sandbox')) {
    elem('checkout-status').textContent = 'This checkout is unavailable. Return to 2000nl and try again.';
    return;
  }

  openCheckout(root, transactions[0], paddleToken, returnUrl, mode);
}

initialize();
