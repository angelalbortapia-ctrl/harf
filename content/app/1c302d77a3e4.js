/* crossword-layout-generator · Michael Wehar · MIT License */
const CWGEN=(function(){
// Author: Michael Wehar
// Additional credits: Itay Livni, Michael Blättler
// MIT License

// Math functions
function distance(x1, y1, x2, y2){
  return Math.abs(x1 - x2) + Math.abs(y1 - y2);
}

function weightedAverage(weights, values){
  var temp = 0;
  for(let k = 0; k < weights.length; k++){
    temp += weights[k] * values[k];
  }

  if(temp < 0 || temp > 1){
    console.log("Error: " + values);
  }

  return temp;
}


// Component scores
// 1. Number of connections
function computeScore1(connections, word){
  return (connections / (word.length / 2));
}

// 2. Distance from center
function computeScore2(rows, cols, i, j){
  return 1 - (distance(rows / 2, cols / 2, i, j) / ((rows / 2) + (cols / 2)));
}

// 3. Vertical versus horizontal orientation
function computeScore3(a, b, verticalCount, totalCount){
  if(verticalCount > totalCount / 2){
    return a;
  }
  else if(verticalCount < totalCount / 2){
    return b;
  }
  else{
    return 0.5;
  }
}

// 4. Word length
function computeScore4(val, word){
  return word.length / val;
}


// Word functions
function addWord(best, words, table){
  var bestScore = best[0];
  var word = best[1];
  var index = best[2];
  var bestI = best[3];
  var bestJ = best[4];
  var bestO = best[5];

  words[index].startx = bestJ + 1;
  words[index].starty = bestI + 1;

  if(bestO == 0){
    for(let k = 0; k < word.length; k++){
      table[bestI][bestJ + k] = word.charAt(k);
    }
    words[index].orientation = "across";
  }
  else{
    for(let k = 0; k < word.length; k++){
      table[bestI + k][bestJ] = word.charAt(k);
    }
    words[index].orientation = "down";
  }
  console.log(word + ", " + bestScore);
}

function assignPositions(words){
  var positions = {};
  for(let index in words){
    var word = words[index];
    if(word.orientation != "none"){
      var tempStr = word.starty + "," + word.startx;
      if(tempStr in positions){
        word.position = positions[tempStr];
      }
      else{
        // Object.keys is supported in ES5-compatible environments
        positions[tempStr] = Object.keys(positions).length + 1;
        word.position = positions[tempStr];
      }
    }
  }
}

function computeDimension(words, factor){
  var temp = 0;
  for(let i = 0; i < words.length; i++){
    if(temp < words[i].answer.length){
      temp = words[i].answer.length;
    }
  }

  return temp * factor;
}


// Table functions
function initTable(rows, cols){
  var table = [];
  for(let i = 0; i < rows; i++){
    for(let j = 0; j < cols; j++){
      if(j == 0){
        table[i] = ["-"];
      }
      else{
        table[i][j] = "-";
      }
    }
  }

  return table;
}

function isConflict(table, isVertical, character, i, j){
  if(character != table[i][j] && table[i][j] != "-"){
    return true;
  }
  else if(table[i][j] == "-" && !isVertical && (i + 1) in table && table[i + 1][j] != "-"){
    return true;
  }
  else if(table[i][j] == "-" && !isVertical && (i - 1) in table && table[i - 1][j] != "-"){
    return true;
  }
  else if(table[i][j] == "-" && isVertical && (j + 1) in table[i] && table[i][j + 1] != "-"){
    return true;
  }
  else if(table[i][j] == "-" && isVertical && (j - 1) in table[i] && table[i][j - 1] != "-"){
    return true
  }
  else{
    return false;
  }
}

function attemptToInsert(rows, cols, table, weights, verticalCount, totalCount, word, index){
  var bestI = 0;
  var bestJ = 0;
  var bestO = 0;
  var bestScore = -1;

  // Horizontal
  for(let i = 0; i < rows; i++){
    for(let j = 0; j < cols - word.length + 1; j++){
      var isValid = true;
      var atleastOne = false;
      var connections = 0;
      var prevFlag = false;

      for(let k = 0; k < word.length; k++){
        if(isConflict(table, false, word.charAt(k), i, j + k)){
          isValid = false;
          break;
        }
        else if(table[i][j + k] == "-"){
          prevFlag = false;
          atleastOne = true;
        }
        else{
          if(prevFlag){
            isValid = false;
            break;
          }
          else{
            prevFlag = true;
            connections += 1;
          }
        }
      }

      if((j - 1) in table[i] && table[i][j - 1] != "-"){
        isValid = false;
      }
      else if((j + word.length) in table[i] && table[i][j + word.length] != "-"){
        isValid = false;
      }

      if(isValid && atleastOne && word.length > 1){
        var tempScore1 = computeScore1(connections, word);
        var tempScore2 = computeScore2(rows, cols, i, j + (word.length / 2), word);
        var tempScore3 = computeScore3(1, 0, verticalCount, totalCount);
        var tempScore4 = computeScore4(rows, word);
        var tempScore = weightedAverage(weights, [tempScore1, tempScore2, tempScore3, tempScore4]);

        if(tempScore > bestScore){
          bestScore = tempScore;
          bestI = i;
          bestJ = j;
          bestO = 0;
        }
      }
    }
  }

  // Vertical
  for(let i = 0; i < rows - word.length + 1; i++){
    for(let j = 0; j < cols; j++){
      var isValid = true;
      var atleastOne = false;
      var connections = 0;
      var prevFlag = false;

      for(let k = 0; k < word.length; k++){
        if(isConflict(table, true, word.charAt(k), i + k, j)){
          isValid = false;
          break;
        }
        else if(table[i + k][j] == "-"){
          prevFlag = false;
          atleastOne = true;
        }
        else{
          if(prevFlag){
            isValid = false;
            break;
          }
          else{
            prevFlag = true;
            connections += 1;
          }
        }
      }

      if((i - 1) in table && table[i - 1][j] != "-"){
        isValid = false;
      }
      else if((i + word.length) in table && table[i + word.length][j] != "-"){
        isValid = false;
      }

      if(isValid && atleastOne && word.length > 1){
        var tempScore1 = computeScore1(connections, word);
        var tempScore2 = computeScore2(rows, cols, i + (word.length / 2), j, word);
        var tempScore3 = computeScore3(0, 1, verticalCount, totalCount);
        var tempScore4 = computeScore4(rows, word);
        var tempScore = weightedAverage(weights, [tempScore1, tempScore2, tempScore3, tempScore4]);

        if(tempScore > bestScore){
          bestScore = tempScore;
          bestI = i;
          bestJ = j;
          bestO = 1;
        }
      }
    }
  }

  if(bestScore > -1){
    return [bestScore, word, index, bestI, bestJ, bestO];
  }
  else{
    return [-1];
  }
}

function generateTable(table, rows, cols, words, weights){
  var verticalCount = 0;
  var totalCount = 0;

  for(let outerIndex in words){
    var best = [-1];
    for(let innerIndex in words){
      if("answer" in words[innerIndex] && !("startx" in words[innerIndex])){
        var temp = attemptToInsert(rows, cols, table, weights, verticalCount, totalCount, words[innerIndex].answer, innerIndex);
        if(temp[0] > best[0]){
          best = temp;
        }
      }
    }

    if(best[0] == -1){
      break;
    }
    else{
      addWord(best, words, table);
      if(best[5] == 1){
        verticalCount += 1;
      }
      totalCount += 1;
    }
  }

  for(let index in words){
    if(!("startx" in words[index])){
      words[index].orientation = "none";
    }
  }

  return {"table": table, "result": words};
}

function removeIsolatedWords(data){
  var oldTable = data.table;
  var words = data.result;
  var rows = oldTable.length;
  var cols = oldTable[0].length;
  var newTable = initTable(rows, cols);

  // Draw intersections as "X"'s
  for(let wordIndex in words){
    var word = words[wordIndex];
    if(word.orientation == "across"){
      var i = word.starty - 1;
      var j = word.startx - 1;
      for(let k = 0; k < word.answer.length; k++){
        if(newTable[i][j + k] == "-"){
          newTable[i][j + k] = "O";
        }
        else if(newTable[i][j + k] == "O"){
          newTable[i][j + k] = "X";
        }
      }
    }
    else if(word.orientation == "down"){
      var i = word.starty - 1;
      var j = word.startx - 1;
      for(let k = 0; k < word.answer.length; k++){
        if(newTable[i + k][j] == "-"){
          newTable[i + k][j] = "O";
        }
        else if(newTable[i + k][j] == "O"){
          newTable[i + k][j] = "X";
        }
      }
    }
  }

  // Set orientations to "none" if they have no intersections
  for(let wordIndex in words){
    var word = words[wordIndex];
    var isIsolated = true;
    if(word.orientation == "across"){
      var i = word.starty - 1;
      var j = word.startx - 1;
      for(let k = 0; k < word.answer.length; k++){
        if(newTable[i][j + k] == "X"){
          isIsolated = false;
          break;
        }
      }
    }
    else if(word.orientation == "down"){
      var i = word.starty - 1;
      var j = word.startx - 1;
      for(let k = 0; k < word.answer.length; k++){
        if(newTable[i + k][j] == "X"){
          isIsolated = false;
          break;
        }
      }
    }
    if(word.orientation != "none" && isIsolated){
      delete words[wordIndex].startx;
      delete words[wordIndex].starty;
      delete words[wordIndex].position;
      words[wordIndex].orientation = "none";
    }
  }

  // Draw new table
  newTable = initTable(rows, cols);
  for(let wordIndex in words){
    var word = words[wordIndex];
    if(word.orientation == "across"){
      var i = word.starty - 1;
      var j = word.startx - 1;
      for(let k = 0; k < word.answer.length; k++){
        newTable[i][j + k] = word.answer.charAt(k);
      }
    }
    else if(word.orientation == "down"){
      var i = word.starty - 1;
      var j = word.startx - 1;
      for(let k = 0; k < word.answer.length; k++){
        newTable[i + k][j] = word.answer.charAt(k);
      }
    }
  }

  return {"table": newTable, "result": words};
}

function trimTable(data){
  var table = data.table;
  var rows = table.length;
  var cols = table[0].length;

  var leftMost = cols;
  var topMost = rows;
  var rightMost = -1;
  var bottomMost = -1;

  for(let i = 0; i < rows; i++){
    for(let j = 0; j < cols; j++){
      if(table[i][j] != "-"){
        var x = j;
        var y = i;

        if(x < leftMost){
          leftMost = x;
        }
        if(x > rightMost){
          rightMost = x;
        }
        if(y < topMost){
          topMost = y;
        }
        if(y > bottomMost){
          bottomMost = y;
        }
      }
    }
  }

  var trimmedTable = initTable(bottomMost - topMost + 1, rightMost - leftMost + 1);
  for(let i = topMost; i < bottomMost + 1; i++){
    for(let j = leftMost; j < rightMost + 1; j++){
      trimmedTable[i - topMost][j - leftMost] = table[i][j];
    }
  }

  var words = data.result;
  for(let entry in words){
    if("startx" in words[entry]) {
      words[entry].startx -= leftMost;
      words[entry].starty -= topMost;
    }
  }

  return {"table": trimmedTable, "result": words, "rows": Math.max(bottomMost - topMost + 1, 0), "cols": Math.max(rightMost - leftMost + 1, 0)};
}

function tableToString(table, delim){
  var rows = table.length;
  if(rows >= 1){
    var cols = table[0].length;
    var output = "";
    for(let i = 0; i < rows; i++){
      for(let j = 0; j < cols; j++){
        output += table[i][j];
      }
      output += delim;
    }
    return output;
  }
  else{
    return "";
  }
}

function generateSimpleTable(words){
  var rows = computeDimension(words, 3);
  var cols = rows;
  var blankTable = initTable(rows, cols);
  var table = generateTable(blankTable, rows, cols, words, [0.7, 0.15, 0.1, 0.05]);
  var newTable = removeIsolatedWords(table);
  var finalTable = trimTable(newTable);
  assignPositions(finalTable.result);
  return finalTable;
}

function generateLayout(words_json){
  var layout = generateSimpleTable(words_json);
  layout.table_string = tableToString(layout.table, "<br>");
  return layout;
}


return {generateLayout};})();
/* ===== v45 · Juegos entre clases: lluvia, memorama, contrarreloj, sopa de letras y crucigrama ===== */
(function(){
const G={st:null,el:null};window.H45=G;
const $=s=>G.el&&G.el.querySelector(s);
const rnd=n=>Math.random()*n|0,pick=a=>a[rnd(a.length)];
const LIDX={tr:0,ar:1,zh:2,en:3,fr:3};
const XIc='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
const HEART=f=>`<svg viewBox="0 0 24 24" class="${f?"":"off"}"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.5 3 4.5 6.8 4.5c2.2 0 3.6 1.2 5.2 3 1.6-1.8 3-3 5.2-3 3.8 0 5.9 4 4.4 7.3C19.5 16.4 12 21 12 21z"/></svg>`;
const SPKs=typeof SPK==="string"?SPK:"";

/* ---------- sonidos (sintetizados; respetan el interruptor de sonido) ---------- */
function osc(f,t0,d,o){o=o||{};try{const c=fxCtx();if(!c)return;const t=c.currentTime+(t0||0),g=c.createGain(),x=c.createOscillator();x.type=o.type||"triangle";x.frequency.setValueAtTime(f,t);if(o.to)x.frequency.exponentialRampToValueAtTime(o.to,t+d);
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(o.vol||.07,t+.012);g.gain.exponentialRampToValueAtTime(0.0001,t+d);x.connect(g);g.connect(c.destination);x.start(t);x.stop(t+d+.02)}catch(e){window.__hc&&__hc(e)}}
function noise(d,vol,f){try{const c=fxCtx();if(!c)return;const n=c.sampleRate*d,b=c.createBuffer(1,n,c.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(1-i/n);
  const s=c.createBufferSource(),fl=c.createBiquadFilter(),g=c.createGain();s.buffer=b;fl.type="bandpass";fl.frequency.value=f||900;g.gain.value=vol||.12;s.connect(fl);fl.connect(g);g.connect(c.destination);s.start()}catch(e){window.__hc&&__hc(e)}}
const SND={
  hit(n){const b=523*Math.pow(2,Math.min(n,12)/12);osc(b,0,.12,{vol:.08});osc(b*1.5,.06,.16,{vol:.06})},
  miss(){osc(220,0,.22,{type:"sawtooth",vol:.04,to:110});try{buzz([14,40,14])}catch(e){window.__hc&&__hc(e)}},
  splash(){noise(.35,.16,500);osc(300,0,.3,{vol:.05,to:90})},
  flip(){noise(.07,.08,2400)},
  match(){osc(660,0,.1);osc(880,.08,.1);osc(1175,.16,.18)},
  tick(){osc(1500,0,.04,{type:"square",vol:.025})},
  go(){osc(392,0,.1);osc(523,.1,.1);osc(784,.2,.22)},
  found(){osc(587,0,.09);osc(740,.07,.09);osc(988,.14,.2,{vol:.08})},
  end(){try{sfx("win")}catch(e){osc(523,0,.15);osc(659,.15,.15);osc(784,.3,.3)}},
  lose(){try{sfx("lose")}catch(e){window.__hc&&__hc(e)}}
};
/* ---------- efectos ---------- */
function burst(x,y,col,n){const host=G.el;if(!host)return;const cs=col?[col]:["var(--pop,#5B8DEF)","#FFC800","#B9F26B","#FF7AA8","#111"];
  for(let i=0;i<(n||14);i++){const d=document.createElement("i");d.className="gm-pt";const a=Math.random()*Math.PI*2,r=40+Math.random()*70;
    d.style.cssText=`left:${x}px;top:${y}px;background:${cs[i%cs.length]};--dx:${Math.cos(a)*r}px;--dy:${Math.sin(a)*r}px`;host.appendChild(d);setTimeout(()=>d.remove(),700)}}
function floatTxt(x,y,t,cls){const host=G.el;if(!host)return;const d=document.createElement("b");d.className="gm-ft "+(cls||"");d.textContent=t;d.style.left=x+"px";d.style.top=y+"px";host.appendChild(d);setTimeout(()=>d.remove(),900)}
function center(el){const r=el.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]}
function party(){try{if(typeof confetti==="function")confetti({particleCount:110,spread:80,origin:{y:.65},zIndex:99999})}catch(e){window.__hc&&__hc(e)}}
function say(t){try{setTimeout(()=>speak(t),120)}catch(e){window.__hc&&__hc(e)}}

/* ---------- vocabulario: lo que ya viste ---------- */
const cleanEs=s=>String(s||"").replace(/\([^)]*\)/g,"").split(/[;/]/)[0].replace(/\s+/g," ").trim();
function pool(){const l=S.lang,U=HARF[l].units,p=prog(l);
  let idx=U.map((u,i)=>i).filter(i=>!U[i].read&&p[i]&&(p[i].done||(p[i].parts||[]).some(Boolean)));
  const extra=U.map((u,i)=>i).filter(i=>!U[i].read&&!idx.includes(i));
  const seen=new Set(),seenEs=new Set(),out=[];
  const add=i=>(U[i].v||[]).forEach(w=>{if(!w||!w[0]||!w[2])return;const es=cleanEs(w[2]);if(!es||seen.has(w[0])||seenEs.has(es.toLowerCase()))return;seen.add(w[0]);seenEs.add(es.toLowerCase());out.push({t:w[0].split("/")[0].trim(),r:w[1]||"",es,u:i})});
  if(G.focus!=null&&U[G.focus]){add(G.focus);if(out.length>=6)return out;idx=idx.filter(i=>i!==G.focus)}
  idx.forEach(add);let k=0;while(out.length<16&&k<extra.length)add(extra[k++]);
  return (window.HJG&&HJG.pool)?HJG.pool(out,G):out}
/* letras de una palabra para sopa y crucigrama */
function letters(t){const l=S.lang;let s=String(t);
  if(l==="ar")s=s.replace(/[ً-ْٰـ]/g,"");
  if(l==="tr")s=s.toLocaleUpperCase("tr-TR");else if(l==="en")s=s.toUpperCase();
  return Array.from(s)}
const okWord=w=>{const a=letters(w.t);return /^[\p{L}\p{M}]+$/u.test(a.join(""))&&a.length>=2&&a.length<=(S.lang==="zh"?4:9)};
function missToSrs(list){try{const Q=srs(S.lang),now=Date.now();list.forEach(w=>{if(Q[w.t]){Q[w.t].due=now;Q[w.t].box=1}});save()}catch(e){window.__hc&&__hc(e)}}
function best(g,v){S.games=S.games||{};const b=S.games[S.lang]=S.games[S.lang]||{};if(v!=null&&(b[g]==null||v>b[g])){b[g]=v;save();return true}return false}
const getBest=g=>((S.games||{})[S.lang]||{})[g];
const W=w=>`<span class="${S.lang}" lang="${S.lang}"${S.lang==="ar"?' dir="rtl"':""}>${esc(w.t)}</span>`;
const romOn=()=>S.rom||(typeof ROMHIDE!=="undefined"&&ROMHIDE);

/* ---------- armazón ---------- */
const GAMES=[
  {k:"rain",n:"Lluvia de palabras",d:"Las palabras caen. Toca su significado antes de que lleguen al suelo.",ic:'<path d="M7 4v5M12 2v7M17 5v5" /><rect x="5" y="14" width="14" height="6" rx="2"/>'},
  {k:"mem",n:"Memorama",d:"Voltea cartas y junta cada palabra con lo que significa. Escuchas cada una.",ic:'<rect x="3" y="4" width="8" height="11" rx="2"/><rect x="13" y="9" width="8" height="11" rx="2"/>'},
  {k:"tf",n:"Contrarreloj",d:"60 segundos. ¿La traducción es correcta? Sí o no, lo más rápido que puedas.",ic:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>'},
  {k:"ws",n:"Sopa de letras",d:"Te doy el significado y tú encuentras la palabra escondida.",ic:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 8h10M7 12h6M7 16h8"/>'},
  {k:"cw",n:"Crucigrama",d:"Pistas en español, respuestas en el idioma. Las letras se cruzan.",ic:'<path d="M3 9h6v6H3zM9 9h6v6H9zM15 9h6v6h-6zM9 3h6v6H9zM9 15h6v6H9z"/>',no:["zh"]}
];
function shell(title,body,back){if(!G.el){G.el=document.createElement("div");G.el.className="gm";document.body.appendChild(G.el)}
  G.el.innerHTML=`<div class="gm-p"><div class="gm-h">${back?`<button class="gm-bk" data-gm="hub">‹ Juegos</button>`:`<b class="gm-tt">${title}</b>`}${back?`<b class="gm-tt sm">${title}</b>`:""}<button class="gm-x" data-gm="x" aria-label="Cerrar">${XIc}</button></div><div class="gm-b">${body}</div></div>`}
function stop(){if(G.st){G.st.dead=true;cancelAnimationFrame(G.st.raf);clearInterval(G.st.iv);clearTimeout(G.st.to)}G.st=null}
function close(){stop();if(G.el){G.el.remove();G.el=null}G.focus=null;try{render()}catch(e){window.__hc&&__hc(e)}}
function hub(){stop();const P=pool();const sp=((S.profile&&S.profile.av)|0)%4;
  const ok=P.length>=6;
  shell("Juegos",`<div class="gm-hero">${typeof charSVG==="function"?`<span class="gm-mz">${charSVG(sp)}</span>`:""}<p>${window.HJG?HJG.hero(P):`Repasa jugando con las ${P.length} palabras que ya viste. Lo que falles se va a tu repaso.`}</p></div>${window.HJG?HJG.modeBtn():""}
    ${ok?"":`<p class="gm-warn">Termina tu primera unidad para tener palabras con qué jugar.</p>`}
    <div class="gm-list">${GAMES.filter(g=>!(g.no||[]).includes(S.lang)).map(g=>{const b=getBest(g.k);return `<button class="gm-tile" data-gm="play" data-g="${g.k}" ${ok?"":"disabled"}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${g.ic}</svg><span><b>${g.n}</b><small>${g.d}</small></span>${b!=null?`<em>Récord ${b}</em>`:""}</button>`}).join("")}${window.HJG?HJG.hubEnd():""}</div>`);
}
G.open=function(){hub();try{SND.go()}catch(e){window.__hc&&__hc(e)}};
function results(g,score,info,missed){stop();try{window.HJG&&HJG.res&&HJG.res(g,score,missed)}catch(e){window.__hc&&__hc(e)}const nb=best(g,score);const gm=GAMES.find(x=>x.k===g);
  if(missed&&missed.length)missToSrs(missed);try{addXP(Math.min(30,Math.max(3,Math.round(score/10))))}catch(e){window.__hc&&__hc(e)}
  if(nb&&score>0)party();SND.end();
  shell(gm.n,`<div class="gm-res"><span class="gm-big">${score}</span><b>${nb&&score>0?"¡Nuevo récord!":"puntos"}</b><span>${info||""}</span>
    ${missed&&missed.length?`<div class="gm-miss"><p>Para repasar (ya están en tu repaso):</p>${missed.slice(0,8).map(w=>`<button class="gm-mw" data-gm="say" data-t="${esc(w.t)}">${SPKs}${W(w)}<small>${esc(w.es)}</small></button>`).join("")}</div>`:`<p class="gm-ok">Sin errores. Así se hace.</p>`}
    <div class="gm-rb"><button class="btn" data-gm="play" data-g="${g}">Otra partida</button><button class="btn sec" data-gm="hub">Otros juegos</button></div></div>`,true)}

/* ---------- 1 · Lluvia de palabras ---------- */
function rain(){const P=pool();const st=G.st={g:"rain",P,score:0,lives:3,combo:0,n:0,missed:[],speed:7000,cur:null,dead:false};
  shell("Lluvia de palabras",`<div class="gm-hud"><span class="gm-lv">${HEART(1)+HEART(1)+HEART(1)}</span><b class="gm-sc">0</b><span class="gm-cb"></span></div>
    <div class="gm-sky"><div class="gm-drop"></div><div class="gm-ground"></div></div><div class="gm-opts"></div>`,true);
  setTimeout(()=>next(),500);
  function next(){if(st.dead)return;const w=pick(st.P.filter(x=>!st.cur||x!==st.cur.w));const others=[];while(others.length<2){const o=pick(st.P);if(o!==w&&!others.includes(o))others.push(o)}
    const opts=shuffle([w,...others]);st.cur={w,opts,y:0,t0:performance.now(),dur:st.speed,done:false};
    const d=$(".gm-drop");d.className="gm-drop in";d.style.left=(10+Math.random()*50)+"%";d.innerHTML=S.gmAud?`<button type="button" class="e25aud" data-t="${esc(w.t)}" aria-label="Escuchar otra vez">${window.E25SPK||"▶"}</button>`:`${W(w)}${romOn()&&w.r?`<small>${esc(w.r)}</small>`:""}`;
    $(".gm-opts").innerHTML=opts.map((o,i)=>`<button class="gm-o" data-gm="rain" data-i="${i}">${esc(o.es)}</button>`).join("");
    if(st.n<3||S.gmAud)say(w.t);
    cancelAnimationFrame(st.raf);const sky=$(".gm-sky");
    const loop=now=>{if(st.dead||!st.cur||st.cur.done)return;const k=(now-st.cur.t0)/st.cur.dur,h=sky.clientHeight-d.offsetHeight-14;d.style.transform=`translateY(${Math.min(k,1)*h}px)`;
      if(k>=1){land();return}st.raf=requestAnimationFrame(loop)};st.raf=requestAnimationFrame(loop)}
  function land(){const c=st.cur;c.done=true;st.combo=0;st.missed.push(c.w);SND.splash();const d=$(".gm-drop");d.classList.add("splat");
    const [x,y]=center(d);burst(x,y,"#7FC8F8",16);showAns(c);hurt()}
  function showAns(c){$(".gm-opts").querySelectorAll(".gm-o").forEach((b,i)=>{b.disabled=true;if(c.opts[i]===c.w)b.classList.add("right")});say(c.w.t)}
  function hurt(){st.lives--;$(".gm-lv").innerHTML=[0,1,2].map(i=>HEART(i<st.lives)).join("");$(".gm-lv").classList.remove("hit");void $(".gm-lv").offsetWidth;$(".gm-lv").classList.add("hit");$(".gm-cb").textContent="";
    if(st.lives<=0){st.to=setTimeout(()=>results("rain",st.score,`${st.n} palabras atrapadas.`,uniq(st.missed)),1400);return}st.to=setTimeout(next,1300)}
  st.pick=i=>{const c=st.cur;if(!c||c.done)return;const b=$(".gm-opts").querySelectorAll(".gm-o")[i];
    if(c.opts[i]===c.w){c.done=true;st.n++;st.combo++;const pts=10+Math.min(st.combo,10)*2;st.score+=pts;SND.hit(st.combo);b.classList.add("right");
      const d=$(".gm-drop"),[x,y]=center(d);d.classList.add("pop");burst(x,y);floatTxt(x,y,"+"+pts);$(".gm-sc").textContent=st.score;
      $(".gm-cb").textContent=st.combo>=3?`Racha ×${st.combo}`:"";if(st.combo>=3){$(".gm-cb").classList.remove("pulse");void $(".gm-cb").offsetWidth;$(".gm-cb").classList.add("pulse")}
      say(c.w.t);if(st.n%4===0)st.speed=Math.max(2600,st.speed*.88);st.to=setTimeout(next,750)}
    else{b.classList.add("wrong");b.disabled=true;SND.miss();st.combo=0;c.done=true;st.missed.push(c.w);showAns(c);const d=$(".gm-drop");d.classList.add("shake");hurt()}}
}
const uniq=a=>a.filter((x,i)=>a.indexOf(x)===i);

/* ---------- 2 · Memorama ---------- */
function mem(){const P=shuffle(pool()).slice(0,6);const cards=shuffle(P.flatMap((w,i)=>[{i,w,s:"t"},{i,w,s:"e"}]));
  const st=G.st={g:"mem",cards,open:[],done:0,moves:0,t0:Date.now(),lock:false,missed:new Set()};
  shell("Memorama",`<div class="gm-hud"><span>Intentos <b class="gm-mv">0</b></span><span class="gm-tm">0:00</span></div>
    <div class="gm-mem">${cards.map((c,k)=>`<button class="gm-card" data-gm="mem" data-k="${k}"><span class="gm-cf gm-back"><svg viewBox="0 0 24 24"><path d="M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z"/></svg></span><span class="gm-cf gm-front ${c.s==="t"?"t":"e"}">${c.s==="t"?W(c.w):esc(c.w.es)}</span></button>`).join("")}</div>
    <p class="gm-tip">Junta cada palabra con su significado.</p>`,true);
  st.iv=setInterval(()=>{const s=(Date.now()-st.t0)/1000|0,e=$(".gm-tm");if(e)e.textContent=`${s/60|0}:${String(s%60).padStart(2,"0")}`},500);
  st.flip=k=>{if(st.lock)return;const c=cards[k],b=G.el.querySelectorAll(".gm-card")[k];if(c.m||st.open.includes(k))return;
    b.classList.add("up");SND.flip();if(c.s==="t")say(c.w.t);st.open.push(k);
    if(st.open.length===2){st.moves++;$(".gm-mv").textContent=st.moves;const [a,z]=st.open.map(x=>cards[x]),bs=st.open.map(x=>G.el.querySelectorAll(".gm-card")[x]);
      if(a.i===z.i){a.m=z.m=true;st.done++;st.open=[];setTimeout(()=>{bs.forEach(x=>{x.classList.add("ok");const [cx,cy]=center(x);burst(cx,cy,null,8)});SND.match()},250);
        if(st.done===6){const secs=(Date.now()-st.t0)/1000|0,sc=Math.max(10,200-st.moves*8-secs);setTimeout(()=>results("mem",sc,`${st.moves} intentos · ${secs} segundos.`,[...st.missed]),1100)}}
      else{st.lock=true;[a,z].forEach(x=>{if(st.moves>6)st.missed.add(x.w)});setTimeout(()=>{bs.forEach(x=>x.classList.add("no"));SND.miss()},350);setTimeout(()=>{bs.forEach(x=>x.classList.remove("up","no"));st.open=[];st.lock=false},1000)}}}
}

/* ---------- 3 · Contrarreloj ---------- */
function tf(){const P=pool();const st=G.st={g:"tf",P,score:0,combo:0,n:0,t:60,missed:[],q:null,end:Date.now()+60000};
  shell("Contrarreloj",`<div class="gm-hud"><b class="gm-sc">0</b><span class="gm-cb"></span><span class="gm-tm">60</span></div><div class="gm-bar"><i></i></div>
    <div class="gm-tfc"><div class="gm-tfw"></div><div class="gm-tfeq">=</div><div class="gm-tfe"></div></div>
    <div class="gm-tfb"><button class="gm-no" data-gm="tf" data-v="0">${XIc}<span>No</span></button><button class="gm-si" data-gm="tf" data-v="1"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg><span>Sí</span></button></div>`,true);
  let lastTick=-1;
  st.iv=setInterval(()=>{const left=Math.max(0,(st.end-Date.now())/1000);const e=$(".gm-tm");if(!e)return;e.textContent=Math.ceil(left);$(".gm-bar i").style.width=(left/60*100)+"%";
    if(left<=5&&Math.ceil(left)!==lastTick){lastTick=Math.ceil(left);SND.tick();e.classList.add("hot")}
    if(left<=0){clearInterval(st.iv);results("tf",st.score,`${st.n} respuestas correctas en 60 segundos.`,uniq(st.missed))}},100);
  function next(){const w=pick(P),ok=Math.random()<.5;let e=w;if(!ok){do{e=pick(P)}while(e===w)}st.q={w,e,ok};
    const c=$(".gm-tfc");c.classList.remove("in");void c.offsetWidth;c.classList.add("in");
    $(".gm-tfw").innerHTML=S.gmAud?`<button class="abtn big" data-gm="say" data-t="${esc(w.t)}" aria-label="Escuchar otra vez">${SPKs}</button>`:`${W(w)}${romOn()&&w.r?`<small>${esc(w.r)}</small>`:""}`;$(".gm-tfe").textContent=e.es;if(S.gmAud)say(w.t)}
  st.ans=v=>{const q=st.q;if(!q)return;const right=(v===1)===q.ok,c=$(".gm-tfc"),[x,y]=center(c);
    if(right){st.n++;st.combo++;const pts=5+Math.min(st.combo,10);st.score+=pts;SND.hit(st.combo);{const [hx,hy]=center($(".gm-sc")||c);floatTxt(hx+34,hy+4,"+"+pts)}c.classList.add("good");setTimeout(()=>c.classList.remove("good"),200)}
    else{st.combo=0;st.missed.push(q.w);SND.miss();st.end-=3000;{const [hx,hy]=center($(".gm-tm")||c);floatTxt(hx-30,hy+4,"−3 s","bad")}c.classList.add("bad");setTimeout(()=>c.classList.remove("bad"),300)}
    $(".gm-sc").textContent=st.score;$(".gm-cb").textContent=st.combo>=3?`Racha ×${st.combo}`:"";next()};
  next();
}

/* ---------- 4 · Sopa de letras ---------- */
function ws(){const l=S.lang,N=l==="zh"?6:l==="ar"?7:8;
  const cand=shuffle(pool().filter(okWord)).filter(w=>letters(w.t).length<=N);
  const grid=Array.from({length:N},()=>Array(N).fill(null)),placed=[];
  const dirs=l==="ar"?[[0,-1],[1,0],[1,-1]]:[[0,1],[1,0],[1,1]];
  for(const w of cand){if(placed.length>=6)break;const a=letters(w.t);let ok=false;
    for(let t=0;t<120&&!ok;t++){const [dr,dc]=pick(dirs),r0=rnd(N),c0=rnd(N),re=r0+dr*(a.length-1),ce=c0+dc*(a.length-1);if(re<0||re>=N||ce<0||ce>=N)continue;
      let fit=true;for(let k=0;k<a.length;k++){const g=grid[r0+dr*k][c0+dc*k];if(g&&g!==a[k]){fit=false;break}}if(!fit)continue;
      const cells=[];for(let k=0;k<a.length;k++){grid[r0+dr*k][c0+dc*k]=a[k];cells.push((r0+dr*k)*N+c0+dc*k)}placed.push({w,cells,f:false});ok=true}}
  const fill=Array.from(new Set(cand.flatMap(w=>letters(w.t))));
  for(let r=0;r<N;r++)for(let c=0;c<N;c++)if(!grid[r][c])grid[r][c]=pick(fill.length?fill:["A"]);
  const st=G.st={g:"ws",N,grid,placed,sel:null,t0:Date.now(),hints:0,col:0};
  shell("Sopa de letras",`<div class="gm-hud"><span>Encontradas <b class="gm-fd">0</b>/${placed.length}</span><span class="gm-tm">0:00</span></div>
    <div class="gm-ws ${l}" style="grid-template-columns:repeat(${N},1fr)" ${l==="ar"?'dir="ltr"':""}>${grid.flat().map((ch,i)=>`<span class="gm-wc" data-i="${i}" lang="${l}">${esc(ch)}</span>`).join("")}</div>
    <p class="gm-tip">Desliza el dedo sobre la palabra (o toca la primera y la última letra)${l==="ar"?". En árabe se lee de derecha a izquierda":""}.</p>
    <div class="gm-clues">${placed.map((p,k)=>`<button class="gm-cl" data-gm="wsh" data-k="${k}">${esc(p.w.es)} <small>· ${letters(p.w.t).length} ${l==="zh"?"caracteres":"letras"}</small></button>`).join("")}</div>`,true);
  st.iv=setInterval(()=>{const s=(Date.now()-st.t0)/1000|0,e=$(".gm-tm");if(e)e.textContent=`${s/60|0}:${String(s%60).padStart(2,"0")}`},500);
  const box=$(".gm-ws"),cells=[...box.querySelectorAll(".gm-wc")];
  const line=(a,b)=>{const r1=a/N|0,c1=a%N,r2=b/N|0,c2=b%N,dr=Math.sign(r2-r1),dc=Math.sign(c2-c1),n=Math.max(Math.abs(r2-r1),Math.abs(c2-c1));
    if(!(r1===r2||c1===c2||Math.abs(r2-r1)===Math.abs(c2-c1)))return [a];const o=[];for(let k=0;k<=n;k++)o.push((r1+dr*k)*N+c1+dc*k);return o};
  const show=ids=>cells.forEach((c,i)=>c.classList.toggle("sel",ids.includes(i)));
  const at=e=>{const p=e.touches?e.touches[0]:e;const el=document.elementFromPoint(p.clientX,p.clientY);return el&&el.classList.contains("gm-wc")?+el.dataset.i:null};
  let a0=null,cur=[],moved=false,tapA=null;
  const done=ids=>{show([]);const s=ids.join(","),r=ids.slice().reverse().join(",");const p=placed.find(p=>!p.f&&(p.cells.join(",")===s||p.cells.join(",")===r));
    if(p){p.f=true;const col=["#B9F26B","#FFC800","#7FC8F8","#FF9EC4","#C6A6FF","#FFB27A"][st.col++%6];p.cells.forEach(i=>{cells[i].classList.add("fd");cells[i].style.background=col});
      const [x,y]=center(cells[p.cells[p.cells.length>>1]]);burst(x,y,null,12);SND.found();say(p.w.t);
      const cl=G.el.querySelectorAll(".gm-cl")[placed.indexOf(p)];cl.classList.add("done");cl.innerHTML=`${W(p.w)} <small>= ${esc(p.w.es)}</small>`;
      const n=placed.filter(x=>x.f).length;$(".gm-fd").textContent=n;
      if(n===placed.length){const secs=(Date.now()-st.t0)/1000|0;setTimeout(()=>results("ws",Math.max(10,220-secs-st.hints*15),`${placed.length} palabras en ${secs} segundos.`,[]),900)}
      return true}
    if(ids.length>1){SND.miss();ids.forEach(i=>cells[i].classList.add("bad"));setTimeout(()=>ids.forEach(i=>cells[i].classList.remove("bad")),300)}return false};
  const down=e=>{const i=at(e);if(i==null)return;e.preventDefault();a0=i;cur=[i];moved=false;show(cur)};
  const move=e=>{if(a0==null)return;const i=at(e);if(i==null)return;e.preventDefault();const L=line(a0,i);if(L.length>1)moved=true;cur=L;show(cur)};
  const up=()=>{if(a0==null)return;if(moved){done(cur);tapA=null}else{if(tapA==null){tapA=a0;show([a0]);SND.flip()}else{const L=line(tapA,a0);tapA=null;done(L)}}a0=null};
  box.addEventListener("touchstart",down,{passive:false});box.addEventListener("touchmove",move,{passive:false});box.addEventListener("touchend",up);
  box.addEventListener("mousedown",down);box.addEventListener("mousemove",move);window.addEventListener("mouseup",up,{once:false});
  st.hint=k=>{const p=placed[k];if(!p||p.f)return;st.hints++;const c=cells[p.cells[0]];c.classList.add("hint");setTimeout(()=>c.classList.remove("hint"),1600);SND.tick()};
}

/* ---------- 5 · Crucigrama (layout: crossword-layout-generator de Michael Wehar, MIT) ---------- */
function cw(){const l=S.lang;let lay=null,ws_=[];
  for(let t=0;t<6;t++){const c=shuffle(pool().filter(okWord)).slice(0,8);if(c.length<3)break;
    const inp=c.map(w=>{const a=letters(w.t);return {answer:(l==="ar"?a.slice().reverse():a).join(""),w,a}});
    try{const L=CWGEN.generateLayout(inp.map(x=>({answer:x.answer,clue:""})));const res=L.result.filter(r=>r.orientation!=="none");
      if(res.length>=3&&(!lay||res.length>lay.res.length)){lay={L,res:res.map(r=>({...r,src:inp.find(x=>x.answer===r.answer)}))};if(res.length>=5)break}}catch(e){window.__hc&&__hc(e)}}
  if(!lay){shell("Crucigrama",`<p class="gm-warn">Aún no hay suficientes palabras para armar un crucigrama. Juega otro juego y vuelve después de otra unidad.</p>`,true);return}
  const R=lay.L.rows,C=lay.L.cols,cellMap={};
  const words=lay.res.map((r,k)=>{const a=r.src.a,n=a.length,cells=[];
    for(let i=0;i<n;i++){const x=r.orientation==="across"?r.startx-1+i:r.startx-1,y=r.orientation==="down"?r.starty-1+i:r.starty-1;cells.push(y*C+x)}
    if(l==="ar"&&r.orientation==="across")cells.reverse();
    cells.forEach((id,i)=>{cellMap[id]=cellMap[id]||{ch:a[i],v:"",w:[]};cellMap[id].w.push(k)});
    return {k,w:r.src.w,a,cells,dir:r.orientation,num:0,ok:false}});
  let num=0;const starts={};words.slice().sort((p,q)=>p.cells[0]-q.cells[0]).forEach(w=>{if(starts[w.cells[0]]==null)starts[w.cells[0]]=++num;w.num=starts[w.cells[0]]});
  const st=G.st={g:"cw",words,cellMap,R,C,sel:0,hints:0,t0:Date.now(),miss:new Set()};
  const lab={across:l==="ar"?"←":"→",down:"↓"};
  shell("Crucigrama",`<div class="gm-hud"><span>Resueltas <b class="gm-fd">0</b>/${words.length}</span><span class="gm-tm">0:00</span></div>
    <div class="gm-cw ${l}" style="grid-template-columns:repeat(${C},1fr);max-width:min(${Math.min(100,C*11)}%,calc(36vh * ${C} / ${R}),calc(36dvh * ${C} / ${R}))">${Array.from({length:R*C},(_,i)=>{const c=cellMap[i];return c?`<button class="gm-cc" data-gm="cwc" data-i="${i}">${starts[i]?`<sup>${starts[i]}</sup>`:""}<b lang="${l}"></b></button>`:`<span class="gm-ce"></span>`}).join("")}</div>
    <div class="gm-cq"></div><div class="gm-bank"></div>
    <div class="gm-clues sm">${words.map(w=>`<button class="gm-cl" data-gm="cwq" data-k="${w.k}"><b>${w.num}${lab[w.dir]}</b> ${esc(w.w.es)} <small>(${w.a.length})</small></button>`).join("")}</div>`,true);
  st.iv=setInterval(()=>{const s=(Date.now()-st.t0)/1000|0,e=$(".gm-tm");if(e)e.textContent=`${s/60|0}:${String(s%60).padStart(2,"0")}`},500);
  const cellEl=i=>G.el.querySelector(`.gm-cc[data-i="${i}"]`);
  function paint(){const w=words[st.sel];G.el.querySelectorAll(".gm-cc").forEach(b=>{const i=+b.dataset.i,c=cellMap[i];b.querySelector("b").textContent=c.v;b.classList.toggle("on",w.cells.includes(i));b.classList.toggle("ok",c.w.some(k=>words[k].ok)&&c.v===c.ch)});
    G.el.querySelectorAll(".gm-cl").forEach((b,k)=>{b.classList.toggle("on",k===st.sel);b.classList.toggle("done",words[k].ok)});
    $(".gm-cq").innerHTML=`<b>${w.num}${lab[w.dir]}</b> ${esc(w.w.es)} <small>· ${w.a.length} ${l==="zh"?"caracteres":"letras"}</small>`;
    if(w.ok){$(".gm-bank").innerHTML=`<p class="gm-tip">Resuelta: ${W(w.w)}. Toca otra pista.</p>`;return}
    if(!st.bank||st.bank.k!==w.k){const fillers=shuffle(Array.from(new Set(words.flatMap(x=>x.a)).values()).filter(x=>!w.a.includes(x))).slice(0,3);st.bank={k:w.k,tiles:shuffle(w.a.concat(fillers)).map(ch=>({ch,used:false}))}}
    const free=w.cells.filter(i=>!cellMap[i].v).length;
    $(".gm-bank").innerHTML=`<div class="gm-tiles">${st.bank.tiles.map((t,j)=>`<button class="gm-lt" data-gm="cwl" data-j="${j}" ${t.used||!free?"disabled":""} lang="${l}">${esc(t.ch)}</button>`).join("")}</div>
      <div class="gm-rb"><button class="btn sec sm" data-gm="cwdel">Borrar</button><button class="btn sec sm" data-gm="cwhint">Pista</button></div>`}
  function check(){const w=words[st.sel];if(w.cells.some(i=>!cellMap[i].v))return;
    if(w.cells.every(i=>cellMap[i].v===cellMap[i].ch)){w.ok=true;SND.found();say(w.w.t);const [x,y]=center(cellEl(w.cells[w.cells.length>>1]));burst(x,y,null,14);
      words.forEach(o=>{if(!o.ok&&o.cells.every(i=>cellMap[i].v===cellMap[i].ch))o.ok=true});
      const n=words.filter(o=>o.ok).length;$(".gm-fd").textContent=n;
      if(n===words.length){paint();const secs=(Date.now()-st.t0)/1000|0;setTimeout(()=>results("cw",Math.max(10,260-secs-st.hints*12),`${words.length} palabras en ${secs} segundos.`,[...st.miss]),900);return}
      const nx=words.findIndex(o=>!o.ok);if(nx>=0)st.sel=nx;st.bank=null}
    else{SND.miss();st.miss.add(w.w);w.cells.forEach(i=>{const c=cellMap[i];if(!c.w.some(k=>k!==w.k&&words[k].ok))c.v=""});st.bank=null;w.cells.forEach(i=>{const e=cellEl(i);e.classList.add("bad");setTimeout(()=>e.classList.remove("bad"),350)})}
    paint()}
  st.selW=k=>{st.sel=k;st.bank=null;SND.flip();paint()};
  st.cell=i=>{const ks=cellMap[i].w;const k=ks.includes(st.sel)&&ks.length>1?ks[(ks.indexOf(st.sel)+1)%ks.length]:ks[0];st.selW(k)};
  st.letter=j=>{const w=words[st.sel],t=st.bank.tiles[j];if(!t||t.used)return;const i=w.cells.find(i=>!cellMap[i].v);if(i==null)return;cellMap[i].v=t.ch;t.used=true;SND.hit(2);paint();check()};
  st.del=()=>{const w=words[st.sel];const fil=w.cells.filter(i=>cellMap[i].v&&!cellMap[i].w.some(k=>k!==w.k&&words[k].ok));const i=fil[fil.length-1];if(i==null)return;
    const ch=cellMap[i].v;cellMap[i].v="";const t=st.bank.tiles.find(t=>t.used&&t.ch===ch);if(t)t.used=false;SND.flip();paint()};
  st.hint=()=>{const w=words[st.sel];if(w.ok)return;const i=w.cells.find(i=>cellMap[i].v!==cellMap[i].ch);if(i==null)return;
    if(cellMap[i].v){const t=st.bank.tiles.find(t=>t.used&&t.ch===cellMap[i].v);if(t)t.used=false}
    cellMap[i].v=cellMap[i].ch;const t=st.bank.tiles.find(t=>!t.used&&t.ch===cellMap[i].ch);if(t)t.used=true;st.hints++;SND.tick();paint();check()};
  paint();
}

/* ---------- eventos ---------- */
const PLAY={rain,mem,tf,ws,cw};Object.assign(G,{PLAY,GAMES,shell,results,pool,stop,SND,burst,floatTxt,center,party,W,say,uniq});
document.addEventListener("click",e=>{const b=e.target.closest("[data-gm]");if(!b)return;e.preventDefault();e.stopPropagation();const a=b.dataset.gm,st=G.st;
  if(a==="open")return G.open();if(a==="x")return close();if(a==="hub")return hub();if(a==="hjmode"){try{window.HJG&&HJG.setMode(b.dataset.v)}catch(e){window.__hc&&__hc(e)}return hub()}
  if(a==="play"){stop();SND.go();return PLAY[b.dataset.g]()}
  if(a==="say")return speak(b.dataset.t);
  if(!st)return;
  if(a==="rain")st.pick(+b.dataset.i);else if(a==="mem")st.flip(+b.dataset.k);else if(a==="tf")st.ans(+b.dataset.v);
  else if(a==="wsh")st.hint(+b.dataset.k);
  else if(a==="cwq")st.selW(+b.dataset.k);else if(a==="cwc")st.cell(+b.dataset.i);else if(a==="cwl")st.letter(+b.dataset.j);else if(a==="cwdel")st.del();else if(a==="cwhint")st.hint();
},true);
document.addEventListener("keydown",e=>{if(!G.el)return;if(e.key==="Escape"){close();return}const st=G.st;if(!st)return;
  if(st.g==="tf"&&(e.key==="ArrowLeft"||e.key==="ArrowRight"))st.ans(e.key==="ArrowRight"?1:0);
  if(st.g==="rain"&&/^[123]$/.test(e.key))st.pick(+e.key-1)});
document.addEventListener("visibilitychange",()=>{if(document.hidden&&G.st&&G.st.g==="rain"){/* pausa simple: termina la caída actual sin castigo */}});

/* ---------- entradas: inicio, práctica y final de lección ---------- */
const CARD=()=>`<button class="gm-entry" data-gm="open"><span class="gm-ei">${typeof charSVG==="function"?charSVG(((S.profile&&S.profile.av)|0)%4):""}</span><span><b>Juegos</b><small>Juegos con tus fallos, misiones de escena y jefes de unidad.</small></span><i>›</i></button>`;
const _r=render;render=function(){_r.apply(this,arguments);try{
  if(tab==="path"&&!lesson){const a=document.querySelector(".lr-cards")||document.querySelector(".hm-hero");if(a&&!document.querySelector(".gm-entry"))a.insertAdjacentHTML("afterend",CARD())}
  else if(tab==="lib"&&typeof libTab==="function"&&libTab()==="prac"){const h=document.querySelector(".phome");if(h&&!h.querySelector(".gm-entry"))h.insertAdjacentHTML("afterbegin",CARD())}
  else if(tab==="path"&&lesson){const s=lesson.steps[lesson.i];if(s&&s.k==="wrap"&&!document.querySelector(".gm-after")){const box=document.querySelector(".lr-can")||document.querySelector(".wrap")||document.querySelector(".stage");
    if(box)box.insertAdjacentHTML(box.classList.contains("lr-can")?"afterend":"beforeend",`<button class="gm-after" data-gm="open">¿Una partida rápida para fijar lo que aprendiste? <b>Juegos ›</b></button>`)}}
}catch(e){window.__hc&&__hc(e)}};
})();
