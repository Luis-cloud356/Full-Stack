const url = 'http://localhost:3000/camisas';
const camisas = [];
let camisaAtual = null;

carregarCamisas();

function carregarCamisas(){
    fetch(url + '/listar')
    .then(response => response.json())
    .then(data =>{
        camisas.length = 0;
        camisas.push(...data);
        listarCards();
    })
    .catch(e =>alert('Problemas com a conexão da API'));
}

function listarCards(){
    const container = document.querySelector('main');
    container.innerHTML = '';

    camisas.forEach(camisa =>{
        const card = document.createElement('div');
        card.classList.add('card');

        card.innerHTML = `
        <h3>${camisa.nome}</h3>
        <img src="${camisa.imagem}"alt="${camisa.nome}">
        <p>Valor da Camisa: ${camisa.preco}</p>
        `;
        card.onclick = () => abrirCamisa(camisa);

        container.appendChild(card);
    });
}

function abrirCamisa(camisa){
    camisaAtual = camisa;
    tituloCamisa.innerText = camisa.nome;
    nomeEdit.value = camisa.nome;
    imgCamisa.src = camisa.imagem;
    imgEdit.value = camisa.imagem;
    categoriaEdit.value = camisa.categoria;
    valorEdit.value = camisa.preco;
    marcaEdit.value = camisa.marca;
    detalhes.classList.remove('oculto');
}
imgEdit.addEventListener("input", () =>{
   imgCamisa.src = imgEdit.value;
});

document.querySelector('#formCad'). addEventListener('submit', function(e){
    e.preventDefault();
    const novaCamisa = {
        nome: nome.value,
        categoria: categoria.value,
        preco: valorCamisa.value,
        imagem: urlImagem.value,
        marca: marca.value,
    };

    fetch(url + '/cadastrar', {
        method:'POST',
        headers:{
            'Content-Type':'application/json'
        },
        body: JSON.stringify(novaCamisa)
    })

.then(()=>{
    alert("Camisa adicionada com sucesso!");
    cadastro.classList.add('oculto');
    carregarCamisas();
})
.catch(()=>alert("Erro ao salvar camisa"));

})

function salvarCamisa(){
    const camisaEditada = {
        nome: nomeEdit.value,
        categoria: categoriaEdit.value,
        preco: valorEdit.value,
        imagem: imgEdit.value,
        marca: marcaEdit.value
       
       
    };

    fetch(url + '/atualizar/' + camisaAtual.id,{
        method:'PUT',
        headers:{
            'Content-Type':'application/json'
        },
        body: JSON.stringify(camisaEditada)
    
    })
    .then(res =>{
        if(!res.ok) throw new Error();
        return res.json();
    })
    .then(()=>{
        alert("Camisa atualizada com sucesso!");
        detalhes.classList.add('oculto');
        carregarCamisas();
    })
    .catch(()=> alert("Erro ao editar camisa"));
}

function excluirCamisaAtual(){
    if(!confirm("Deseja excluir essa camisa?"))return;
    fetch(url + '/excluir/' + camisaAtual.id,{
        method: 'DELETE'
    })
    .then(()=>{
        alert("Camisa excluida com sucesso!");
        detalhes.classList.add('oculto');
        carregarCamisas();
    })
    .catch(()=> alert("Erro ao excluir camisa"));
}