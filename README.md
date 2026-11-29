# ScanPrint 3D 2.0 — atualização experimental

## Publicar no GitHub existente
1. Descompacte o ZIP. Abra a pasta que contém index.html.
2. Abra https://github.com/gilnesreis1977/scanprint3d e escolha Code > Add file > Upload files.
3. Envie TODOS os arquivos descompactados diretamente à raiz (não envie o ZIP). Arquivos com o mesmo nome serão substituídos; worker.js é novo.
4. Clique em Commit changes. Na aba Actions, confira o resultado da publicação Pages.
5. Abra https://gilnesreis1977.github.io/scanprint3d/ no Safari. Confira o cabeçalho ScanPrint 3D 2.0. Se aparecer a versão anterior, feche o aplicativo e reabra no Safari; recarregue a página após a publicação. Se necessário, remova o atalho antigo e adicione novamente; limpar dados do site pode apagar dados locais.

## Uso recomendado
- Comece com Testar com exemplo e Gerar modelo 3D.
- Escolha 16 fotos, resolução 80, suavização Normal. Depois experimente 112; 144 é experimental e pode consumir muita memória.
- Use câmera fixa, aproximadamente horizontal, objeto centralizado e fundo uniforme contrastante. Gire somente o objeto, 22,5 graus por foto (16 fotos) ou 45 graus (8 fotos), no sentido horário visto de cima. Mantenha distância e enquadramento idênticos. Evite sombras e não corte o objeto.
- Confira todas as máscaras: branco deve corresponder somente ao objeto. Ajuste Separação do fundo. Toque em uma miniatura para refazer a posição.
- Informe a altura real em milímetros, gere o modelo, ajuste escala e exporte STL ou OBJ. Verifique a malha e as dimensões no fatiador antes de imprimir.
- O processamento é local no navegador; a primeira abertura e atualização requerem internet. A instalação offline depende do cache do navegador.
- Projetos JSON da versão 1 não são compatíveis com a versão 2. Salve novamente suas fotos/projetos.

## Alterações técnicas
Máscaras 320x320 (antes 160x160); grade até 144 por eixo (antes 80); 8/16 posições; filtragem separável do campo volumétrico e extração de isosuperfície por marching tetrahedra com interpolação; processamento em Web Worker; cache PWA versionado.
Não é fotogrametria real. Cavidades e detalhes invisíveis não são recuperados; perspectiva, fundo incorreto e desalinhamento podem deformar a malha. A suavização pode eliminar detalhes finos. O teste sintético com 16 silhuetas, grade 80 e suavização normal gerou 48.144 triângulos, com zero arestas de incidência diferente de dois (coordenadas arredondadas a 7 casas). Isso não certifica todas as malhas nem ausência de autointerseções. Sintaxe JS verificada em Node; câmera, desempenho, instalação e impressão ainda não testados em iPhone real.

## Computador
Na raiz: python -m http.server 8000; abra http://localhost:8000. Não abra index.html diretamente como arquivo, pois o worker e a câmera podem ser bloqueados.
