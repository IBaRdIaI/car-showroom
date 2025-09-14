// ====== Shared JS (login state, filters, sorting) ======
(function(){
  // Navbar user greeting & logout
  const userSlot = document.querySelector('[data-user-slot]');
  const logoutBtn = document.querySelector('[data-logout]');
  const userJson = localStorage.getItem('sessionUser');
  if(userJson && userSlot){
    const u = JSON.parse(userJson);
    userSlot.textContent = 'سلام، ' + (u.name || u.username);
    if(logoutBtn){ logoutBtn.style.display = 'inline-block'; }
  }else if(userSlot){
    userSlot.innerHTML = '<a href="login.html">ورود</a>';
  }
  if(logoutBtn){
    logoutBtn.addEventListener('click', (e)=>{
      e.preventDefault();
      localStorage.removeItem('sessionUser');
      location.href = 'index.html';
    });
  }

  // Cars filtering/sorting if present
  const q = document.querySelector('[data-search]');
  const sortSel = document.querySelector('[data-sort]');
  const cards = Array.from(document.querySelectorAll('[data-card]'));
  function normalize(str){ return (str||'').toString().toLowerCase(); }
  function apply(){
    const term = normalize(q ? q.value : '');
    const sortKey = sortSel ? sortSel.value : 'name';
    let list = cards.map(c=>({el:c, name: normalize(c.querySelector('h3').textContent), price: parseFloat(c.dataset.price||'0'), hp: parseInt(c.dataset.hp||'0')}));

    // filter
    list.forEach(item=>{
      const show = !term || item.name.includes(term);
      item.el.style.display = show? '' : 'none';
    });

    // sort
    const visible = list.filter(i => i.el.style.display !== 'none');
    visible.sort((a,b)=>{
      if(sortKey==='price-asc') return a.price - b.price;
      if(sortKey==='price-desc') return b.price - a.price;
      if(sortKey==='hp-desc') return b.hp - a.hp;
      // default name
      return a.name.localeCompare(b.name);
    });
    const grid = document.querySelector('.grid');
    if(grid){
      visible.forEach(i=> grid.appendChild(i.el));
    }
  }
  if(q){ q.addEventListener('input', apply); }
  if(sortSel){ sortSel.addEventListener('change', apply); }
  apply();
})();
