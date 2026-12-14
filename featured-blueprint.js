/* Public feature uses server configuration, never per-browser storage. */
(() => {
  const target=document.getElementById('featuredBlueprint');
  async function refresh() {
    target.innerHTML='<div class="feature-empty"><span class="feature-label">CURATED BY MOONPRINTS</span><h2>The next great build<br>starts here.</h2><p>Explore community blueprints in the archive below.</p></div>';
    try {
      const response=await fetch(`${API_BASE}/api/featured-blueprint`,{cache:'no-store',signal:AbortSignal.timeout(15000)});
      if(!response.ok)return;
      const {blueprint:x}=await response.json();
      if(!x || x.hidden || x.visibility==='hidden')return;
      target.innerHTML=`<button class="featured-card" type="button" aria-label="View featured blueprint: ${esc(x.title)}"><span class="feature-label">EDITOR’S PICK <span>↗ FEATURED BLUEPRINT</span></span><div class="feature-art">${previewArt(x)}</div><div class="feature-info"><div><span class="feature-category">${esc(x.category)} / BY ${esc(x.author||'Unknown')}</span><h2>${esc(x.title)}</h2></div><span class="feature-arrow" aria-hidden="true">↗</span></div><div class="feature-bottom"><span>${Number(x.downloads||0).toLocaleString()} DOWNLOADS</span><span>VIEW BLUEPRINT →</span></div></button>`;
      attachPreviewFallback(target);
      target.querySelector('button').onclick=()=>detail(x._id,x);
    }catch{/* The archive remains usable when the feature is unavailable. */}
  }
  refresh();
  document.getElementById('refresh').addEventListener('click',refresh);
})();
