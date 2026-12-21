'use strict';
let seed=Model.catalogue[0], wanted=[...seed.tags], platform='PC';
const cover=g=>`<img class="cover" alt="" src="docs/cover-${g.art}.svg">`;
const list=()=>Model.matches(seed.name,wanted,platform);
const settings=()=>choose('Platform','platform',['PC','Mac','Linux'],platform);
function render(){
  const results=list();
  if(page===0){
    show('Find a game by feel','Start with one title. Fine-tune the traits you want to keep.',
      pair(panel('Starting game',cover(seed)+choose('Title','seed',Model.catalogue.map(g=>g.name),seed.name)+
        '<h3>'+seed.name+'</h3><p>'+seed.summary+'</p>'),
      panel('Player preferences',settings()+'<h3>What do you enjoy?</h3>'+
        actions(...Model.tags.map(t=>`<button data-action="tag" data-value="${t}" aria-pressed="${wanted.includes(t)}">${t}</button>`))+
        '<p class="hint">Matches use the tags above. Playtime and ratings are available separately.</p>'+
        actions(go('View matches ('+results.length+')',1),button('Restore tags','restore')))));
  } else if(page===1){
    show('Closest matches',seed.name+' · '+platform+' · '+wanted.length+' selected tags',
      results.length?'<div class="cards">'+results.map(g=>panel('',cover(g)+
        pill(Math.round(g.score*100)+'% similarity')+'<h3>'+g.name+'</h3><p>'+g.summary+'</p>'+
        row('Shared tags',g.overlap.length+' / '+wanted.length)+'<p>'+g.overlap.join(' · ')+'</p>'+
        actions(button('Use as starting game','seed','',g.name)))).join('')+'</div>':
        panel('No matching games','<p>Choose at least one tag, or try another platform.</p>'),go('Edit preferences',0));
  } else {
    const games=Model.catalogue.filter(g=>g.platforms.includes(platform));
    show('Playtime and ratings','Compare all games available on the selected platform.',
      pair(panel('Average playtime',bars(games.map(g=>[g.name,g.hours,g.hours+' h']))+
        '<p>Long sessions and positive feedback measure different things. Review counts give the percentages context.</p>'),
        panel('Positive feedback',table(['Title','Positive','Reviews','Share'],games.map(g=>[
          g.name,g.likes,g.reviews,(100*g.likes/g.reviews).toFixed(1)+'%']))+cover(games[1]))),settings());
  }
}
function select(name){
  seed=Model.catalogue.find(g=>g.name===name);
  wanted=[...seed.tags];
}
function act(action,value){
  if(action==='tag') wanted=wanted.includes(value)?wanted.filter(t=>t!==value):wanted.concat(value);
  if(action==='restore') select(seed.name);
  if(action==='seed'){select(value);navigate(0);return;}
  render();
  if(action==='tag') el('[data-value="'+value+'"]')?.focus();
}
document.addEventListener('change',e=>{
  if(e.target.name==='seed') select(e.target.value);
  if(e.target.name==='platform') platform=e.target.value;
  render();
});

render();
