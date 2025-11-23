📘 Quiz Pré-Prova – Java, JDBC, JPA e Spring Boot

Este projeto é um quiz interativo desenvolvido em HTML, CSS e JavaScript, criado para auxiliar na revisão das principais matérias cobradas em provas de Java Backend, incluindo:

Tratamento de Exceções

Collections

JDBC

JPA

Relacionamentos

JPQL

O sistema contém 70 questões oficiais e permite ao usuário escolher quantas quer responder (entre 15 e 70), criando um simulado personalizado.

🚀 Funcionalidades

Seleção da quantidade de questões (15 a 70).

Sorteio aleatório a cada tentativa.

Perguntas de múltipla escolha com alternativas completas.

Correção automática ao final.

Exibição do gabarito com:

✔ resposta correta

❌ resposta escolhida

📖 explicação detalhada

Interface simples, intuitiva e responsiva.

🛠️ Tecnologias Utilizadas

HTML5 → Estrutura da aplicação

CSS3 → Layout moderno e responsivo

JavaScript (ES6+) →

Sorteio das questões

Lógica de verificação

Exibição do gabarito

📂 Estrutura do Projeto
📦 quiz-pre-prova
 ┣ 📜 index.html
 ┣ 📜 style.css
 ┣ 📜 bancoDeQuestoes.js   ← contém as 70 questões completas
 ┣ 📜 script.js             ← lógica do quiz e sorteio
 ┗ 📜 README.md

▶️ Como Executar

Faça o download ou clone o repositório:

git clone https://github.com/seu-usuario/quiz-pre-prova.git


Abra o arquivo index.html diretamente no navegador (Chrome, Firefox, Edge etc).

Escolha a quantidade de questões (15–70).

Responda o simulado e veja sua nota e gabarito no final. 🎯

📚 Conteúdo do Quiz

As questões cobrem os tópicos mais cobrados em avaliações de backend Java:

🔹 Tratamento de Exceções

try/catch/finally

Hierarquia Throwable

Exceções checked e unchecked

Exceções personalizadas

🔹 Collections

List, Set, Map

LinkedList, ArrayList, HashSet, TreeSet

Iteração, ordenação e performance

🔹 JDBC

PreparedStatement, Statement

ResultSet

Transações (commit/rollback)

HikariCP (pool de conexões)

SQL parametrizado

🔹 Introdução ao JPA

@Entity, @Id, @GeneratedValue

EntityManager

persist, merge, remove, find

🔹 Relacionamentos JPA

@OneToMany, @ManyToOne, @ManyToMany

mappedBy

CascadeType

Herança SINGLE_TABLE

🔹 JPQL

SELECT / FROM

Parâmetros nomeados

createQuery

🧑‍💻 Autor

Desenvolvido por Breno Nunes dos Santos ✨
Projeto criado para estudo, prática e revisão pré-prova.