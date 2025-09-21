// Service Worker for Progressive Web App functionality
const CACHE_NAME = 'path2learning-v1.0.0';
const STATIC_CACHE = `${CACHE_NAME}-static`;
const DYNAMIC_CACHE = `${CACHE_NAME}-dynamic`;
const API_CACHE = `${CACHE_NAME}-api`;

// Static assets to cache immediately
const STATIC_ASSETS = [
    '/',
    '/index.html',
    '/css/styles.css',
    '/css/components.css',
    '/js/app.js',
    '/js/components/tutorial-card.js',
    '/js/components/code-editor.js',
    '/js/components/progress-tracker.js',
    '/js/utils/theme-manager.js',
    '/js/utils/navigation-manager.js',
    '/js/utils/notification-manager.js',
    '/manifest.json',
    // Add any icons, fonts, or other static assets here
];

// Network-first resources (always try network first)
const NETWORK_FIRST = [
    '/api/',
    'https://cdn.jsdelivr.net/npm/monaco-editor'
];

// Cache-first resources (serve from cache, update in background)
const CACHE_FIRST = [
    'https://fonts.googleapis.com/',
    'https://fonts.gstatic.com/',
    '.woff2',
    '.woff',
    '.ttf'
];

// Maximum age for cached resources (in milliseconds)
const MAX_AGE = {
    static: 7 * 24 * 60 * 60 * 1000, // 7 days
    dynamic: 3 * 24 * 60 * 60 * 1000, // 3 days
    api: 1 * 60 * 60 * 1000, // 1 hour
};

// Maximum number of items in dynamic cache
const MAX_CACHE_SIZE = 50;

// Install event - cache static assets
self.addEventListener('install', event => {
    console.log('[SW] Installing service worker...');
    
    event.waitUntil(
        caches.open(STATIC_CACHE)
            .then(cache => {
                console.log('[SW] Caching static assets');
                return cache.addAll(STATIC_ASSETS);
            })
            .then(() => {
                console.log('[SW] Static assets cached successfully');
                return self.skipWaiting();
            })
            .catch(error => {
                console.error('[SW] Failed to cache static assets:', error);
            })
    );
});

// Activate event - clean up old caches
self.addEventListener('activate', event => {
    console.log('[SW] Activating service worker...');
    
    event.waitUntil(
        caches.keys()
            .then(cacheNames => {
                return Promise.all(
                    cacheNames
                        .filter(cacheName => {
                            return cacheName.startsWith('path2learning-') && 
                                   !cacheName.includes(CACHE_NAME);
                        })
                        .map(cacheName => {
                            console.log('[SW] Deleting old cache:', cacheName);
                            return caches.delete(cacheName);
                        })
                );
            })
            .then(() => {
                console.log('[SW] Service worker activated');
                return self.clients.claim();
            })
    );
});

// Fetch event - handle all network requests
self.addEventListener('fetch', event => {
    const { request } = event;
    const { url, method } = request;
    
    // Only handle GET requests
    if (method !== 'GET') {
        return;
    }
    
    // Handle different types of requests
    if (shouldUseNetworkFirst(url)) {
        event.respondWith(networkFirst(request));
    } else if (shouldUseCacheFirst(url)) {
        event.respondWith(cacheFirst(request));
    } else if (url.includes('/api/')) {
        event.respondWith(apiStrategy(request));
    } else {
        event.respondWith(staleWhileRevalidate(request));
    }
});

// Network-first strategy
async function networkFirst(request) {
    const cacheName = getDynamicCacheName(request.url);
    
    try {
        const networkResponse = await fetch(request);
        
        if (networkResponse.ok) {
            const cache = await caches.open(cacheName);
            cache.put(request, networkResponse.clone());
        }
        
        return networkResponse;
    } catch (error) {
        console.log('[SW] Network failed, trying cache:', request.url);
        
        const cachedResponse = await caches.match(request);
        if (cachedResponse) {
            return cachedResponse;
        }
        
        // Return offline page for navigation requests
        if (request.destination === 'document') {
            return caches.match('/index.html');
        }
        
        throw error;
    }
}

// Cache-first strategy
async function cacheFirst(request) {
    const cacheName = getDynamicCacheName(request.url);
    const cachedResponse = await caches.match(request);
    
    if (cachedResponse && !isExpired(cachedResponse)) {
        // Update cache in background
        updateCacheInBackground(request, cacheName);
        return cachedResponse;
    }
    
    try {
        const networkResponse = await fetch(request);
        
        if (networkResponse.ok) {
            const cache = await caches.open(cacheName);
            cache.put(request, networkResponse.clone());
        }
        
        return networkResponse;
    } catch (error) {
        if (cachedResponse) {
            return cachedResponse;
        }
        throw error;
    }
}

// Stale-while-revalidate strategy
async function staleWhileRevalidate(request) {
    const cacheName = getStaticCacheName(request.url);
    const cachedResponse = await caches.match(request);
    
    const fetchPromise = fetch(request).then(networkResponse => {
        if (networkResponse.ok) {
            const cache = caches.open(cacheName);
            cache.then(c => c.put(request, networkResponse.clone()));
        }
        return networkResponse;
    }).catch(() => null);
    
    return cachedResponse || fetchPromise;
}

// API-specific strategy with background sync
async function apiStrategy(request) {
    try {
        const networkResponse = await fetch(request);
        
        if (networkResponse.ok) {
            const cache = await caches.open(API_CACHE);
            const clonedResponse = networkResponse.clone();
            
            // Add timestamp for expiration
            const responseWithTimestamp = new Response(clonedResponse.body, {
                status: clonedResponse.status,
                statusText: clonedResponse.statusText,
                headers: {
                    ...Object.fromEntries(clonedResponse.headers.entries()),
                    'sw-cache-timestamp': Date.now().toString()
                }
            });
            
            cache.put(request, responseWithTimestamp);
        }
        
        return networkResponse;
    } catch (error) {
        const cachedResponse = await caches.match(request);
        
        if (cachedResponse && !isApiCacheExpired(cachedResponse)) {
            return cachedResponse;
        }
        
        // Return fallback data for critical API endpoints
        return createFallbackResponse(request);
    }
}

// Helper functions
function shouldUseNetworkFirst(url) {
    return NETWORK_FIRST.some(pattern => url.includes(pattern));
}

function shouldUseCacheFirst(url) {
    return CACHE_FIRST.some(pattern => url.includes(pattern));
}

function getDynamicCacheName(url) {
    if (url.includes('/api/')) return API_CACHE;
    return DYNAMIC_CACHE;
}

function getStaticCacheName(url) {
    return STATIC_CACHE;
}

function isExpired(response) {
    const cacheTimestamp = response.headers.get('sw-cache-timestamp');
    if (!cacheTimestamp) return false;
    
    const age = Date.now() - parseInt(cacheTimestamp);
    return age > MAX_AGE.dynamic;
}

function isApiCacheExpired(response) {
    const cacheTimestamp = response.headers.get('sw-cache-timestamp');
    if (!cacheTimestamp) return true;
    
    const age = Date.now() - parseInt(cacheTimestamp);
    return age > MAX_AGE.api;
}

async function updateCacheInBackground(request, cacheName) {
    try {
        const networkResponse = await fetch(request);
        if (networkResponse.ok) {
            const cache = await caches.open(cacheName);
            cache.put(request, networkResponse);
        }
    } catch (error) {
        console.log('[SW] Background update failed:', error);
    }
}

function createFallbackResponse(request) {
    const url = new URL(request.url);
    
    // Fallback data for different API endpoints
    const fallbackData = {
        '/api/tutorials': {
            tutorials: [],
            message: 'Offline mode - tutorials will load when connection is restored'
        },
        '/api/progress': {
            progress: {},
            message: 'Offline mode - progress will sync when connection is restored'
        }
    };
    
    const data = fallbackData[url.pathname] || { message: 'Offline' };
    
    return new Response(JSON.stringify(data), {
        status: 200,
        statusText: 'OK (Cached)',
        headers: {
            'Content-Type': 'application/json',
            'X-SW-Fallback': 'true'
        }
    });
}

// Cache management
async function limitCacheSize(cacheName, maxSize) {
    const cache = await caches.open(cacheName);
    const keys = await cache.keys();
    
    if (keys.length > maxSize) {
        const keysToDelete = keys.slice(0, keys.length - maxSize);
        await Promise.all(keysToDelete.map(key => cache.delete(key)));
    }
}

// Background sync for offline actions
self.addEventListener('sync', event => {
    console.log('[SW] Background sync triggered:', event.tag);
    
    if (event.tag === 'progress-sync') {
        event.waitUntil(syncProgress());
    } else if (event.tag === 'tutorial-sync') {
        event.waitUntil(syncTutorialData());
    }
});

async function syncProgress() {
    try {
        // Get offline progress data from IndexedDB or localStorage
        const progressData = await getOfflineProgressData();
        
        if (progressData.length > 0) {
            const response = await fetch('/api/progress/sync', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(progressData)
            });
            
            if (response.ok) {
                // Clear offline data after successful sync
                await clearOfflineProgressData();
                console.log('[SW] Progress synced successfully');
            }
        }
    } catch (error) {
        console.error('[SW] Progress sync failed:', error);
    }
}

async function syncTutorialData() {
    try {
        // Sync any offline tutorial interactions
        const tutorialData = await getOfflineTutorialData();
        
        if (tutorialData.length > 0) {
            const response = await fetch('/api/tutorials/sync', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(tutorialData)
            });
            
            if (response.ok) {
                await clearOfflineTutorialData();
                console.log('[SW] Tutorial data synced successfully');
            }
        }
    } catch (error) {
        console.error('[SW] Tutorial sync failed:', error);
    }
}

// Message handling
self.addEventListener('message', event => {
    const { type, payload } = event.data;
    
    switch (type) {
        case 'SKIP_WAITING':
            self.skipWaiting();
            break;
            
        case 'CACHE_URLS':
            event.waitUntil(cacheUrls(payload.urls));
            break;
            
        case 'CLEAR_CACHE':
            event.waitUntil(clearCaches(payload.cacheNames));
            break;
            
        case 'GET_CACHE_STATUS':
            event.waitUntil(getCacheStatus().then(status => {
                event.ports[0].postMessage(status);
            }));
            break;
    }
});

async function cacheUrls(urls) {
    const cache = await caches.open(DYNAMIC_CACHE);
    await Promise.all(urls.map(url => {
        return fetch(url).then(response => {
            if (response.ok) {
                return cache.put(url, response);
            }
        }).catch(error => {
            console.warn('[SW] Failed to cache URL:', url, error);
        });
    }));
}

async function clearCaches(cacheNames = []) {
    if (cacheNames.length === 0) {
        cacheNames = await caches.keys();
    }
    
    await Promise.all(cacheNames.map(name => caches.delete(name)));
}

async function getCacheStatus() {
    const cacheNames = await caches.keys();
    const status = {};
    
    for (const name of cacheNames) {
        const cache = await caches.open(name);
        const keys = await cache.keys();
        status[name] = keys.length;
    }
    
    return status;
}

// Utility functions for offline data management
async function getOfflineProgressData() {
    // In a real implementation, this would read from IndexedDB
    return [];
}

async function clearOfflineProgressData() {
    // Clear offline progress data after sync
}

async function getOfflineTutorialData() {
    // Get offline tutorial interaction data
    return [];
}

async function clearOfflineTutorialData() {
    // Clear offline tutorial data after sync
}

// Periodic cache cleanup
setInterval(() => {
    limitCacheSize(DYNAMIC_CACHE, MAX_CACHE_SIZE);
    limitCacheSize(API_CACHE, 20);
}, 60000); // Run every minute

console.log('[SW] Service worker script loaded');