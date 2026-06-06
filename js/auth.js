function requireAuth() {
    const token = localStorage.getItem('token');
    if (!token) {
        const loginPath = window.location.pathname.includes('/pages/')
            ? '../index.html'
            : 'index.html';
        window.location.href = loginPath;
        return null;
    }
    return token;
}

async function apiFetch(url, options = {}) {
    const token = localStorage.getItem('token');
    const headers = {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {})
    };

    try {
        const res = await fetch(url, { ...options, headers });
        if (res.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('perfil');
            const loginPath = window.location.pathname.includes('/pages/')
                ? '../index.html'
                : 'index.html';
            window.location.href = loginPath;
            return null;
        }
        return res;
    } catch (err) {
        console.error(err);
        return null;
    }
}

function toast(msg, type = 'success') {
    const existing = document.querySelector('.toast-fixed');
    if (existing) existing.remove();

    const el = document.createElement('div');
    el.className = `alert alert-${type} toast-fixed shadow`;
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 3500);
}

function mostrarUsuario() {
    const perfil = localStorage.getItem('perfil') || 'Usuário';
    const el = document.getElementById('usuarioInfo');
    if (el) el.textContent = perfil;
}

const formLogin = document.getElementById('formLogin');
if (formLogin) {
    formLogin.addEventListener('submit', async e => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const senha = document.getElementById('senha').value;

        const res = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, senha })
        });

        if (!res.ok) {
            const err = await res.json().catch(() => ({}));
            toast(err.error || 'Erro ao entrar.', 'danger');
            return;
        }

        const data = await res.json();
        localStorage.setItem('token', data.token);
        localStorage.setItem('perfil', data.usuario?.perfil || 'Usuário');
        window.location.href = 'pages/dashboard.html';
    });
}

const formCadastro = document.getElementById('formCadastro');
if (formCadastro) {
    formCadastro.addEventListener('submit', async e => {
        e.preventDefault();

        const body = {
            perfil: document.getElementById('perfil').value,
            nome: document.getElementById('nome').value,
            cpf: document.getElementById('cpf').value,
            telefone: document.getElementById('telefone').value,
            crp: document.getElementById('crp').value,
            especialidade: document.getElementById('especialidade').value,
            email: document.getElementById('email').value,
            senha: document.getElementById('senha').value
        };

        const res = await fetch('/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });

        if (!res.ok) {
            const err = await res.json().catch(() => ({}));
            toast(err.error || 'Erro ao cadastrar.', 'danger');
            return;
        }

        toast('Conta criada! Entrando...');

        const loginRes = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: body.email, senha: body.senha })
        });

        if (!loginRes.ok) {
            window.location.href = 'index.html';
            return;
        }

        const data = await loginRes.json();
        localStorage.setItem('token', data.token);
        localStorage.setItem('perfil', data.usuario?.perfil || 'PSICOLOGO');
        window.location.href = 'pages/dashboard.html';
    });
}
