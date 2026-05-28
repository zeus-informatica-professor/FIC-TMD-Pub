
const AlunoView = {

renderizar(){

const lista = document.getElementById('listaAlunos')
lista.innerHTML = ''

const alunos = AlunoModel.listar()

alunos.forEach((aluno,index)=>{

lista.innerHTML += `
<li>
${aluno.nome} - ${aluno.curso}
<button onclick="AlunoController.excluir(${index})">
Excluir
</button>
</li>
`
})

}

}
