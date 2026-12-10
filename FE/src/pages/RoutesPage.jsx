import React from 'react';
import PageContent from '../components/PageContent';

const markup = "<div class=\"app-layout\"><aside id=\"sidebar\" class=\"sidebar\"></aside><main class=\"main\"><header class=\"topbar\"><div><h1 id=\"page-title\" class=\"page-title\">My Routes</h1><p id=\"page-subtitle\" class=\"page-subtitle\">Search, inspect and manage saved optimization runs.</p></div><div class=\"top-actions\"><span class=\"user-chip\" id=\"top-user\"></span><a href=\"plan-route.html\" class=\"btn btn-primary\">+ New Route</a></div></header><section class=\"glass section-card\"><div class=\"section-head\"><h2>Saved routes</h2><input id=\"search\" placeholder=\"Search route name\" style=\"max-width:260px;background:#080b0f;border:1px solid #27303a;color:#fff;border-radius:8px;padding:9px 12px\"></div><div class=\"route-table-wrap\"><table class=\"route-table\"><thead><tr><th>Route</th><th>Stops</th><th>Distance</th><th>Fuel</th><th>Cost</th><th>On-time</th><th>Actions</th></tr></thead><tbody id=\"route-table\"></tbody></table></div></section></main></div>";

export default function RoutesPage() {
  return <PageContent html={markup} pageName="routes.html" />;
}
