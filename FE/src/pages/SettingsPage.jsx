import React from 'react';
import PageContent from '../components/PageContent';

const markup = "<div class=\"app-layout\"><aside id=\"sidebar\" class=\"sidebar\"></aside><main class=\"main\"><header class=\"topbar\"><div><h1 id=\"page-title\" class=\"page-title\">Settings</h1><p id=\"page-subtitle\" class=\"page-subtitle\">Control presentation and measurement preferences.</p></div><div class=\"top-actions\"><span class=\"user-chip\" id=\"top-user\"></span><a href=\"plan-route.html\" class=\"btn btn-primary\">+ New Route</a></div></header><section class=\"glass section-card\" style=\"max-width:760px\"><form id=\"settings-form\" class=\"form-grid\"><div class=\"field\"><label>Theme</label><select id=\"set-theme\"><option value=\"dark\">Dark</option><option value=\"light\">Light</option></select></div><div class=\"field\"><label>Animation intensity</label><select id=\"set-motion\"><option value=\"full\">Full</option><option value=\"reduced\">Reduced</option></select></div><div class=\"field\"><label>Distance unit</label><select id=\"set-unit\"><option value=\"km\">Kilometers</option><option value=\"mi\">Miles</option></select></div><div class=\"field\"><label>Currency</label><select id=\"set-currency\"><option value=\"INR\">INR</option><option value=\"USD\">USD</option></select></div><button class=\"btn btn-primary\" style=\"grid-column:1/-1\">Save settings</button></form></section></main></div>";

export default function SettingsPage() {
  return <PageContent html={markup} pageName="settings.html" />;
}
