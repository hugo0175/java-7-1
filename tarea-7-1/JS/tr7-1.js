function myfuction(){
    let x=document.getElementById ("frase").value;
    let cala= 0;
    let cale= 0;
    let cali= 0;
    let calo= 0;
    let calu= 0;

    const array_text=x.split("");
    let y = array_text.length;

    for(let i=0;i<y;i++){
        switch(array_text[i]){
            case "a":
            case "A":
                cala++;
                
                break;
            case "e":
            case "E":
                cale++;
            break;
            case "i":
            case "I":
                cali++;
            break;
            case "o":
            case "O":
                calo++;
            break;
            case "u":
            case "U":
                calu++;
            break;
                

    }
}
document.getElementById("output1").innerHTML=cala;
document.getElementById("output2").innerHTML=cale;
document.getElementById("output3").innerHTML=cali;
document.getElementById("output4").innerHTML=calo;
document.getElementById("output5").innerHTML=calu;
}