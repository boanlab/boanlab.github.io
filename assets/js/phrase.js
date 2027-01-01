// 짧은 문구를 의미 단위로 묶어, 줄이 바뀔 때 그 사이에서만 나뉘게 합니다. 세 사이트가 함께 씁니다.
(() => {
  const BLOCKS = 'h1,h2,h3,h4,p,li,dd,summary,.tt,.desc,.l,.news div,.fitem span,.q,.by,.fd,.pt';
  const SKIP = 'nav,.tools,.right,.btns,.cta,.sysmap,.map,.fgrid,.cols,.copy,.fbot,.chip,.step';
  const LONG = { ko: 170, en: 280 };
  // 절이 끝나는 곳에서 먼저 나누고, 그래도 길면 조사 뒤(KO_WEAK)에서 나눕니다.
  const KO_END = /(하고|되고|고|며|으면|라면|하면|려면|지만|는데|도록|때|위해|통해|대신|아니라|거나|뒤|[아어여해라]서|전에)$/;
  const KO_WEAK = /(에서|으로|부터|까지|에는|에서는|로는|에게|[을를은는이가])$/;
  const KO_GLUE = /^(싶|수|것|때|뒤|중|줄|만큼|있|없|않|대신|위해|통해|전에|및|·)/;
  const KO_MOD = /(있는|없는|하는|되는|쓰는|같은|다른|모든|어떤|위험한|실제|및|·|할|될|쓸)$/;
  const KO_NOT = /^(사고|보고|광고|참고|그리고|화면|측면|최고|그대로|바로|서로|새로|스스로|따로)$/;
  const KO_TOPIC = /^[A-Za-z][\w() .]*(은|는)$/;
  const EN_START = /^(and|or|but|so|that|which|who|with|without|for|from|into|in|on|at|by|to|under|over|through|when|where|while|as|than|instead|before|after|across|via|of)$/i;
  const size = w => w.reduce((n, x) => n + x.text.length + 1, 0);

  const words = box => {
    const out = [];
    let glue = false;
    const add = (node, text) => {
      if (glue && out.length && !out.at(-1).br) { out.at(-1).nodes.push(node); out.at(-1).text += text; } else out.push({ nodes: [node], text });
    };
    for (const n of [...box.childNodes]) {
      if (n.nodeType === 3) {
        for (const part of n.data.split(/([ \t\r\n]+)/)) {
          if (!part) continue;
          if (/^[ \t\r\n]+$/.test(part)) { glue = false; continue; }
          add(document.createTextNode(part), part); glue = true;
        }
      } else if (n.nodeType === 1) {
        if (n.tagName === 'BR') { out.push({ br: n }); glue = false; } else { add(n, n.textContent.trim()); glue = true; }
      }
    }
    return out;
  };

  const split = (list, min, tail, test) => {
    const out = [[]];
    list.forEach((w, i) => {
      const cur = out.at(-1);
      cur.push(w);
      const next = list[i + 1];
      if (next && size(cur) >= min && size(list.slice(i + 1)) >= tail && test(w, next, cur, list.slice(i + 1))) out.push([]);
    });
    return out;
  };
  const bare = w => w.text.replace(/[,'")\]]+$/, '');

  const clauses = (list, ko) => split(list, ko ? 9 : 22, ko ? 9 : 14, (w, next, cur, rest) => {
    if (/:$/.test(w.text)) return true;
    if (/,$/.test(w.text) && !rest.slice(0, 3).some(x => /,$/.test(x.text)) && !/^(and|or)$/.test(rest[1]?.text) && cur.length > 2) return true;
    if (ko) return (KO_END.test(bare(w)) && !KO_NOT.test(bare(w)) && !KO_GLUE.test(next.text)) || (cur.length > 1 && KO_TOPIC.test(bare(w)));
    return EN_START.test(next.text) && !EN_START.test(w.text);
  });
  const phrases = (list, ko) => (ko && size(list) > 14
    ? split(list, 7, 9, (w, next, cur) => cur.length > 1 && KO_WEAK.test(bare(w)) && !KO_MOD.test(bare(w)) && !KO_GLUE.test(next.text))
    : [list]);

  const span = nodes => {
    const s = document.createElement('span');
    s.className = 'ph';
    s.append(...nodes);
    return s;
  };
  const line = list => list.flatMap((w, i) => (i ? [document.createTextNode(' '), ...w.nodes] : w.nodes));

  const group = (box, ko) => {
    const list = words(box);
    if (list.filter(w => !w.br).length < 3) return;
    const parts = [[]];
    for (const w of list) {
      if (w.br) { parts.push(w.br, []); continue; }
      parts.at(-1).push(w);
      if (/[.?!]['")]?$/.test(w.text) && !/^(vs|Dr|Prof|etc|Inc|Dept|e\.g|i\.e)\.$/i.test(w.text)) parts.push([]);
    }
    const out = [];
    for (const part of parts) {
      if (!Array.isArray(part)) { out.push(part); continue; }
      if (!part.length) continue;
      const cs = clauses(part, ko).map(c => {
        const ps = phrases(c, ko);
        return ps.length > 1 ? span(ps.flatMap((q, i) => (i ? [document.createTextNode(' '), span(line(q))] : [span(line(q))]))) : span(line(c));
      });
      if (out.length) out.push(document.createTextNode(' '));
      out.push(cs.length > 1 ? span(cs.flatMap((c, i) => (i ? [document.createTextNode(' '), c] : [c]))) : cs[0]);
    }
    // 링크 뒤의 ↗ 표시가 혼자 다음 줄로 떨어지지 않게 마지막 묶음 안에 둡니다.
    const mark = getComputedStyle(box, '::after').content.replace(/^"|"$/g, '');
    box.replaceChildren(...out);
    if (mark.includes('↗')) {
      box.classList.add('ph-mark');
      let last = box;
      while (last.lastElementChild) last = last.lastElementChild;
      const i = document.createElement('i');
      i.className = 'ph-arrow'; i.setAttribute('aria-hidden', 'true'); i.textContent = '\u00a0↗';
      last.append(i);
    }
  };

  const run = root => {
    for (const el of (root || document).querySelectorAll(BLOCKS)) {
      if (el.closest(SKIP) || el.querySelector('.ph') || el.querySelector(BLOCKS)) continue;
      const inner = [...el.querySelectorAll('.ko,.en')];
      const boxes = inner.length ? inner : [el.children.length === 1 && el.firstElementChild.tagName === 'A' && el.firstElementChild.textContent.trim() === el.textContent.trim() ? el.firstElementChild : el];
      for (const box of boxes) {
        if (/flex|grid/.test(getComputedStyle(box).display)) continue;
        const text = box.textContent.trim(), ko = /[가-힣]/.test(text);
        if (text.length < (ko ? 12 : 20) || text.length > LONG[ko ? 'ko' : 'en']) continue;
        group(box, ko);
      }
    }
  };
  window.phrase = run;
  run();
})();
