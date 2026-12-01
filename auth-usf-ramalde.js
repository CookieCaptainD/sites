(function(){
  var PWD = 'Contas.2026', KEY = 'usf-ramalde-auth';
  try { if (sessionStorage.getItem(KEY) === '1') return; } catch (e) {}
  function start() {
    var style = document.createElement('style');
    style.textContent = [
      '#auth-gate{position:fixed;inset:0;z-index:99999;background:#12212d !important;opacity:1 !important;backdrop-filter:none !important;color:#E8EDF2;display:flex;align-items:center;justify-content:center;padding:24px;font:16px/1.5 system-ui,sans-serif;color-scheme:dark}',
      '#auth-gate .caixa{width:100%;max-width:360px;background:#141C26;border:1px solid #2A3B49;border-top:3px solid #025688;padding:28px;border-radius:4px}',
      '#auth-gate h2{margin:0 0 6px;font-size:22px}#auth-gate p{margin:0 0 16px;color:#A7B8C4;font-size:14px}',
      '#auth-gate input{width:100%;padding:12px;border:1px solid #2A3B49;background:#0B1119;color:#E8EDF2;font:inherit;margin-bottom:12px}',
      '#auth-gate button{width:100%;padding:12px;border:0;background:#025688;color:#fff;font-weight:650;cursor:pointer}',
      '#auth-gate .erro{color:#F0A560;font-size:13px;margin-top:10px;min-height:1em}',
      'body.auth-locked{overflow:hidden}'
    ].join('');
    document.head.appendChild(style);
    var gate = document.createElement('div');
    gate.id = 'auth-gate';
    gate.innerHTML = '<div class="caixa"><h2>Acesso restrito</h2><p>USF Ramalde. Introduz a palavra-passe.</p><input type="password" id="auth-pwd" autocomplete="off" aria-label="Palavra-passe"><button id="auth-go" type="button">Entrar</button><div class="erro" id="auth-erro"></div></div>';
    document.body.appendChild(gate);
    document.body.classList.add('auth-locked');
    var inp = gate.querySelector('#auth-pwd'), err = gate.querySelector('#auth-erro');
    function tentar(){
      if (inp.value === PWD) { try { sessionStorage.setItem(KEY, '1'); } catch (e) {} gate.remove(); document.body.classList.remove('auth-locked'); }
      else { err.textContent = 'Palavra-passe incorreta.'; inp.select(); }
    }
    gate.querySelector('#auth-go').addEventListener('click', tentar);
    inp.addEventListener('keydown', function(e){ if (e.key === 'Enter') tentar(); });
    inp.focus();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
