import React from 'react';
import PageContent from '../components/PageContent';

const markup = "<div class=\"app-layout\"><aside id=\"sidebar\" class=\"sidebar\"></aside><main class=\"main\"><header class=\"topbar\"><div><h1 id=\"page-title\" class=\"page-title\">Profile</h1><p id=\"page-subtitle\" class=\"page-subtitle\">Manage your RouteForge account details.</p></div><div class=\"top-actions\"><span class=\"user-chip\" id=\"top-user\"></span><a href=\"plan-route.html\" class=\"btn btn-primary\">+ New Route</a></div></header><section class=\"glass section-card\" style=\"max-width:760px\"><form id=\"profile-form\" class=\"form-grid\"><div class=\"field\"><label>Name</label><input id=\"p-name\"></div><div class=\"field\"><label>Email</label><input id=\"p-email\" readonly></div><div class=\"field\"><label>Phone</label><input id=\"p-phone\"></div><div class=\"field\"><label>Role</label><input value=\"User\" readonly></div><button class=\"btn btn-primary\" style=\"grid-column:1/-1\">Save profile</button></form></section></main></div>";

export default function ProfilePage() {
  return <PageContent html={markup} pageName="profile.html" />;
}
