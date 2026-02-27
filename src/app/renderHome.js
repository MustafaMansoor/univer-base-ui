import { q } from '../ui/dom/query';
import { getRecent } from '../utils/recentStore';

const escape = (value) =>
  String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

const formatTime = (value) => {
  if (!value) return 'Unknown time';
  const delta = Date.now() - value;
  if (delta < 60_000) return 'Just now';
  if (delta < 3_600_000) return `${Math.round(delta / 60_000)} min ago`;
  if (delta < 86_400_000) return `${Math.round(delta / 3_600_000)} hr ago`;
  return new Date(value).toLocaleDateString();
};

const row = (item) => {
  const name = escape(item.name);
  const date = formatTime(item.updatedAt);
  const disabled = item.snapshot ? '' : 'disabled';
  return [
    `<button class="recent-item" data-recent-id="${item.id}" ${disabled}>`,
    '<span class="recent-icon"></span>',
    `<span class="recent-main"><b>${name}</b><small>${date}</small></span>`,
    '<span class="recent-open">Open</span>',
    '</button>',
  ].join('');
};

export const renderHome = (state) => {
  const node = q(state, '#recent-list');
  const items = getRecent();
  node.innerHTML = items.length
    ? items.map(row).join('')
    : '<div class="recent-empty">No saved local JSON yet</div>';
};
