# sesi_pbe1_node_mariadb_consumo_2026
O SESI precisa de um sistema para registrar equipamentos ou locais e acompanhar o consumo energético, identificando possíveis desperdícios.

# Diagrama de classe
Conceitual:
<img src="https://github.com/matheuszinpaiato-maker/sesi_pbe1_node_mariadb_consumo_2026/blob/main/docs/der_energia.png">
Logico:

# Tecnologias
|Tecnologias|Utilização|
|--|--|
|VsCode|Programas do Codigo|
|Draw.io|Diagrama de Classes|
|Node.js|Rodar o JavaScript|
|Insominia|Testes do BCD|
|XAMPP|Utilizar o BCD do Mysql|

# Passo a passo para testar
- Clone este repositório em seu pc
- Abra a pasta com um compilador (geralmente VS code)
- Rode o servidor no cmd utilizando o comando npm run dev
- Abra o Insomnia e teste as HTTP requests seguindo o CRUD (Create, Read, Update, Delete), adicionando também o resumo (ocorrencia), login (usuario) e o patch (substitui o PUT no ocorrências)

# Prints dos testes com insominia
# Consumo
Listar
<img src="https://github.com/matheuszinpaiato-maker/sesi_pbe1_node_mariadb_consumo_2026/blob/main/docs/consumo/listar.png">
Cadastrar
<img src="https://github.com/matheuszinpaiato-maker/sesi_pbe1_node_mariadb_consumo_2026/blob/main/docs/consumo/criar.png">
Excluir
<img src="https://github.com/matheuszinpaiato-maker/sesi_pbe1_node_mariadb_consumo_2026/blob/main/docs/consumo/excluir.png">
Alterar
<img src="https://github.com/matheuszinpaiato-maker/sesi_pbe1_node_mariadb_consumo_2026/blob/main/docs/consumo/alterar.png">
Media
<img src="https://github.com/matheuszinpaiato-maker/sesi_pbe1_node_mariadb_consumo_2026/blob/main/docs/consumo/media.png">
# Usuario
Listar
<img src="https://github.com/matheuszinpaiato-maker/sesi_pbe1_node_mariadb_consumo_2026/blob/main/docs/usuario/listar.png">
Cadastrar
<img src="https://github.com/matheuszinpaiato-maker/sesi_pbe1_node_mariadb_consumo_2026/blob/main/docs/usuario/criar.png">
Excluir
<img src="https://github.com/matheuszinpaiato-maker/sesi_pbe1_node_mariadb_consumo_2026/blob/main/docs/usuario/excluir.png">
Alterar
<img src="https://github.com/matheuszinpaiato-maker/sesi_pbe1_node_mariadb_consumo_2026/blob/main/docs/usuario/alterar.png">
Login
<img src="https://github.com/matheuszinpaiato-maker/sesi_pbe1_node_mariadb_consumo_2026/blob/main/docs/usuario/login.png">
