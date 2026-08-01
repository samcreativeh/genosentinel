async function loadDashboard() {
  const res = await fetch('sample-data.json');
  const data = await res.json();

  document.getElementById('organism-name').textContent = data.organism;
  document.getElementById('new-count').textContent = data.stats.new_this_week;
  document.getElementById('briefing-text').textContent = data.briefing;

  const statsRow = document.getElementById('stats-row');
  const stats = [
    { n: data.stats.isolates_tracked, l: 'isolates tracked total' },
    { n: data.stats.new_this_week, l: 'new this week' },
    { n: data.stats.genes_monitored, l: 'genes monitored' },
    { n: data.stats.regions, l: 'regions represented' }
  ];
  statsRow.innerHTML = stats.map(s => `
    <div class="stat-card">
      <div class="n">${s.n}</div>
      <div class="l">${s.l}</div>
    </div>
  `).join('');

  const maxCount = Math.max(...data.genes.map(g => g.count));
  const geneList = document.getElementById('gene-list');
  geneList.innerHTML = data.genes
    .sort((a, b) => b.count - a.count)
    .map(g => `
      <div class="gene-row ${g.alert ? 'alert' : ''}">
        <div class="name mono">${g.name}</div>
        <div class="track"><div class="fill" style="width:${(g.count / maxCount) * 100}%"></div></div>
        <div class="count">${g.count}</div>
      </div>
    `).join('');

  const regionTable = document.getElementById('region-table');
  regionTable.innerHTML = data.regions.map(r => `
    <tr>
      <td>${r.name}</td>
      <td>${r.isolates}</td>
      <td class="genes">${r.top_gene}</td>
    </tr>
  `).join('');

  const isolateTable = document.getElementById('isolate-table');
  isolateTable.innerHTML = data.isolates.map(iso => `
    <tr>
      <td class="mono">${iso.id}</td>
      <td>${iso.date}</td>
      <td>${iso.region}</td>
      <td class="genes">${iso.genes.map(g => `<span class="pill res">${g}</span>`).join('')}</td>
    </tr>
  `).join('');
}

loadDashboard().catch(err => {
  document.getElementById('briefing-text').textContent =
    'Could not load sample-data.json — if you opened this file directly, run a local server instead (see README).';
  console.error(err);
});
