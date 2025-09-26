import React, { useState } from 'react';
import './FormularioCadastro.css';

const FormularioCadastro = () => {
    const [formData, setFormData] = useState({
        nome: '',
        dataNascimento: '',
        cpf: '',
        telefoneFixo: '',
        celular: '',
        nomePai: '',
        nomeMae: '',
        cep: '',
        endereco: '',
        numero: '',
        complemento: '',
        cidade: '',
        estado: '',
        email: '',
        senha: '',
        confirmarSenha: '',
    });

    const [errors, setErrors] = useState({});


    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };



    const validate = () => {
        let tempErrors = {};
        const {
            nome, dataNascimento, cpf, telefoneFixo, celular,
            nomePai, nomeMae, cep, endereco, numero, cidade, estado,
            email, senha, confirmarSenha
        } = formData;


        if (!nome.trim() || !nome.includes(' ')) {
            tempErrors.nome = 'Por favor, insira seu nome completo (nome e sobrenome).';
        }


        const idadeMsg = validarDataNascimento(dataNascimento);
        if (idadeMsg) {
            tempErrors.dataNascimento = idadeMsg;
        } else {
            const isMenor = calcularIdade(dataNascimento) < 18;
            if (isMenor) {
                if (!nomePai.trim()) tempErrors.nomePai = 'Este campo é obrigatório.';
                if (!nomeMae.trim()) tempErrors.nomeMae = 'Este campo é obrigatório.';
            }
        }


        const cpfMsg = validarCPF(cpf);
        if (cpfMsg) tempErrors.cpf = cpfMsg;


        const fixoMsg = validarTelefoneFixo(telefoneFixo);
        if (fixoMsg) tempErrors.telefoneFixo = fixoMsg;


        const celularMsg = validarCelular(celular);
        if (celularMsg) tempErrors.celular = celularMsg;


        const cepMsg = validarCEP(cep);
        if (cepMsg) tempErrors.cep = cepMsg;


        const emailMsg = validarEmail(email);
        if (emailMsg) tempErrors.email = emailMsg;


        const senhaMsg = validarSenha(senha);
        if (senhaMsg) tempErrors.senha = senhaMsg;

        if (senha !== confirmarSenha) {
            tempErrors.confirmarSenha = 'As senhas não coincidem.';
        }

        setErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {

            alert('Formulário enviado com sucesso!');
        } else {
            alert('Por favor, corrija os erros do formulário.');
        }
    };


    return (
        <form onSubmit={handleSubmit}>
            <fieldset>
                <legend>Informações Pessoais</legend>
                <div>
                    <label htmlFor="nome">Nome Completo:</label>
                    <input
                        type="text"
                        id="nome"
                        name="nome"
                        value={formData.nome}
                        onChange={handleChange}
                    />
                    {errors.nome && <span className="error-message">{errors.nome}</span>}
                </div>
                <div>
                    <label htmlFor="dataNascimento">Data de Nascimento:</label>
                    <input
                        type="text"
                        id="dataNascimento"
                        name="dataNascimento"
                        value={formData.dataNascimento}
                        onChange={handleChange}
                        onBlur={() => validate('dataNascimento')} // Validação em tempo real
                    />
                    {errors.dataNascimento && <span className="error-message">{errors.dataNascimento}</span>}
                </div>
            </fieldset>


            {calcularIdade(formData.dataNascimento) < 18 && (
                <fieldset>
                    <legend>Informações Complementares (Menor de Idade)</legend>
                    <div>
                        <label htmlFor="nomePai">Nome do Pai:</label>
                        <input
                            type="text"
                            id="nomePai"
                            name="nomePai"
                            value={formData.nomePai}
                            onChange={handleChange}
                        />
                        {errors.nomePai && <span className="error-message">{errors.nomePai}</span>}
                    </div>
                    <div>
                        <label htmlFor="nomeMae">Nome da Mãe:</label>
                        <input
                            type="text"
                            id="nomeMae"
                            name="nomeMae"
                            value={formData.nomeMae}
                            onChange={handleChange}
                        />
                        {errors.nomeMae && <span className="error-message">{errors.nomeMae}</span>}
                    </div>
                </fieldset>
            )}

            <button type="submit">Cadastrar</button>
        </form>
    );
};

export default FormularioCadastro;