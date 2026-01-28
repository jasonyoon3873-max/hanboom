document.addEventListener('DOMContentLoaded', () => {
  const players = [
    { id: 'p1', name: 'Kwon', x: 50, y: 10 },
    { id: 'p2', name: 'Lim',  x: 20, y: 40 },
    { id: 'p3', name: 'Jo',   x: 80, y: 40 },
    { id: 'p4', name: 'Park', x: 30, y: 70 },
    { id: 'p5', name: 'Kang', x: 70, y: 70 },
  ];

  players.forEach(p => {
    const el = document.querySelector(`.${p.id}`);
    if (!el) return;

    el.style.left = p.x + '%';
    el.style.top  = p.y + '%';
    el.innerText = p.name;
  });
});
