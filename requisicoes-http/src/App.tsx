import { useState } from "react";

interface User{
  id:number;
  name:string;
  email?: string;
}

export default function App(){

  // armazenar a lista de usuarios
  const[users, setUsers] = useState<User[]>([]);
  console.log("Clicou no botaao")

  // campo nome do formulario
  const[name, setName] = useState("");

  //GET para buscar os dados do usuario
  const getUsers = async ()=>{
    const response = await fetch (
      "https//jsonplaceholder.typicode.com/users"
    );

    const data:User[] = await response.json();
    setUsers(data);
  }

  //Post criar novo usuario
  const createUser = async () => {
    await fetch("http//jsonplaceholder.typicode.com/users",{
      method:"POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name:name
      })
    });
  }

    // Put atualizar usuario
    const updateUser = async () =>{
      await fetch("http//jsonplaceholder.typicode.com/users/1",{
        method:"PUT",
        headers:{
          "Content-Type": "application/json"
        },
        body:JSON.stringify({
          name:"Nome atualizado"
        })
      });
      alert("Usuário atualizado com sucesso");
    }

    //Deletar usuario

    const deleteUser = async() => {
      await fetch("http//jsonplaceholder.typicode.com/users/1",{
        method:"DELETE"
      });
      alert("Usuario deletado com sucesso")
    }

    return(
      <div>
        <h1> Pratica guiada dos metodos HTTP - GET, POST, PUT e DELETE </h1>

        {/* botao do GET */}
        <button onClick={getUsers}> 
          Buscar Usuários (Metodo GET)
        </button>

        {/* Lista de usuarios */}

        <ul>
          {users.map(user =>(
            <li key={user.id}> 
              {user.name}
            </li>
          ))}
        </ul>
      

        {/* formulario */}
        <input type="text"
        placeholder="Nome do usuário"
        value={name}
        onChange={(e) => setName(e.target.value)}
         />
            {/* botao do POST */}
            <button onClick={createUser}>
              Criar usuário (Metodo POST)
            </button>
            

            {/* Botao do PUT */}
            <button onClick={updateUser}>
            Atualizar usuário (Metodo PUT)
            </button>

            <hr />

            {/* Botao DELETE */}
            <button onClick={deleteUser}> 
              Deletar usuário (Metodo DELETE)
            </button>
      </div>
    )
}