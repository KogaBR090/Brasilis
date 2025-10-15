const API_URL = 'http://localhost:3000/api';

// Verificar autenticação
const token = localStorage.getItem('token');
const username = localStorage.getItem('username');
const userId = localStorage.getItem('userId');

if (!token) {
    window.location.href = 'index.html';
}

// Atualizar nome do usuário no header
document.getElementById('username').textContent = username || 'Usuário';

// Logout
document.getElementById('logout-btn').addEventListener('click', () => {
    if (confirm('Deseja realmente sair?')) {
        localStorage.clear();
        window.location.href = 'index.html';
    }
});

// Carregar dados do usuário
async function loadUserData() {
    try {
        const response = await fetch(`${API_URL}/auth/me`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (response.ok) {
            const data = await response.json();
            const user = data.user;

            // Atualizar informações na tela
            document.getElementById('user-username').textContent = user.username;
            document.getElementById('user-email').textContent = user.email;
            
            // Formatar datas
            const createdDate = new Date(user.createdAt);
            const lastLoginDate = new Date(user.lastLogin);
            
            document.getElementById('user-created').textContent = createdDate.toLocaleDateString('pt-BR', {
                day: '2-digit',
                month: 'long',
                year: 'numeric'
            });
            
            document.getElementById('user-lastlogin').textContent = lastLoginDate.toLocaleString('pt-BR', {
                day: '2-digit',
                month: 'long',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
            
        } else if (response.status === 401) {
            // Token inválido ou expirado
            alert('Sessão expirada. Faça login novamente.');
            localStorage.clear();
            window.location.href = 'index.html';
        } else {
            console.error('Erro ao carregar dados do usuário');
        }
    } catch (error) {
        console.error('Erro:', error);
    }
}

// Carregar dados ao iniciar
loadUserData();
