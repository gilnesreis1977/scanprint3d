# ScanPrint 3D — versão 0.1 experimental
Aplicativo web estático/PWA, sem bibliotecas externas, sem servidor de processamento e sem envio de fotografias. HTML, CSS e JavaScript. Não é fotogrametria SfM/MVS: usa interseção de silhuetas com projeção ortográfica aproximada.

## Instalar no computador
1. Extraia o ZIP. Abra o terminal na pasta que contém index.html.
2. Com Python 3 instalado, execute `python -m http.server 8000` (Windows: `py -m http.server 8000`, se necessário).
3. Abra http://localhost:8000 no navegador. Para fechar o servidor, Ctrl+C.

## Instalar no celular
Publique os arquivos estáticos em um serviço HTTPS (por exemplo, GitHub Pages). Crie um repositório, envie todos os arquivos desta pasta para a raiz e habilite Settings > Pages > Deploy from a branch > main > / (root). Abra a URL HTTPS fornecida pelo serviço no celular. No Chrome Android, use o menu para instalar/adicionar à tela inicial; no Safari iPhone, Compartilhar > Adicionar à Tela de Início. Os nomes podem variar. Não é preciso backend. A primeira abertura precisa de internet; depois do cache inicial, o aplicativo pode trabalhar offline. A instalação e permissões dependem do navegador. Um endereço HTTP com IP do computador na rede local não é suficiente para câmera/PWA em geral.

## Escanear
1. Use um fundo uniforme que contraste com o objeto, sem sombras, reflexos, suporte visível ou textura de fundo. Objetos opacos funcionam melhor.
2. Apoie o celular fixo, na altura do centro do objeto, com eixo óptico horizontal. Use distância suficiente para reduzir perspectiva. Centralize o eixo de giro do objeto no centro horizontal da imagem quadrada. O objeto inteiro deve caber no recorte central quadrado, em todas as posições, com margem.
3. Marque oito posições de 45 graus no prato giratório. Gire o objeto no sentido horário visto de cima; câmera, distância, zoom e iluminação devem permanecer constantes. Capture ou importe cada foto na ordem indicada. Não mova a câmera em torno do objeto. Não recorte individualmente as fotos.
4. Confira as máscaras: branco = objeto; preto = fundo. Ajuste a separação do fundo e remova/refaça as fotos erradas tocando nas miniaturas.
5. Meça a altura física em mm, informe o valor, selecione resolução 32/48/64/80 e gere. Use 32 ou 48 em celulares modestos. O processamento síncrono pode bloquear brevemente a interface; resoluções altas exigem mais memória.
6. Arraste para girar a prévia, ajuste escalas X/Y/Z ou rotação Z. Exporte STL (binário) ou OBJ. O STL não possui unidade declarada: importe como mm no fatiador. Confira dimensões, componentes, superfícies e reparos no fatiador antes de imprimir. Não há envio direto à impressora.
7. Salve o projeto em JSON para guardar fotos e configurações localmente. Ao reabrir, gere novamente. Não há histórico automático. Fotos são reduzidas para 160 x 160 pixels.

## Limitações
O algoritmo calcula um volume comum a oito máscaras e cria faces na fronteira dos voxels. Não recupera cavidades invisíveis, detalhes finos, textura, cor ou geometria interna; pode produzir degraus, ilhas e arestas não manifold. A escala é aproximada e depende da altura informada. Não há calibração de câmera, reparo avançado, suavização, 3MF, LiDAR, IA ou fotogrametria profissional. Não use para peças de encaixe crítico ou de segurança. Não é uma versão comercial pronta.

## Arquivos
index.html: interface; style.css: estilos; app.js: câmera, máscaras, controles, prévia e exportação; engine.js: reconstrução e STL; sw.js: cache offline; manifest.json e ícones: instalação PWA.

## Teste
Clique em Testar com exemplo e Gerar modelo 3D para experimentar sem câmera. Testado no ambiente de desenvolvimento: sintaxe JS e reconstrução de oito máscaras circulares sintéticas em resolução 32, com 3888 triângulos e STL de 194484 bytes. Não foram realizados testes de câmera real, instalação PWA em celular, qualidade de impressão ou compatibilidade com fatiadores.
