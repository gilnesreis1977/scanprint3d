# ScanPrint 3D 3.0 — mesa giratória (experimental)

## Atualizar GitHub Pages
Descompacte o ZIP. Abra https://github.com/gilnesreis1977/scanprint3d e selecione Add file > Upload files. Envie todos os arquivos diretamente à raiz, incluindo capture.js. Confirme em Commit changes. Confira a publicação na aba Actions. Abra https://gilnesreis1977.github.io/scanprint3d/ no Safari e confira o cabeçalho 3.0. Recarregue se aparecer a versão antiga; feche e reabra o atalho. Limpar dados do site pode apagar dados locais.

## Mesa giratória ao vivo
1. Use um fundo uniforme contrastante, luz difusa, tripé e câmera aproximadamente horizontal. O objeto deve caber no quadrado central da imagem em todos os ângulos. Evite que a base giratória apareça na máscara: use uma base da cor do fundo. A mesa deve girar a velocidade constante, no sentido horário visto de cima.
2. Cronometre uma volta completa. Digite sua duração (10–180 segundos). Selecione 24 ou 36 posições inicialmente; 72 é experimental.
3. Abra a câmera, permita o acesso e pressione Iniciar captura automática no início de uma volta. Mantenha a tela ligada e o aplicativo em primeiro plano. O aplicativo captura quadros diretamente da câmera em intervalos uniformes; não salva um arquivo de vídeo. Cancelar preserva o conjunto anterior.
4. Revise as máscaras (branco = objeto), ajuste Separação do fundo. Se houver atraso, desfocagem ou fundo incorreto, refaça a captura. O aviso de contraste baixo é apenas heurístico, não comprova foco. Quadros não são descartados para preservar ângulos.
5. Informe a altura real em mm, use resolução 80 e suavização Normal. Gere o modelo e exporte STL ou OBJ. Verifique dimensões e integridade no fatiador. Resoluções 112/144 podem consumir muita memória.

## Importar vídeo
Grave no aplicativo Câmera do iPhone uma única volta completa, sem pausas, sem movimentar a câmera e sem trechos extras. Recorte o início e fim no app Fotos se necessário. Escolha Importar vídeo de uma volta; selecione o arquivo. A duração é obtida do vídeo automaticamente. MP4 H.264 é uma alternativa caso o navegador não consiga decodificar o arquivo original. Não há upload; os quadros são extraídos no navegador. Não há gravação de vídeo persistente dentro do ScanPrint; para salvar um vídeo, use a câmera do iPhone.

## Fotografia manual e projetos
O modo manual continua disponível (8/16/24/36/72 fotos). Ângulos igualmente espaçados. Projetos v2 são aceitos; v3 usa dados de pixels em Base64. Não há sincronização remota.

## Limites e testes
Motor de silhuetas com grade até 144³, máscaras 320², interpolação Marching Tetrahedra e suavização herdado da v2. Não é fotogrametria, não recupera cavidades invisíveis, não estima posição da câmera nem combina voltas inclinadas. O objeto pode deformar com perspectiva, fundo ruim ou velocidade irregular. Não há garantia de malha imprimível. JavaScript verificado com Node; motor testado com silhuetas sintéticas de 36 posições. Câmera, importação de vídeo, instalação e desempenho ainda não testados em iPhone físico. Sem dependências externas ou servidor de processamento. Primeira visita/atualização requer internet; uso offline depende do cache.

## Computador
Na pasta do aplicativo: python -m http.server 8000; abra http://localhost:8000. Para câmera no iPhone use HTTPS (GitHub Pages).
