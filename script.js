let counthome=0;
let countguest=0;
function freethrowhome()
{
    counthome=counthome+1;
    document.getElementById("score-home-element").textContent=counthome;
}
function midrangehome()
{
    counthome=counthome+2;
    document.getElementById("score-home-element").textContent=counthome;
}
function longrangehome()
{
    counthome=counthome+3;
    document.getElementById("score-home-element").textContent=counthome;
}

function freethrowguest()
{
    countguest=countguest+1;
    document.getElementById("score-guest-element").textContent=countguest;
}
function midrangeguest()
{
    countguest=countguest+2;
    document.getElementById("score-guest-element").textContent=countguest;
}
function longrangeguest()
{
    countguest=countguest+3;
    document.getElementById("score-guest-element").textContent=countguest;
}
