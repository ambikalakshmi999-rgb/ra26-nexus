function render() {
  const checks = rows('checks');
  const recent = Map.groupBy(checks,row => row.data.Target);
  $('#diagnostics').innerHTML = '<h2>Connectivity checks</h2>'+actionButton('probe','Check approved endpoint')+
    '<div class="sites">'+[...recent].map(([alias,history]) => '<section class="panel"><h3>'+escape(alias)+
      '</h3><p>'+escape(history[0].data.Status)+' · '+escape(history[0].data['Latency ms'])+
      ' ms</p><details><summary>Check history</summary><ol>'+history.slice(0,20).map(({data}) =>
      '<li>'+escape(displayTime(data.Time)+' · '+data.Response+' · '+data['Latency ms']+' ms')+'</li>').join('')+'</ol></details></section>').join('')+'</div>';
  const locations = Map.groupBy(rows('devices'),row => row.data.Location);
  $('#topology').innerHTML = '<div class="controls"><h2>Devices by location</h2>'+editButton('devices',null,'Register device')+
    '</div><div class="sites">'+[...locations].map(([location,devices]) => '<section class="panel"><h3>'+escape(location)+
    '</h3>'+devices.map(row => '<article class="device"><h3>'+escape(row.data.Device)+'</h3><small>'+
      escape(row.data.Type+' · '+row.data.Owner)+'</small><p>'+escape(row.data['Connected via'] ? 'Connected via ' + row.data['Connected via'] : 'No upstream device recorded')+'</p><details><summary>Troubleshooting notes</summary><p>'+
      escape(row.data.Troubleshooting)+'</p></details>'+editButton('devices',row)+'</article>').join('')+'</section>').join('')+'</div>';
}
