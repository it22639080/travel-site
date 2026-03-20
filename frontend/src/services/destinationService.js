// ============================================================
// CEYLON TOURS — Destination Service
// Communicates with: destination-service (port 3001)
// via API Gateway (port 8080)
// ============================================================

import { SERVICES, FEATURED_DESTINATIONS } from '../constants';

/**
 * Fetch all destinations (with optional category filter)
 * @param {string|null} category
 * @returns {Promise<Array>}
 */
export async function getDestinations(category = null) {
  try {
    const url = category
      ? `${SERVICES.DESTINATION_SERVICE}?category=${category}`
      : SERVICES.DESTINATION_SERVICE;

    const res = await fetch(url, {
      headers: { 'Content-Type': 'application/json' },
    });

    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn('[DestinationService] Falling back to static data:', err.message);
    return category
      ? FEATURED_DESTINATIONS.filter((d) => d.category === category)
      : FEATURED_DESTINATIONS;
  }
}

/**
 * Fetch a single destination by slug
 * @param {string} slug
 * @returns {Promise<Object|null>}
 */
export async function getDestinationBySlug(slug) {
  try {
    const res = await fetch(`${SERVICES.DESTINATION_SERVICE}/${slug}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn('[DestinationService] Fallback to static:', err.message);
    return FEATURED_DESTINATIONS.find((d) => d.slug === slug) || null;
  }
}

/**
 * Get featured destinations for homepage
 * @returns {Promise<Array>}
 */
export async function getFeaturedDestinations() {
  try {
    const res = await fetch(`${SERVICES.DESTINATION_SERVICE}/featured`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    return FEATURED_DESTINATIONS;
  }
}