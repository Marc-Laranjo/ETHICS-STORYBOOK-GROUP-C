const API='https://script.google.com/macros/s/AKfycbxmf5VW4u8jG5n7Ce_WqnrP9ElbztLqm9stfWQ6xiRspEg5YuUU8Wp3wv0cA9ylbTxRPA/exec';
const A1='Act I: Preparing for the Storm',A2='Act II: Into the Fire',A3='Act III: The Final Showdown';
const S={
S1:{
  a:A1,
  t:'The Cabin in the Woods'
  g:
  steps:[
    'November 1995. Rain hammers a cabin near the Czech border. Tenma cleans a pistol under an oil lamp.',
    'Nine years ago he saved a dying boy, Johan Liebert, instead of the mayor. Now that boy leaves bodies and burned buildings across Germany, and Tenma takes the blame.',
    'Bernhardt drops a folder on the table. “Johan’s money trail ends in a Frankfurt warehouse district. Tonight his thugs burn the block to destroy the evidence.” Dieter and Ayse, who holds the stolen account book, are there. Inspector Lunge is already driving to Frankfurt with a corrupt captain.',
    'Bernhardt slides over a sniper rifle and fake IDs. “Four hours, Doc. Decide what kind of man walks into that fire before you start the car.”'
  ],
  x:`November 1995. Rain hammers a cabin near the Czech border. Tenma cleans a pistol under an oil lamp.\n\nNine years ago he saved a dying boy, Johan Liebert, instead of the mayor. Now that boy leaves bodies and burned buildings across Germany, and Tenma takes the blame.\n\nBernhardt drops a folder on the table. “Johan’s money trail ends in a Frankfurt warehouse district. Tonight his thugs burn the block to destroy the evidence.” Dieter and Ayse, who holds the stolen account book, are there. Inspector Lunge is already driving to Frankfurt with a corrupt captain.\n\nBernhardt slides over a sniper rifle and fake IDs. “Four hours, Doc. Decide what kind of man walks into that fire before you start the car.”`,
  c:[
    ['Leave the rifle. Pack bandages and surgical tools: you will save lives, not take them.','S2A',2],
    ['Take the rifle. Stopping Johan may mean killing him first.','S2B',-2],
    ['Take the fake IDs, cash and border maps. Break the law to rescue the witnesses.','S2C',0]
  ]
},
S2A:{a:A1,t:'The Highway Roadblock',x:`11:40 PM, Highway A3. Blue lights flash in the fog: Lunge has stopped every car. Just past the roadblock a fuel truck has crushed its cab, trapping the driver while two young officers fight a jammed door. Lunge watches the traffic from under an umbrella, fifty yards away.`,
c:[['Run to the truck and save the driver, even if Lunge recognizes you.','S3A',3],['Hide the car in the woods and steal a repair van to slip past unseen.','S3B',0]]},
S2B:{a:A1,t:'The Rooftop Watch',x:`12:15 AM, Frankfurt. From a wet factory roof you watch black smoke rise from the building where Ayse and Dieter hide. Through the scope: a hired gunman on a water tower aims at the basement door where Ayse leads twenty neighbors out, and across the road Johan stands under a streetlamp, smiling as the fire burns.`,
c:[['Keep the scope on Johan and wait for a clear shot, whatever the crossfire costs.','S3C',-3],['Shoot out the streetlamp to blind the gunman, leave the rifle and climb down to help.','S3D',2]]},
S2C:{a:A1,t:'The Underground Tunnels',x:`12:05 AM, beneath Frankfurt station. Your fake IDs and Bernhardt’s maps get you through the old water tunnels, where you corner Karl, one of Johan’s runners, carrying cash and passports. He pulls a knife, then recognizes you. “Dr. Tenma... I didn’t know Johan would burn the building with kids inside. I only wanted money for my sick sister!”`,
c:[['Promise to treat his sister if he gives you the radio codes and passports, and smuggle the neighborhood out together.','S3E',1],['Take the passports, smash his pager and go on alone, trusting no one.','S3F',-1]]},
S3A:{a:A2,t:'Saving a Stranger',x:`You free the driver’s leg with a crowbar and a surgical knife and stop his bleeding just before the fuel ignites. The young officers recognize Germany’s most wanted man saving a stranger. One steps in front of Lunge to block his view and whispers, “Run, Doc.” In the burning warehouse you hear Dieter shout, beside a wounded arsonist pinned under a steel beam.`,
c:[['Run into the fire for Dieter and operate on the arsonist, though Lunge’s cars are pulling up.','S4A',2],['Help Dieter lead the neighbors out the back alley and treat the injured in the open.','S4D',2]]},
S3B:{a:A2,t:'Moving Like a Ghost',x:`You ditch the car and slip through smoky alleys as explosions shake the warehouses. Dieter is hiding outside the basement shelter, guarding Ayse and the account book, while corrupt police smash the front gate to arrest the undocumented neighbors.`,
c:[['Burn the account book so Johan’s killers stop hunting Ayse, then vanish alone.','S4C',-1],['Treat the burned neighbors, then lead Dieter, Ayse and the book through the storm drains to expose the police.','S4E',2]]},
S3C:{a:A2,t:'Finger on the Trigger',x:`Lunge’s armored vans block your shot just as the gunman aims at Ayse and Dieter. One bullet into the lead van’s engine will scatter the police and buy two seconds to shoot Johan, but the gunfire will trap the neighbors in a crossfire.`,
c:[['Pull the trigger: the van, the gunman, then Johan.','S4B',-4],['Unload the rifle and drop it. Trading innocent lives like numbers makes you like Johan. Run down to help.','S4D',3]]},
S3D:{a:A2,t:'In the Dark',x:`Two quiet shots kill the streetlamps and the gunman loses his aim. You leave the rifle and climb down into a smoky alley where corrupt police shoot blindly toward the basement exit where Ayse, Dieter and twenty neighbors are trapped.`,
c:[['Walk into the street with your hands up and treat a bleeding young officer.','S4D',2],['Gather Ayse, Dieter and the book and lead everyone into the storm drains toward Belgium.','S4E',1]]},
S3E:{a:A2,t:'The Escape Plan',x:`Karl’s codes and passports get you into Ayse’s locked basement. Boots pound the stairs: paid-off cops are breaking down the steel door to take the account book. Ayse clutches it. “If they take this, the government will erase us!”`,
c:[['Smuggle everyone across the border with the passports and send the book to Berlin’s newspapers.','S4E',1],['Give Ayse the passports, burn the book so the killers stop chasing them, and walk away alone.','S4C',-1]]},
S3F:{a:A2,t:'No Rules, No Masters',x:`Karl’s passports carry you past both the police and Johan’s gunmen. On the burning lower floor Dieter is dragging a trapped boy from a falling beam while a wounded arsonist bleeds out nearby.`,
c:[['Stop the bleeding, get the children out through the tunnels and vanish with the passports.','S4C',0],['Stay with the arsonist until the ambulance comes, even if Lunge arrests you.','S4A',3]]},
S4A:{a:A3,t:'A Doctor’s Promise',x:`Smoke fills the warehouse as you pinch the arsonist’s torn vessel shut. “Leave him!” Dieter shouts from the back door, where he has led the children to safety. “Lunge is right outside!” Police flashlights cut through the smoke. You do not leave.`,
c:[['Keep pressure on the wound until the paramedics take over, and let Lunge cuff you.','EA',2],['When the paramedics rush in, slip away into the smoke and disappear.','EC',-1]]},
S4B:{a:A3,t:'The Cold Choice',x:`The first bullet wrecks the van’s engine, the second drops the gunman, the third hits Johan in the chest. Lunge’s squad, thinking they are under attack, fire wildly into the alley and hit two officers and an elderly neighbor before Ayse drags Dieter and the children into the subway tunnel.`,
c:[['Leave the rifle on the roof and vanish into the rain, carrying the guilt.','EB',-1]]},
S4C:{a:A3,t:'Walking Away Free',x:`Sunrise over southern Germany. Fake passports in your coat, your old life in the ashes of Frankfurt, you ride a freight train toward the mountains. Nobody aboard knows the name Dr. Kenzo Tenma, or Lunge’s posters, or Johan’s games.`,
c:[['Throw the stolen gun and your hospital ID into a river and get off in a quiet mountain village.','EC',0]]},
S4D:{a:A3,t:'Standing in the Middle',x:`Unarmed and soaked, you kneel beside a wounded young officer while Lunge’s squad aims at your chest. You bandage him calmly in front of his shocked partners. Seeing the “killer” risk his life for one of them, the officers lower their guns long enough for Ayse and Dieter to slip away.`,
c:[['Disappear into the grateful crowd that blocks the street against Lunge.','ED',1]]},
S4E:{a:A3,t:'Exposing the Truth',x:`Before sunrise you guide Ayse, Dieter and twenty neighbors across the Belgian border with fake medical travel papers and hand the account book to human-rights groups and Berlin’s top reporters. By morning, sirens echo outside government buildings in Bonn as the scandal hits every screen in the country.`,
c:[['Stand beside Dieter on a train platform above the Rhine as crowds demand answers.','EE',2]]},
EA:{t:'Ending A: The Unbroken Oath',s:'Absolute Duty',x:`Handcuffs click shut as Lunge walks through the clearing smoke. Three months later Tenma sits in a Munich cell. The papers call him a killer, the medical board takes his license, and Johan walks free in Düsseldorf, planning his next murders.\n\nThe chaplain asks if he regrets saving a hired arsonist. Tenma replies: “Every life is equal. A doctor does not break that rule, not even for the devil.” He loses his freedom and fails to stop Johan, but his code stays unbroken.`},
EB:{t:'Ending B: The Heavy Price',s:'Greater Good',x:`Six months later Germany’s crime network collapses without Johan’s mind to hold it together. Hundreds of people are quietly saved from his plans.\n\nIn a dark Prague apartment at 3:00 AM, Tenma stares at his shaking hands in a cracked mirror. The monster is dead, but he still hears the gunfire in the alley and sees the faces of the innocent people lost to the crossfire.`},
EC:{t:'Ending C: His Own Person',s:'Self-Defined Path',x:`In a mountain village where nobody knows his name, Tenma rents a room above a bakery and opens an unlicensed clinic for travelers, workers and outcasts.\n\nHe is no longer the star surgeon or Fugitive Suspect #409, and no longer anyone’s hero. Free of labels, laws and expectations, he walks into the crisp mountain air answering to no one and owning every choice he makes.`},
ED:{t:'Ending D: The Kind Heart',s:'Humane Physician',x:`When Lunge pushes through the crowd, no neighbor or young officer will say which way the doctor ran.\n\nGermany is still corrupt and Johan still hides in the shadows. But as Tenma travels toward Hamburg, a network of orphans, nurses, reformed criminals, street cops and immigrant families shelters him at every mile, proof that kindness inspires a loyalty no badge can buy.`},
EE:{t:'Ending E: Changing the System',s:'Social Reformer',x:`By sunrise, front pages from Berlin to Bonn share one headline: SECRET GOVERNMENT EXPERIMENTS EXPOSED. Two ministers resign, Frankfurt’s corrupt station is shut down, and street protests force new laws protecting undocumented immigrants and forgotten orphans.\n\nOn paper Tenma is still an outlaw who broke the law to tell the truth. Beside Dieter above the Rhine, he watches thousands march for justice, knowing that when a government fails its weakest people, justice means rewriting the rules from the bottom up.`}
};


const $=id=>document.getElementById(id);
let st,cur,timer,skip;


const fig=(x,s=1)=>`<svg viewBox="0 0 120 150" aria-hidden="true"><g transform="translate(60 150) scale(${s}) translate(-60 -150)"><path d="M15 150Q20 100 60 98Q100 100 105 150Z" fill="#111"/><circle cx="60" cy="68" r="28" fill="#efece2" stroke="#111" stroke-width="4"/>${x}</g></svg>`;
const EYES='<path d="M46 70h10M66 70h10" stroke="#111" stroke-width="3"/>';
const HAIR='<path d="M32 62Q35 36 60 38Q88 36 88 62Q70 48 32 62Z" fill="#111"/>';
const CAST=[
['Dr. Kenzo Tenma','The Fugitive Surgeon','Once Germany’s top brain surgeon, now a wanted man with a worn medical bag. He saved a dying boy named Johan. Is it his job to stop what that boy became?',fig(HAIR+EYES+'<rect x="70" y="116" width="40" height="30" rx="4" fill="#efece2" stroke="#111" stroke-width="3"/><path d="M90 124v14M83 131h14" stroke="#c2272d" stroke-width="4"/>')],
['Johan Liebert','The Boy He Saved','Quiet, polite, harmless-looking. He never pulls a trigger himself. His words do the killing.',fig('<path d="M32 62Q35 36 60 38Q88 36 88 62" fill="none" stroke="#111" stroke-width="3"/><path d="M48 82q12 8 24 0" fill="none" stroke="#111" stroke-width="2.5"/>')],
['Inspector Lunge','The Relentless Detective','A federal detective with a photographic memory who taps his notes into the air. He believes Johan is an invention, and hunts Tenma without rest.',fig(HAIR+EYES+'<path d="M96 40l8-8M100 54h12M96 68l8 8" stroke="#c2272d" stroke-width="3"/>')],
['Hugo Bernhardt','The Old Soldier','A retired soldier in a cabin near the Czech border. He taught Tenma to shoot. Hesitation, he says, gets good people killed.',fig(EYES+'<path d="M70 50l12 26" stroke="#111" stroke-width="3"/><path d="M60 86h28" stroke="#111" stroke-width="3"/><circle cx="90" cy="86" r="3" fill="#c2272d"/>')],
['Dieter','The Orphan','Ten years old, escaped a cruel orphanage that tried to erase children’s feelings. He reminds Tenma that innocents are worth saving.',fig(HAIR+'<circle cx="49" cy="70" r="4" fill="#111"/><circle cx="71" cy="70" r="4" fill="#111"/>',.8)],
['Ayse','The Neighborhood Leader','Fearless leader of a Turkish immigrant neighborhood in Frankfurt. She holds the stolen account book that exposes Johan’s backers.',fig('<path d="M30 66Q32 34 60 36Q90 34 90 66Q75 52 30 66Z" fill="#2f6f6a"/>'+EYES+'<rect x="42" y="116" width="36" height="30" fill="#c2272d" stroke="#111" stroke-width="3"/>')]
];


function castPage(i){
  $('intro').classList.add('hide');
  const c=$('cast');c.classList.remove('hide');
  if(i>=CAST.length){begin();return}
  const [n,r,d,art]=CAST[i];
  c.innerHTML=`<span class="tag">Cast ${i+1} of ${CAST.length}</span><div class="card"><div class="portrait">${art}</div><div><h2>${n}</h2><div class="role">${r}</div><p>${d}</p></div></div><button onclick="castPage(${i+1})">${i+1<CAST.length?'Next':'Start the story'}</button><button class="ghost" onclick="begin()">Skip introductions</button>`;
  window.scrollTo(0,0);
}


function begin(){
  st={score:0,hist:[]};
  ['intro','cast'].forEach(i=>$(i).classList.add('hide'));
  $('game').classList.remove('hide');
  $('log').innerHTML='';
  show('S1');
}


function meter(){
  const s=Math.max(-10,Math.min(10,st.score));
  $('mark').style.left=((s+10)/20*100)+'%';
  $('mlabel').textContent=st.score<=-4?'Ruthless':st.score>=4?'Compassionate':'Conflicted';
}


function type(el,text,done){
  clearInterval(timer);el.textContent='';
  const fast=matchMedia('(prefers-reduced-motion:reduce)').matches;
  let i=0;
  const finish=()=>{clearInterval(timer);el.textContent=text;el.onclick=null;done()};
  if(fast){finish();return}
  el.onclick=finish;
  timer=setInterval(()=>{i+=2;el.textContent=text.slice(0,i);if(i>=text.length)finish()},16);
}


async function ai(p){
  try{
    const c=new AbortController();setTimeout(()=>c.abort(),25000);
    const r=await fetch(API,{method:'POST',body:JSON.stringify(p),signal:c.signal});
    return ((await r.json()).result||'').replace(/\*\*/g,'').trim();
  }catch(e){return ''}
}


function renderChoices(sc){
  sc.c.forEach(([label,next,d])=>{
    const b=document.createElement('button');
    b.textContent=label;
    b.onclick=()=>{
      st.score+=d;st.hist.push(label);
      const li=document.createElement('li');li.textContent=label;$('log').appendChild(li);
      show(next,label);
    };
    $('choices').appendChild(b);
  });
}

function renderSteps(sc,idx=0){
  $('choices').innerHTML='';
  const item=sc.steps[idx];
  const text=typeof item==='string'?item:item.x;
  const art=typeof item==='string'?sc.g:(item.g||sc.g);
  const isLast=idx>=sc.steps.length-1;
  setArt(art);
  type($('story'),text,()=>{
    if(isLast){
      renderChoices(sc);
    }else{
      const b=document.createElement('button');
      b.textContent='Next';
      b.onclick=()=>renderSteps(sc,idx+1);
      $('choices').appendChild(b);
    }
  });
}

function setArt(src){
  const el=$('scene-art');
  if(!el)return;
  el.innerHTML=src?`<img src="${src}" alt="" loading="lazy">`:'';
}

function show(id,choice){
  cur=id;
  const sc=S[id],end=id[0]==='E';
  $('act').textContent=end?'Epilogue':sc.a;
  $('title').textContent=sc.t;
  $('sub').textContent=sc.s||'';
  $('bridge').textContent='';$('choices').innerHTML='';
  setArt(Array.isArray(sc.steps)&&sc.steps.length?null:sc.g);
  meter();window.scrollTo(0,0);

  if(Array.isArray(sc.steps)&&sc.steps.length){
    renderSteps(sc,0);
  }else{
    type($('story'),sc.x,()=>{
      if(end){
        const b=document.createElement('button');
        b.textContent='Play again';b.onclick=begin;$('choices').appendChild(b);
        $('sub').textContent+=' | Final conscience score: '+st.score;
      }else{
        renderChoices(sc);
      }
    });
  }

  const p=end?{mode:'epilogue',title:sc.t,score:st.score,history:st.hist}
            :choice?{mode:'bridge',choice,title:sc.t,score:st.score}:null;
  if(p)ai(p).then(t=>{if(t&&cur===id)$('bridge').textContent=t});
}