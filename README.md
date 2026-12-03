# ScanPrint 3D 4.0 — experimental

Aplicativo web PWA, sem servidor de processamento. Atualização da versão 3.0. Não é fotogrametria nem medição automática de profundidade.

## Atualização GitHub Pages
1. Extraia o ZIP. Envie todos os arquivos da raiz ao repositório scanprint3d, branch main, substituindo os anteriores.
2. Confirme Commit changes e verifique Actions. Abra https://gilnesreis1977.github.io/scanprint3d/ no Safari.
3. Confira o cabeçalho 4.0. Se necessário, feche o aplicativo instalado e recarregue pelo Safari. Se persistir, remova os dados desse site nas configurações do Safari (pode apagar dados locais). O service worker possui cache versionado.

## Captura
- Peça preta: fundo branco fosco, iluminação difusa, modo Objeto escuro / fundo claro. Evite sombras, reflexos e mesa aparecendo na máscara. O modo de cor utiliza a mediana das bordas como referência. A filtragem mantém o maior componente conectado; sombras ligadas à peça podem permanecer.
- Use 24 fotos inicialmente, uma volta completa a velocidade constante. Câmera fixa, objeto centralizado, inteiramente dentro do quadro quadrado, sem zoom variável. Configure a duração real da volta. Importação de vídeo pressupõe exatamente uma volta, sem trechos parados. Captura automática não salva vídeo.
- Perspectiva 0° obrigatória: câmera horizontal apontada para o centro da peça. Opcionalmente selecione 45° e 90° e capture outra volta em cada posição. Mantenha centro, distância, zoom, orientação inicial e sentido horário vistos de cima. Os ângulos são informados, não estimados pelo software. O modelo de projeção é ortográfico aproximado; perspectiva, desalinhamento e inclinações incorretas podem deformar ou eliminar o volume. Uma câmera mais distante com enquadramento adequado reduz perspectiva.
- Confira original e máscara lado a lado. Branco = objeto; preto = fundo. Toque para excluir/refazer. Capturas cortadas, muito deslocadas ou com área extrema bloqueiam a geração. Fundo residual separado gera aviso. A validação não garante uma máscara correta. Mude a separação do fundo se necessário. Limpar remove apenas a perspectiva atual; trocar contagem limpa todas.
- Informe a altura física medida em mm (não o diâmetro). Comece com resolução 48 ou 80 e suavização leve. A reconstrução ocorre em Web Worker local. Exportação STL/OBJ em mm.

## Cavidades
O volume visual por silhuetas não identifica rebaixos ocultos automaticamente. A opção Cavidade medida subtrai um retângulo arredondado centralizado no topo usando largura X, comprimento Y, profundidade e raio informados pelo usuário. Alinhe o eixo X à horizontal da primeira foto lateral. O recorte é aproximado pela grade e suavização; confira medidas, espessuras e orientação no Bambu Studio. Não use como garantia de encaixe. Para cavidade deslocada, irregular ou precisão mecânica, use CAD.

## Validação e limites
Sintaxe JS validada com Node. Teste sintético de 72 máscaras circulares em 3 inclinações, resolução 48: 9952 voxels antes do recorte, 9680 após; 20636 triângulos, STL de 1031884 bytes. Teste de máscara cortada sinalizado. Não houve teste de ponta a ponta em navegador: binário Chromium ausente no ambiente. Não testado em iPhone real ou com o vídeo original. Resolução alta e muitas perspectivas podem consumir bastante memória. Projetos v4 armazenam todos os grupos, podem ficar grandes; exporte separadamente seus projetos e STL. A versão não detecta automaticamente profundidade, não realiza fotogrametria, não calibra a câmera nem garante malha dimensionalmente precisa.
