(() => {
'use strict';
const feature=[
 ['Watch YouTube together','Paste a YouTube link that supports embedded playback. Friends and family join the same room and follow the host’s play, pause, and seek controls.'],
 ['Talk in the room','Enable group voice to talk while a video or song plays. Voice is optional, so guests can watch without turning on their microphones.'],
 ['Recommendations based on listening','For You draws on recent listening, songs, and artists you return to. Surprise Me swaps a familiar suggestion for a discovery pick.'],
 ['Listen beyond YouTube','Audius and Jamendo provide music sources in the same app. Supported audio can continue when you lock the screen or switch apps, depending on the device and browser.'],
 ['Keep the session organized','Queue tracks for the room, save playlists, review recently played items, or switch to a karaoke session.']
];
function render(){
 return `<div class="hamroo-exhibit">
 <div class="hamroo-walkthrough">
 <div class="hamroo-preview"><div class="hamroo-preview-head"><p class="kicker">Room preview · Simulated</p><strong id="hamroo-preview-title">Watch together</strong></div>
  <div class="hamroo-player-preview" aria-label="Example synchronized room"><span class="hamroo-play-orb" aria-hidden="true">▶</span><span id="hamroo-preview-state">Host paused · Guests paused</span></div>
  <div class="hamroo-preview-actions"><button type="button" data-ham-action="play" aria-pressed="false">Play sample</button><button type="button" data-ham-action="voice" aria-pressed="false">Group voice off</button></div>
  <p id="hamroo-example-result" aria-live="polite">Press Play sample to see the guest states follow the host.</p>
 </div>
 <div class="hamroo-discovery"><p class="kicker">Discovery · Example choices</p><h4>Familiar or unexpected?</h4>
  <div role="group" aria-label="Example discovery mode"><button type="button" data-ham-discover="taste" aria-pressed="true">For You</button><button type="button" data-ham-discover="surprise" aria-pressed="false">Surprise Me</button></div>
  <strong id="hamroo-discovery-pick">More from an artist you replay</strong><p id="hamroo-discovery-copy" aria-live="polite">A starting point based on tracks and favourites in your listening history.</p>
 </div></div>
 <div class="hamroo-features">${feature.map(([heading,body])=>`<section><h4>${heading}</h4><p>${body}</p></section>`).join('')}</div>
 </div>`;
}
function mount(scope){
 const qs=s=>scope.querySelector(s), play=qs('[data-ham-action=play]'),voice=qs('[data-ham-action=voice]');
 if(!play||!voice)return;
 let playing=false,mic=false;
 const sync=()=>{
  play.setAttribute('aria-pressed',String(playing));voice.setAttribute('aria-pressed',String(mic));
  play.textContent=playing?'Pause sample':'Play sample';
  voice.textContent=mic?'Group voice on':'Group voice off';
  qs('.hamroo-preview').dataset.playing=String(playing);
  qs('#hamroo-preview-state').textContent=playing?'Host playing · Guests in sync':'Host paused · Guests paused';
  qs('#hamroo-example-result').textContent=mic?'Group voice is on in this illustration. Your microphone is not used.':playing?'The guests follow the host. Group voice is off.':'The host paused, so playback paused for the room.';
 };
 play.addEventListener('click',()=>{playing=!playing;sync();});
 voice.addEventListener('click',()=>{mic=!mic;sync();});
 const modes=[...scope.querySelectorAll('[data-ham-discover]')];
 for(const b of modes)b.addEventListener('click',()=>{
  const surprise=b.dataset.hamDiscover==='surprise';
  for(const other of modes)other.setAttribute('aria-pressed',String(other===b));
  qs('#hamroo-discovery-pick').textContent=surprise?'A discovery pick outside your usual rotation':'More from an artist you replay';
  qs('#hamroo-discovery-copy').textContent=surprise?'This example switches from a listening-history suggestion to discovery.':'A starting point based on tracks and favourites in your listening history.';
 });
}
window.hamrooExhibit={render,mount};
})();
