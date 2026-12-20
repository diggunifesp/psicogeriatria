# Histórico original

`source-history-through-mark-ii.bundle` é um arquivo Git autocontido com os 38 commits da linha `main` do projeto original até a publicação Mark II de 20/12/2026.

| Versão | Commit original |
| --- | --- |
| Mark I · publicação 37 | `3e25b45c23116f70ed77fb886c480bf9f8bebb93` |
| Mark II · publicação 38 | `7dd2ef137dab3d61e5f991d2fe25f9d9c86e41ec` |

O bundle preserva os arquivos versionados e o histórico, incluindo as imagens. Não contém credenciais de acesso, configurações locais do Git, sessões de navegador ou livros e PDFs anexados ao projeto.

## Restaurar uma cópia completa do histórico

Na raiz de uma cópia deste repositório, com Git instalado:

```sh
git clone backups/source-history-through-mark-ii.bundle psicogeriatria-historico
git -C psicogeriatria-historico checkout main
```

Para consultar o Mark I nessa cópia:

```sh
git -C psicogeriatria-historico switch --detach 3e25b45c23116f70ed77fb886c480bf9f8bebb93
```

Para voltar ao Mark II:

```sh
git -C psicogeriatria-historico switch main
```

O bundle é um retrato do histórico na data do backup. As alterações posteriores ficam registradas normalmente nos commits do repositório GitHub; elas não são acrescentadas automaticamente ao bundle.
