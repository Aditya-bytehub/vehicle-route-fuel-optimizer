import pages from '../pages.json';

export function scriptsFor(name) {
  const common = ['js/optimizer.js', 'js/core.js', 'js/api.js'];
  const pageScripts = pages[name]?.scripts || [];
  const scripts = [...new Set([...common, ...pageScripts])];

  if (name === 'login.html') scripts.push('js/login.js');
  if (name === 'signup.html') scripts.push('js/signup.js');
  if (name === 'dashboard.html') scripts.push('js/dashboard.js');
  if (name === 'plan-route.html') scripts.push('js/planner.js');
  if (name === 'route-result.html') scripts.push('js/result.js');
  if (name.startsWith('admin-')) scripts.push('js/admin.js');
  if (['routes.html', 'history.html', 'vehicles.html', 'analytics.html', 'profile.html', 'settings.html'].includes(name)) {
    scripts.push('js/generic.js');
  }
  return [...new Set(scripts)];
}

export function loadLegacyScripts(name) {
  let cancelled = false;
  const loaded = [];

  (async () => {
    for (const src of scriptsFor(name)) {
      if (cancelled) return;
      await new Promise((resolve) => {
        const script = document.createElement('script');
        script.src = /^https?:\/\//i.test(src) ? src : `/${src}`;
        script.async = false;
        script.onload = () => { loaded.push(script); resolve(); };
        script.onerror = () => resolve();
        document.body.appendChild(script);
      });
    }
    if (!cancelled) document.dispatchEvent(new Event('DOMContentLoaded'));
  })();

  return () => {
    cancelled = true;
    loaded.forEach((script) => script.remove());
  };
}
