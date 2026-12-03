var U="sc0999069-sachin",P=[
["Rock-paper-Scissors","✊","Rock Paper Scissors","Play the classic hand game against the computer."],
["Tic-tac-toe","❌","Tic Tac Toe","The timeless X and O game, ready to play."],
["id-generator-","🪪","ID Generator","Generate IDs quickly with a simple, handy tool."],
["calculatorr","🧮","Calculator","A clean calculator for everyday arithmetic."],
["CLock","🕒","Clock","A live clock showing the current time."]];
document.getElementById("g").innerHTML=P.map(function(p){return '<div class="c"><i>'+p[1]+'</i><h3>'+p[2]+'</h3><p>'+p[3]+'</p><div><a class="btn f" target="_blank" rel="noopener" href="https://'+U+'.github.io/'+p[0]+'/">▶ Live Demo</a><a class="btn" target="_blank" rel="noopener" href="https://github.com/'+U+'/'+p[0]+'">Code</a></div></div>'}).join("");
