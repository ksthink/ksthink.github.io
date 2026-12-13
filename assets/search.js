// 상단바 검색 팝업과 검색 결과 페이지(/search/?q=검색어).
(function () {
  var dialog = document.querySelector('.search-dialog');
  var openButton = document.querySelector('.nav-search');

  openButton.addEventListener('click', function () {
    dialog.showModal();
    dialog.querySelector('.search-input').select();
  });
  dialog.querySelector('.search-close').addEventListener('click', function () {
    dialog.close();
  });
  // 창 바깥(배경)을 누르면 닫는다. 안쪽은 .search-dialog-body 가 덮고 있다.
  dialog.addEventListener('click', function (event) {
    if (event.target === dialog) dialog.close();
  });

  var results = document.querySelector('.search-results');
  if (!results) return;

  var status = document.querySelector('.search-status');
  var query = (new URLSearchParams(location.search).get('q') || '').normalize('NFC').trim();
  // 띄어 쓴 낱말이 모두 들어 있는 글만 찾는다.
  var terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) {
    status.textContent = '검색어를 입력하세요.';
    return;
  }

  document.querySelector('#search-page-input').value = query;
  document.title = query + ' 검색 · ' + document.title.split(' · ').pop();
  status.textContent = '찾는 중…';

  var pattern = new RegExp('(' + terms.slice().sort(function (a, b) {
    return b.length - a.length;
  }).map(function (term) {
    return term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }).join('|') + ')', 'gi');

  fetch(results.dataset.index).then(function (response) {
    if (!response.ok) throw new Error(response.status);
    return response.json();
  }).then(function (posts) {
    var found = posts.map(score).filter(Boolean).sort(function (a, b) {
      return b.score - a.score || a.order - b.order;
    });
    status.textContent = found.length
      ? '‘' + query + '’ 검색 결과 ' + found.length + '개'
      : '‘' + query + '’에 맞는 글이 없습니다.';
    found.forEach(function (item) {
      results.appendChild(render(item));
    });
  }).catch(function () {
    status.textContent = '검색 목록을 불러오지 못했습니다. 잠시 뒤 다시 시도해 주세요.';
  });

  // 제목에 있으면 맨 앞, 그다음 태그, 그다음 본문. 점수가 같으면 최근 글부터.
  function score(post, order) {
    var content = decode(post.content).normalize('NFC');
    var title = post.title.normalize('NFC');
    var fields = [
      [title.toLowerCase(), 100],
      [(post.tags || []).join(' ').normalize('NFC').toLowerCase(), 10],
      [content.toLowerCase(), 1]
    ];
    var total = 0;
    for (var i = 0; i < terms.length; i++) {
      var best = 0;
      fields.forEach(function (field) {
        if (field[0].indexOf(terms[i]) !== -1) best = Math.max(best, field[1]);
      });
      if (!best) return null;
      total += best;
    }
    return { title: title, url: post.url, date: post.date, content: content, score: total, order: order };
  }

  // 색인의 본문에는 &lt; 같은 HTML 표기가 남아 있다.
  function decode(text) {
    var area = document.createElement('textarea');
    area.innerHTML = text;
    return area.value;
  }

  function excerpt(content) {
    var at = content.search(pattern);
    var start = at > 60 ? at - 60 : 0;
    var end = start + 200;
    return (start ? '… ' : '') + content.slice(start, end).trim() + (end < content.length ? ' …' : '');
  }

  function render(item) {
    var link = element('a', 'catalogue-item');
    link.href = item.url;
    link.appendChild(element('time', 'catalogue-time')).textContent = item.date;
    highlight(link.appendChild(element('h2', 'catalogue-title')), item.title);
    link.appendChild(element('div', 'catalogue-line'));
    highlight(link.appendChild(element('p')), excerpt(item.content));
    return link;
  }

  function highlight(parent, text) {
    // 괄호로 묶은 정규식으로 나누면 홀수 번째가 검색어다.
    text.split(pattern).forEach(function (part, i) {
      parent.appendChild(i % 2 ? element('mark') : document.createTextNode('')).textContent = part;
    });
  }

  function element(tag, className) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    return node;
  }
})();
