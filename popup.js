const $ = (selector) => document.querySelector(selector);
const list = $('#service-list');
const searchInput = $('#search');
const categoryFilters = $('#filters');
const selectionBar = $('#selection-bar');
const I18N = window.LogMeI18n;
const BACKUP_FORMAT = 'logme96-backup';
const BACKUP_VERSION = 1;
const MAX_BACKUP_BYTES = 2 * 1024 * 1024;
let baseServices = [];
let services = [];
let customServices = [];
let disabledServices = new Set();
let favorites = new Set();
let recentIds = [];
let selected = new Set();
let collections = [];
let activeCollection = 'all';
let serviceOrder = [];
let visibleOrderIds = [];
let activeCategory = 'all';
let currentLanguage = 'en';
let mode = null;
let managementMode = false;
let collectionEditMode = false;
let reorderMode = false;
let editingServiceId = null;
let editingCollectionId = null;
let currentTheme = 'dark';
let currentLayout = 'grid';

const palette = ['#d46b5e','#6489dc','#a474d0','#489c86','#cc9a46','#4f95bd','#d36b99','#75934d','#a66c50','#6973c8'];
const initials = (name) => name.split(/\s+/).filter(Boolean).slice(0, 2).map(word => word[0]).join('').toUpperCase();
const safeText = (value) => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const t = (key, vars={}) => I18N.text(currentLanguage, key, vars);
const categoryName = (key) => I18N.category(currentLanguage, key);
const isHexColor = (value) => typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value);
const validLanguages = ['pt','en','es','de','fr'];

async function init() {
  applyTranslations();
  try {
    const response = await fetch(chrome.runtime.getURL('services.json'));
    baseServices = await response.json();
    const saved = await chrome.storage.local.get({
      favorites: [], language: 'en', customServices: [], recent: [], disabledServices: [],
      uiPreferences: { theme: 'dark', layout: 'grid' }, collections: [], serviceOrder: [], activeCollection: 'all'
    });
    currentLanguage = validLanguages.includes(saved.language) ? saved.language : 'en';
    const baseIds = new Set(baseServices.map(service => service.id));
    const usedIds = new Set(baseIds);
    const usedUrls = new Set(baseServices.map(service => normalizeUrl(service.url)));
    customServices = Array.isArray(saved.customServices) ? saved.customServices.map(sanitizeCustomService).filter(Boolean).filter(service => {
      const normalized = normalizeUrl(service.url);
      if (usedIds.has(service.id) || usedUrls.has(normalized)) return false;
      usedIds.add(service.id);
      usedUrls.add(normalized);
      return true;
    }) : [];
    services = [...baseServices, ...customServices];
    const validIds = new Set(services.map(service => service.id));
    favorites = new Set(cleanIdArray(saved.favorites, validIds));
    disabledServices = new Set(cleanIdArray(saved.disabledServices, validIds));
    recentIds = cleanIdArray(saved.recent, validIds).slice(0, 12);
    const preferences = saved.uiPreferences && typeof saved.uiPreferences === 'object' ? saved.uiPreferences : {};
    currentTheme = ['dark','light'].includes(preferences.theme) ? preferences.theme : 'dark';
    currentLayout = ['grid','compact','list'].includes(preferences.layout) ? preferences.layout : 'grid';
    collections = sanitizeCollections(saved.collections, validIds);
    serviceOrder = normalizeServiceOrder(saved.serviceOrder, validIds);
    activeCollection = collections.some(collection => collection.id === saved.activeCollection) ? saved.activeCollection : 'all';
    $('#language-select').value = currentLanguage;
    $('#section-count').value = '4';
    applyAppearancePreferences();
    applyTranslations();
    renderCategories();
    render();
  } catch (error) {
    list.innerHTML = `<p class="empty-state">${safeText(t('loadError'))}</p>`;
  }
}

function normalizeUrl(rawUrl) {
  try {
    const url = new URL(rawUrl);
    url.hash = '';
    if (url.pathname.length > 1) url.pathname = url.pathname.replace(/\/+$/, '');
    return url.href.replace(/\/$/, '');
  } catch { return ''; }
}

function backupSafeUrl(rawUrl) {
  try {
    const url = new URL(rawUrl);
    const sensitive = /^(?:password|passwd|pass|pwd|token|access[_-]?token|refresh[_-]?token|id[_-]?token|auth(?:orization)?|auth[_-]?token|client[_-]?secret|secret|credential|api[_-]?key|apikey|key|session(?:id)?|sid|code|signature|jwt)$/i;
    for (const name of [...url.searchParams.keys()]) if (sensitive.test(name)) url.searchParams.delete(name);
    const fragment = new URLSearchParams(url.hash.replace(/^#/, ''));
    if ([...fragment.keys()].some(name => sensitive.test(name))) url.hash = '';
    return url.href;
  } catch { return ''; }
}

function sanitizeCustomService(item) {
  if (!item || typeof item.id !== 'string' || !/^custom-[a-zA-Z0-9-]{8,80}$/.test(item.id) || item.custom !== true) return null;
  if (typeof item.name !== 'string' || !item.name.trim() || item.name.trim().length > 60 || typeof item.url !== 'string') return null;
  try {
    const url = new URL(item.url);
    if (url.protocol !== 'https:' || !url.hostname || url.username || url.password) return null;
    return {
      id: item.id,
      name: item.name.trim(),
      category: 'custom',
      domain: url.host,
      url: url.href,
      custom: true,
      color: isHexColor(item.color) ? item.color : palette[0],
      icon: typeof item.icon === 'string' ? item.icon.trim().slice(0, 4) : ''
    };
  } catch { return null; }
}

function cleanIdArray(value, validIds, limit=5000) {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter(id => typeof id === 'string' && validIds.has(id)))].slice(0, limit);
}

function sanitizeCollections(value, validIds) {
  if (!Array.isArray(value)) return [];
  const ids = new Set();
  const names = new Set();
  const output = [];
  for (const item of value.slice(0, 100)) {
    if (!item || typeof item.id !== 'string' || !/^collection-[a-zA-Z0-9-]{8,90}$/.test(item.id)) continue;
    if (typeof item.name !== 'string' || !item.name.trim() || item.name.trim().length > 40) continue;
    const nameKey = item.name.trim().toLocaleLowerCase('en');
    if (ids.has(item.id) || names.has(nameKey)) continue;
    ids.add(item.id);
    names.add(nameKey);
    output.push({ id: item.id, name: item.name.trim(), serviceIds: cleanIdArray(item.serviceIds, validIds, 1000) });
  }
  return output;
}

function normalizeServiceOrder(value, validIds) {
  const normalized = cleanIdArray(value, validIds, 1000);
  for (const service of services) if (!normalized.includes(service.id)) normalized.push(service.id);
  return normalized;
}

function applyTranslations() {
  const locale = I18N.locale[currentLanguage] || 'en';
  document.documentElement.lang = locale;
  document.title = `LogMe96 — ${t('heroTitle')}`;
  document.querySelectorAll('[data-i18n]').forEach(element => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
    element.setAttribute('placeholder', t(element.dataset.i18nPlaceholder));
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(element => {
    element.setAttribute('aria-label', t(element.dataset.i18nAria));
  });
  document.querySelectorAll('[data-i18n-title]').forEach(element => {
    element.setAttribute('title', t(element.dataset.i18nTitle));
  });
  $('#language-select').setAttribute('aria-label', t('languageLabel'));
  $('#service-count').textContent = t(services.length === 1 ? 'serviceCountOne' : 'serviceCount', {count: services.length || 300});
}

function renderCategories() {
  const available = new Set(services.map(service => I18N.categoryGroup(service.category)));
  const options = ['all', ...I18N.groupOrder.filter(group => available.has(group))];
  categoryFilters.innerHTML = options.map(category => {
    const label = category === 'all' ? t('all') : categoryName(category);
    return `<button class="filter-chip${category === activeCategory ? ' active' : ''}" data-category="${safeText(category)}" aria-pressed="${category === activeCategory}" type="button">${safeText(label)}</button>`;
  }).join('');
}

function renderCollectionFilters() {
  const allLabel = t('allCollections');
  const allChip = `<button class="filter-chip collection-chip${activeCollection === 'all' ? ' active' : ''}" data-collection="all" aria-pressed="${activeCollection === 'all'}" type="button">${safeText(allLabel)}</button>`;
  const collectionChips = collections.map(collection => `<button class="filter-chip collection-chip${activeCollection === collection.id ? ' active' : ''}" data-collection="${safeText(collection.id)}" aria-pressed="${activeCollection === collection.id}" type="button">${safeText(collection.name)}<span class="collection-size">${collection.serviceIds.length}</span></button>`).join('');
  $('#collection-filters').innerHTML = allChip + collectionChips;
  const hasCollection = activeCollection !== 'all' && collections.some(collection => collection.id === activeCollection);
  const openButton = $('#collection-open');
  openButton.disabled = !hasCollection || !collections.find(collection => collection.id === activeCollection)?.serviceIds.length;
  $('#collection-edit').disabled = !hasCollection;
  $('#collection-edit-mode').disabled = !hasCollection;
  $('#collection-edit-mode').classList.toggle('active', collectionEditMode);
  $('#collection-edit-mode').setAttribute('aria-pressed', String(collectionEditMode));
  $('#collection-edit-mode').textContent = t(collectionEditMode ? 'finishCollectionEdit' : 'manageCollection');
  $('#collection-note').hidden = !collectionEditMode;
}

function render() {
  const locale = I18N.locale[currentLanguage] || 'en';
  $('#service-count').textContent = t(services.length === 1 ? 'serviceCountOne' : 'serviceCount', {count: services.length});
  const query = searchInput.value.trim().toLocaleLowerCase(locale);
  const onlyFavorites = $('#favorites-only').checked;
  const onlyRecent = $('#recent-only').checked;
  const onlyCustom = $('#custom-only').checked;
  const sourceServices = managementMode || collectionEditMode || reorderMode ? services : services.filter(service => !disabledServices.has(service.id));
  const selectedCollection = collections.find(collection => collection.id === activeCollection);
  let filtered = sourceServices.filter(service => {
    const serviceCategory = categoryName(service.category);
    const matchesText = `${service.name} ${serviceCategory} ${service.domain}`.toLocaleLowerCase(locale).includes(query);
    const matchesCollection = activeCollection === 'all' || collectionEditMode || Boolean(selectedCollection?.serviceIds.includes(service.id));
    return matchesText && matchesCollection && (activeCategory === 'all' || I18N.categoryGroup(service.category) === activeCategory) && (!onlyFavorites || favorites.has(service.id)) && (!onlyRecent || recentIds.includes(service.id)) && (!onlyCustom || service.custom === true);
  });
  const orderIndex = new Map(serviceOrder.map((id, index) => [id, index]));
  if (onlyRecent) filtered.sort((a,b) => recentIds.indexOf(a.id) - recentIds.indexOf(b.id));
  else filtered.sort((a,b) => (orderIndex.get(a.id) ?? Number.MAX_SAFE_INTEGER) - (orderIndex.get(b.id) ?? Number.MAX_SAFE_INTEGER));
  visibleOrderIds = filtered.map(service => service.id);
  const categoryLabel = categoryName(activeCategory);
  $('#results-label').textContent = activeCategory === 'all' ? t('results', {count: filtered.length}) : t('resultsCategory', {count: filtered.length, category: categoryLabel});
  $('#empty-state').hidden = filtered.length !== 0;
  if (!filtered.length && activeCollection !== 'all' && !selectedCollection?.serviceIds.length && !query && !onlyFavorites && !onlyRecent && !onlyCustom && !collectionEditMode) {
    $('#empty-state').textContent = t('collectionEmpty');
  } else {
    $('#empty-state').textContent = t('emptySearch');
  }
  list.innerHTML = filtered.map((service, index) => {
    const isFavorite = favorites.has(service.id);
    const isSelected = selected.has(service.id);
    const isDisabled = disabledServices.has(service.id);
    const color = service.custom && isHexColor(service.color) ? service.color : palette[index % palette.length];
    const member = selectedCollection?.serviceIds.includes(service.id) || false;
    let action;
    if (collectionEditMode) {
      action = `<button class="collection-member-btn${member ? ' is-member' : ''}" data-action="collection-toggle" data-id="${safeText(service.id)}" type="button">${safeText(t(member ? 'removeFromCollection' : 'addToCollection'))}</button>`;
    } else if (managementMode) {
      action = `<button class="visibility-btn${isDisabled ? ' is-disabled' : ''}" data-action="visibility" data-id="${safeText(service.id)}" type="button">${safeText(t(isDisabled ? 'activate' : 'deactivate'))}</button>`;
    } else if (reorderMode) {
      const visibleIndex = visibleOrderIds.indexOf(service.id);
      action = `<div class="order-controls"><button class="order-btn" data-action="move" data-delta="-1" data-id="${safeText(service.id)}" type="button" aria-label="${safeText(t('moveEarlier'))}" title="${safeText(t('moveEarlier'))}"${visibleIndex <= 0 ? ' disabled' : ''}>↑</button><button class="order-btn" data-action="move" data-delta="1" data-id="${safeText(service.id)}" type="button" aria-label="${safeText(t('moveLater'))}" title="${safeText(t('moveLater'))}"${visibleIndex >= visibleOrderIds.length - 1 ? ' disabled' : ''}>↓</button></div>`;
    } else if (mode) {
      action = `<button class="select-btn${isSelected ? ' selected' : ''}" data-action="select" data-id="${safeText(service.id)}" type="button">${isSelected ? safeText(t('selected')) : safeText(mode === 'accounts' ? t('use') : t('addToPair'))}</button>`;
    } else {
      action = `<button class="launch-btn" data-action="open" data-id="${safeText(service.id)}" aria-label="${safeText(t('openServiceLabel',{name:service.name}))}" type="button">${safeText(t('open'))}</button>`;
    }
    const status = managementMode && isDisabled ? `<em class="visibility-status">${safeText(t('inactive'))}</em>` : '';
    const customActions = service.custom ? `<button class="edit-service-btn" data-action="edit" data-id="${safeText(service.id)}" type="button" aria-label="${safeText(t('editService'))}" title="${safeText(t('editService'))}">✎</button><button class="delete-service-btn" data-action="delete" data-id="${safeText(service.id)}" type="button" aria-label="${safeText(t('deleteLabel'))}" title="${safeText(t('deleteLabel'))}">×</button>` : '';
    return `<article class="service-card${isSelected ? ' selected' : ''}${isDisabled ? ' is-disabled' : ''}">
      <div class="service-logo" style="--service-color:${safeText(color)}" aria-hidden="true">${safeText(service.custom && service.icon ? service.icon : initials(service.name))}</div>
      <div class="service-meta"><strong>${safeText(service.name)} ${status}</strong><small>${safeText(categoryName(service.category))} · ${safeText(service.domain)}</small></div>
      <div class="card-actions"><button class="favorite-btn${isFavorite ? ' is-favorite' : ''}" data-action="favorite" data-id="${safeText(service.id)}" type="button" aria-pressed="${isFavorite}" aria-label="${safeText(t(isFavorite ? 'favoriteRemove' : 'favoriteAdd'))}" title="${safeText(t(isFavorite ? 'favoriteRemove' : 'favoriteAdd'))}">${isFavorite ? '★' : '☆'}</button>${customActions}${action}</div>
    </article>`;
  }).join('');
  renderCollectionFilters();
  updateSelectionBar();
}

function applyAppearancePreferences() {
  document.documentElement.dataset.theme = currentTheme;
  document.documentElement.dataset.layout = currentLayout;
  document.querySelectorAll('[data-theme-value]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.themeValue === currentTheme)));
  document.querySelectorAll('[data-layout-value]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.layoutValue === currentLayout)));
}

async function persistAppearancePreferences() {
  await chrome.storage.local.set({ uiPreferences: { theme: currentTheme, layout: currentLayout } });
}

function updateSelectionBar() {
  selectionBar.hidden = !mode;
  $('#visibility-hint').hidden = !managementMode;
  $('#reorder-hint').hidden = !reorderMode;
  $('#visibility-toggle').classList.toggle('active', managementMode);
  $('#visibility-toggle').setAttribute('aria-pressed', String(managementMode));
  $('#visibility-toggle').textContent = t(managementMode ? 'finishManaging' : 'manageShortcuts');
  $('#reorder-toggle').classList.toggle('active', reorderMode);
  $('#reorder-toggle').setAttribute('aria-pressed', String(reorderMode));
  $('#reorder-toggle').textContent = t(reorderMode ? 'doneReordering' : 'reorderShortcuts');
  $('#compare-toggle').classList.toggle('active', mode === 'compare');
  $('#accounts-toggle').classList.toggle('active', mode === 'accounts');
  $('#sections-toggle').classList.toggle('active', mode === 'sections');
  $('#compare-toggle').setAttribute('aria-pressed', String(mode === 'compare'));
  $('#accounts-toggle').setAttribute('aria-pressed', String(mode === 'accounts'));
  $('#sections-toggle').setAttribute('aria-pressed', String(mode === 'sections'));
  $('#section-count-control').hidden = mode !== 'sections';
  $('#section-limit-note').hidden = mode !== 'sections';
  if (mode === 'accounts') {
    $('#selection-count').textContent = selected.size === 1 ? t('selectionCountOne') : t('selectionCountEmpty');
    $('#selection-hint').textContent = t('selectionHintAccounts');
    $('#open-pair').textContent = t('openTwoAccounts');
    $('#open-pair').disabled = selected.size !== 1;
  } else if (mode === 'sections') {
    const count = Number($('#section-count').value) || 4;
    $('#selection-count').textContent = selected.size === 1 ? t('selectionCountOne') : t('selectionCountEmpty');
    $('#selection-hint').textContent = t('sectionsSelectionHint', {count});
    $('#open-pair').textContent = t('sectionsOpen', {count});
    $('#open-pair').disabled = selected.size !== 1;
  } else if (mode === 'compare') {
    $('#selection-count').textContent = t('selectionCountTwo', {count: selected.size});
    $('#selection-hint').textContent = t('selectionHintCompare');
    $('#open-pair').textContent = t('openPair');
    $('#open-pair').disabled = selected.size !== 2;
  }
}

function showToast(key, isError = true, vars={}) {
  const toast = $('#toast');
  toast.textContent = t(key, vars);
  toast.classList.toggle('success', !isError);
  toast.hidden = false;
}

async function persistFavorites() {
  await chrome.storage.local.set({ favorites: [...favorites] });
}

async function recordRecent(ids) {
  recentIds = [...new Set([...ids, ...recentIds])].slice(0, 12);
  await chrome.storage.local.set({ recent: recentIds });
}

function getScreenBounds() {
  const screenWidth = Math.max(800, window.screen.availWidth || window.screen.width || 1366);
  const screenHeight = Math.max(600, window.screen.availHeight || window.screen.height || 768);
  const left = window.screen.availLeft || 0;
  const top = window.screen.availTop || 0;
  return { screenWidth, screenHeight, left, top };
}

async function launchSelected() {
  if (mode === 'accounts') return launchTwoAccounts();
  if (mode === 'sections') return launchSections();
  if (mode !== 'compare' || selected.size !== 2) return;
  const [firstId, secondId] = [...selected];
  const first = services.find(item => item.id === firstId);
  const second = services.find(item => item.id === secondId);
  if (!first || !second) return;
  const { screenWidth, screenHeight, left, top } = getScreenBounds();
  const leftWidth = Math.floor(screenWidth / 2);
  const rightWidth = screenWidth - leftWidth;
  try {
    await recordRecent([first.id, second.id]);
    await chrome.windows.create({ url: first.url, type: 'normal', left, top, width: leftWidth, height: screenHeight, focused: false });
    await chrome.windows.create({ url: second.url, type: 'normal', left: left + leftWidth, top, width: rightWidth, height: screenHeight, focused: true });
    showToast('pairOpened', false);
  } catch (error) {
    showToast('pairError');
  }
}

async function launchTwoAccounts() {
  if (selected.size !== 1) return;
  const service = services.find(item => item.id === [...selected][0]);
  if (!service) return;
  try {
    const allowed = await chrome.extension.isAllowedIncognitoAccess();
    if (!allowed) {
      showToast('incognitoDisabled');
      return;
    }
    const { screenWidth, screenHeight, left, top } = getScreenBounds();
    const leftWidth = Math.floor(screenWidth / 2);
    const rightWidth = screenWidth - leftWidth;
    await recordRecent([service.id]);
    await chrome.windows.create({ url: service.url, type: 'normal', left, top, width: leftWidth, height: screenHeight, focused: false });
    await chrome.windows.create({ url: service.url, type: 'normal', incognito: true, left: left + leftWidth, top, width: rightWidth, height: screenHeight, focused: true });
    showToast('accountsOpened', false);
  } catch (error) {
    showToast('incognitoError');
  }
}

async function launchSections() {
  if (mode !== 'sections' || selected.size !== 1) return;
  const service = services.find(item => item.id === [...selected][0]);
  const count = Number($('#section-count').value);
  if (!service || ![2,3,4].includes(count)) return;
  const { screenWidth, screenHeight, left, top } = getScreenBounds();
  const tileWidth = Math.floor(screenWidth / 2);
  const tileHeight = Math.floor(screenHeight / 2);
  let opened = 0;
  try {
    await recordRecent([service.id]);
    for (let index = 0; index < count; index += 1) {
      const column = index % 2;
      const row = Math.floor(index / 2);
      await chrome.windows.create({
        url: service.url,
        type: 'normal',
        left: left + column * tileWidth,
        top: top + row * tileHeight,
        width: column ? screenWidth - tileWidth : tileWidth,
        height: row ? screenHeight - tileHeight : tileHeight,
        focused: index === count - 1
      });
      opened += 1;
    }
    showToast('sectionsOpened', false, {count: opened});
  } catch (error) {
    showToast(opened ? 'sectionsPartial' : 'sectionsOpenError', true, {count: opened});
  }
}

function setMode(nextMode) {
  managementMode = false;
  collectionEditMode = false;
  reorderMode = false;
  mode = mode === nextMode ? null : nextMode;
  selected.clear();
  $('#toast').hidden = true;
  render();
}

async function toggleShortcutVisibility(id) {
  if (disabledServices.has(id)) disabledServices.delete(id);
  else disabledServices.add(id);
  await chrome.storage.local.set({ disabledServices: [...disabledServices] });
  render();
  showToast('visibilitySaved', false);
}

async function toggleManagementMode() {
  managementMode = !managementMode;
  if (managementMode) {
    mode = null;
    collectionEditMode = false;
    reorderMode = false;
    selected.clear();
    activeCategory = 'all';
    activeCollection = 'all';
    searchInput.value = '';
    $('#favorites-only').checked = false;
    $('#recent-only').checked = false;
    $('#custom-only').checked = false;
    await chrome.storage.local.set({ activeCollection });
  }
  $('#toast').hidden = true;
  renderCategories();
  render();
}

async function toggleReorderMode() {
  reorderMode = !reorderMode;
  if (reorderMode) {
    managementMode = false;
    collectionEditMode = false;
    mode = null;
    selected.clear();
    searchInput.value = '';
    $('#favorites-only').checked = false;
    $('#recent-only').checked = false;
    $('#custom-only').checked = false;
  }
  $('#toast').hidden = true;
  render();
}

async function moveShortcut(id, delta) {
  const index = visibleOrderIds.indexOf(id);
  const neighborId = visibleOrderIds[index + delta];
  if (index < 0 || !neighborId) return;
  const firstIndex = serviceOrder.indexOf(id);
  const secondIndex = serviceOrder.indexOf(neighborId);
  if (firstIndex < 0 || secondIndex < 0) return;
  [serviceOrder[firstIndex], serviceOrder[secondIndex]] = [serviceOrder[secondIndex], serviceOrder[firstIndex]];
  await chrome.storage.local.set({ serviceOrder });
  render();
  const moved = list.querySelector(`[data-action="move"][data-id="${CSS.escape(id)}"]`);
  moved?.focus();
}

function showCustomDialog(service=null) {
  editingServiceId = service?.id || null;
  $('#custom-error').hidden = true;
  $('#custom-form').reset();
  $('#custom-dialog-title').textContent = t(service ? 'editServiceTitle' : 'addServiceTitle');
  $('#custom-name').value = service?.name || '';
  $('#custom-url').value = service?.url || '';
  $('#custom-icon').value = service?.icon || '';
  $('#custom-color').value = isHexColor(service?.color) ? service.color : palette[0];
  $('#custom-dialog').showModal();
  $('#custom-name').focus();
}

async function saveCustomService(event) {
  event.preventDefault();
  const name = $('#custom-name').value.trim();
  const rawUrl = $('#custom-url').value.trim();
  const icon = $('#custom-icon').value.trim().slice(0,4);
  const color = $('#custom-color').value;
  let url;
  try { url = new URL(rawUrl); } catch { url = null; }
  if (!name || name.length > 60 || !url || url.protocol !== 'https:' || !url.hostname || url.username || url.password || !isHexColor(color)) {
    $('#custom-error').textContent = t('httpsError');
    $('#custom-error').hidden = false;
    return;
  }
  const normalized = normalizeUrl(url.href);
  if (services.some(service => service.id !== editingServiceId && normalizeUrl(service.url) === normalized)) {
    $('#custom-error').textContent = t('duplicateError');
    $('#custom-error').hidden = false;
    return;
  }
  if (editingServiceId) {
    customServices = customServices.map(service => service.id === editingServiceId ? { ...service, name, url: url.href, domain: url.host, icon, color } : service);
  } else {
    customServices.push({ id: `custom-${crypto.randomUUID()}`, name, category: 'custom', domain: url.host, url: url.href, custom: true, icon, color });
  }
  services = [...baseServices, ...customServices];
  serviceOrder = normalizeServiceOrder(serviceOrder, new Set(services.map(item => item.id)));
  await chrome.storage.local.set({ customServices, serviceOrder });
  $('#custom-dialog').close();
  searchInput.value = '';
  activeCategory = 'all';
  $('#favorites-only').checked = false;
  $('#recent-only').checked = false;
  $('#custom-only').checked = false;
  renderCategories();
  render();
  showToast(editingServiceId ? 'customEditSaved' : 'serviceSaved', false);
  editingServiceId = null;
}

async function removeCustomService(id) {
  if (!confirm(t('deleteConfirm'))) return;
  customServices = customServices.filter(service => service.id !== id);
  services = [...baseServices, ...customServices];
  favorites.delete(id);
  disabledServices.delete(id);
  recentIds = recentIds.filter(item => item !== id);
  selected.delete(id);
  serviceOrder = serviceOrder.filter(item => item !== id);
  collections = collections.map(collection => ({ ...collection, serviceIds: collection.serviceIds.filter(item => item !== id) }));
  await chrome.storage.local.set({ customServices, favorites: [...favorites], recent: recentIds, disabledServices: [...disabledServices], serviceOrder, collections });
  renderCategories();
  render();
  showToast('serviceRemoved', false);
}

function showCollectionDialog(collection=null) {
  editingCollectionId = collection?.id || null;
  $('#collection-error').hidden = true;
  $('#collection-name').value = collection?.name || '';
  $('#collection-dialog-title').textContent = t(collection ? 'editCollection' : 'collectionDialogTitle');
  $('#collection-delete').hidden = !collection;
  $('#collection-dialog').showModal();
  $('#collection-name').focus();
}

async function saveCollection(event) {
  event.preventDefault();
  const name = $('#collection-name').value.trim();
  if (!name || name.length > 40) {
    $('#collection-error').textContent = t('collectionNameError');
    $('#collection-error').hidden = false;
    return;
  }
  const duplicate = collections.some(collection => collection.id !== editingCollectionId && collection.name.toLocaleLowerCase() === name.toLocaleLowerCase());
  if (duplicate) {
    $('#collection-error').textContent = t('collectionDuplicateError');
    $('#collection-error').hidden = false;
    return;
  }
  if (editingCollectionId) {
    collections = collections.map(collection => collection.id === editingCollectionId ? { ...collection, name } : collection);
    activeCollection = editingCollectionId;
  } else {
    const collection = { id: `collection-${crypto.randomUUID()}`, name, serviceIds: [] };
    collections.push(collection);
    activeCollection = collection.id;
  }
  activeCategory = 'all';
  searchInput.value = '';
  $('#favorites-only').checked = false;
  $('#recent-only').checked = false;
  $('#custom-only').checked = false;
  await chrome.storage.local.set({ collections, activeCollection });
  $('#collection-dialog').close();
  collectionEditMode = false;
  render();
  showToast('collectionSaved', false);
  editingCollectionId = null;
}

async function deleteCollection() {
  const collection = collections.find(item => item.id === editingCollectionId);
  if (!collection) return;
  if (!confirm(t('deleteCollectionConfirm', {name: collection.name}))) return;
  collections = collections.filter(item => item.id !== collection.id);
  if (activeCollection === collection.id) activeCollection = 'all';
  await chrome.storage.local.set({ collections, activeCollection });
  $('#collection-dialog').close();
  collectionEditMode = false;
  render();
  showToast('collectionDeleted', false);
  editingCollectionId = null;
}

async function toggleCollectionMember(id) {
  const collection = collections.find(item => item.id === activeCollection);
  if (!collection) return;
  const serviceIds = new Set(collection.serviceIds);
  serviceIds.has(id) ? serviceIds.delete(id) : serviceIds.add(id);
  collection.serviceIds = [...serviceIds];
  await chrome.storage.local.set({ collections });
  render();
}

async function openCollection() {
  const collection = collections.find(item => item.id === activeCollection);
  if (!collection) return;
  const targets = collection.serviceIds.map(id => services.find(service => service.id === id)).filter(service => service && !disabledServices.has(service.id));
  if (!targets.length) {
    showToast('collectionNoServices');
    return;
  }
  try {
    await chrome.windows.create({ url: targets.map(service => service.url), type: 'normal', focused: true });
    await recordRecent(targets.map(service => service.id));
    showToast('collectionOpened', false, {count: targets.length});
  } catch (error) {
    showToast('collectionOpenError');
  }
}

function buildBackup() {
  return {
    format: BACKUP_FORMAT,
    version: BACKUP_VERSION,
    exportedAt: new Date().toISOString(),
    data: {
      language: currentLanguage,
      favorites: [...favorites],
      customServices: customServices.map(({id,name,url,color,icon}) => ({id,name,url:backupSafeUrl(url),color,icon,custom:true})),
      recent: [...recentIds],
      disabledServices: [...disabledServices],
      uiPreferences: { theme: currentTheme, layout: currentLayout },
      collections: collections.map(({id,name,serviceIds}) => ({id,name,serviceIds:[...serviceIds]})),
      serviceOrder: [...serviceOrder],
      activeCollection
    }
  };
}

function exportBackup() {
  try {
    const blob = new Blob([JSON.stringify(buildBackup(), null, 2)], {type:'application/json'});
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `LogMe96-backup-${new Date().toISOString().slice(0,10)}.json`;
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('backupExported', false);
  } catch (error) {
    showToast('backupError');
  }
}

function validateImportedBackup(raw) {
  if (!raw || raw.format !== BACKUP_FORMAT || raw.version !== BACKUP_VERSION || !raw.data || typeof raw.data !== 'object') throw new Error('format');
  const data = raw.data;
  if (!validLanguages.includes(data.language) || !Array.isArray(data.customServices) || data.customServices.length > 500 || !Array.isArray(data.collections) || data.collections.length > 100 || !Array.isArray(data.serviceOrder) || !Array.isArray(data.favorites) || !Array.isArray(data.disabledServices) || !Array.isArray(data.recent)) throw new Error('data');
  if ([data.serviceOrder,data.favorites,data.disabledServices,data.recent].some(items => items.length > 1000) || data.collections.some(item => !item || !Array.isArray(item.serviceIds) || item.serviceIds.length > 1000)) throw new Error('data');
  const importedCustom = [];
  const validIds = new Set(baseServices.map(service => service.id));
  const urls = new Set(baseServices.map(service => normalizeUrl(service.url)));
  for (const rawService of data.customServices) {
    const service = sanitizeCustomService(rawService);
    if (!service) throw new Error('custom');
    service.url = backupSafeUrl(service.url);
    service.domain = new URL(service.url).host;
    const normalized = normalizeUrl(service.url);
    if (validIds.has(service.id) || urls.has(normalized)) throw new Error('custom');
    validIds.add(service.id);
    urls.add(normalized);
    importedCustom.push(service);
  }
  const importedCollections = sanitizeCollections(data.collections, validIds);
  if (Array.isArray(data.collections) && importedCollections.length !== data.collections.length) throw new Error('collections');
  const preferences = data.uiPreferences;
  if (!preferences || !['dark','light'].includes(preferences.theme) || !['grid','compact','list'].includes(preferences.layout)) throw new Error('preferences');
  const order = normalizeServiceOrder(data.serviceOrder, validIds);
  const favoriteIds = cleanIdArray(data.favorites, validIds);
  const disabledIds = cleanIdArray(data.disabledServices, validIds);
  const recent = cleanIdArray(data.recent, validIds).slice(0, 12);
  const chosenCollection = importedCollections.some(collection => collection.id === data.activeCollection) ? data.activeCollection : 'all';
  return { language:data.language, customServices:importedCustom, collections:importedCollections, uiPreferences:{theme:preferences.theme,layout:preferences.layout}, serviceOrder:order, favorites:favoriteIds, disabledServices:disabledIds, recent, activeCollection:chosenCollection };
}

async function importBackupFile(file) {
  if (!file) return;
  if (file.size > MAX_BACKUP_BYTES) {
    showToast('fileTooLarge');
    return;
  }
  if (!confirm(t('importConfirm'))) return;
  try {
    const raw = JSON.parse(await file.text());
    const restored = validateImportedBackup(raw);
    await chrome.storage.local.set(restored);
    currentLanguage = restored.language;
    customServices = restored.customServices;
    services = [...baseServices, ...customServices];
    const validIds = new Set(services.map(service => service.id));
    favorites = new Set(cleanIdArray(restored.favorites, validIds));
    disabledServices = new Set(cleanIdArray(restored.disabledServices, validIds));
    recentIds = cleanIdArray(restored.recent, validIds).slice(0,12);
    collections = sanitizeCollections(restored.collections, validIds);
    serviceOrder = normalizeServiceOrder(restored.serviceOrder, validIds);
    activeCollection = collections.some(collection => collection.id === restored.activeCollection) ? restored.activeCollection : 'all';
    currentTheme = restored.uiPreferences.theme;
    currentLayout = restored.uiPreferences.layout;
    activeCategory = 'all';
    mode = null;
    managementMode = false;
    collectionEditMode = false;
    reorderMode = false;
    selected.clear();
    searchInput.value = '';
    $('#favorites-only').checked = false;
    $('#recent-only').checked = false;
    $('#custom-only').checked = false;
    $('#language-select').value = currentLanguage;
    applyTranslations();
    applyAppearancePreferences();
    renderCategories();
    render();
    showToast('restoreComplete', false);
  } catch (error) {
    showToast(error.message === 'format' ? 'backupFormatError' : 'invalidBackup');
  } finally {
    $('#backup-file').value = '';
  }
}

searchInput.addEventListener('input', render);
$('#favorites-only').addEventListener('change', render);
$('#recent-only').addEventListener('change', render);
$('#custom-only').addEventListener('change', render);
$('#section-count').addEventListener('change', updateSelectionBar);
$('#appearance-toolbar').addEventListener('click', async event => {
  const themeButton = event.target.closest('[data-theme-value]');
  const layoutButton = event.target.closest('[data-layout-value]');
  if (themeButton) currentTheme = ['dark','light'].includes(themeButton.dataset.themeValue) ? themeButton.dataset.themeValue : currentTheme;
  if (layoutButton) currentLayout = ['grid','compact','list'].includes(layoutButton.dataset.layoutValue) ? layoutButton.dataset.layoutValue : currentLayout;
  if (themeButton || layoutButton) {
    applyAppearancePreferences();
    await persistAppearancePreferences();
  }
});
$('#language-select').addEventListener('change', async event => {
  currentLanguage = validLanguages.includes(event.target.value) ? event.target.value : 'en';
  await chrome.storage.local.set({ language: currentLanguage });
  applyTranslations();
  renderCategories();
  render();
});
categoryFilters.addEventListener('click', event => {
  const button = event.target.closest('[data-category]');
  if (!button) return;
  activeCategory = button.dataset.category;
  renderCategories();
  render();
});
$('#collection-filters').addEventListener('click', async event => {
  const button = event.target.closest('[data-collection]');
  if (!button) return;
  activeCollection = button.dataset.collection;
  collectionEditMode = false;
  await chrome.storage.local.set({ activeCollection });
  render();
});
$('#collection-new').addEventListener('click', () => showCollectionDialog());
$('#collection-edit').addEventListener('click', () => showCollectionDialog(collections.find(item => item.id === activeCollection)));
$('#collection-delete').addEventListener('click', deleteCollection);
$('#collection-cancel').addEventListener('click', () => $('#collection-dialog').close());
$('#collection-form').addEventListener('submit', saveCollection);
$('#collection-edit-mode').addEventListener('click', () => {
  if (activeCollection === 'all') return;
  collectionEditMode = !collectionEditMode;
  managementMode = false;
  reorderMode = false;
  mode = null;
  selected.clear();
  if (collectionEditMode) {
    activeCategory = 'all';
    searchInput.value = '';
    $('#favorites-only').checked = false;
    $('#recent-only').checked = false;
    $('#custom-only').checked = false;
  }
  render();
});
$('#collection-open').addEventListener('click', openCollection);
$('#compare-toggle').addEventListener('click', () => setMode('compare'));
$('#accounts-toggle').addEventListener('click', () => setMode('accounts'));
$('#sections-toggle').addEventListener('click', () => setMode('sections'));
$('#visibility-toggle').addEventListener('click', toggleManagementMode);
$('#reorder-toggle').addEventListener('click', toggleReorderMode);
$('#add-service').addEventListener('click', () => showCustomDialog());
$('#custom-cancel').addEventListener('click', () => $('#custom-dialog').close());
$('#custom-form').addEventListener('submit', saveCustomService);
$('#export-backup').addEventListener('click', exportBackup);
$('#import-backup').addEventListener('click', () => $('#backup-file').click());
$('#backup-file').addEventListener('change', event => importBackupFile(event.target.files?.[0]));
list.addEventListener('click', async event => {
  const button = event.target.closest('[data-action]');
  if (!button || button.disabled) return;
  const service = services.find(item => item.id === button.dataset.id);
  if (!service) return;
  if (button.dataset.action === 'visibility') {
    await toggleShortcutVisibility(service.id);
  } else if (button.dataset.action === 'favorite') {
    favorites.has(service.id) ? favorites.delete(service.id) : favorites.add(service.id);
    await persistFavorites();
    render();
  } else if (button.dataset.action === 'open') {
    await recordRecent([service.id]);
    await chrome.windows.create({ url: service.url, type: 'normal', focused: true });
    render();
  } else if (button.dataset.action === 'select') {
    if (mode === 'accounts' || mode === 'sections') {
      selected.clear();
      selected.add(service.id);
    } else if (selected.has(service.id)) {
      selected.delete(service.id);
    } else if (selected.size < 2) {
      selected.add(service.id);
    }
    $('#toast').hidden = true;
    render();
  } else if (button.dataset.action === 'delete' && service.custom) {
    await removeCustomService(service.id);
  } else if (button.dataset.action === 'edit' && service.custom) {
    showCustomDialog(service);
  } else if (button.dataset.action === 'collection-toggle') {
    await toggleCollectionMember(service.id);
  } else if (button.dataset.action === 'move') {
    await moveShortcut(service.id, Number(button.dataset.delta));
  }
});
$('#open-pair').addEventListener('click', launchSelected);
document.addEventListener('keydown', event => {
  const dialogOpen = $('#custom-dialog').open || $('#collection-dialog').open;
  const isSearchShortcut = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k';
  if ((event.key === '/' || isSearchShortcut) && !dialogOpen && (document.activeElement !== searchInput || isSearchShortcut)) {
    event.preventDefault();
    searchInput.focus();
    searchInput.select();
  }
  if (event.key === 'Escape' && document.activeElement === searchInput) {
    if (searchInput.value) {
      searchInput.value = '';
      render();
    } else searchInput.blur();
  }
});
init();
