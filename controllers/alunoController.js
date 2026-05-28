
const AlunoController = {

salvar(){

const nome = document.getElementById('nome').value
const curso = document.getElementById('curso').value

if(nome === '' || curso === ''){
alert('Preencha todos os campos')
return
}

AlunoModel.salvar({nome, curso})

document.getElementById('nome').value = ''
document.getElementById('curso').value = ''

AlunoView.renderizar()

},

excluir(index){
AlunoModel.excluir(index)
AlunoView.renderizar()
}

}

AlunoView.renderizar()
