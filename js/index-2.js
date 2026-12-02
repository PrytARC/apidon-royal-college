
(function(){
  var banner = document.getElementById('admission-banner');
  var spacer = document.getElementById('admission-banner-spacer');
  if (!banner) return;
  var closed = sessionStorage.getItem('arcBannerClosed') === '1';

  function layout(){
    var h = closed ? 0 : banner.offsetHeight;
    document.documentElement.style.setProperty('--banner-h', h + 'px');
    if (spacer) spacer.style.height = h + 'px';
  }

  if (closed){
    banner.style.display = 'none';
  } else {
    document.getElementById('admission-banner-close').addEventListener('click', function(){
      banner.style.display = 'none';
      sessionStorage.setItem('arcBannerClosed', '1');
      layout();
    });
  }

  layout();
  window.addEventListener('resize', layout);
})();
