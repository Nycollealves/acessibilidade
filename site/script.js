// MODAL FUNCIONAL
const modal = document.getElementById('modal');
const modalText = document.getElementById('modal-text');

function mostrarModal(tipo) {
    let mensagem = '';
    if (tipo === 'guia') mensagem = '📘 GUIA RÁPIDO: Use os botões coloridos. Cada cor tem um significado. Azul é diversão, laranja é ajuda, roxo é informação.';
    else if (tipo === 'ligar') mensagem = '📞 LIGANDO PARA UM AMIGO... (simulação) Em um site real, abriria o telefone.';
    else if (tipo === 'video') mensagem = '🎬 TUTORIAL EM VÍDEO: Você aprenderia passo a passo com animações.';
    else if (tipo === 'pintura') mensagem = '🖌️ ATIVIDADE DE PINTURA: Você escolheria cores e desenhos para colorir.';
    else if (tipo === 'musica') mensagem = '🎵 MÚSICA CALMA: Tocaria uma música relaxante com sons da natureza.';
    else if (tipo === 'jogo') mensagem = '🧩 JOGO DA MEMÓRIA: Você encontraria pares de figuras divertidas.';
    else if (tipo === 'historia') mensagem = '📖 HISTÓRIAS: Você poderia ler ou ouvir histórias curtas com figuras.';
    else if (tipo === 'videoTutorial') mensagem = '▶️ VÍDEO TUTORIAL: Mostraríamos cada parte do site com calma.';
    else mensagem = '✨ Botão funcionando! Isso é uma demonstração, mas todos os links são ativos.';
    
    modalText.innerHTML = '<i class="fas fa-check-circle" style="color:#057E8C; font-size:3rem;"></i><br>' + mensagem;
    modal.classList.add('ativo');

    // Atualiza painel de mensagem também
    document.getElementById('painelMsg').innerHTML = '<i class="fas fa-bell"></i> ' + mensagem.substring(0, 60) + '...';
}

function fecharModal() {
    modal.classList.remove('ativo');
}

// Fecha ao clicar fora
modal.addEventListener('click', function(e) {
    if (e.target === modal) fecharModal();
});

// Botões de ajuda flutuante
document.getElementById('ajudaRapida').addEventListener('click', function(e) {
    e.preventDefault();
    mostrarModal('guia');
});
document.getElementById('ajudaVoz').addEventListener('click', function(e) {
    e.preventDefault();
    mostrarModal('video');
});
document.getElementById('ajudaEmergencia').addEventListener('click', function(e) {
    e.preventDefault();
    mostrarModal('ligar');
});

// Links internos suaves (para navegação)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
});

// Função para mostrar modal (torna global para uso nos botões onclick)
window.mostrarModal = mostrarModal;
window.fecharModal = fecharModal;