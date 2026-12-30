# Checklist de Prints de Testes (Quesito 9)



1. **Listagem com sucesso (`200`)**
   - `GET http://localhost:3000/bebidas`
2. **Busca por ID com sucesso (`200`)**
   - `GET http://localhost:3000/bebidas/1`
3. **Bloqueio por ID inválido (`400`) — middleware `validarId`**
   - `GET http://localhost:3000/bebidas/abc`
4. **Cadastro de bebida com sucesso (`201`)**
   - `POST http://localhost:3000/bebidas`
   - Body:
     ```json
     {
       "nome": "Latte",
       "preco": 12.5,
       "tamanhoMl": 250,
       "temperatura": "quente"
     }
     ```
5. **Bloqueio do middleware exclusivo do tema (`400`) — `validarTemperatura`**
   - `POST http://localhost:3000/bebidas`
   - Body:
     ```json
     {
       "nome": "Suco",
       "preco": 10,
       "tamanhoMl": 300,
       "temperatura": "morno"
     }
     ```
6. **Edição de bebida com sucesso (`200`)**
   - `PUT http://localhost:3000/bebidas/1`
   - Body:
     ```json
     {
       "nome": "Café Espresso Duplo",
       "preco": 11.0,
       "tamanhoMl": 90,
       "temperatura": "quente"
     }
     ```
7. **Exclusão de bebida com sucesso (`204`)**
   - `DELETE http://localhost:3000/bebidas/5`
8. **Cadastro de usuário com sucesso (`201`)** 
   - `POST http://localhost:3000/usuarios`
   - Body:
     ```json
     {
       "nome": "Novo Integrante",
       "email": "novo@cafeteria.com",
       "senha": "1234"
     }
     ```
9. **Login com sucesso (`200`)** 
   - `POST http://localhost:3000/login`
   - Body:
     ```json
     {
       "email": "edjair@cafeteria.com",
       "senha": "1234"
     }
     ```
10. **Login inválido (`401`)**
    - `POST http://localhost:3000/login`
    - Body:
      ```json
      {
        "email": "edjair@cafeteria.com",
        "senha": "errada"
      }
      ```
11. **Terminal com log global**
    - Print do terminal mostrando `[Cafeteria Central] [HH:MM:SS] MÉTODO /rota`.

