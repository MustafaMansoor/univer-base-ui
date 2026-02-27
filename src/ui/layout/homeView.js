export const homeView = () => `
<section id="home-screen" class="panel home">
  <div class="home-frame">
    <header class="home-head"><strong>Local Spreadsheet</strong><button id="open-new-file" class="home-open">+ New Workbook</button></header>
    <div class="home-grid">
      <button id="open-new-file-card" class="launch-card"><span class="sheet-icon"></span><span class="sheet-name">Blank Workbook</span></button>
      <aside class="recent-card">
        <div class="recent-head">
          <h2>Recent Files</h2>
          <span class="recent-hint">Click to open</span>
        </div>
        <div id="recent-list" class="recent-list"></div>
      </aside>
    </div>
  </div>
</section>`;
