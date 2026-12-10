import React from 'react';
import PageContent from '../components/PageContent';

const markup = "<div class=\"app-layout\"><aside id=\"sidebar\" class=\"sidebar\"></aside><main class=\"main\"><header class=\"topbar\"><div><h1 id=\"page-title\" class=\"page-title\">Analytics</h1><p id=\"page-subtitle\" class=\"page-subtitle\">Calculated performance metrics from your saved routes.</p></div><div class=\"top-actions\"><span class=\"user-chip\" id=\"top-user\"></span><a href=\"plan-route.html\" class=\"btn btn-primary\">+ New Route</a></div></header><div class=\"grid metrics\"><div class=\"metric glass\"><small>Total Routes</small><strong id=\"a-routes\">—</strong></div><div class=\"metric glass\"><small>Stops</small><strong id=\"a-stops\">—</strong></div><div class=\"metric glass\"><small>Distance Saved</small><strong id=\"a-saved\">—</strong></div><div class=\"metric glass\"><small>Fuel Saved</small><strong id=\"a-fuel\">—</strong></div><div class=\"metric glass\"><small>Cost Saved</small><strong id=\"a-cost\">—</strong></div><div class=\"metric glass\"><small>Avg On-Time</small><strong id=\"a-time\">—</strong></div></div><section class=\"glass section-card\" style=\"margin-top:16px\"><div class=\"section-head\"><h2>Optimization trend</h2></div><canvas class=\"chart\" data-chart></canvas></section></main></div>";

export default function AnalyticsPage() {
  return <PageContent html={markup} pageName="analytics.html" />;
}
