const API_URl = 'http://localhost:3000/usuarios';

const formUsuario = document.getElementById('form-usuario');

formUsuario.addEventListener('submit', async (event) => {
    event.preventDefault();


    const payload = {
        nome: document.getElementById('nome').value,
        email: document.getElementById('email').value,
        telefone: document.getElementById('telefone').value,
        senha: document.getElementById('senha').value,
    };

    try {
        const res = await fetch(API_URl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        })

        if (res.status === 201) {
            alert('Usuario cadastrado com sucesso!');
            formUsuario.requestFullscreen();
        } else {
            const erroData = await res.json();
            alert(`Erro: ${erroData.mensagem || 'Falha ao cadastrar'}`);
        }
    } catch (erro) {
        console.log('Erro ao enviar formulário:', erro);
        alert('Erro de conexão com servidor.');
    }
});

async function carregarUsuarios () {
    try {
        const resposta = await fetch(API_URl);

        if (!resposta.ok) throw new Error ('Erro ao buscar usuários');

        const usuarios = await resposta.json();

        console.log(usuarios)

    } catch (erro) {
        console.error('Falha na requisição:', erro);
        alert ('Não foi possível carrear a lista de usuários.');
    }
}

const btnCarregar = document.getElementById('btn-carregar');
btnCarregar.addEventListener('click', carregarUsuarios);
window.addEventListener('DOMContentLoaded', carregarUsuarios);
    