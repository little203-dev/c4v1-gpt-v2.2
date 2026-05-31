
const card = document.getElementById('heroCard1');
const display = document.getElementById('cardDisplay1');

const ranks = ['A','K','Q','J','T','9','8','7','6','5','4','3','2'];
const suits = ['♠','♥','♦','♣'];

let selectedRank = 'A';
let selectedSuit = '♠';

const rankWheel = document.getElementById('rankWheel');
const suitWheel = document.getElementById('suitWheel');

function vibrate(){
  if(navigator.vibrate){
    navigator.vibrate(8);
  }
}

function updateCard(){
  display.innerHTML = selectedRank + selectedSuit;

  if(selectedSuit === '♥' || selectedSuit === '♦'){
    display.classList.add('red');
  }else{
    display.classList.remove('red');
  }
}

function buildRankWheel(){
  ranks.forEach(rank=>{
    const item = document.createElement('div');
    item.className = 'wheel-item';
    item.innerText = rank;

    if(rank === selectedRank){
      item.classList.add('active');
    }

    item.addEventListener('click', (e)=>{
      e.stopPropagation();

      selectedRank = rank;
      refresh();
      updateCard();
      vibrate();
    });

    rankWheel.appendChild(item);
  });
}

function buildSuitWheel(){
  suits.forEach(suit=>{
    const item = document.createElement('div');
    item.className = 'wheel-item';

    if(suit === '♥' || suit === '♦'){
      item.classList.add('red-suit');
    }else{
      item.classList.add('black-suit');
    }

    item.innerText = suit;

    if(suit === selectedSuit){
      item.classList.add('active');
    }

    item.addEventListener('click', (e)=>{
      e.stopPropagation();

      selectedSuit = suit;
      refresh();
      updateCard();
      vibrate();
    });

    suitWheel.appendChild(item);
  });
}

function refresh(){
  document.querySelectorAll('#rankWheel .wheel-item').forEach(el=>{
    el.classList.toggle('active', el.innerText === selectedRank);
  });

  document.querySelectorAll('#suitWheel .wheel-item').forEach(el=>{
    el.classList.toggle('active', el.innerText === selectedSuit);
  });
}

card.addEventListener('click', ()=>{
  card.classList.toggle('expanded');
  vibrate();
});

function changeValue(id, delta){
  const el = document.getElementById(id);

  let value = parseInt(el.innerText);

  value += delta;

  if(value < 0){
    value = 0;
  }

  el.innerText = value + ' BB';

  vibrate();
}

buildRankWheel();
buildSuitWheel();
updateCard();

if('serviceWorker' in navigator){
  navigator.serviceWorker.register('./sw.js');
}
