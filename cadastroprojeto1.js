//classe principal
class Pessoa {
    constructor(ocupacao){
        this.ocupacao = ocupacao;
    }
    mostrarDetalhes(){
        console.log(`Ocupaçao: ${this.ocupacao}`);
    }
}

//subclasses
class Estudante extends Pessoa{
    constructor(ocupacao, nome){
        super(ocupacao);
        this.nome = nome;
    }
    mostrarDetalhes(){
        console.log(`Ocupaçao: ${this.ocupacao} | Nome: ${this.nome}`);
    }
}

class Professor extends Pessoa{
    constructor(ocupacao, curso){
        super(ocupacao);
        this.curso = curso;
    }
    mostrarDetalhes(){
        console.log(`Ocupaçao: ${this.ocupacao} | Curso: ${this.curso}`);
    }
}

class Visitantes extends Pessoa{
    constructor(ocupacao, cpf){
        super(ocupacao);
        this.cpf = cpf;
    }
        mostrarDetalhes(){
        console.log(`Ocupaçao: ${this.ocupacao} | Cpf do visitante: ${this.cpf}`);
    }
}

class Terceiros extends Pessoa{
    constructor(ocupacao, empresa){
        super(ocupacao);
        this.empresa = empresa;
    }
        mostrarDetalhes(){
        console.log(`Ocupaçao: ${this.ocupacao} | Empresa: ${this.empresa}`);
    }
}

class Administrativo extends Pessoa{
    constructor(ocupacao, setor){
        super(ocupacao);
        this.setor = setor;
    }
        mostrarDetalhes(){
        console.log(`Ocupaçao: ${this.ocupacao} | Setor: ${this.setor}`);
    }
}

//cadastro abstrato pessoa
class CadastroPessoas{
    cadastroPessoas(ocupacao){
        throw new Error("o metodo deve ser implementado pelas subclasses");
        
    }
}

//cadastro concreto estudante
class CadastroEstudante extends CadastroPessoas{
    cadastroPessoas(ocupacao, nome){
        return new Estudante(ocupacao, nome);
    }
}

//cadastro concreto professor
class CadastroProfessor extends CadastroPessoas{
    cadastroPessoas(ocupacao, curso){
        return new Professor(ocupacao, curso);
    }
}

//cadastro concreto terceiro
class CadastroTerceiros extends CadastroPessoas{
    cadastroPessoas(ocupacao, empresa){
        return new Terceiros(ocupacao, empresa);
    }
}

//cadastro concreto visitante
class CadastroVisitantes extends CadastroPessoas{
    cadastroPessoas(ocupacao, cpf){
        return new Visitantes(ocupacao, cpf);
    }
}

//cadastro concreto administrativo
class CadastroAdministrativo extends CadastroPessoas{
    cadastroPessoas(ocupacao, setor){
        return new Administrativo(ocupacao, setor);
    }
}

const cadastroEstudante = new CadastroEstudante();
const cadastroProfessor = new CadastroProfessor();
const cadastroTerceiros = new CadastroTerceiros();
const cadastroVisitantes = new CadastroVisitantes();
const cadastroAdministrativo = new CadastroAdministrativo();





const pessoa1 = cadastroAdministrativo.cadastroPessoas('Administrativo', 'Financeiro');
const pessoa2 = cadastroEstudante.cadastroPessoas('Estudante', 'Carol');
const pessoa3 = cadastroProfessor.cadastroPessoas('Professor', 'Design');
const pessoa4 = cadastroTerceiros.cadastroPessoas('Terceiro', 'Empresa07');
const pessoa5 = cadastroVisitantes.cadastroPessoas('Visitante', '837.736.876.93');

pessoa1.mostrarDetalhes();
pessoa2.mostrarDetalhes();
pessoa3.mostrarDetalhes();
pessoa4.mostrarDetalhes();
pessoa5.mostrarDetalhes();