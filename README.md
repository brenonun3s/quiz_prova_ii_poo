# 📘 Quiz Pré-Prova – Java, JDBC, JPA e Spring Boot

Este projeto é um **quiz interativo** desenvolvido em **HTML**, **CSS** e **JavaScript**, criado para auxiliar na revisão das principais matérias cobradas em provas de **Java Backend**, incluindo:

* **Tratamento de Exceções**
* **Collections**
* **JDBC**
* **JPA**
* **Relacionamentos**
* **JPQL**

O sistema contém **70 questões** e permite ao usuário escolher quantas quer responder (entre 15 e 70), criando um simulado personalizado.

---

## 🚀 Funcionalidades

* **Seleção da quantidade de questões** (15 a 70).
* **Sorteio aleatório** a cada tentativa.
* Perguntas de **múltipla escolha** com alternativas completas.
* **Correção automática** ao final.
* Exibição do gabarito com:
    * **✔ resposta correta**
    * **❌ resposta escolhida**
    * **📖 explicação detalhada**
* Interface **simples, intuitiva e responsiva**.

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Finalidade |
| :--- | :--- |
| **HTML5** | Estrutura da aplicação |
| **CSS3** | Layout moderno e responsivo |
| **JavaScript (ES6+)** | Lógica do quiz, sorteio das questões e exibição do gabarito. |

---

## 📂 Estrutura do Projeto

```
quiz-paa_java/
│── index.html            # Estrutura principal do quiz
│── style.css             # Estilos e layout do quiz
│── script.js             # Lógica do quiz e sorteio
│── bancoDeQuestoes.js    # Contém as 70 questões da revisão
│── README.md             # Documentação do projeto
```

## 📚 Conteúdo do Quiz

As questões cobrem os tópicos mais cobrados em avaliações de backend Java:

### 🔹 Tratamento de Exceções
* `try`/`catch`/`finally`
* Hierarquia `Throwable`
* Exceções *checked* e *unchecked*
* Exceções personalizadas

### 🔹 Collections
* `List`, `Set`, `Map`
* `LinkedList`, `ArrayList`, `HashSet`, `TreeSet`
* Iteração, ordenação e performance

### 🔹 JDBC
* `PreparedStatement`, `Statement`
* `ResultSet`
* Transações (`commit`/`rollback`)
* HikariCP (pool de conexões)
* SQL parametrizado

### 🔹 Introdução ao JPA
* `@Entity`, `@Id`, `@GeneratedValue`
* `EntityManager`
* `persist`, `merge`, `remove`, `find`

### 🔹 Relacionamentos JPA
* `@OneToMany`, `@ManyToOne`, `@ManyToMany`
* `mappedBy`
* `CascadeType`
* Herança `SINGLE_TABLE`

### 🔹 JPQL
* `SELECT` / `FROM`
* Parâmetros nomeados
* `createQuery`

---

## 🧑‍💻 Autor

Desenvolvido por **Breno Nunes dos Santos** ✨

*Projeto criado para estudo, prática e revisão pré-prova.*

Let's go!🤘☕👾
