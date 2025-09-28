/* MENU */
function showPage(id) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    document.querySelectorAll('.navbar-bottom div').forEach(m => m.classList.remove('active'));
    document.getElementById('menu-' + id).classList.add('active');
    if(id==='recados') carregarRecados();
}

/* RECADOS */
const URL_API = 'https://script.google.com/macros/s/AKfycbx6Fhg_oRs1HUfhv_Sdc1BA_w9a2bmrW_Qajexu6t29Hodwh0i1ReVUoh8JiWlW7AxHoA/exec';
function enviarRecado() {
    const nome = document.getElementById('nome').value || 'Anônimo';
    const mensagem = document.getElementById('mensagem').value;
    if(!mensagem.trim()) return alert("Digite uma mensagem!");
    fetch(URL_API, {
    method: "POST",
    headers: {"Content-Type":"application/x-www-form-urlencoded"},
    body: `nome=${encodeURIComponent(nome)}&mensagem=${encodeURIComponent(mensagem)}`
    }).then(()=>{ document.getElementById('nome').value=""; document.getElementById('mensagem').value=""; carregarRecados(); });
}
function carregarRecados() {
    fetch(URL_API).then(r=>r.json()).then(data=>{
    const box=document.getElementById('recados-list'); box.innerHTML="";
    data.reverse().forEach(rec=>{
        const div=document.createElement('div');
        div.className="recado";
        div.innerHTML=`<strong>${rec.nome}</strong><br>${rec.mensagem}<br><small>${new Date(rec.data).toLocaleString()}</small>`;
        box.appendChild(div);
    });
    });
}

/* CALCULADORA */
document.getElementById('calc-form').addEventListener('submit', e=>{
    e.preventDefault();
    const sexo=document.getElementById('sexo').value;
    const peso=+document.getElementById('peso').value;
    const altura=+document.getElementById('altura').value;
    const idade=+document.getElementById('idade').value;
    let tmb = sexo==="masculino" ? 66+(13.7*peso)+(5*altura)-(6.8*idade) : 655+(9.6*peso)+(1.8*altura)-(4.7*idade);
    let imc=peso/((altura/100)**2);
    let msg = `<p>TMB: <b>${tmb.toFixed(2)}</b> kcal/dia</p><p>IMC: <b>${imc.toFixed(2)}</b></p>`;
    msg += imc<18.5?"Abaixo do peso":imc<25?"Peso ideal":imc<30?"Acima do peso":"Obeso";
    document.getElementById('resultado').innerHTML=msg;
});

/* QR CODE */
function showQR(type){
    document.querySelectorAll('.qr-section').forEach(s=>s.classList.remove('active'));
    document.getElementById('qr-'+type).classList.add('active');
    document.querySelectorAll('.qr-menu button').forEach(b=>b.classList.remove('active'));
    document.getElementById('btn-'+type).classList.add('active');
}
function gerarQR(){
    const text=document.getElementById('qr-text').value;
    const box=document.getElementById('qr-output'); 
    box.innerHTML="";
    if(!text) return alert("Digite algo!");
    QRCode.toCanvas(text,{width:200},(err,canvas)=>{ 
        if(!err) box.appendChild(canvas); 
    });
}
function lerQR(){
    const file=document.getElementById('qr-file').files[0];
    if(!file) return alert("Escolha uma imagem!");
    const reader=new FileReader();
    reader.onload=e=>{
        const img=new Image();
        img.onload=()=>{
            const canvas=document.createElement('canvas');
            canvas.width=img.width; 
            canvas.height=img.height;
            const ctx=canvas.getContext('2d'); 
            ctx.drawImage(img,0,0);
            const code=jsQR(ctx.getImageData(0,0,canvas.width,canvas.height).data,canvas.width,canvas.height);
            document.getElementById('qr-result').innerText=code?code.data:"Não foi possível ler o QR.";
        };
        img.src=e.target.result;
    };
    reader.readAsDataURL(file);
}
document.getElementById("clear-btn").addEventListener("click", ()=>{
    document.getElementById("qr-text").value = "";
    document.getElementById("qr-output").innerHTML = "";
});

document.getElementById("reset-reader-btn").addEventListener("click", ()=>{
    document.getElementById("qr-file").value = "";
    document.getElementById("qr-result").innerText = "";
});
