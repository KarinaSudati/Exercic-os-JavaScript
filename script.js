// Variáveis globais para alguns exercícios
let ex1CurrentColor = 'verde';
let ex2ShowMessage = false;
let ex4CurrentTheme = 'claro';
let ex7IsOnline = true;

// --- EXERCÍCIO 1: Cor da caixa conforme o texto ---
function applyEx1Style() {
    const box = document.getElementById('ex1Box');
    const text = box.textContent.trim().toLowerCase();
    
    // Define a cor de fundo com base no texto lido
    if (text === 'verde') {
        box.style.backgroundColor = 'green';
    } else if (text === 'vermelho') {
        box.style.backgroundColor = 'red';
    } else if (text === 'azul') {
        box.style.backgroundColor = 'blue';
    } else {
        box.style.backgroundColor = 'gray';
    }
}

function changeEx1Text() {
    const box = document.getElementById('ex1Box');
    // Alterna entre as cores
    if (ex1CurrentColor === 'verde') {
        ex1CurrentColor = 'vermelho';
    } else if (ex1CurrentColor === 'vermelho') {
        ex1CurrentColor = 'azul';
    } else {
        ex1CurrentColor = 'verde';
    }
    box.textContent = ex1CurrentColor;
    applyEx1Style();
}

// --- EXERCÍCIO 2: Mostrar ou esconder mensagem ---
function toggleEx2Message() {
    const message = document.getElementById('ex2Message');
    ex2ShowMessage = !ex2ShowMessage; // Inverte a variável
    
    // Altera a propriedade style.display
    if (ex2ShowMessage) {
        message.style.display = 'block';
    } else {
        message.style.display = 'none';
    }
}

// --- EXERCÍCIO 3: Verificar idade e alterar texto ---
function checkEx3Age() {
    const inputElement = document.getElementById('ex3AgeInput');
    const resultElement = document.getElementById('ex3ResultText');
    
    // Dica: Use parseInt() para ler o valor do DOM como número inteiro
    const age = parseInt(inputElement.value, 10);
    
    if (isNaN(age) || age < 0) {
        resultElement.textContent = "Idade inválida.";
        resultElement.style.backgroundColor = '#ffdddd';
        resultElement.style.color = '#cc0000';
        return;
    }

    // Condicional para definir o texto e o estilo
    if (age >= 18) {
        resultElement.textContent = "MAIOR DE IDADE";
        resultElement.style.backgroundColor = '#ddffdd';
        resultElement.style.color = '#006600';
    } else {
        resultElement.textContent = "MENOR DE IDADE";
        resultElement.style.backgroundColor = '#ffffdd';
        resultElement.style.color = '#666600';
    }
}

// --- EXERCÍCIO 4: Mudar tema da página ---
function toggleEx4Theme() {
    const body = document.getElementById('pageBody');
    const themeText = document.getElementById('ex4CurrentTheme');
    
    if (ex4CurrentTheme === 'claro') {
        ex4CurrentTheme = 'escuro';
        // Adiciona a classe 'dark-mode'
        body.classList.add('dark-mode');
        themeText.textContent = "Tema Atual: Escuro";
        themeText.style.backgroundColor = '#444';
        themeText.style.color = '#fff';

    } else {
        ex4CurrentTheme = 'claro';
        // Remove a classe 'dark-mode'
        body.classList.remove('dark-mode');
        themeText.textContent = "Tema Atual: Claro";
        themeText.style.backgroundColor = '#eee';
        themeText.style.color = '#333';
    }
    // Chama a função para garantir que o estilo da caixa 1 esteja correto no novo tema
    applyEx1Style(); 
}

// --- EXERCÍCIO 5: Nota do aluno ---
function checkEx5Grade() {
    const gradeElement = document.getElementById('ex5GradeValue');
    const resultElement = document.getElementById('ex5ResultStatus');
    
    // Dica: Leia o texto e use parseFloat() para converter para número
    const gradeText = gradeElement.textContent.trim();
    const grade = parseFloat(gradeText.replace(',', '.'));

    if (isNaN(grade) || grade < 0 || grade > 10) {
        resultElement.textContent = "Nota inválida.";
        resultElement.style.backgroundColor = '#ffdddd';
        resultElement.style.color = '#cc0000';
        return;
    }
    
    if (grade >= 7.0) {
        resultElement.textContent = "APROVADO! 🎉";
        resultElement.style.backgroundColor = '#c8e6c9'; /* Verde Claro */
        resultElement.style.color = '#2e7d32'; /* Verde Escuro */
    } else if (grade >= 5.0) {
        resultElement.textContent = "RECUPERAÇÃO. ⚠️";
        resultElement.style.backgroundColor = '#fff9c4'; /* Amarelo Claro */
        resultElement.style.color = '#f9a825'; /* Amarelo Escuro */
    } else {
        resultElement.textContent = "REPROVADO. 😔";
        resultElement.style.backgroundColor = '#ffcdd2'; /* Vermelho Claro */
        resultElement.style.color = '#c62828'; /* Vermelho Escuro */
    }
}

// --- EXERCÍCIO 6: Produto em promoção ---
function checkEx6Promotion() {
    const priceElement = document.getElementById('ex6PriceValue');
    const statusElement = document.getElementById('ex6Status');
    const basePrice = 100.00; // Valor para comparação

    // Limpa o texto (remove 'R$' e espaços) e usa parseFloat()
    const priceText = priceElement.textContent.replace('R$', '').replace(',', '.').trim();
    const price = parseFloat(priceText);
    
    if (isNaN(price)) {
        statusElement.textContent = "Erro ao ler preço.";
        priceElement.style.color = 'red';
        return;
    }

    // Altera a cor e o texto de status
    if (price < basePrice) {
        priceElement.style.color = 'green';
        statusElement.textContent = `PROMOÇÃO! Abaixo de R$ ${basePrice.toFixed(2)}.`;
        statusElement.style.backgroundColor = '#ddffdd';
        statusElement.style.color = '#006600';
    } else {
        priceElement.style.color = 'red';
        statusElement.textContent = `Preço normal. Acima de R$ ${basePrice.toFixed(2)}.`;
        statusElement.style.backgroundColor = '#ffdddd';
        statusElement.style.color = '#cc0000';
    }
}

// --- EXERCÍCIO 7: Avatar do usuário ---
function toggleEx7Status() {
    const avatar = document.getElementById('ex7Avatar');
    const statusText = document.getElementById('ex7StatusText');
    
    ex7IsOnline = !ex7IsOnline; // Inverte o status
    
    // Dica: setAttribute para mudar o 'src' da imagem
    if (ex7IsOnline) {
        avatar.setAttribute('src', 'https://placehold.co/80x80/00FF00/ffffff?text=Online');
        avatar.style.borderColor = 'green';
        statusText.textContent = 'Status: Online';
        statusText.style.color = 'green';
    } else {
        avatar.setAttribute('src', 'https://placehold.co/80x80/FF0000/ffffff?text=Offline');
        avatar.style.borderColor = 'red';
        statusText.textContent = 'Status: Offline';
        statusText.style.color = 'red';
    }
}

// Função de inicialização
function initializeDOMExercises() {
    // Aplica o estilo inicial do Ex 1
    applyEx1Style();
    
    // Executa as verificações iniciais (Ex 3, Ex 5, Ex 6)
    checkEx3Age();
    checkEx5Grade();
    checkEx6Promotion();
}

// Garante que o script seja executado após o carregamento de todos os elementos HTML
window.onload = initializeDOMExercises;