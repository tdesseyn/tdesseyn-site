/* desktop browsers can't open sms: links (dead click). send them to the taybot page, or copy the number when already there */
(function(){
  var touch = ('ontouchstart' in window) || navigator.maxTouchPoints > 0 || /iphone|ipad|android|mobile/i.test(navigator.userAgent);
  if (touch) return;
  var onTaybot = /\/taybot(\.html)?\/?$/.test(location.pathname);
  document.querySelectorAll('a[href^="sms:"]').forEach(function(a){
    a.addEventListener('click', function(e){
      e.preventDefault();
      if (!onTaybot) { location.href = '/taybot.html'; return; }
      var n = '(628) 246-5885';
      if (navigator.clipboard) navigator.clipboard.writeText(n).catch(function(){});
      alert('text taybot from your phone: ' + n + ' (copied)');
    });
  });
})();
