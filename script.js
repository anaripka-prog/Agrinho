function calcular(){

    const area = Number(document.getElementById("area").value);
    
    const cultura = Number(document.getElementById("cultura").value);
    
    const irrigacao = Number(document.getElementById("irrigacao").value);
    
    const resultado = document.getElementById("resultado");
    
    if(area<=0){
    
    resultado.style.display="block";
    
    resultado.innerHTML="Digite uma área válida.";
    
    return;
    
    }
    
    const litros = area*cultura*irrigacao;
    
    let nivel="";
    let dica="";
    let classe="";
    
    if(litros<5000){
    
    nivel="🟢 Baixo";
    
    classe="baixo";
    
    dica="Excelente! Seu consumo estimado está dentro de uma faixa eficiente. Continue adotando práticas sustentáveis.";
    
    }
    
    else if(litros<10000){
    
    nivel="🟡 Médio";
    
    classe="medio";
    
    dica="Considere reaproveitar água da chuva e investir em irrigação por gotejamento.";
    
    }
    
    else{
    
    nivel="🔴 Alto";
    
    classe="alto";
    
    dica="O consumo está elevado. Avalie sistemas de irrigação mais eficientes e monitore a umidade do solo.";
    
    }
    
    resultado.style.display="block";
    
    resultado.innerHTML=`
    
    <h2>Resultado</h2>
    
    <p><strong>💧 Consumo estimado:</strong></p>
    
    <h1>${litros.toLocaleString()} litros/dia</h1>
    
    <p class="nivel ${classe}">${nivel}</p>
    
    <hr>
    
    <p><strong>🌿 Dica sustentável</strong></p>
    
    <p>${dica}</p>
    
    `;
    
    }