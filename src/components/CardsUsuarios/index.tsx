import type { Usuario } from "../Formulario";

type Props = {
  usuario: Usuario;
  onRemover: (cpf: number) => void;
};

export default function Card({ usuario, onRemover }: Props) {
  return (
    <div className="border border-blue-950 p-4 rounded-md my-8 bg-blue-50">
      <ul>
        <li>
          <div className="flex items-center justify-between">
            <h1 className="font-bold text-2xl">{usuario.nome}</h1>
            <button
              onClick={() => onRemover(usuario.cpf)}
              className="bg-red-500 rounded-md py-2 px-4 text-white"
            >
              REMOVER
            </button>
          </div>

          <hr className="bg-gray-300 my-4" />
          <div className="flex flex-col gap-1">
            <span>Nascimento: {usuario.nascimento}</span>
            <span>Email: {usuario.email}</span>
            <span>CPF: {usuario.cpf}</span>
            <span>Telefone: {usuario.telefone}</span>
            <span>Profissão: {usuario.profissao}</span>
          </div>
        </li>
      </ul>
    </div>
  );
}
