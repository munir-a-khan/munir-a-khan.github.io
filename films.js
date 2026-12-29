// Plain links open the MP4 directly on browsers without dialog support.
for(const link of document.querySelectorAll('[data-film]')){
  const dialog = document.getElementById(link.dataset.film);
  if (!dialog || typeof dialog.showModal !== 'function') continue;
  const player = dialog.querySelector('video');
  link.setAttribute('aria-haspopup','dialog');
  link.addEventListener('click', event => {
    if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||event.button!==0)return;
    event.preventDefault();
    document.querySelectorAll('video').forEach(v=>v.pause());
    dialog.showModal();
    dialog.scrollTop=0;
    document.dispatchEvent(new Event('filmchange'));
    player.play().catch(()=>{}); // Native controls remain available if autoplay is restricted.
  });
  dialog.querySelector('button').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click', e=>{
    if(e.target!==dialog)return;
    const r=dialog.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
  });
  dialog.addEventListener('close',()=>{
    player.pause();
    dialog.querySelector('details').open=false;
    link.focus({preventScroll:true});
    document.dispatchEvent(new Event('filmchange'));
  });
}
