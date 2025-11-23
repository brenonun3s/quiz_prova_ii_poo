const bancoDeQuestoes = [
  {
    "pergunta": "1. Qual é a finalidade principal do bloco finally no tratamento de exceções?",
    "alternativas": [
      "a) Capturar exceções específicas",
      "b) Executar código que deve rodar independentemente de ocorrer exceção ou não",
      "c) Lançar exceções personalizadas",
      "d) Substituir o bloco catch"
    ],
    "correta": 1,
    "explicacao": "O bloco finally sempre executa, ocorrendo exceção ou não."
  },
  {
    "pergunta": "2. Saída do código com divisão por zero?",
    "alternativas": [
      "a) Sucesso e Finally executado",
      "b) Erro matemático",
      "c) Erro matemático e Finally executado",
      "d) O código não compila"
    ],
    "correta": 2,
    "explicacao": "ArithmeticException ocorre e finally executa."
  },
  {
    "pergunta": "3. Qual exceção é checked?",
    "alternativas": [
      "a) NullPointerException",
      "b) ArrayIndexOutOfBoundsException",
      "c) IOException",
      "d) IllegalArgumentException"
    ],
    "correta": 2,
    "explicacao": "IOException é verificada."
  },
  {
    "pergunta": "4. Completar código de exceção personalizada:",
    "alternativas": [
      "a) SaldoInsuficienteException, RuntimeException",
      "b) Exception, SaldoInsuficienteException",
      "c) SaldoInsuficienteException, Exception",
      "d) RuntimeException, SaldoInsuficienteException"
    ],
    "correta": 2,
    "explicacao": "Exceções checked estendem Exception."
  },
  {
    "pergunta": "5. Hierarquia correta:",
    "alternativas": [
      "a) Throwable → Exception → RuntimeException",
      "b) Throwable → Error e Throwable → Exception",
      "c) Exception → Throwable → Error",
      "d) Error → Exception → RuntimeException"
    ],
    "correta": 1,
    "explicacao": "Throwable possui dois filhos: Error e Exception."
  },
  {
    "pergunta": "6. Qual implementação de List oferece melhor performance para inserções no meio?",
    "alternativas": [
      "a) ArrayList",
      "b) LinkedList",
      "c) Vector",
      "d) HashSet"
    ],
    "correta": 1,
    "explicacao": "LinkedList é melhor para inserções no meio."
  },
  {
    "pergunta": "7. Principal característica de Set:",
    "alternativas": [
      "a) Mantém ordem",
      "b) Permite duplicados",
      "c) Não permite duplicados",
      "d) É sincronizado por padrão"
    ],
    "correta": 2,
    "explicacao": "Set não permite duplicados."
  },
  {
    "pergunta": "8. Saída do HashSet com duplicado:",
    "alternativas": [
      "a) 1",
      "b) 2",
      "c) 3",
      "d) 4"
    ],
    "correta": 2,
    "explicacao": "HashSet ignora elementos duplicados."
  },
  {
    "pergunta": "9. Qual interface representa chave–valor?",
    "alternativas": [
      "a) List",
      "b) Set",
      "c) Queue",
      "d) Map"
    ],
    "correta": 3,
    "explicacao": "Map armazena pares chave–valor."
  },
  {
    "pergunta": "10. Completar iteração sobre Map:",
    "alternativas": [
      "a) Map.Entry<String,Integer>",
      "b) Entry",
      "c) String,Integer",
      "d) var"
    ],
    "correta": 0,
    "explicacao": "Map.Entry é o tipo correto."
  },
  {
    "pergunta": "11. Qual Set mantém ordenação natural?",
    "alternativas": [
      "a) HashSet",
      "b) LinkedHashSet",
      "c) TreeSet",
      "d) ArraySet"
    ],
    "correta": 2,
    "explicacao": "TreeSet mantém ordem natural."
  },
  {
    "pergunta": "12. Método que não pertence a Map:",
    "alternativas": [
      "a) put()",
      "b) get()",
      "c) add()",
      "d) remove()"
    ],
    "correta": 2,
    "explicacao": "Map não possui add()."
  },
  {
    "pergunta": "13. Saída ao inserir em índice 1:",
    "alternativas": [
      "a) A",
      "b) B",
      "c) C",
      "d) Exception"
    ],
    "correta": 2,
    "explicacao": "Inserir em índice 1 coloca C naquela posição."
  },
  {
    "pergunta": "14. Complexidade de busca em TreeSet:",
    "alternativas": [
      "a) O(1)",
      "b) O(log n)",
      "c) O(n)",
      "d) O(n²)"
    ],
    "correta": 1,
    "explicacao": "TreeSet usa árvore balanceada."
  },
  {
    "pergunta": "15. Boa prática com Collections:",
    "alternativas": [
      "a) Usar List sem generics",
      "b) Usar implementação no tipo da variável",
      "c) Prefira interface à implementação",
      "d) Não usar coleções imutáveis"
    ],
    "correta": 2,
    "explicacao": "Usar interfaces é recomendado."
  },
  {
    "pergunta": "16. Interface usada para consultas parametrizadas:",
    "alternativas": [
      "a) Statement",
      "b) PreparedStatement",
      "c) CallableStatement",
      "d) ResultStatement"
    ],
    "correta": 1,
    "explicacao": "PreparedStatement permite parâmetros."
  },
  {
    "pergunta": "17. Método para obter conexão:",
    "alternativas": [
      "a) DriverManager.getConnection()",
      "b) Connection.create()",
      "c) Database.connect()",
      "d) SQLConnection.open()"
    ],
    "correta": 0,
    "explicacao": "DriverManager.getConnection()."
  },
  {
    "pergunta": "18. Completar conexão:",
    "alternativas": [
      "a) DriverManager",
      "b) DataSource",
      "c) ConnectionFactory",
      "d) JDBCManager"
    ],
    "correta": 0,
    "explicacao": "DriverManager.getConnection()."
  },
  {
    "pergunta": "19. Interface do resultado SELECT:",
    "alternativas": [
      "a) ResultSet",
      "b) QueryResult",
      "c) SQLResult",
      "d) DataSet"
    ],
    "correta": 0,
    "explicacao": "ResultSet contém os resultados."
  },
  {
    "pergunta": "20. Método para parâmetro String:",
    "alternativas": [
      "a) setString()",
      "b) setText()",
      "c) setVarChar()",
      "d) setParameter()"
    ],
    "correta": 0,
    "explicacao": "setString()."
  },
  {
    "pergunta": "21. Erro ao usar PreparedStatement sem parâmetros:",
    "alternativas": [
      "a) Faltou setInt(1, valor)",
      "b) Faltou bloco try",
      "c) SQL errado",
      "d) Deveria usar Statement"
    ],
    "correta": 0,
    "explicacao": "É necessário preencher o parâmetro."
  },
  {
    "pergunta": "22. Método para INSERT/UPDATE/DELETE:",
    "alternativas": [
      "a) executeQuery()",
      "b) executeUpdate()",
      "c) execute()",
      "d) executeDML()"
    ],
    "correta": 1,
    "explicacao": "executeUpdate()."
  },
  {
    "pergunta": "23. Pool de conexões é:",
    "alternativas": [
      "a) Conjunto de conexões reutilizáveis",
      "b) Banco em memória",
      "c) Tipo de Statement",
      "d) Driver JDBC"
    ],
    "correta": 0,
    "explicacao": "É um conjunto de conexões abertas."
  },
  {
    "pergunta": "24. Vantagem que não é do PreparedStatement:",
    "alternativas": [
      "a) Evita SQL Injection",
      "b) Melhor performance",
      "c) Conexão automática",
      "d) Validação de tipos"
    ],
    "correta": 2,
    "explicacao": "PreparedStatement não abre conexões."
  },
  {
    "pergunta": "25. Método do ResultSet ao iterar:",
    "alternativas": [
      "a) next",
      "b) hasNext",
      "c) moveNext",
      "d) fetch"
    ],
    "correta": 0,
    "explicacao": "next() avança as linhas."
  },
  {
    "pergunta": "26. Iniciar transação manual:",
    "alternativas": [
      "a) conn.setAutoCommit(false)",
      "b) startTransaction()",
      "c) beginTransaction()",
      "d) manualCommit(true)"
    ],
    "correta": 0,
    "explicacao": "Desabilita autocommit."
  },
  {
    "pergunta": "27. Método que salva alterações:",
    "alternativas": [
      "a) commit()",
      "b) save()",
      "c) persist()",
      "d) apply()"
    ],
    "correta": 0,
    "explicacao": "commit()."
  },
  {
    "pergunta": "28. Código com commit explícito:",
    "alternativas": [
      "a) Transação manual",
      "b) Automática",
      "c) Rollback automático",
      "d) Sem transação"
    ],
    "correta": 0,
    "explicacao": "AutoCommit=false e commit explícito."
  },
  {
    "pergunta": "29. HikariCP é:",
    "alternativas": [
      "a) ORM",
      "b) Pool de conexões",
      "c) Gerador SQL",
      "d) Cliente DB"
    ],
    "correta": 1,
    "explicacao": "HikariCP é pool de conexões."
  },
  {
    "pergunta": "30. Bloco que fecha recursos automaticamente:",
    "alternativas": [
      "a) try-catch",
      "b) try-finally",
      "c) try-with-resources",
      "d) try-catch-finally"
    ],
    "correta": 2,
    "explicacao": "try-with-resources fecha automaticamente."
  },
  {
    "pergunta": "31. Método que não pertence a ResultSet:",
    "alternativas": [
      "a) getString()",
      "b) getInt()",
      "c) getDate()",
      "d) getColumn()"
    ],
    "correta": 3,
    "explicacao": "getColumn() não existe."
  },
  {
    "pergunta": "32. Vantagem das transações:",
    "alternativas": [
      "a) Atomicidade",
      "b) Melhor performance",
      "c) Conexão automática",
      "d) Cache"
    ],
    "correta": 0,
    "explicacao": "Garantem atomicidade."
  },
  {
    "pergunta": "33. Código para rollback:",
    "alternativas": [
      "a) rollback",
      "b) undo",
      "c) revert",
      "d) cancel"
    ],
    "correta": 0,
    "explicacao": "rollback()."
  },
  {
    "pergunta": "34. Interface para procedures:",
    "alternativas": [
      "a) Statement",
      "b) PreparedStatement",
      "c) CallableStatement",
      "d) ProcedureStatement"
    ],
    "correta": 2,
    "explicacao": "CallableStatement executa procedures."
  },
  {
    "pergunta": "35. Boa prática com JDBC:",
    "alternativas": [
      "a) Usar Statement sempre",
      "b) Não usar try-with-resources",
      "c) Usar PreparedStatement",
      "d) Manter conexão aberta"
    ],
    "correta": 2,
    "explicacao": "PreparedStatement evita SQL Injection."
  },
  {
    "pergunta": "36. Método que verifica próxima linha:",
    "alternativas": [
      "a) next()",
      "b) hasNext()",
      "c) hasMore()",
      "d) more()"
    ],
    "correta": 0,
    "explicacao": "next()."
  },
  {
    "pergunta": "37. Inserção com PreparedStatement:",
    "alternativas": [
      "a) setString(1,), setString(2,)",
      "b) setParameter(1,)",
      "c) setValue(1,)",
      "d) set(1,)"
    ],
    "correta": 0,
    "explicacao": "setString()."
  },
  {
    "pergunta": "38. Timeout no HikariCP:",
    "alternativas": [
      "a) setConnectionTimeout()",
      "b) setTimeout()",
      "c) setConnectionTimeoutMillis()",
      "d) setMaxWait()"
    ],
    "correta": 0,
    "explicacao": "setConnectionTimeout()."
  },
  {
    "pergunta": "39. Problema no código com Statement e ResultSet:",
    "alternativas": [
      "a) Recursos não fechados corretamente",
      "b) Faltou commit",
      "c) Deveria usar PreparedStatement",
      "d) Nenhum problema"
    ],
    "correta": 0,
    "explicacao": "Não fecha ResultSet e Statement antes do close."
  },
  {
    "pergunta": "40. Método para definir tamanho do pool:",
    "alternativas": [
      "a) setMaximumPoolSize()",
      "b) setMaxConnections()",
      "c) setPoolSize()",
      "d) setMaxPool()"
    ],
    "correta": 0,
    "explicacao": "setMaximumPoolSize()."
  },
  {
    "pergunta": "41. Sigla JPA significa:",
    "alternativas": [
      "a) Java Persistence API",
      "b) Java Programming Access",
      "c) Jakarta Persistence Architecture",
      "d) Java Persistence Access"
    ],
    "correta": 0,
    "explicacao": "JPA = Java Persistence API."
  },
  {
    "pergunta": "42. Anotação de entidade:",
    "alternativas": [
      "a) @Entity",
      "b) @Table",
      "c) @JPAEntity",
      "d) @Persistent"
    ],
    "correta": 0,
    "explicacao": "@Entity marca classe JPA."
  },
  {
    "pergunta": "43. Definir chave primária:",
    "alternativas": [
      "a) @Id",
      "b) @PrimaryKey",
      "c) @Key",
      "d) @GeneratedValue"
    ],
    "correta": 0,
    "explicacao": "@Id define PK."
  },
  {
    "pergunta": "44. Estratégia de autoincremento:",
    "alternativas": [
      "a) AUTO",
      "b) IDENTITY",
      "c) SEQUENCE",
      "d) TABLE"
    ],
    "correta": 1,
    "explicacao": "IDENTITY usa autoincremento."
  },
  {
    "pergunta": "45. Mapear campo para coluna:",
    "alternativas": [
      "a) @Column",
      "b) @Field",
      "c) @Attribute",
      "d) @Map"
    ],
    "correta": 0,
    "explicacao": "@Column mapeia coluna."
  },
  {
    "pergunta": "46. Erro na entidade Produto:",
    "alternativas": [
      "a) Faltou @Id",
      "b) Faltou @Table",
      "c) Faltou construtor",
      "d) Faltou @Column"
    ],
    "correta": 0,
    "explicacao": "Faltou @Id."
  },
  {
    "pergunta": "47. Interface principal JPA:",
    "alternativas": [
      "a) EntityManager",
      "b) Session",
      "c) PersistenceManager",
      "d) JPAOperator"
    ],
    "correta": 0,
    "explicacao": "EntityManager faz operações."
  },
  {
    "pergunta": "48. Método para salvar nova entidade:",
    "alternativas": [
      "a) persist()",
      "b) save()",
      "c) insert()",
      "d) create()"
    ],
    "correta": 0,
    "explicacao": "persist()."
  },
  {
    "pergunta": "49. Buscar entidade por ID:",
    "alternativas": [
      "a) find",
      "b) get",
      "c) load",
      "d) fetch"
    ],
    "correta": 0,
    "explicacao": "find()."
  },
  {
    "pergunta": "50. Atualizar entidade:",
    "alternativas": [
      "a) merge()",
      "b) update()",
      "c) modify()",
      "d) refresh()"
    ],
    "correta": 0,
    "explicacao": "merge()."
  },
  {
    "pergunta": "51. Remover entidade:",
    "alternativas": [
      "a) remove()",
      "b) delete()",
      "c) erase()",
      "d) drop()"
    ],
    "correta": 0,
    "explicacao": "remove()."
  },
  {
    "pergunta": "52. Local do persistence.xml:",
    "alternativas": [
      "a) src/main/resources/META-INF/",
      "b) src/main/java/META-INF/",
      "c) src/META-INF/",
      "d) src/resources/META-INF/"
    ],
    "correta": 0,
    "explicacao": "Sempre em META-INF na pasta resources."
  },
  {
    "pergunta": "53. Propriedade do driver JDBC:",
    "alternativas": [
      "a) jakarta.persistence.jdbc.driver",
      "b) jpa.driver.class",
      "c) persistence.jdbc.driver",
      "d) database.driver"
    ],
    "correta": 0,
    "explicacao": "jakarta.persistence.jdbc.driver."
  },
  {
    "pergunta": "54. Operação do código persist + commit:",
    "alternativas": [
      "a) Inserir",
      "b) Atualizar",
      "c) Deletar",
      "d) Buscar"
    ],
    "correta": 0,
    "explicacao": "persist insere."
  },
  {
    "pergunta": "55. Implementação mais popular do JPA:",
    "alternativas": [
      "a) Hibernate",
      "b) EclipseLink",
      "c) OpenJPA",
      "d) TopLink"
    ],
    "correta": 0,
    "explicacao": "Hibernate é a mais usada."
  },
  {
    "pergunta": "56. Muitos-para-Um:",
    "alternativas": [
      "a) @ManyToOne",
      "b) @OneToMany",
      "c) @ManyToMany",
      "d) @OneToOne"
    ],
    "correta": 0,
    "explicacao": "@ManyToOne."
  },
  {
    "pergunta": "57. Um-para-Muitos:",
    "alternativas": [
      "a) @OneToMany",
      "b) @ManyToOne",
      "c) @ManyToMany",
      "d) @OneToOne"
    ],
    "correta": 0,
    "explicacao": "@OneToMany."
  },
  {
    "pergunta": "58. Lado many:",
    "alternativas": [
      "a) ManyToOne",
      "b) OneToMany",
      "c) ManyToMany",
      "d) OneToOne"
    ],
    "correta": 0,
    "explicacao": "ManyToOne."
  },
  {
    "pergunta": "59. Define lado não proprietário:",
    "alternativas": [
      "a) mappedBy",
      "b) owner",
      "c) primary",
      "d) master"
    ],
    "correta": 0,
    "explicacao": "mappedBy."
  },
  {
    "pergunta": "60. FetchType que carrega apenas quando acessado:",
    "alternativas": [
      "a) LAZY",
      "b) EAGER",
      "c) DELAYED",
      "d) ON_DEMAND"
    ],
    "correta": 0,
    "explicacao": "LAZY."
  },
  {
    "pergunta": "61. Relacionamento no código:",
    "alternativas": [
      "a) Um-para-Muitos",
      "b) Muitos-para-Um",
      "c) Muitos-para-Muitos",
      "d) Um-para-Um"
    ],
    "correta": 0,
    "explicacao": "OneToMany mapeado."
  },
  {
    "pergunta": "62. Muitos-para-Muitos:",
    "alternativas": [
      "a) @ManyToMany",
      "b) @OneToMany",
      "c) @ManyToOne",
      "d) @MultipleToMultiple"
    ],
    "correta": 0,
    "explicacao": "@ManyToMany."
  },
  {
    "pergunta": "63. Cascade ALL:",
    "alternativas": [
      "a) CascadeType",
      "b) Cascade",
      "c) OperationType",
      "d) PersistenceType"
    ],
    "correta": 0,
    "explicacao": "CascadeType.ALL."
  },
  {
    "pergunta": "64. Estratégia de herança com tabela única:",
    "alternativas": [
      "a) SINGLE_TABLE",
      "b) JOINED",
      "c) TABLE_PER_CLASS",
      "d) INHERITANCE"
    ],
    "correta": 0,
    "explicacao": "SINGLE_TABLE."
  },
  {
    "pergunta": "65. Valor do discriminador:",
    "alternativas": [
      "a) @DiscriminatorValue",
      "b) @InheritanceValue",
      "c) @TypeValue",
      "d) @CategoryValue"
    ],
    "correta": 0,
    "explicacao": "@DiscriminatorValue."
  },
  {
    "pergunta": "66. Sigla JPQL significa:",
    "alternativas": [
      "a) Java Persistence Query Language",
      "b) Java Programming Query Logic",
      "c) Jakarta Persistence Query Language",
      "d) Java Persistent Query Layer"
    ],
    "correta": 0,
    "explicacao": "JPQL = Java Persistence Query Language."
  },
  {
    "pergunta": "67. Diferença entre SQL e JPQL:",
    "alternativas": [
      "a) JPQL consulta entidades",
      "b) JPQL é mais rápido",
      "c) JPQL só funciona com Hibernate",
      "d) JPQL não suporta parâmetros"
    ],
    "correta": 0,
    "explicacao": "JPQL usa entidades."
  },
  {
    "pergunta": "68. Completar SELECT JPQL:",
    "alternativas": [
      "a) SELECT, FROM",
      "b) GET, FROM",
      "c) FIND, IN",
      "d) QUERY, FROM"
    ],
    "correta": 0,
    "explicacao": "SELECT ... FROM ..."
  },
  {
    "pergunta": "69. Consulta com parâmetro nomeado:",
    "alternativas": [
      "a) Consulta com parâmetro nomeado",
      "b) Join implícito",
      "c) Agregação",
      "d) Nativa"
    ],
    "correta": 0,
    "explicacao": "Usa :precoMinimo."
  },
  {
    "pergunta": "70. Método do EntityManager que cria consulta JPQL:",
    "alternativas": [
      "a) createQuery()",
      "b) createJPQL()",
      "c) createNamedQuery()",
      "d) createNativeQuery()"
    ],
    "correta": 0,
    "explicacao": "createQuery()."
  }
];