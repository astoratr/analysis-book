const CACHE_NAME = 'analysis-v4';
const FILES_TO_CACHE = [
  'index.html',
  'group_selection.html',
  'month_selection.html',
  'group_analysis.html',
  'member_details.html',
  'months_folder.html',
  'style/index.css',
  'style/group_selection.css',
  'style/month_selection.css',
  'style/group_analysis.css',
  'style/member_details.css',
  'style/footer.css',
  'style/months_folder.css',
  'script/index.js',
  'script/group_selection.js',
  'script/month_selection.js',
  'script/group_analysis.js',
  'script/member_details.js',
  'script/months_folder.js',
  'image/astor.png',
  'image/hamburger-menu.svg',
  'data/analysis.js',
  'data/analysisCal.js',
  'data/group.js',
  'data/month.js',
  'data/total_analysisCal.js',
  'data/member.js'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(FILES_TO_CACHE))
  );
});

self.addEventListener('fetch', e => {

  if(e.request.method !== 'GET') return;

  e.respondWith(
    caches.match(e.request)
      .then(cached => {
        if(cached) return cached;

        return fetch(e.request)
          .then(response => {
            if(!response || response.status !== 200 || response.type !== 'basic'){
              return response
            }

            const responseToCache = response.clone();
            caches.open(CACHE_NAME).then(cache =>{
              cache.put(e.request, responseToCache)
            });

            return response
          });
      })
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.map(key => {
        if(key !== CACHE_NAME){
          return caches.delete(key);
        }
        
      })
    ))
  );
});