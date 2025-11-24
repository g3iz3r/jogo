const tic_tac_toe = {

    //atributos e propriedades do jogo
    board: ['','','','','','','','',''],
    simbols: {
                options: ['O','X'],
                turn_index: 0,
                change: function(){
                    this.turn_index = ( this.turn_index === 0 ? 1:0 );
                }
            },
    container_element: null,
    gameover: false,
    winning_sequences: [
                        [0,1,2],
                        [3,4,5],
                        [6,7,8],
                        [0,3,6],
                        [1,4,7],
                        [2,5,8],
                        [0,4,8],
                        [2,4,6]
                    ],
    //métodos do jogo
      init: function(container) { //inicializa o jogo
        this.container_element = container;//atribui o container do jogo
    },

    make_play: function(position) {//realiza uma jogada
        if (this.gameover) return false; //se o jogo já acabou, não permite mais jogadas
        if (this.board[position] === ''){//verifica se a posição está vazia
            this.board[position] = this.simbols.options[this.simbols.turn_index];//atribui o símbolo do jogador atual na posição escolhida
            this.draw();
            let winning_sequences_index = this.check_winning_sequences( this.simbols.options[this.simbols.turn_index] );
            if (winning_sequences_index >= 0){ //verifica se há uma sequência vencedora
                this.game_is_over(); //chama a função game_is_over
            } else{
                this.simbols.change(); //muda o turno
            }
            return true; //true significa verdadeiro - jogada realizada
        }
        else {
            return false; //false significa falso - jogada não realizada
        }
    },
    //desenha o tabuleiro
     check_winning_sequences: function(simbol) { //verifica se há uma sequência vencedora

        for ( i in this.winning_sequences ) { //percorre todas as sequências vencedoras
            if (this.board[ this.winning_sequences[i][0] ] == simbol  && //verifica se os símbolos nas posições da sequência são iguais ao símbolo do jogador atual
                this.board[ this.winning_sequences[i][1] ] == simbol && 
                this.board[ this.winning_sequences[i][2] ] == simbol) { 
                console.log('winning sequences INDEX:' + i); //imprime o índice da sequência vencedora no console
                return i; //retorna o índice da sequência vencedora
            }
        };
        return -1;
    },
    //verifica se o jogo acabou
    game_is_over: function() {
        this.gameover = true;
        console.log('GAME OVER');
    },
//reinicia o jogo
    start: function() {
        this.board.fill('');
        this.draw();
        this.gameover = false;       
    },
    //desenha o tabuleiro

    draw: function() {
        let content = '';

        for ( i in this.board ) {
            content += '<div onclick="tic_tac_toe.make_play(' + i + ')">' + this.board[i] + '</div>';
        };

        this.container_element.innerHTML = content;
    },
};