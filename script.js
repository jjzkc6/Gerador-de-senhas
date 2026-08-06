function gerarSenha() {
    const caracteres = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+';
    const tamanho = 12;
    let novaSenha = '';

    for (let i = 0; i < tamanho; i++) {
        const indiceAleatorio = Math.floor(Math.random() * caracteres.length);
        novaSenha += caracteres.charAt(indiceAleatorio);
    }

    const inputSenha = document.getElementById('senha');
    
    if (inputSenha) {
        inputSenha.value = novaSenha;

        // Reinicia a animação CSS no campo de texto
        inputSenha.classList.remove('animar');
        void inputSenha.offsetWidth; 
        inputSenha.classList.add('animar');
    }
}