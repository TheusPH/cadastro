/* "use client";

import { useState } from "react";

type Usuario = {
  nome: string;
  nascimento: number; // vou salvar como número AAAAMMDD (ex: 20000510)
  email: string;
  cpf: number; // só números
  telefone: number; // só números
  profissao: string;
};

export default function Formulario() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [profissao, setProfissao] = useState("");

  // DATA formatada (DD/MM/AAAA)
  const [data, setData] = useState("");

  // CPF formatado
  const [cpf, setCpf] = useState("");

  // Telefone formatado
  const [telefone, setTelefone] = useState("");

  const [lista, setLista] = useState<Usuario[]>([]);

  const mudarData = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length <= 8) {
      value = value
        .replace(/(\d{2})(\d)/, "$1/$2")
        .replace(/(\d{2})(\d)/, "$1/$2");
    }
    setData(value);
  };

  const mudarCpf = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length <= 11) {
      value = value
        .replace(/(\d{3})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
    }
    setCpf(value);
  };

  const mudarTelefone = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length <= 11) {
      value = value
        .replace(/(\d{2})(\d)/, "($1) $2")
        .replace(/(\d{5})(\d)/, "$1-$2");
    }
    setTelefone(value);
  };

  function Salvar() {
    if (!nome || !data || !email || !cpf || !telefone || !profissao) return;

    // transforma "DD/MM/AAAA" em número AAAAMMDD (ex: 20000510)
    const soNumerosData = data.replace(/\D/g, ""); // DDMMAAAA
    const nascimento = Number(
      soNumerosData.slice(4, 8) +
        soNumerosData.slice(2, 4) +
        soNumerosData.slice(0, 2),
    );

    const cpfNumero = Number(cpf.replace(/\D/g, ""));
    const telefoneNumero = Number(telefone.replace(/\D/g, ""));

    const novoItem: Usuario = {
      nome: nome.trim(),
      nascimento,
      email: email.trim(),
      cpf: cpfNumero,
      telefone: telefoneNumero,
      profissao,
    };

    setLista([...lista, novoItem]);

    // limpar campos
    setNome("");
    setData("");
    setEmail("");
    setCpf("");
    setTelefone("");
    setProfissao("");
  }

  return (
    <div className="container mx-auto mt-6 max-w-4xl rounded-xl p-6">
      <h1 className="text-xl font-bold text-center">Cadastro de usuário</h1>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-1">
          <span className="text-sm font-medium">Nome</span>
          <input
            type="text"
            className="w-full rounded-md bg-gray-200 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ex: Matheus Henrique Pereira"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-sm font-medium">Nascimento</span>
          <input
            type="text"
            className="w-full rounded-md bg-gray-200 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ex: 10/05/2000"
            maxLength={10}
            value={data}
            onChange={mudarData}
            inputMode="numeric"
          />
        </label>

        <label className="flex flex-col gap-1 md:col-span-2">
          <span className="text-sm font-medium">Email</span>
          <input
            type="email"
            className="w-full rounded-md bg-gray-200 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ex: usuario@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-sm font-medium">CPF</span>
          <input
            type="text"
            className="w-full rounded-md bg-gray-200 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ex: 123.456.789-10"
            maxLength={14}
            value={cpf}
            onChange={mudarCpf}
            inputMode="numeric"
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-sm font-medium">Telefone</span>
          <input
            type="text"
            className="w-full rounded-md bg-gray-200 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ex: (35) 99999-9999"
            maxLength={15}
            value={telefone}
            onChange={mudarTelefone}
            inputMode="numeric"
          />
        </label>

        <label className="flex flex-col gap-1 md:col-span-2">
          <span className="text-sm font-medium">Profissão</span>
          <select
            className="bg-gray-200 text-black rounded-md px-3 py-2 border border-gray-400 focus:ring-2 focus:ring-blue-500 cursor-pointer"
            value={profissao}
            onChange={(e) => setProfissao(e.target.value)}
          >
            <option value="" disabled>
              Selecione sua profissão
            </option>
            <option value="assistenteadministrativo">
              Assistente Administrativo
            </option>
            <option value="desenvolvedor">Desenvolvedor</option>
            <option value="designer">Designer</option>
            <option value="qualidade">Qualidade</option>
            <option value="producao">Produção</option>
          </select>
        </label>

        <button
          onClick={Salvar}
          className="bg-blue-500 md:col-span-2 py-3 rounded-md text-white"
        >
          Salvar
        </button>
      </div>

      {/* Só pra você ver que salvou */
/* <pre className="mt-6 bg-gray-100 p-3 rounded-md text-sm overflow-auto">
        {JSON.stringify(lista, null, 2)}
      </pre>
    </div>
  );
}
 */

"use client";

import { useState } from "react";

export type Usuario = {
  nome: string;
  nascimento: number; // AAAAMMDD
  email: string;
  cpf: number;
  telefone: number;
  profissao: string;
};

type Props = {
  onSalvar: (usuario: Usuario) => void;
};

export default function Formulario({ onSalvar }: Props) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [profissao, setProfissao] = useState("");

  const [data, setData] = useState("");
  const [cpf, setCpf] = useState("");
  const [telefone, setTelefone] = useState("");

  const mudarData = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length <= 8) {
      value = value
        .replace(/(\d{2})(\d)/, "$1/$2")
        .replace(/(\d{2})(\d)/, "$1/$2");
    }
    setData(value);
  };

  const mudarCpf = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length <= 11) {
      value = value
        .replace(/(\d{3})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
    }
    setCpf(value);
  };

  const mudarTelefone = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length <= 11) {
      value = value
        .replace(/(\d{2})(\d)/, "($1) $2")
        .replace(/(\d{5})(\d)/, "$1-$2");
    }
    setTelefone(value);
  };

  function Salvar() {
    if (!nome || !data || !email || !cpf || !telefone || !profissao) return;

    const soNumerosData = data.replace(/\D/g, ""); // DDMMAAAA
    const nascimento = Number(
      soNumerosData.slice(4, 8) +
        soNumerosData.slice(2, 4) +
        soNumerosData.slice(0, 2),
    );

    const cpfNumero = Number(cpf.replace(/\D/g, ""));
    const telefoneNumero = Number(telefone.replace(/\D/g, ""));

    const novoItem: Usuario = {
      nome: nome.trim(),
      nascimento,
      email: email.trim(),
      cpf: cpfNumero,
      telefone: telefoneNumero,
      profissao,
    };

    // AQUI: manda pro pai
    onSalvar(novoItem);

    // limpar campos
    setNome("");
    setData("");
    setEmail("");
    setCpf("");
    setTelefone("");
    setProfissao("");
  }

  return (
    <div className="container mx-auto mt-6 max-w-4xl rounded-xl p-6">
      <h1 className="text-xl font-bold text-center">Cadastro de usuário</h1>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-1">
          <span className="text-sm font-medium">Nome</span>
          <input
            type="text"
            className="w-full rounded-md bg-gray-200 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ex: Matheus Henrique Pereira"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-sm font-medium">Nascimento</span>
          <input
            type="text"
            className="w-full rounded-md bg-gray-200 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ex: 10/05/2000"
            maxLength={10}
            value={data}
            onChange={mudarData}
            inputMode="numeric"
          />
        </label>

        <label className="flex flex-col gap-1 md:col-span-2">
          <span className="text-sm font-medium">Email</span>
          <input
            type="email"
            className="w-full rounded-md bg-gray-200 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ex: usuario@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-sm font-medium">CPF</span>
          <input
            type="text"
            className="w-full rounded-md bg-gray-200 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ex: 123.456.789-10"
            maxLength={14}
            value={cpf}
            onChange={mudarCpf}
            inputMode="numeric"
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-sm font-medium">Telefone</span>
          <input
            type="text"
            className="w-full rounded-md bg-gray-200 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ex: (35) 99999-9999"
            maxLength={15}
            value={telefone}
            onChange={mudarTelefone}
            inputMode="numeric"
          />
        </label>

        <label className="flex flex-col gap-1 md:col-span-2">
          <span className="text-sm font-medium">Profissão</span>
          <select
            className="bg-gray-200 text-black rounded-md px-3 py-2 border border-gray-400 focus:ring-2 focus:ring-blue-500 cursor-pointer"
            value={profissao}
            onChange={(e) => setProfissao(e.target.value)}
          >
            <option value="" disabled>
              Selecione sua profissão
            </option>
            <option value="assistenteadministrativo">
              Assistente Administrativo
            </option>
            <option value="desenvolvedor">Desenvolvedor</option>
            <option value="designer">Designer</option>
            <option value="qualidade">Qualidade</option>
            <option value="producao">Produção</option>
          </select>
        </label>

        <button
          onClick={Salvar}
          className="bg-blue-500 md:col-span-2 py-3 rounded-md text-white"
        >
          Salvar
        </button>
      </div>
    </div>
  );
}
