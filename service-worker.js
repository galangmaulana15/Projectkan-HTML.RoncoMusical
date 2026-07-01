const CACHE = 'ronco-v3';
const STATIC = [
  '/',
  '/index.html',
  '/html/album.html',
  '/html/playlist.html',
  '/html/about.html',
  '/html/login.html',
  '/html/register.html',
  '/html/404.html',
  '/html/partial-index.html',
  '/html/partial-album.html',
  '/html/partial-playlist.html',
  '/html/partial-about.html',
  '/css/base.css',
  '/css/index.css',
  '/css/style.css',
  '/css/player.css',
  '/css/playlist.css',
  '/css/about.css',
  '/css/profile.css',
  '/css/login.css',
  '/css/register.css',
  '/js/toast.js',
  '/js/index.js',
  '/js/style.js',
  '/js/player.js',
  '/js/router.js',
  '/js/playlist.js',
  '/js/login.js',
  '/js/register.js',
  '/js/logout.js',
  '/js/language.js',
  '/js/profile.js',
  '/manifest.json',
  '/image/logo.png',
  '/image/pwa-icon.svg',
  '/image/glng.jpg',
  '/image/instagram.jpg',
  '/image/wa.jpg',
  '/image/github.jpg',
  '/image/bg-hero.jpg',
  '/image/bg-register.jpg',
  '/image/hero-float1.jpg',
  '/image/hero-float2.jpg',
  '/image/hero-float3.jpg',
  '/image/hero-side.jpg',
];
const API = 'https://rol-music.vercel.app/api/albums';

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(STATIC)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    Promise.all([
      caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))),
      self.clients.claim()
    ])
  );
});

self.addEventListener('fetch', e => {
  const url = e.request.url;
  if (url.startsWith(self.location.origin)) {
    e.respondWith(
      fetch(e.request).then(res => {
        return caches.open(CACHE).then(c => { c.put(e.request, res.clone()); return res; });
      }).catch(() => caches.match(e.request).then(r => r || caches.match('/html/404.html')))
    );
  } else if (url.startsWith(API)) {
    e.respondWith(
      fetch(e.request).then(res => {
        const clone = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, clone));
        return res;
      }).catch(() => caches.match(e.request))
    );
  }
});
