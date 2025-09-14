// ====== Simple LocalStorage Auth (Demo) ======
(function(){
  const formLogin = document.getElementById('login-form');
  const formRegister = document.getElementById('register-form');
  const msg = document.getElementById('msg');

  function saveUsers(users){ localStorage.setItem('users', JSON.stringify(users)); }
  function loadUsers(){ try { return JSON.parse(localStorage.getItem('users')) || []; } catch(e){ return []; } }

  function setSession(user){
    localStorage.setItem('sessionUser', JSON.stringify({username:user.username, name:user.name||''}));
  }

  if(formRegister){
    formRegister.addEventListener('submit', (e)=>{
      e.preventDefault();
      const fd = new FormData(formRegister);
      const user = {
        name: (fd.get('name')||'').strip ? fd.get('name').strip() : String(fd.get('name')||'').trim(),
        username: String(fd.get('username')||'').trim(),
        password: String(fd.get('password')||'').trim()
      };
      if(!user.username || !user.password){ msg.textContent='نام کاربری و رمز لازم است.'; return; }
      const users = loadUsers();
      if(users.find(u=>u.username===user.username)){ msg.textContent='این نام کاربری قبلاً ثبت شده.'; return; }
      users.push(user); saveUsers(users);
      setSession(user);
      msg.textContent='ثبت‌نام موفق! در حال انتقال...';
      setTimeout(()=> location.href='index.html', 800);
    });
  }

  if(formLogin){
    formLogin.addEventListener('submit', (e)=>{
      e.preventDefault();
      const fd = new FormData(formLogin);
      const username = String(fd.get('username')||'').trim();
      const password = String(fd.get('password')||'').trim();
      const users = loadUsers();
      const user = users.find(u=>u.username===username && u.password===password);
      if(!user){ msg.textContent='نام کاربری یا رمز اشتباه است.'; return; }
      setSession(user);
      msg.textContent='ورود موفق! در حال انتقال...';
      setTimeout(()=> location.href='index.html', 600);
    });
  }
})();
