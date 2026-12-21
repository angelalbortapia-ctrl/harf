// Pruebas de Harf en navegadores reales: Safari (WebKit, tamaño iPhone) y Chrome de Android (tamaño Pixel)
const {devices}=require('@playwright/test');
module.exports={testDir:'.',timeout:90000,retries:1,
  /* C11 · las fotos de referencia se guardan por equipo; FOTOS=nuevas las vuelve a tomar */
  snapshotPathTemplate:'{testDir}/fotos/{projectName}/{arg}{ext}',updateSnapshots:process.env.FOTOS==='nuevas'?'all':'missing',
  expect:{toHaveScreenshot:{maxDiffPixelRatio:0.02}},reporter:[['list'],['html',{open:'never',outputFolder:'reporte'}]],
  use:{baseURL:'http://127.0.0.1:8123/',trace:'retain-on-failure',screenshot:'only-on-failure',serviceWorkers:'block'},
  webServer:{command:'python3 -m http.server 8123 --directory ../..',url:'http://127.0.0.1:8123/index.html',reuseExistingServer:false,timeout:60000},
  projects:[{name:'iPhone (WebKit)',use:{...devices['iPhone 13']}},{name:'Android (Chrome)',use:{...devices['Pixel 7']}}]};
