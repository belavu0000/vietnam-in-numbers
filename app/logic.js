(function (root) {
  function filtered(series, start) { return series.observations.filter(function (row) { return row[0] >= Number(start); }); }
  function csv(series, start) {
    return 'Year,Value,Unit\r\n' + filtered(series, start).map(function (row) { return row[0] + ',' + row[1] + ',' + series.unit; }).join('\r\n') + '\r\n';
  }
  var api = { filtered: filtered, csv: csv };
  if (typeof module !== 'undefined') module.exports = api;
  root.DashboardLogic = api;
})(typeof window !== 'undefined' ? window : globalThis);
