(function(){
  document.querySelectorAll('details.more').forEach(function(d){
    var loaded = false;
    d.addEventListener('toggle', function(){
      if (!d.open || loaded) return;
      loaded = true;
      var box = d.querySelector('.more-body');
      fetch(d.dataset.src).then(function(r){
        if (!r.ok) throw new Error(r.status);
        return r.text();
      }).then(function(html){
        var doc = new DOMParser().parseFromString(html, 'text/html');
        var wrap = doc.querySelector('.wrap');
        if (!wrap) throw new Error('no content');
        wrap.querySelectorAll('.pager').forEach(function(e){ e.remove(); });
        box.innerHTML = wrap.innerHTML;
      }).catch(function(){
        loaded = false;
        box.textContent = '상세 내용을 불러오지 못했어요. 잠시 후 다시 눌러 주세요.';
      });
    });
  });
})();
