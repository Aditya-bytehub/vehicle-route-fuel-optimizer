import React from 'react';
import PageContent from '../components/PageContent';

const markup = "<div class=\"app-layout\"><aside id=\"sidebar\" class=\"sidebar\"><div class=\"brand\"><span class=\"brand-mark\">R</span><span>RouteForge <small style=\"font-size:9px;color:#ff8559\">ADMIN</small></span></div><div class=\"nav-label\">SYSTEM</div><a class=\"side-link active\" href=\"admin-dashboard.html\">⌂ <span>Command Center</span></a><a class=\"side-link\" href=\"admin-users.html\">◎ <span>Users</span></a><a class=\"side-link\" href=\"admin-routes.html\">▣ <span>All Routes</span></a><a class=\"side-link\" href=\"admin-urgent.html\">! <span>Urgent</span></a><a class=\"side-link\" href=\"admin-late.html\">⚠ <span>Late Deliveries</span></a><a class=\"side-link\" href=\"admin-analytics.html\">◒ <span>Analytics</span></a><div class=\"side-spacer\"></div><button class=\"side-link logout-btn\" id=\"logout-btn\">↪ <span>Logout</span></button></aside><main class=\"main\"><header class=\"topbar\"><div><h1 id=\"page-title\" class=\"page-title\">Late Deliveries</h1><p id=\"page-subtitle\" class=\"page-subtitle\">Review deliveries that exceeded their latest allowed time.</p></div><div class=\"top-actions\"><span class=\"user-chip\" id=\"top-user\">Admin</span></div></header><section class=\"glass section-card\"><div id=\"late-list\"></div></section></main></div>";

export default function AdminLatePage() {
  return <PageContent html={markup} pageName="admin-late.html" />;
}
