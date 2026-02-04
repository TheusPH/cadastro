"use client";

import { useState } from "react";
import Formulario, { type Usuario } from "@/components/Formulario";
import Card from "@/components/CardsUsuarios";

export default function CadastroPage() {
  const [lista, setLista] = useState<Usuario[]>([]);

  function adicionarUsuario(novo: Usuario) {
    setLista((prev) => [...prev, novo]);
  }

  function removerUsuario(cpf: number) {
    setLista((prev) => prev.filter((u) => u.cpf !== cpf));
  }

  return (
    <main className="max-w-4xl mx-auto p-6">
      <Formulario onSalvar={adicionarUsuario} />

      <div className="mt-8">
        {lista.map((usuario) => (
          <Card
            key={usuario.cpf}
            usuario={usuario}
            onRemover={removerUsuario}
          />
        ))}
      </div>
    </main>
  );
}
