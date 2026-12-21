'use strict';
const Model = (()=>{
  const catalogue=[
    ['Ember Ridge','Adventure|Exploration|Single player','PC|Linux',18,168,200,0,'Follow a mountain trail through an abandoned outpost.'],
    ['Lunar Drift','Adventure|Exploration|Single player','PC|Mac',12,108,120,1,'Explore a quiet lunar landscape at your own pace.'],
    ['Moss Valley','Puzzle|Exploration|Single player','PC|Mac|Linux',9,72,80,2,'Restore a forest through a series of small puzzles.'],
    ['Red Lantern','Adventure|Co-op|Strategy','PC|Linux',16,135,180,0,'Keep a mountain rescue crew together during a storm.'],
    ['Glass Harbour','Puzzle|Co-op|Strategy','PC|Mac',7,28,32,1,'Rebuild a harbour with a partner before the tide turns.'],
    ['Canopy Post','Strategy|Single player|Simulation','Mac|Linux',19,144,160,2,'Design a postal route through the treetops.']
  ].map(([name,tags,platforms,hours,likes,reviews,art,summary])=>
    ({name,tags:tags.split('|'),platforms:platforms.split('|'),hours,likes,reviews,art,summary}));
  const tags=[...new Set(catalogue.flatMap(g=>g.tags))];
  function matches(seed,preferences,platform){
    const wanted=new Set(preferences);
    if(!wanted.size) return [];
    return catalogue.filter(g=>g.name!==seed && g.platforms.includes(platform)).map(g=>{
      const overlap=g.tags.filter(t=>wanted.has(t));
      const score=overlap.length/Math.sqrt(g.tags.length*wanted.size);
      return {...g,overlap,score};
    }).filter(g=>g.score>0).sort((a,b)=>b.score-a.score||a.name.localeCompare(b.name));
  }
  return {catalogue,tags,matches};
})();
if (typeof module !== 'undefined') module.exports = Model;
