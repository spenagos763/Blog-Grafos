// Archivo JS pequeño para demo interactiva (toggle entre vistas)
document.addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('.toggle-view');
  buttons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const t = e.currentTarget.dataset.target;
      document.querySelectorAll('.view').forEach(v => v.style.display = 'none');
      document.getElementById(t).style.display = 'block';
    });
  });
  // Small BFS/DFS demo for a fixed example graph
  function sleep(ms){ return new Promise(resolve => setTimeout(resolve, ms)); }

  const demoAdj = {
    A: ['B','C'],
    B: ['A','C','D'],
    C: ['A','B','D'],
    D: ['B','C']
  };

  async function highlightOrder(order, containerId){
    const container = document.getElementById(containerId);
    if(!container) return;
    // reset
    container.querySelectorAll('.demo-node').forEach(n => n.classList.remove('active'));
    const log = container.querySelector('.demo-log');
    log.textContent = '';
    for(const node of order){
      const el = container.querySelector(`[data-node='${node}']`);
      if(el) el.classList.add('active');
      log.textContent += node + ' ';
      await sleep(650);
      if(el) el.classList.remove('active');
    }
  }

  function bfsDemo(start){
    const visited = new Set();
    const q = [start];
    visited.add(start);
    const order = [];
    while(q.length){
      const v = q.shift();
      order.push(v);
      for(const w of demoAdj[v] || []){
        if(!visited.has(w)){
          visited.add(w);
          q.push(w);
        }
      }
    }
    return order;
  }

  function dfsDemo(start){
    const visited = new Set();
    const order = [];
    function dfs(v){
      visited.add(v);
      order.push(v);
      for(const w of demoAdj[v] || []){
        if(!visited.has(w)) dfs(w);
      }
    }
    dfs(start);
    return order;
  }

  document.querySelectorAll('.run-bfs').forEach(btn => {
    btn.addEventListener('click', () => {
      const start = btn.dataset.start || 'A';
      const order = bfsDemo(start);
      highlightOrder(order, btn.dataset.target);
    });
  });

  document.querySelectorAll('.run-dfs').forEach(btn => {
    btn.addEventListener('click', () => {
      const start = btn.dataset.start || 'A';
      const order = dfsDemo(start);
      highlightOrder(order, btn.dataset.target);
    });
  });
});
