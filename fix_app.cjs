const fs = require('fs');

let app = fs.readFileSync('App.tsx', 'utf8');
app = app.replace(
  '<InputSection activePlatform={activePlatform} \n              params={params} \n              activePlatform={activePlatform}',
  '<InputSection \n              params={params} \n              activePlatform={activePlatform}'
);
// just in case the format is slightly different
app = app.replace(
  'activePlatform={activePlatform} \n              params={params} \n              activePlatform={activePlatform}',
  'params={params} \n              activePlatform={activePlatform}'
);

app = app.replace(/<InputSection\s+activePlatform=\{activePlatform\}\s+params=\{params\}\s+activePlatform=\{activePlatform\}/g, '<InputSection activePlatform={activePlatform} params={params}');
fs.writeFileSync('App.tsx', app);
