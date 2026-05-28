
const AlunoModel = {

listar(){
return JSON.parse(localStorage.getItem('alunos')) || []
},

salvar(aluno){
const alunos = this.listar()
alunos.push(aluno)
localStorage.setItem('alunos', JSON.stringify(alunos))
},

excluir(index){
const alunos = this.listar()
alunos.splice(index,1)
localStorage.setItem('alunos', JSON.stringify(alunos))
}

}
