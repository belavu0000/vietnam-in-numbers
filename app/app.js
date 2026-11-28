(function () {
  var data = window.INDICATOR_DATA, logic = window.DashboardLogic;
  var population = data.series[0].observations, first = population[0][1], last = population[population.length - 1][1];
  document.getElementById('population-spark').innerHTML = '<polyline points="' + population.map(function (row, i) { return (2 + i * 216 / 24) + ',' + (56 - (row[1] - first) / (last - first) * 50); }).join(' ') + '" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="218" cy="6" r="4" fill="#e2a747"/>';
  document.getElementById('internet-bars').innerHTML = data.series[5].observations.filter(function (row) { return [2000, 2003, 2006, 2009, 2012, 2015, 2018, 2024].indexOf(row[0]) >= 0; }).map(function (row) { return '<i style="height:' + row[1] + '%" title="' + row[0] + ': ' + row[1] + '%"></i>'; }).join('');
  var indicator = document.getElementById('indicator'), year = document.getElementById('start-year');
  data.series.forEach(function (s, i) { indicator.add(new Option(s.label, i)); });
  for (var y = 2000; y <= 2024; y++) year.add(new Option(y, y));
  function format(value) { return new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(value); }
  function render() {
    var s = data.series[Number(indicator.value)], rows = logic.filtered(s, year.value), values = rows.map(function (r) { return r[1]; });
    var min = Math.min.apply(null, values), max = Math.max.apply(null, values), pad = (max - min) * .12 || Math.abs(max) * .12 || 1, low = min - pad, high = max + pad;
    var x = function (i) { return 76 + (rows.length === 1 ? 0 : i * 654 / (rows.length - 1)); };
    var py = function (v) { return 242 - (v - low) / (high - low) * 210; };
    var svg = '';
    for (var i = 0; i < 4; i++) { var val = high - (high - low) * i / 3, yy = 32 + i * 70; svg += '<line x1="76" y1="'+yy+'" x2="730" y2="'+yy+'" class="gridline"/><text x="65" y="'+(yy+4)+'" text-anchor="end" class="axis">'+format(val)+'</text>'; }
    var points = rows.map(function (r, index) { return x(index)+','+py(r[1]); }).join(' ');
    svg += '<polyline points="'+points+'" class="chart-line"/>';
    rows.forEach(function (r, index) { svg += '<circle cx="'+x(index)+'" cy="'+py(r[1])+'" r="'+(index === rows.length-1 ? 5 : 2.5)+'" class="'+(index === rows.length-1 ? 'last-point' : 'point')+'"><title>'+r[0]+': '+format(r[1])+' '+s.unit+'</title></circle>'; });
    svg += '<text x="76" y="278" class="axis">'+rows[0][0]+'</text><text x="730" y="278" text-anchor="end" class="axis">'+(rows.length > 1 ? rows[rows.length-1][0] : '')+'</text>';
    document.getElementById('chart').innerHTML = svg;
    document.getElementById('chart-title').textContent = s.label;
    document.getElementById('chart-unit').textContent = 'Unit: ' + s.unit;
    document.getElementById('chart-range').textContent = rows[0][0] + ' — 2024';
    document.getElementById('chart-description').textContent = s.label + ' in Viet Nam, from ' + rows[0][0] + ' to 2024. Values are listed in the following data table.';
    document.getElementById('table-caption').textContent = s.label + ' in Viet Nam, ' + rows[0][0] + '–2024 (' + s.unit + ')';
    document.getElementById('table-note').textContent = 'Showing ' + rows.length + ' annual observations · values rounded to two decimal places';
    document.getElementById('table-body').innerHTML = rows.slice().reverse().map(function (r) { return '<tr><th scope="row">'+r[0]+'</th><td>'+format(r[1])+'</td><td>'+s.unit+'</td></tr>'; }).join('');
  }
  indicator.addEventListener('change', render); year.addEventListener('change', render);
  document.getElementById('download').addEventListener('click', function () { var s = data.series[Number(indicator.value)], blob = new Blob([logic.csv(s, year.value)], {type:'text/csv;charset=utf-8'}), url = URL.createObjectURL(blob), a = document.createElement('a'); a.href = url; a.download = 'vietnam-' + s.id + '-' + year.value + '-2024.csv'; a.click(); setTimeout(function () { URL.revokeObjectURL(url); }, 1000); });
  document.getElementById('source-list').innerHTML = data.series.map(function (s) { return '<a href="'+s.sourceUrl+'"><strong>'+s.label+'</strong><small>'+s.id+' / '+s.unit+'</small><b aria-hidden="true">↗</b></a>'; }).join('');
  function navigate() { var name = location.hash.slice(1); if (['overview','indicators','sources'].indexOf(name) < 0) name = 'overview'; document.querySelectorAll('.view').forEach(function (view) { view.hidden = view.id !== name; }); document.querySelectorAll('[data-nav]').forEach(function (link) { if (link.dataset.nav === name) link.setAttribute('aria-current','page'); else link.removeAttribute('aria-current'); }); window.scrollTo(0,0); }
  window.addEventListener('hashchange', navigate); render(); navigate();
})();
