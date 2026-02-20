/* ========================================
   Japan Trip Planner — App
   ======================================== */

(function () {
  'use strict';

  // --- State ---
  let tripData = null;
  let imageData = null;
  let selectedOptionIndex = 0;
  let map = null;
  let mapMarkers = [];
  let mapRouteLine = null;
  let imageById = {};
  let imageByActivity = {};
  let selectedDestIndex = 0;
  let lightboxImages = [];
  let lightboxIndex = 0;

  // Destination name to image key mapping
  const DEST_IMAGE_KEY = {
    'Tokyo': 'tokyo',
    'Jigokudani & Nagano': 'nagano',
    'Takayama': 'takayama',
    'Hakone': 'hakone',
    'Kyoto': 'kyoto',
    'Tokyo (Return)': 'tokyo'
  };

  // --- Init ---
  async function init() {
    try {
      const [tripResp, imgResp] = await Promise.all([
        fetch('data/trip-data.json'),
        fetch('data/image-urls.json')
      ]);
      tripData = await tripResp.json();
      imageData = await imgResp.json();
    } catch (e) {
      document.getElementById('itinerary-content').innerHTML =
        '<p class="loading">Failed to load trip data. Please open this page via a local server.</p>';
      return;
    }

    buildImageLookups();
    renderHero();
    renderOptionPicker();
    renderTripMeta();
    initMap();
    selectOption(0);
  }

  function buildImageLookups() {
    imageById = {};
    imageByActivity = {};
    for (const dest of Object.values(imageData.destinations)) {
      for (const img of dest.images) {
        imageById[img.id] = img;
        for (const actName of img.mapTo) {
          if (!imageByActivity[actName]) imageByActivity[actName] = [];
          imageByActivity[actName].push(img);
        }
      }
    }
  }

  // --- Hero ---
  function renderHero() {
    const heroImg = document.getElementById('hero-img');
    // Use the first option's hero as the initial image
    const option = tripData.tripOptions[0];
    const heroId = imageData.imagesByOption[option.id].heroImage;
    const img = imageById[heroId];
    if (img) {
      heroImg.src = img.url.replace('w=1200', 'w=1600');
      heroImg.alt = img.subject;
    }
  }

  function updateHero(optionIndex) {
    const option = tripData.tripOptions[optionIndex];
    const heroId = imageData.imagesByOption[option.id].heroImage;
    const img = imageById[heroId];
    const heroImg = document.getElementById('hero-img');
    if (img) {
      heroImg.style.opacity = '0';
      setTimeout(() => {
        heroImg.src = img.url.replace('w=1200', 'w=1600');
        heroImg.alt = img.subject;
        heroImg.style.opacity = '1';
      }, 300);
    }
  }

  // --- Option Picker ---
  function renderOptionPicker() {
    const container = document.getElementById('option-cards');
    container.innerHTML = '';

    tripData.tripOptions.forEach((opt, i) => {
      const heroId = imageData.imagesByOption[opt.id].heroImage;
      const heroImgData = imageById[heroId];
      const thumbUrl = heroImgData ? heroImgData.url.replace('w=1200', 'w=600') : '';

      const card = document.createElement('div');
      card.className = 'option-card' + (i === 0 ? ' active' : '');
      card.dataset.index = i;
      card.style.setProperty('--card-accent', opt.color);

      card.innerHTML = `
        <img class="option-card-image" src="${thumbUrl}" alt="${opt.name}" loading="lazy">
        <div class="option-card-body">
          <div class="option-card-icon">${opt.icon}</div>
          <div class="option-card-name">${opt.name}</div>
          <div class="option-card-tagline">${opt.tagline}</div>
          <span class="option-card-cost">${opt.natureCost}</span>
        </div>
      `;

      card.addEventListener('click', () => selectOption(i));
      container.appendChild(card);
    });
  }

  function selectOption(index) {
    selectedOptionIndex = index;
    selectedDestIndex = 0;
    const option = tripData.tripOptions[index];

    // Update accent color
    document.documentElement.style.setProperty('--accent', option.color);

    // Update active card
    document.querySelectorAll('.option-card').forEach((card, i) => {
      card.classList.toggle('active', i === index);
    });

    // Update hero
    updateHero(index);

    // Update map
    updateMap(option.destinations);

    // Render dest nav and first destination
    renderDestNav(option);
    renderSingleDestination(option, 0);
  }

  // --- Trip Meta ---
  function renderTripMeta() {
    const grid = document.getElementById('meta-grid');
    const meta = tripData.tripMeta;

    grid.innerHTML = `
      <div class="meta-card">
        <div class="meta-card-label">Flight</div>
        <div class="meta-card-value">${meta.flight.outbound}</div>
      </div>
      <div class="meta-card">
        <div class="meta-card-label">Cherry Blossoms (Tokyo)</div>
        <div class="meta-card-value">${meta.cherryBlossomForecast.tokyo.note}</div>
      </div>
      <div class="meta-card">
        <div class="meta-card-label">Cherry Blossoms (Kyoto)</div>
        <div class="meta-card-value">${meta.cherryBlossomForecast.kyoto.note}</div>
      </div>
      <div class="meta-card">
        <div class="meta-card-label">Transit Card</div>
        <div class="meta-card-value">${meta.transitCards.recommendation}. Load ${meta.transitCards.initialLoad}.</div>
      </div>
    `;
  }

  // --- Map ---
  function initMap() {
    map = L.map('map', {
      scrollWheelZoom: false,
      zoomControl: true
    }).setView([36.2, 137.5], 6);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18
    }).addTo(map);
  }

  function updateMap(destinations) {
    // Clear existing
    mapMarkers.forEach(m => map.removeLayer(m));
    mapMarkers = [];
    if (mapRouteLine) map.removeLayer(mapRouteLine);

    const option = tripData.tripOptions[selectedOptionIndex];
    const coords = [];

    destinations.forEach((dest, i) => {
      const latlng = [dest.lat, dest.lng];
      coords.push(latlng);

      // Custom numbered marker
      const markerIcon = L.divIcon({
        className: 'custom-marker',
        html: `<div style="
          background: ${option.color};
          color: #fff;
          width: 30px;
          height: 30px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 14px;
          font-family: Inter, sans-serif;
          box-shadow: 0 2px 8px rgba(0,0,0,0.3);
          border: 2px solid #fff;
        ">${i + 1}</div>`,
        iconSize: [30, 30],
        iconAnchor: [15, 15]
      });

      const marker = L.marker(latlng, { icon: markerIcon })
        .addTo(map)
        .bindPopup(`<strong>${dest.name}</strong><br>${dest.dates}`);

      mapMarkers.push(marker);
    });

    // Draw route line
    mapRouteLine = L.polyline(coords, {
      color: option.color,
      weight: 3,
      opacity: 0.6,
      dashArray: '8, 8'
    }).addTo(map);

    // Fit bounds
    if (coords.length > 1) {
      map.fitBounds(coords, { padding: [40, 40] });
    }
  }

  // --- Destination Nav ---
  function renderDestNav(option) {
    const navSection = document.getElementById('dest-nav');
    const bar = document.getElementById('dest-nav-bar');
    bar.className = 'dest-nav-bar';
    bar.innerHTML = '';

    option.destinations.forEach((dest, i) => {
      if (i > 0) {
        const arrow = document.createElement('div');
        arrow.className = 'dest-nav-arrow';
        arrow.innerHTML = '&#x2192;';
        bar.appendChild(arrow);
      }

      const node = document.createElement('div');
      node.className = 'dest-nav-node' + (i === selectedDestIndex ? ' active' : '');
      node.dataset.index = i;
      node.innerHTML = `
        <div class="dest-nav-node-name">${dest.name}</div>
        <div class="dest-nav-node-dates">${dest.dates}</div>
      `;
      node.addEventListener('click', () => selectDestination(i));
      bar.appendChild(node);
    });

    navSection.classList.add('visible');
  }

  function selectDestination(index) {
    const option = tripData.tripOptions[selectedOptionIndex];
    selectedDestIndex = index;

    // Update active node
    document.querySelectorAll('.dest-nav-node').forEach((node, i) => {
      node.classList.toggle('active', i === index);
    });

    renderSingleDestination(option, index);

    // Scroll itinerary into view
    document.getElementById('itinerary').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function renderSingleDestination(option, destIndex) {
    const container = document.getElementById('itinerary-content');
    container.innerHTML = '';
    const dest = option.destinations[destIndex];
    if (dest) {
      container.appendChild(renderDestination(dest, destIndex, option));
    }
  }

  // --- Itinerary ---
  function renderItinerary(option) {
    const container = document.getElementById('itinerary-content');
    container.innerHTML = '';

    option.destinations.forEach((dest, i) => {
      container.appendChild(renderDestination(dest, i, option));
    });
  }

  function renderDestination(dest, index, option) {
    const block = document.createElement('section');
    block.className = 'dest-block';

    // Get images for this destination
    const destImages = getDestinationImages(dest.name, option.id);
    const heroImage = destImages.find(img => img.category === 'hero') || destImages[0];

    // Special handling for Tokyo Return - use cherry blossoms
    let displayHero = heroImage;
    if (dest.name === 'Tokyo (Return)') {
      const cherry = imageById['cherry-blossoms'];
      if (cherry) displayHero = cherry;
    }

    let html = '';

    // Hero banner
    if (displayHero) {
      html += `
        <div class="dest-hero">
          <img class="dest-hero-img" src="${displayHero.url.replace('w=1200', 'w=1600')}" alt="${displayHero.subject}" loading="lazy">
          <div class="dest-hero-overlay"></div>
          <div class="dest-hero-info">
            <span class="dest-dates">${dest.dates}</span>
            <h2 class="dest-name">${dest.name}</h2>
            <p class="dest-description">${dest.description}</p>
          </div>
        </div>
      `;
    } else {
      html += `
        <div style="margin-bottom: 24px;">
          <span class="dest-dates" style="background: var(--accent); color: #fff;">${dest.dates}</span>
          <h2 class="dest-name" style="color: var(--text); margin-top: 8px;">${dest.name}</h2>
          <p style="color: var(--text-secondary); max-width: 600px;">${dest.description}</p>
        </div>
      `;
    }

    // Transit info
    if (dest.transitInfo) {
      html += `
        <div class="transit-bar">
          <div class="transit-item">
            <span class="transit-icon">&#x2708;</span>
            <div>
              <div class="transit-label">Getting Here</div>
              <div class="transit-text">${dest.transitInfo.arrival}</div>
            </div>
          </div>
          <div class="transit-item">
            <span class="transit-icon">&#x1F685;</span>
            <div>
              <div class="transit-label">Next Stop</div>
              <div class="transit-text">${dest.transitInfo.departure}</div>
            </div>
          </div>
        </div>
      `;
    }

    block.innerHTML = html;

    // Activities
    if (dest.activities && dest.activities.length > 0) {
      block.appendChild(createSubHeader('Things To Do', '\u{1F3AF}'));
      block.appendChild(renderActivities(dest.activities, destImages));
    }

    // Food
    if (dest.food && dest.food.length > 0) {
      block.appendChild(createSubHeader('Food & Drink', '\u{1F37C}'));
      block.appendChild(renderFood(dest.food, destImages));
    }

    // Nightlife
    if (dest.nightlife && dest.nightlife.length > 0) {
      block.appendChild(createSubHeader('Nightlife', '\u{1F378}'));
      block.appendChild(renderNightlife(dest.nightlife, destImages));
    }

    // Biking (Kyoto only)
    if (dest.biking) {
      block.appendChild(renderBiking(dest.biking));
    }

    // Suggested Itinerary
    const itinerary = dest.suggestedItinerary || dest.suggestedPairings;
    if (itinerary && itinerary.length > 0) {
      block.appendChild(renderSuggestedItinerary(
        itinerary,
        dest.suggestedItinerary ? 'Suggested Day-by-Day' : 'Suggested Pairings'
      ));
    }

    // Tips
    if (dest.tips && dest.tips.length > 0) {
      block.appendChild(renderTips(dest.tips));
    }

    // Image gallery row (remaining images not shown above)
    const galleryImages = destImages.filter(img => img.category !== 'hero');
    if (galleryImages.length > 3) {
      block.appendChild(renderGalleryRow(galleryImages));
    }

    return block;
  }

  function createSubHeader(text, icon) {
    const h3 = document.createElement('h3');
    h3.className = 'sub-header';
    h3.innerHTML = `<span class="sub-header-icon">${icon}</span> ${text}`;
    return h3;
  }

  // --- Activities ---
  function renderActivities(activities, destImages) {
    const grid = document.createElement('div');
    grid.className = 'activities-grid';

    activities.forEach(act => {
      const images = imageByActivity[act.name] || [];
      const img = images[0];

      const card = document.createElement('div');
      card.className = 'activity-card';

      let imgHtml = '';
      if (img) {
        imgHtml = `
          <div class="activity-card-img-wrap" data-img-url="${img.url.replace('w=1200', 'w=1600')}" data-caption="${escapeHtml(img.subject + ' — ' + img.credit)}">
            <img class="activity-card-img" src="${img.url.replace('w=1200', 'w=600')}" alt="${escapeHtml(img.subject)}" loading="lazy">
            <span class="activity-badge badge-${act.category}">${formatCategory(act.category)}</span>
            <span class="img-expand">&#x2922;</span>
          </div>
        `;
      } else {
        imgHtml = act.category ? `<div style="padding: 10px 20px 0;"><span class="activity-badge badge-${act.category}" style="position:static; display:inline-block;">${formatCategory(act.category)}</span></div>` : '';
      }

      let metaHtml = '';
      const metaTags = [];
      if (act.hours) metaTags.push(act.hours);
      if (act.cost) metaTags.push(act.cost);
      if (act.timeNeeded) metaTags.push(act.timeNeeded);
      if (act.reservationRequired) metaTags.push('Reservation required');

      if (metaTags.length > 0) {
        metaHtml = '<div class="activity-card-meta">' +
          metaTags.map(t => `<span class="meta-tag">${t}</span>`).join('') +
          '</div>';
      }

      let tipHtml = '';
      if (act.tip) {
        tipHtml = `<div class="activity-card-tip">${act.tip}</div>`;
      }

      card.innerHTML = `
        ${imgHtml}
        <div class="activity-card-body">
          <div class="activity-card-name">${act.name}</div>
          <p class="activity-card-desc">${act.description}</p>
          ${metaHtml}
          ${tipHtml}
        </div>
      `;

      // Open lightbox on image click
      const imgWrap = card.querySelector('.activity-card-img-wrap');
      if (imgWrap) {
        imgWrap.addEventListener('click', () => {
          const images = imageByActivity[act.name] || [];
          const img = images[0];
          if (img) openLightboxFromGallery(destImages, img);
        });
      }

      grid.appendChild(card);
    });

    return grid;
  }

  // --- Food ---
  function renderFood(foodList, destImages) {
    const grid = document.createElement('div');
    grid.className = 'food-grid';

    foodList.forEach(food => {
      const images = imageByActivity[food.name] || [];
      const img = images[0];

      const card = document.createElement('div');
      card.className = 'food-card';

      let imgHtml = '';
      if (img) {
        imgHtml = `
          <div class="food-card-img-wrap" data-img-url="${img.url.replace('w=1200', 'w=1600')}" data-caption="${escapeHtml(img.subject)}">
            <img class="food-card-img" src="${img.url.replace('w=1200', 'w=600')}" alt="${escapeHtml(img.subject)}" loading="lazy">
          </div>
        `;
      }

      let footerHtml = '<div class="food-card-footer">';
      if (food.cost) footerHtml += `<span class="food-cost">${food.cost}</span>`;
      else footerHtml += '<span></span>';
      if (food.reservationRequired) footerHtml += '<span class="food-reservation">Reservation</span>';
      footerHtml += '</div>';

      card.innerHTML = `
        ${imgHtml}
        <div class="food-card-body">
          <div class="food-card-name">${food.name}</div>
          ${food.neighborhood ? `<div class="food-card-neighborhood">${food.neighborhood}</div>` : ''}
          ${food.cuisine ? `<div class="food-card-neighborhood">${food.cuisine}</div>` : ''}
          <p class="food-card-desc">${food.description}</p>
          ${footerHtml}
        </div>
      `;

      // Open lightbox on image click
      const imgWrap = card.querySelector('.food-card-img-wrap');
      if (imgWrap) {
        imgWrap.addEventListener('click', () => {
          const images = imageByActivity[food.name] || [];
          const img = images[0];
          if (img) openLightboxFromGallery(destImages, img);
        });
      }

      grid.appendChild(card);
    });

    return grid;
  }

  // --- Nightlife ---
  function renderNightlife(nightlifeList, destImages) {
    const grid = document.createElement('div');
    grid.className = 'nightlife-grid';

    nightlifeList.forEach(bar => {
      const images = imageByActivity[bar.name] || [];
      const img = images[0];

      const card = document.createElement('div');
      card.className = 'nightlife-card';

      let imgHtml = '';
      if (img) {
        imgHtml = `
          <div class="nightlife-card-img-wrap" data-img-url="${img.url.replace('w=1200', 'w=1600')}">
            <img class="nightlife-card-img" src="${img.url.replace('w=1200', 'w=600')}" alt="${escapeHtml(img.subject)}" loading="lazy">
          </div>
        `;
      }

      let metaHtml = '';
      if (bar.cost) metaHtml += `<span class="meta-tag">${bar.cost}</span>`;
      if (bar.reservationRequired) metaHtml += '<span class="food-reservation" style="margin-left:8px;">Reservation</span>';

      card.innerHTML = `
        ${imgHtml}
        <div class="nightlife-card-body">
          <div class="nightlife-card-name">${bar.name}</div>
          ${bar.neighborhood ? `<div class="nightlife-card-hood">${bar.neighborhood}</div>` : ''}
          <p class="nightlife-card-desc">${bar.description}</p>
          <div>${metaHtml}</div>
          ${bar.tip ? `<div class="activity-card-tip" style="margin-top:8px;">${bar.tip}</div>` : ''}
        </div>
      `;

      // Open lightbox on image click
      const imgWrap = card.querySelector('.nightlife-card-img-wrap');
      if (imgWrap) {
        imgWrap.addEventListener('click', () => {
          const images = imageByActivity[bar.name] || [];
          const img = images[0];
          if (img) openLightboxFromGallery(destImages, img);
        });
      }

      grid.appendChild(card);
    });

    return grid;
  }

  // --- Biking ---
  function renderBiking(biking) {
    const box = document.createElement('div');
    box.className = 'biking-box';
    box.innerHTML = `
      <div class="biking-title">&#x1F6B2; Cycling in Kyoto</div>
      <div class="biking-text">
        <strong>Recommended:</strong> ${biking.recommendation}<br>
        <strong>Best routes:</strong> ${biking.bestRoutes.join(' &bull; ')}<br>
        <strong>Rules:</strong> ${biking.rules.join('. ')}.
      </div>
    `;
    return box;
  }

  // --- Suggested Itinerary ---
  function renderSuggestedItinerary(items, title) {
    const box = document.createElement('div');
    box.className = 'itinerary-box';

    let listHtml = items.map(item => {
      const parts = item.split(':');
      const dayLabel = parts[0];
      const rest = parts.slice(1).join(':');
      return `<li class="itinerary-day"><div class="itinerary-day-text"><strong>${dayLabel}:</strong>${rest}</div></li>`;
    }).join('');

    box.innerHTML = `
      <div class="itinerary-title">${title}</div>
      <ul class="itinerary-days">${listHtml}</ul>
    `;
    return box;
  }

  // --- Tips ---
  function renderTips(tips) {
    const box = document.createElement('div');
    box.className = 'tips-box';
    box.innerHTML = `
      <div class="tips-title">&#x1F4A1; Tips</div>
      <ul class="tips-list">
        ${tips.map(t => `<li>${t}</li>`).join('')}
      </ul>
    `;
    return box;
  }

  // --- Gallery Row ---
  function renderGalleryRow(images) {
    const row = document.createElement('div');
    row.className = 'gallery-row';

    images.forEach(img => {
      const thumb = document.createElement('div');
      thumb.className = 'gallery-thumb';
      thumb.innerHTML = `<img src="${img.url.replace('w=1200', 'w=400')}" alt="${escapeHtml(img.subject)}" loading="lazy">`;
      thumb.addEventListener('click', () => {
        openLightboxFromGallery(images, img);
      });
      row.appendChild(thumb);
    });

    return row;
  }

  // --- Image Helpers ---
  function getDestinationImages(destName, optionId) {
    const key = DEST_IMAGE_KEY[destName];
    if (!key) return [];

    const destImageGroup = imageData.destinations[key];
    if (!destImageGroup) return [];

    // For shared destinations (Tokyo, Kyoto), return all images
    // For option-specific destinations, only return if it matches
    if (!destImageGroup.shared && destImageGroup.optionId !== optionId) return [];

    let images = [...destImageGroup.images];

    // For Kyoto, also include Nara and general images
    if (key === 'kyoto') {
      if (imageData.destinations.nara) {
        images = images.concat(imageData.destinations.nara.images);
      }
      if (imageData.destinations.general) {
        images = images.concat(
          imageData.destinations.general.images.filter(img => img.id !== 'cherry-blossoms')
        );
      }
    }

    return images;
  }

  // --- Lightbox ---
  function openLightboxFromGallery(images, currentImage) {
    lightboxImages = images;
    lightboxIndex = images.indexOf(currentImage);
    if (lightboxIndex < 0) lightboxIndex = 0;
    showLightbox();
  }

  function showLightbox() {
    const lb = document.getElementById('lightbox');
    const img = document.getElementById('lightbox-img');
    const caption = document.getElementById('lightbox-caption');

    const current = lightboxImages[lightboxIndex];
    if (!current) return;

    img.src = current.url.replace('w=1200', 'w=1600');
    img.alt = current.subject;
    caption.textContent = current.subject + (current.credit ? ' — ' + current.credit : '');

    lb.hidden = false;
    requestAnimationFrame(() => lb.classList.add('open'));
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    const lb = document.getElementById('lightbox');
    lb.classList.remove('open');
    setTimeout(() => {
      lb.hidden = true;
      document.body.style.overflow = '';
    }, 300);
  }

  function lightboxPrev() {
    lightboxIndex = (lightboxIndex - 1 + lightboxImages.length) % lightboxImages.length;
    showLightbox();
  }

  function lightboxNext() {
    lightboxIndex = (lightboxIndex + 1) % lightboxImages.length;
    showLightbox();
  }

  // Lightbox event listeners
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
    document.querySelector('.lightbox-prev').addEventListener('click', lightboxPrev);
    document.querySelector('.lightbox-next').addEventListener('click', lightboxNext);

    document.getElementById('lightbox').addEventListener('click', (e) => {
      if (e.target === e.currentTarget) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      const lb = document.getElementById('lightbox');
      if (lb.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') lightboxPrev();
      if (e.key === 'ArrowRight') lightboxNext();
    });
  });

  // --- Utilities ---
  function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function formatCategory(cat) {
    if (!cat) return '';
    return cat.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  }

  // --- Start ---
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
