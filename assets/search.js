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
  // 띄어 쓴 낱말이 모두 들어 있는 글만 찾는다. 글 쪽의 띄어쓰기는 무시한다.
  var terms = query.split(/\s+/).filter(Boolean);
  if (!terms.length) {
    status.textContent = '검색어를 입력하세요.';
    return;
  }

  document.querySelector('#search-page-input').value = query;
  document.title = query + ' 검색 · ' + document.title.split(' · ').pop();
  status.textContent = '찾는 중…';

  // 글자 사이마다 공백을 허용한다: 홈서버 → 홈\s*서\s*버
  var patterns = terms.map(function (term) {
    return new RegExp(Array.from(term).map(function (char) {
      return char.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }).join('\\s*'), 'gi');
  });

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

  // 한 낱말이 나오는 자리들. 공백을 사이에 둔 일치(loose)는 낱말 첫머리에서 시작해야 하고,
  // 영문·숫자로 끝나면 낱말 끝이어야 한다. 그래야 RAG 가 "for agents" 에 걸리지 않는다.
  function find(pattern, text) {
    var ranges = [];
    var match;
    pattern.lastIndex = 0;
    while ((match = pattern.exec(text))) {
      var start = match.index;
      var end = start + match[0].length;
      var loose = /\s/.test(match[0]);
      if (loose && (/[\p{L}\p{N}]/u.test(text.charAt(start - 1)) || /[a-z0-9]{2}/i.test(text.slice(end - 1, end + 1)))) {
        pattern.lastIndex = start + 1;
        continue;
      }
      ranges.push({ start: start, end: end, loose: loose });
    }
    return ranges;
  }

  function findAll(text) {
    return patterns.reduce(function (all, pattern) {
      return all.concat(find(pattern, text));
    }, []).sort(function (a, b) {
      return a.start - b.start || b.end - a.end;
    });
  }

  function isExact(range) {
    return !range.loose;
  }

  // 제목에 있으면 맨 앞, 그다음 태그, 그다음 본문. 띄어쓰기가 다른 일치는 절반만 친다.
  // 점수가 같으면 최근 글부터.
  function score(post, order) {
    var content = decode(post.content).normalize('NFC');
    var title = post.title.normalize('NFC');
    var fields = [
      [title, 100],
      [(post.tags || []).join(', ').normalize('NFC'), 10],
      [content, 1]
    ];
    var total = 0;
    for (var i = 0; i < patterns.length; i++) {
      var best = 0;
      fields.forEach(function (field) {
        var ranges = find(patterns[i], field[0]);
        if (ranges.length) best = Math.max(best, ranges.some(isExact) ? field[1] : field[1] / 2);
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
    var ranges = findAll(content);
    var first = ranges.find(isExact) || ranges[0];
    var at = first ? first.start : 0;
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
    var at = 0;
    findAll(text).forEach(function (range) {
      if (range.start < at) return;
      parent.appendChild(document.createTextNode(text.slice(at, range.start)));
      parent.appendChild(element('mark')).textContent = text.slice(range.start, range.end);
      at = range.end;
    });
    parent.appendChild(document.createTextNode(text.slice(at)));
  }

  function element(tag, className) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    return node;
  }
})();
